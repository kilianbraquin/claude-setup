# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

Source of truth for a personal Claude Code setup. `claude/` is copied into `~/.claude` (global `CLAUDE.md`, `settings.json`, `skills/`).

`claude/CLAUDE.md` is the user's global instruction file that gets installed, not guidance for this repo. This root `CLAUDE.md` is never installed.

## Commands

```sh
mise run install                                   # copy claude/ into ~/.claude
```

## Install is a one-way copy

`mise run install` copies files and never deletes: a file removed from the repo stays in `~/.claude` until removed by hand. Changes made directly in `~/.claude` (for example `/model` rewriting `settings.json`) are overwritten on the next install, so carry them back into the repo first.
