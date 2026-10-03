import { spawn } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { parseArgs } from "node:util";
import type { EvalCase } from "./checks.ts";

type RunResult = {
  output: string;
  durationMs: number;
};

const repoRoot = path.resolve(import.meta.dirname, "..");

const { values: options, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    runs: { type: "string", default: "3" },
    effort: { type: "string" },
    concurrency: { type: "string", default: "3" },
    case: { type: "string" },
  },
});

const agentName = positionals[0] ?? throwUsageError();

function throwUsageError(): never {
  throw new Error("Usage: mise run eval <agent> [--runs N] [--effort LEVEL] [--concurrency N] [--case NAME]");
}
const runCount = parsePositiveInteger(options.runs, "--runs");
const concurrency = parsePositiveInteger(options.concurrency, "--concurrency");

function parsePositiveInteger(value: string, flag: string): number {
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1) {
    throw new Error(`${flag} must be a positive integer, got ${JSON.stringify(value)}`);
  }
  return parsed;
}

async function loadAgentDefinition(name: string): Promise<Record<string, unknown>> {
  const agentFile = path.join(repoRoot, "claude", "agents", `${name}.md`);
  const content = await readFile(agentFile, "utf8");
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(content);
  const frontmatter = match?.[1];
  const prompt = match?.[2];
  if (frontmatter === undefined || prompt === undefined) {
    throw new Error(`${agentFile} has no frontmatter`);
  }
  const definition: Record<string, unknown> = { prompt: prompt.trim() };
  for (const line of frontmatter.split("\n")) {
    const separatorIndex = line.indexOf(":");
    const key = line.slice(0, separatorIndex).trim();
    const value = line.slice(separatorIndex + 1).trim();
    if (key === "tools" || key === "disallowedTools") {
      definition[key] = value.split(",").map((tool) => tool.trim());
    } else if (key === "maxTurns") {
      definition[key] = Number(value);
    } else if (key === "description" || key === "model") {
      definition[key] = value;
    }
  }
  return definition;
}

async function loadCases(name: string): Promise<EvalCase[]> {
  const module: { cases: EvalCase[] } = await import(path.join(repoRoot, "evals", name, "cases.ts"));
  if (options.case === undefined) {
    return module.cases;
  }
  const selected = module.cases.filter((evalCase) => evalCase.name === options.case);
  if (selected.length === 0) {
    throw new Error(`No case named ${JSON.stringify(options.case)} for agent ${name}`);
  }
  return selected;
}

function runAgent(agentsJson: string, input: string, workingDirectory: string): Promise<RunResult> {
  const startedAt = performance.now();
  const child = spawn(
    "claude",
    [
      "--agents", agentsJson,
      "--agent", agentName,
      "-p",
      ...(options.effort === undefined ? [] : ["--effort", options.effort]),
      "--strict-mcp-config",
      "--disable-slash-commands",
      "--no-session-persistence",
    ],
    { cwd: workingDirectory },
  );
  let stdout = "";
  let stderr = "";
  child.stdout.on("data", (chunk: Buffer) => (stdout += chunk.toString("utf8")));
  child.stderr.on("data", (chunk: Buffer) => (stderr += chunk.toString("utf8")));
  child.stdin.end(input);
  return new Promise((resolve, reject) => {
    child.on("error", reject);
    child.on("close", (code) => {
      if (code !== 0) {
        reject(new Error(`claude exited with status ${code}: ${stderr || stdout}`));
        return;
      }
      resolve({ output: stdout.replace(/\n$/, ""), durationMs: performance.now() - startedAt });
    });
  });
}

async function runWithConcurrency<T>(tasks: Array<() => Promise<T>>, limit: number): Promise<T[]> {
  const results: T[] = new Array(tasks.length);
  const pendingTasks = tasks.entries();
  let hasFailed = false;
  async function worker(): Promise<void> {
    for (const [index, task] of pendingTasks) {
      if (hasFailed) {
        return;
      }
      try {
        results[index] = await task();
      } catch (error) {
        hasFailed = true;
        throw error;
      }
    }
  }
  // allSettled waits for in-flight runs, so the caller never cleans up while a run still uses the working directory.
  const outcomes = await Promise.allSettled(Array.from({ length: Math.min(limit, tasks.length) }, worker));
  const failure = outcomes.find((outcome): outcome is PromiseRejectedResult => outcome.status === "rejected");
  if (failure !== undefined) {
    throw failure.reason;
  }
  return results;
}

const agentsJson = JSON.stringify({ [agentName]: await loadAgentDefinition(agentName) });
const cases = await loadCases(agentName);
const workingDirectory = await mkdtemp(path.join(tmpdir(), "claude-eval-"));

console.log(`Evaluating ${agentName}: ${cases.length} cases x ${runCount} runs, effort ${options.effort ?? "from settings"}\n`);

let failedCheckCount = 0;
try {
  const tasks = cases.flatMap((evalCase) =>
    Array.from({ length: runCount }, () => () => runAgent(agentsJson, evalCase.input, workingDirectory)),
  );
  const results = await runWithConcurrency(tasks, concurrency);

  cases.forEach((evalCase, caseIndex) => {
    const caseResults = results.slice(caseIndex * runCount, (caseIndex + 1) * runCount);
    const averageSeconds = caseResults.reduce((total, result) => total + result.durationMs, 0) / runCount / 1000;
    console.log(`${evalCase.name} (avg ${averageSeconds.toFixed(1)}s)`);
    for (const check of evalCase.checks) {
      const failingResults = caseResults.filter((result) => !check.passes(result.output, evalCase.input));
      const passCount = runCount - failingResults.length;
      const [firstFailingResult] = failingResults;
      console.log(`  ${firstFailingResult === undefined ? "✓" : "✗"} ${passCount}/${runCount} ${check.name}`);
      if (firstFailingResult !== undefined) {
        failedCheckCount++;
        console.log(`    first failing output:\n${firstFailingResult.output.replace(/^/gm, "      | ")}`);
      }
    }
    console.log();
  });
} finally {
  await rm(workingDirectory, { recursive: true });
}

if (failedCheckCount > 0) {
  console.log(`${failedCheckCount} check(s) failed at least once`);
  process.exitCode = 1;
} else {
  console.log("All checks passed on every run");
}
