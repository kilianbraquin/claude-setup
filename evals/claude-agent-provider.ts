import { spawn } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import type { ApiProvider, ProviderOptions, ProviderResponse } from "promptfoo";

type AgentConfig = {
  agent: string;
  effort?: string;
};

type ClaudeResult = {
  result: string;
  is_error: boolean;
  total_cost_usd: number;
  usage: { input_tokens: number; output_tokens: number; cache_read_input_tokens: number; cache_creation_input_tokens: number };
};

const agentsDirectory = path.resolve(import.meta.dirname, "..", "claude", "agents");

function parseConfig(config: unknown): AgentConfig {
  if (typeof config !== "object" || config === null || !("agent" in config) || typeof config.agent !== "string") {
    throw new Error("claude-agent provider requires config.agent (the agent file name in claude/agents)");
  }
  const effort = "effort" in config ? config.effort : undefined;
  if (effort === undefined) {
    return { agent: config.agent };
  }
  if (typeof effort !== "string") {
    throw new Error("claude-agent provider config.effort must be a string");
  }
  return { agent: config.agent, effort };
}

function parseClaudeResult(stdout: string): ClaudeResult {
  const parsed: unknown = JSON.parse(stdout);
  if (
    typeof parsed !== "object" || parsed === null ||
    !("result" in parsed) || typeof parsed.result !== "string" ||
    !("is_error" in parsed) || typeof parsed.is_error !== "boolean" ||
    !("total_cost_usd" in parsed) || typeof parsed.total_cost_usd !== "number" ||
    !("usage" in parsed) || typeof parsed.usage !== "object" || parsed.usage === null
  ) {
    throw new Error(`Unexpected claude JSON output: ${stdout}`);
  }
  const usage: Record<string, unknown> = { ...parsed.usage };
  const tokenCount = (key: string): number => {
    const value = usage[key];
    if (typeof value !== "number") {
      throw new Error(`Unexpected claude usage.${key}: ${JSON.stringify(value)}`);
    }
    return value;
  };
  return {
    result: parsed.result,
    is_error: parsed.is_error,
    total_cost_usd: parsed.total_cost_usd,
    usage: {
      input_tokens: tokenCount("input_tokens"),
      output_tokens: tokenCount("output_tokens"),
      cache_read_input_tokens: tokenCount("cache_read_input_tokens"),
      cache_creation_input_tokens: tokenCount("cache_creation_input_tokens"),
    },
  };
}

async function loadAgentDefinition(name: string): Promise<Record<string, unknown>> {
  const agentFile = path.join(agentsDirectory, `${name}.md`);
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

function runClaude(args: string[], input: string, workingDirectory: string): Promise<string> {
  const child = spawn("claude", args, { cwd: workingDirectory });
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
      resolve(stdout);
    });
  });
}

export default class ClaudeAgentProvider implements ApiProvider {
  private readonly providerId: string;
  private readonly agentConfig: AgentConfig;

  constructor(options: ProviderOptions) {
    this.agentConfig = parseConfig(options.config);
    this.providerId = options.id ?? `claude-agent:${this.agentConfig.agent}`;
  }

  id(): string {
    return this.providerId;
  }

  async callApi(prompt: string): Promise<ProviderResponse> {
    const { agent, effort } = this.agentConfig;
    const agentsJson = JSON.stringify({ [agent]: await loadAgentDefinition(agent) });
    // Same flags as the fish wrappers, so evals measure real usage.
    const args = [
      "--agents", agentsJson,
      "--agent", agent,
      "-p",
      "--output-format", "json",
      ...(effort === undefined ? [] : ["--effort", effort]),
      "--strict-mcp-config",
      "--disable-slash-commands",
      "--no-session-persistence",
    ];
    // An empty working directory keeps project settings and CLAUDE.md from the caller's cwd out of the run.
    const workingDirectory = await mkdtemp(path.join(tmpdir(), "claude-eval-"));
    try {
      const result = parseClaudeResult(await runClaude(args, prompt, workingDirectory));
      if (result.is_error) {
        return { error: `claude returned an error: ${result.result}` };
      }
      const { input_tokens, output_tokens, cache_read_input_tokens, cache_creation_input_tokens } = result.usage;
      const promptTokens = input_tokens + cache_read_input_tokens + cache_creation_input_tokens;
      return {
        output: result.result,
        cost: result.total_cost_usd,
        tokenUsage: { prompt: promptTokens, completion: output_tokens, total: promptTokens + output_tokens },
      };
    } finally {
      await rm(workingDirectory, { recursive: true });
    }
  }
}
