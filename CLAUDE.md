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
mise run eval proofread                            # promptfoo eval of an agent (evals/proofread/promptfooconfig.yaml)
mise run eval proofread --repeat 1 --filter-pattern Ligatures   # extra flags go to promptfoo eval
mise run eval-view                                 # web viewer with the eval history
cd evals && mise exec -- pnpm typecheck            # tsc --noEmit on the provider
```

## Install is a one-way copy

`mise run install` copies files and never deletes: a file removed from the repo stays in `~/.claude` until removed by hand. Changes made directly in `~/.claude` (for example `/model` rewriting `settings.json`) are overwritten on the next install, so carry them back into the repo first.

## Evals

- Evals use promptfoo. Telemetry, update checks and sharing are disabled through `[env]` in `mise.toml`, so run promptfoo through mise (tasks, `mise exec`, or a shell with mise activated), never bare.
- `evals/claude-agent-provider.ts` is a promptfoo provider that evaluates the agent from `claude/agents/<agent>.md`, not the installed one: it parses the frontmatter and injects it with `claude --agents <json> --agent <agent>`, which overrides an installed agent of the same name. Only `description`, `model`, `tools`, `disallowedTools` and `maxTurns` are forwarded. It runs each call in an empty temp directory and reports cost and tokens from `--output-format json`.
- Agents do not set `effort` in their frontmatter: `modelSettings` in `claude/settings.json` sets a per-model effort that takes precedence over an agent's `effort`, so the frontmatter value would be ignored. Effort comes from `modelSettings` unless the provider gets `config.effort`, which passes `--effort` and wins over both. To compare variants, list several providers with different `config` and `label` in the same promptfoo config.
- The provider uses the same flags as the fish wrappers (`--strict-mcp-config --disable-slash-commands --no-session-persistence`); keep them in sync with `fish/functions/*.fish` so evals measure real usage.
- Each agent has `evals/<agent>/promptfooconfig.yaml`; `evaluateOptions.repeat` runs every case several times because model output varies. Each run is a real model call on the user's subscription.
- Build scripts of promptfoo dependencies are denied in `evals/pnpm-workspace.yaml` (`allowBuilds`); promptfoo works without them.
