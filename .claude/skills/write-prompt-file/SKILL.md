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

## Steps
Each step says what it reads, what it does, what it leaves behind, and what decides the next action.
**Stop and ask me** marks the points where Claude waits for me.

### 1. Check the start
- **Reads:** "Starting conditions" above; GitHub `main`.
- **Does:** `git fetch origin`, then `git ls-tree --name-only origin/main instruction.md`.
  If this branch is behind, `git merge --ff-only origin/main`.
- **Leaves:** the branch up to date with `main`. No files changed.
- **Next:**
  - `instruction.md` is on `main`: a job is open. **Stop and ask me.** Tell me its title (first line).
    Claude does not start a second job ("Task lifecycle"); I decide whether to finish that job first.
  - `instruction.md` is only in this worktree: it is my draft. Go to step 4 and continue it.
  - Neither: go to step 2.

### 2. Ask me for what is missing
- **Reads:** the headings and `<hints>` in `.claude/skills/write-prompt-file/formats/instruction-template.md`;
  what I already said in this chat.
- **Does:** for each heading I have not answered, **stop and ask me** one question.
  Show me the heading, its hint, and the answer the last job gave
  (`harness-course-easier/instruction.md`) if it has that heading.
  Headings under "Claude decides" are not asked; Claude decides them.
  "Where to work" and the commit line of "After my yes" are not asked either: Claude fills them
  by pointing to CLAUDE.md, "6 Repo", as the template's hints say. I see them in step 6.
- **Leaves:** my answers, in the chat.
- **Next:** all headings answered or left to Claude: step 3.

### 3. Check the links open
- **Reads:** the links and names I gave in step 2; what I said about signing in.
- **Worker and prompt:** one `module-reader` subagent per link (`.claude/agents/module-reader.md`).
  Write each one's prompt from `.claude/skills/write-prompt-file/prompts/module-reader-prompt.md`:
  keep "Fixed instructions" as they are, and fill "Dynamic context" from my step 2 answers
  (the link, its name, the step label if I gave one, my sign-in). `instruction.md` does not
  exist yet, so where a blank points to it, use my answer instead. A blank my answers do
  not cover: write "Not known", never a guess.
- **Before launch:** all of these are true, or **stop and ask me**:
  every link has a name; I said I am signed in; the subagent file and the prompt template exist;
  Chrome answers (Claude loads the Chrome tools and lists the open tabs once, touching none).
  Claude keeps that tab list to compare with after.
- **Runs in parallel:** the readers, one per link. Nothing else runs while they read.
- **Collects and checks:** each reader returns the three headings in the template's
  "What you return". For each report Claude checks: all three headings are there;
  the module heading the reader saw on the page matches the link's name (the browser
  tab title may be the same on every page, so it does not count); the step count is above 0 and the step
  headings agree with the page's own list, or the difference is written down;
  "Blockers" is "None". Then Claude lists the open tabs again and runs `git status --short`.
- **Cleans up:** a tab that is new since the first list and shows a reader's link was left by a
  reader: Claude closes it. Chrome may also open one empty "New Tab" in Claude's own tab
  group when the first reader starts; when all readers are done, Claude closes that tab
  too, only if it is in Claude's tab group. Any other tab is mine: Claude does not touch it.
  `git status --short` must be the same as before the step; readers change no files.
- **Leaves:** for each link: read, or what went wrong; the reports themselves, in the chat,
  for step 4 (for example the step label and the step count). Nothing in the repo changes.
- **Git:** none in this step. Only the main session does Git, in step 7.
- **Next:**
  - All read and all checks pass: step 4.
  - A report is missing a heading or does not match its link: start that reader again once,
    alone, with the same prompt. Still wrong: treat it as a link that did not open.
  - A reader says context was missing (for example "Not known" mattered): **stop and ask me**
    that question, then start that reader again.
  - A link did not open (a blocker after the reader's own retry): start that reader again once,
    alone, because a tab in the background may not load. Still blocked: **stop and ask me.**
    Tell me the link and what the reader saw (sign-in page, error, empty page).
    I decide: sign in and retry, or give another link ("Failure and recovery").
  - Chrome does not answer before launch, or no link can be read: **stop and tell me.**

### 4. Fill in the file
- **Reads:** the template (path above); my answers; the link results from step 3.
- **Does:** copies the template to `instruction.md` at the top of the repo (or opens my draft)
  and replaces every `<hint>` and the `<!-- -->` note at the top.
  "Result" and "What was decided" keep their headings and stay empty.
- **Leaves:** `instruction.md`, not committed.
- **Next:** step 5.

### 5. Check the file
- **Reads:** `instruction.md`; `git status --short`.
- **Does:** the checks in "Checks and decisions":
  `grep -n "<" instruction.md` finds nothing, and `git status --short` shows only `instruction.md`.
  Then starts the test helper ("Agents") with `instruction.md` as its only starting file.
- **Leaves:** the check results and the helper's list of questions.
- **Next:**
  - A file check fails: fix it, run step 5 again.
  - The helper asks something my answers already cover: fix the file, run step 5 again.
  - The helper asks something only I can answer: **stop and ask me** that question, then step 4.
  - No problems: step 6.

### 6. Show me
- **Reads:** `instruction.md`; the step 5 results.
- **Does:** **stop and ask me** for yes or no. Show me: the link to `instruction.md`,
  what Claude chose itself (under "Claude decides"), and the check results with what
  each does not prove ("Checks and decisions").
- **Leaves:** my yes or no, in the chat.
- **Next:** no: change what I said, then step 5. Yes: step 7.

### 7. Save
- **Reads:** my yes; CLAUDE.md, "6 Repo".
- **Does:** commits only `instruction.md`, under the name and email from `git log -1 --format="%an %ae"`
  (`git -c user.name=... -c user.email=... commit`), then `git push origin HEAD:main`.
- **Leaves:** `instruction.md` on GitHub `main`; the job is open.
- **Next:**
  - Push failed: `git fetch origin`, `git merge --ff-only origin/main`, push once more.
    Fails again: **stop and tell me** why. The file stays in the worktree ("Failure and recovery").
  - Pushed: tell me to run `git pull` in my main folder, then to start a fresh session
    for "make the page" with `@instruction.md`. The skill ends here.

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
- Module readers, in step 3: one `module-reader` subagent per link, started and checked
  as step 3 says. Each reads one page in its own new tab and changes no files.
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
| Each module reader's report passes the step 3 checks | The links open today, with my sign-in, and each page shows the steps a reader counted | That they are the pages I meant, or that the reader copied every step correctly |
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
- **The session ends during step 3:** the readers stop too. They changed no files, so
  there is nothing to undo in the repo. Step 3 runs again from the start. The first tab
  list is lost, so Claude cannot prove which tabs its readers left: it names the open tabs
  that show a course link, and I close the ones I do not want.
