---
name: simplify
description: Simplify recently changed code with the simplifier subagent (Sonnet, high effort), preserving behaviour and applying edits directly, on given files or the current changes.
context: fork
agent: simplifier
disable-model-invocation: true
---

Simplification scope: $ARGUMENTS

If the scope above is empty, simplify the files touched by the uncommitted changes plus the commits the current branch has ahead of its base. Otherwise resolve the scope exactly as described in your instructions (file or directory paths, or a focus phrase such as `focus on performance`), then analyse, apply the edits and report.
