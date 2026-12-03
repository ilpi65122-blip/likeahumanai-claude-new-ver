## Harness agreement — likeahumanai-claude-new-ver

Full notes, tables and examples: see `harness-notes.md`. "I" means the project owner.

### 1 Systems

- Claude Code: I do the work here.
- GitHub: only stores the record of the work.

### 2 Current pipeline

- I get the link to the course playground page.
- The prompt file `instruction.md` in this folder says what "easier" means, how the design should look, and which link to read.
- Claude makes the artifact (the web page) from the prompt file while I do something else.
- I look at the artifact once and say yes or no.
- The finished page is saved to GitHub.

### 3 Handoff artifacts

| Artifact | Source of truth | Updated by | Used next by |
|---|---|---|---|
| Link to the playground page | `harness-course-easier/instruction.md`, "Links" (the Chrome tab is only where I open it) | Me | The page-making session |
| Prompt file | `instruction.md` at the top of the repo = the current job (none open right now). A finished job's prompt file is in its own folder, such as `harness-course-easier/instruction.md`. | Claude, I approve | The page-making session (a fresh session) |
| Prompt file template | `.claude/skills/write-prompt-file/formats/instruction-template.md` | Claude, I approve | Claude, to start the next job's prompt file with me |
| Module reader helper (reads one course page in my Chrome, changes no files) | `.claude/agents/module-reader.md` | Claude, I approve | The page-making session, when the prompt file's "Agents" names it |
| Web page | `harness-course-easier/` on GitHub `main` (the published link in `harness-course-easier/instruction.md`, "Result", is a viewing copy) | Claude | Me, to check it once and say yes or no |
| My yes or no | The commit on `main` (I say it in the chat) | I give it, Claude records it | Claude, to merge into `main` |
| Old page (kept, not changed) | Its published link in `harness-course-easier/instruction.md`, "Start from" (`old-artifact/` holds only a copy of its content) | Nobody | A session that must start from the old page |

- Sources Claude cannot always open: the course pages need my sign-in, so Claude reads them in my Chrome; old chats cannot be read by a fresh session, so decisions go into files.
- Template reuse tested once (December 2026), by redoing the harness course job; the gaps it found are fixed in the template.
- The table as it was before this pipeline: `harness-notes.md`, "3 Handoff artifacts".

### 4 Simplify

- Design wishes go into the first prompt, so there is no second round.
- I do not watch Claude work; I come back when it is finished.
- The prompt is saved in a file, so I do not explain the same things again.
- The work ends by saving the finished page to GitHub, which also records my approval.
- The old pipeline with its loop and waits: `harness-notes.md`, "2 Current pipeline".

### 5 Responsibility

- I choose the link.
- I tell Claude the design; Claude writes it into the prompt file and decides the rest.
- Claude makes the web page on its own, without stopping to ask.
- Claude checks the finished page first, then I give the final yes or no.
- Claude saves the page to GitHub right after my yes.
- My Chrome: Claude and its helpers open web pages only in new tabs and close only the tabs they opened. They never reuse or close my own tabs.

Living documents, who updates them and when:
- `instruction.md` (current job): Claude writes it with me before the page is made; Claude fills in "Result" and "What was decided" right after my yes; when the job is finished, Claude moves it into the job's folder with a "Finished job" line at the top.
- The page files: Claude, while making the page, before my yes.
- The README in the job's folder: Claude, when the page is saved.
- `.claude/skills/write-prompt-file/formats/instruction-template.md`: Claude, when a handoff or a test finds a gap; I approve before it goes to main.
- `CLAUDE.md`: Claude, when a pipeline step or an artifact's home changes; I approve.
- Never rewritten (history): commits, `harness-notes.md`, `old-artifact/`, finished prompt files.

### 6 Repo

- I work alone, with more than one Claude session at the same time.
- Each session works in its own worktree (its own folder and branch), created by the Claude desktop app.
- I try the site in the browser first; a change goes into `main` only after my yes.
- After my yes, Claude commits under the same git name and email as the earlier commits (see `git log`; git on this computer has none set) and pushes the branch straight to `main`. I then run `git pull` in my main folder.
- One task and its own files per session; two sessions never get the same file.
