---
name: pr-description
description: Generate a PR title and description from the current branch's changes. Use when the user asks to write/draft a PR description, summarize a branch's changes for a pull request, or prep a PR body before opening one on GitHub.
---

# PR Description
Draft a clear, reviewer-friendly pull request title and body from the changes on the current branch.

# When writing a PR description:
1. Run `git diff main...HEAD` to see all changes on this branch
2. Write a description following this format:

## What
One sentence explaining what this PR does.

## Why
Brief context on why this change is needed.

## Changes
- Bullet points summarizing the key changes made in this PR.
- Group related changes together for clarity.
- mention any files deleted, renamed, or moved.