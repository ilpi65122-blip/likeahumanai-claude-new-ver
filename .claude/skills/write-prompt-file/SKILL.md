---
name: write-prompt-file
description: Phase 2 of my pipeline. Write the prompt file instruction.md for the next job with me, from .claude/skills/write-prompt-file/formats/instruction-template.md, then push it to main after my yes. Use when I start a new job, such as making another course page easier.
---

# Write the prompt file

Skeleton: purpose, starting conditions and intended result are set.
The detailed steps are not written yet.

## Purpose
Turn my link and my wishes for the next job into one complete prompt file,
so a fresh session can make the page without stopping to ask
(CLAUDE.md, "2 Current pipeline" and "4 Simplify").

## Starting conditions
Check all of these before starting. If one is missing, say which and stop.
- No job is open: there is no `instruction.md` at the top of the repo.
  If there is one, a job is already open: stop and tell me.
- I have given the link (or links) to the course page. I choose them (CLAUDE.md, "5 Responsibility").
- I have said my design wishes and what my key word means (for example "easier").
- The template `.claude/skills/write-prompt-file/formats/instruction-template.md` exists.
- If the job builds on an earlier version: I have named its files and its published link.

## Intended result
- One new file: `instruction.md` at the top of the repo, copied from the template,
  with every `<hint>` filled in.
- "Result" and "What was decided" stay empty. Claude fills them in at the end of the job.
- Nothing else in the repo changes.

## Artifacts and templates
Open each template from its one home. Do not copy its text into this file.

| Artifact this phase makes | Template (its one home) | Where the finished artifact is saved |
|---|---|---|
| The prompt file | `.claude/skills/write-prompt-file/formats/instruction-template.md` | `instruction.md` at the top of the repo; after my yes, also on GitHub `main` |
| The record of my yes on the prompt file | No template (a git commit) | The commit on GitHub `main` |

## Must still be true at the end
- The template, finished prompt files (such as `harness-course-easier/instruction.md`)
  and history files (`harness-notes.md`, `old-artifact/`) are unchanged.
- Every decision is in the file, not only in the chat.
- The page is not started. That is the next phase.

## Where it stops
1. Claude shows me the filled-in `instruction.md`.
2. I say yes or no. On no, Claude changes the file and shows it again.
3. After my yes, Claude commits and pushes it to `main` (CLAUDE.md, "6 Repo")
   and tells me to run `git pull` in my main folder.
4. Claude tells me to start a fresh session for the next phase, "make the page",
   starting from `instruction.md`. The skill ends here.

## Steps
<Not written yet.>
