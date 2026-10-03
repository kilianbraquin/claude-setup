---
name: review
description: Run a code review with the code-reviewer subagent on a commit, branch, PR, ref range, file path, or the current changes.
context: fork
agent: code-reviewer
disable-model-invocation: true
---

Review target: $ARGUMENTS

If the target above is empty, review the uncommitted changes plus the commits the current branch has ahead of its base. Otherwise resolve the target exactly as described in your instructions (commit reference, PR number, ref range, branch or path), then review it and report the findings.
