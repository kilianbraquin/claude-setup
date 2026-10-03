# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

Source of truth for a personal Claude Code setup. Each top-level directory mirrors an install target:

- `claude/` is copied into `~/.claude` (global `CLAUDE.md`, `settings.json`, `agents/`, `skills/`).
- `fish/` is copied into `~/.config/fish` (shell functions that wrap agents, such as `proofread`).

`claude/CLAUDE.md` is the user's global instruction file that gets installed, not guidance for this repo. This root `CLAUDE.md` is never installed.

## Commands

```sh
mise run install                                   # copy claude/ and fish/ into $HOME
mise run eval proofread                            # run every eval case of an agent (3 runs each)
mise run eval proofread --case ligatures-are-expanded --runs 1
mise run eval proofread --effort low               # compare effort levels
cd evals && mise exec -- pnpm typecheck            # tsc --noEmit on the eval runner
```

## Install is a one-way copy

`mise run install` copies files and never deletes: a file removed from the repo stays in `~/.claude` until removed by hand. Changes made directly in `~/.claude` (for example `/model` rewriting `settings.json`) are overwritten on the next install, so carry them back into the repo first.

## Evals

- `evals/run.ts` evaluates the agent from `claude/agents/<agent>.md`, not the installed one: it parses the frontmatter and injects it with `claude --agents <json> --agent <agent>`, which overrides an installed agent of the same name. Only `description`, `model`, `tools`, `disallowedTools` and `maxTurns` are forwarded.
- Agents do not set `effort` in their frontmatter: `modelSettings` in `claude/settings.json` sets a per-model effort that takes precedence over an agent's `effort`, so the frontmatter value would be ignored. Effort comes from `modelSettings` unless `--effort` is passed, which wins over both.
- The runner uses the same flags as the fish wrappers (`--strict-mcp-config --disable-slash-commands --no-session-persistence`); keep them in sync with `fish/functions/*.fish` so evals measure real usage.
- Cases live in `evals/<agent>/cases.ts` and export `cases: EvalCase[]`. Checks are deterministic helpers from `evals/checks.ts`; every case runs several times because model output varies, and the report gives a pass rate per check. Each run is a real Sonnet call on the user's subscription.
- Node 26 runs the `.ts` files directly (type stripping): imports use `.ts` extensions and only erasable TypeScript syntax is allowed (no enums, no parameter properties).
