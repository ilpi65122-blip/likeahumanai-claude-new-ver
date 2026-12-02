---
name: write-prompt-file
description: Phase 2 of my pipeline. Write the prompt file instruction.md for the next job with me, from .claude/skills/write-prompt-file/formats/instruction-template.md, then push it to main after my yes. Use when I start a new job, such as making another course page easier.
---

# Write the prompt file

Purpose, starting conditions, intended result, steps and decisions are set.

## Purpose
Turn my link and my wishes for the next job into one complete prompt file,
so a fresh session can make the page without stopping to ask
(CLAUDE.md, "2 Current pipeline" and "4 Simplify").

## Starting conditions
Check all of these before starting. If one is missing, say which and stop.
- No job is open: there is no `instruction.md` at the top of the repo.
  If there is one, a job is already open: stop and tell me.
  Exception: if `instruction.md` exists only in this worktree and is not on GitHub `main`,
  it is my unfinished draft. Continue from it (see "Failure and recovery").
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
1. **Check the start.** Check the "Starting conditions" above. Fetch GitHub `main`;
   if this branch is behind, bring it up to date before writing anything.
2. **Ask me for what is missing.** Go through the headings of the template
   (path in "Artifacts and templates") and ask only for what I have not said yet,
   one question per gap.
3. **Check the links open.** Open each link in my Chrome, in a new tab
   (never close or reuse my own tabs). Write the result under "Can Claude open them?".
4. **Fill in the file.** Copy the template to `instruction.md` at the top of the repo and
   replace every `<hint>`. Leave "Result" and "What was decided" empty.
5. **Check the file.** Run the checks in "Checks and decisions". Then run the test helper
   (see "Agents") and fix every question it lists.
6. **Show me.** I say yes or no. On no, change the file and show it again.
7. **Save.** Do "Where it stops", steps 3 and 4.

## Decisions for this phase

### Artifact lifecycle
- The draft is `instruction.md` itself, at the top of the repo in this session's worktree.
  Claude changes it there until my yes. No separate draft file.
- After my yes it is on `main` and the job is open. What happens to it at the end of the job:
  CLAUDE.md, "5 Responsibility", "Living documents".

### Branch and Git lifecycle
- Work on this session's worktree branch (CLAUDE.md, "6 Repo").
- Bring the branch up to date with GitHub `main` at the start (step 1).
- Commit and push as CLAUDE.md, "6 Repo", says.
- After the push, Claude does nothing with the worktree or branch; the desktop app archives them.
  The next phase gets its own new worktree.

### Task lifecycle
- One job at a time. A job is open from when `instruction.md` reaches `main`
  until it is moved into its job folder. Do not start a second one.

### Agents
- One test helper, in step 5, after the file checks and before I see the file.
- It starts with no memory, reads only `instruction.md` and the files it links to,
  and lists every question it would have to ask before making the page.
- It only reads files. It does not use the browser and does not touch my Chrome tabs.
- It stops after its report. Claude fixes the gaps it found.

### Checks and decisions
| Check | What it proves | What it does not prove |
|---|---|---|
| No `<hint>` left in `instruction.md` | Every heading is filled in | That the answers are right |
| Only `instruction.md` changed (`git status`) | Nothing else in the repo was touched | — |
| Each link opened in my Chrome (step 3) | The links open today, with my sign-in | That they are the pages I meant |
| The test helper has no questions | A Claude with no memory can start the next phase without asking | That the design is what I want |
| My yes | The file says what I want | — |

- I choose the links and give the yes. Claude decides the rest and lists its choices
  in its message (CLAUDE.md, "5 Responsibility").

### Failure and recovery
- **A link will not open:** tell me which one and ask me to sign in or give another link.
  Note the result under "Can Claude open them?" and go on.
- **The push to main fails:** bring the branch up to date with `main` and push once more.
  If it fails again, stop and say why. The file stays safe in the worktree.
- **The session ends before my yes:** the draft stays in that session's worktree.
  I reopen the same session and run `/write-prompt-file` again; it continues from the draft.
