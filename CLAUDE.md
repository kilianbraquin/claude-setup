# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

Source of truth for a personal Claude Code setup. `claude/` is copied into `~/.claude` (global `CLAUDE.md`, `settings.json`, `rules/`, `skills/`).

`claude/CLAUDE.md` is the user's global instruction file that gets installed, not guidance for this repo. This root `CLAUDE.md` is never installed, and neither is `.claude/`, which holds the skills that only serve this repo.

## Commands

```sh
mise run install                                   # copy claude/ into ~/.claude
mise run collect                                   # copy ~/.claude back into claude/
```

## Each copy overwrites its target

`mise run install` never deletes: a file removed from the repo stays in `~/.claude` until removed by hand. Changes made directly in `~/.claude` (for example `/model` rewriting `settings.json`) are overwritten on the next install, so collect them first.

`mise run collect` overwrites `claude/` and deletes from `claude/rules` and `claude/skills` what `~/.claude` does not have. It refuses to run while `claude/` has uncommitted changes. A file deleted from the repo comes back on the next collect unless it is also deleted from `~/.claude`. The `/collect-config` skill checks for repo changes that were never installed before it runs the task, then commits and pushes after approval.
