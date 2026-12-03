# Instruction: Harness course playground, easier version made fresh

Read this file first. You are a new Claude session. You have not seen the chat
that wrote this file. Follow CLAUDE.md for who does what.

## Task
Build one new web page (an artifact) that explains all 5 modules of the harness
course playground in an easier way for beginners, made fresh from the course
pages themselves. It replaces nothing: the earlier easier page stays as it is.
Work on your own without stopping to ask.
Anything not decided here: you decide, and note it in your final message.

## Links
The playground has no overview page of its own: its address
(https://academy.likeahuman.ai/learn/workshop/public-harness-2026-11-12/playground)
jumps straight to one module. So read these 5 module pages. Together they are
the source for all the content:
- Blueprint: https://academy.likeahuman.ai/learn/workshop/public-harness-2026-11-12/playground/harness-blueprint
- Templates: https://academy.likeahuman.ai/learn/workshop/public-harness-2026-11-12/playground/harness-templates
- Context Expansion: https://academy.likeahuman.ai/learn/workshop/public-harness-2026-11-12/playground/harness-context-expansion
- Skills: https://academy.likeahuman.ai/learn/workshop/public-harness-2026-11-12/playground/harness-skills
- Agents: https://academy.likeahuman.ai/learn/workshop/public-harness-2026-11-12/playground/harness-agents

## Can Claude open them?
Open them in my Chrome (Claude in Chrome), following the Chrome rule in
CLAUDE.md, "5 Responsibility". They need my sign-in; I am already signed in
(all 5 opened on 2 December 2026). Each page shows "Preparing your workspace…"
for a few seconds; wait, then read it. If a page shows a sign-in page or stays
empty, retry it once. If it still fails, build the other modules, publish,
and say in your final message which module is missing. Show it to me anyway;
I decide whether to retry or say yes. Nothing is committed without my yes. If Chrome cannot be reached at all, or no module page can be read,
stop and tell me. Do not publish a page without course content.

## Start from
Nothing for the content. Write every text fresh from the 5 course pages.
Do not copy text or step content from `harness-course-easier/`, `old-artifact/`
or `harness-course-easy.html`.
For the look only, you may reuse the style and layout code (CSS, colours,
fonts, the Back / Next and step-list parts) of `harness-course-easier/index.html`.
Do not reuse the files in `harness-course-easier/modules/`: they hold the old content.

## Easier means
- Simpler explanations: short sentences, everyday words.
- More explicit: say exactly what to do, where to type, and what you should see.
- Every new word is explained for a beginner, in one short sentence.

## Design
- Same look as `harness-course-easier/` (published at https://claude.ai/artifact/ShuDWrdfHF9ETHXyijeV6T):
  one step at a time, Back / Next, the step list on the side.
  Keep its other parts too: the five-colour module path on top, the word list,
  and ticking steps as done with a progress bar.
- The page is in English, like the course.
- Colourful: one colour per module, the same as the earlier page
  (Blueprint blue, Templates orange, Context Expansion teal, Skills purple, Agents pink).
- With animations. They stop when the computer is set to reduce motion.

## Light or dark
Light only.

## Where to work
As CLAUDE.md, "6 Repo", says. If this session starts in the main folder
instead of a worktree, make a worktree for it first; never work on main itself.
This file is the open job; follow it where CLAUDE.md's general notes
(for example "none open right now") are older than this job.

## Output
- Publish the page with the Artifact tool as a new artifact (a new link) so I
  can open it in Chrome. Keep it private to me (the default); I share it myself.
  Do not update the link of the earlier page.
  It may be one HTML file, or index.html with supporting files.
- Save the page files in a new folder `playground-easier/` at the top of the repo.
Claude adds a short README.md in that folder that points back to this prompt file
at its final place, `playground-easier/instruction.md` (see "After my yes").

## After my yes
In one commit:
- Fill in "Result" and "What was decided" below, add a "Finished job" line at
  the top, and move this file into `playground-easier/`
  (CLAUDE.md, "5 Responsibility", "Living documents").
- The `playground-easier/` folder (page files, README.md, this file) goes to GitHub.
- Committed and pushed to main as CLAUDE.md, "6 Repo", says. If the push fails
  because main moved, `git fetch origin`, merge `origin/main` into the branch and
  push once more. On a merge conflict or a second failure, stop and tell me.

## Done when
- All 5 modules, and every step of each module, are on the page. A step is a
  part headed like "Blueprint · Step 1" on the course page (the "Steps of this module"
  list shows the same steps; if they differ, the headings count and you say so).
  Count the steps per module and in total, and put
  the counts in your final message (and later under "Result"). Extra tips and
  example prompts may be shortened; the steps and their CHECK items may not be left out.
- You checked the finished work yourself before showing it to me: in the
  built-in browser pane, open the published link and check every module and step
  is there, Back / Next and the step list work, nothing breaks at phone width,
  and animations stop with reduced motion. If the pane cannot open the
  published link, check the local files in the pane instead and say so.
- I gave my yes.

## Agents
You (the main session) start three kinds of helper. Each helper does only its
own part and stops there. Only you edit the shared parts of the page: the step
list, Back / Next, the progress bar, the word list and the CSS.
Because of the module writers, the content is split into one file per module
(for example `playground-easier/modules/blueprint.js`). So of the two choices in
"Output", the page is `index.html` with supporting files; the rest of the split
is still yours to decide.

Order: first the 5 readers. Then you build the page frame, with a fixed format for
one module's steps. Then the module writers: each one starts as soon as its
own module's notes are ready. Then you join the parts and publish. Then the checker.

If no reader could read its page, stop and tell me ("Can Claude open them?").
A module whose page could not be read gets no writer and no file; the page goes
on without it, and you say which module is missing.

### 1. Module reader (5 helpers, one per module)
Start each module reader as the `module-reader` subagent
(`.claude/agents/module-reader.md`). Write each reader's prompt from
`.claude/skills/write-prompt-file/prompts/module-reader-prompt.md`: fill in its
blanks for that module and keep its fixed instructions as they are.
- **Responsible for:** reading one course module page (see "Links") and writing
  down what is on it.
- **Stops at:** that one page. It writes no page text and changes no files.
  It opens its own new tab in my Chrome and closes only that tab
  (CLAUDE.md, "5 Responsibility"). If the page does not load, it retries once,
  then reports (see "Can Claude open them?").
- **Returns:** every step ("Blueprint · Step 1", …) with what to do, what you
  should see and its CHECK items; the number of steps; new words; where the
  step headings and the "Steps of this module" list differ. If it failed: what
  it saw (sign-in page, empty page).
- **Must exist before it starts:** the links in this file; I am signed in to Chrome.
- **Can run alongside:** the other 4 readers (each has its own page and tab, and no files).

### 2. Module writer (one helper per module)
- **Responsible for:** writing the easier text for one module ("Easier means"),
  from that module's notes.
- **Stops at:** its own module file. It does not touch `index.html`, the CSS,
  the step list, Back / Next, the progress bar, the word list or other modules.
  It does not publish or commit.
- **Returns:** its module file, plus a short report: steps written, new words
  with a one-sentence meaning each (you add them to the word list), and what it
  shortened.
- **Must exist before it starts:** that module's notes from its reader; the page
  frame with the fixed format for one module's steps.
- **Can run alongside:** the other module writers (each has its own file and
  none touches shared code). Not alongside a change to the page frame or the format.

### 3. Checker (one helper)
- **Responsible for:** the check in "Done when" (all of it except my yes), on the
  published link in the built-in browser pane. If the pane cannot open the link,
  it checks the local files in the pane instead and says so. It did not build
  the page. Its check is the check "Done when" asks of you: you read its report
  and pass its results on to me.
- **Stops at:** its report. It fixes nothing, publishes nothing and commits
  nothing. It puts the browser pane back to its normal size when done.
- **Returns:** yes or no for each "Done when" check, the step count it found per
  module, and each problem with the module and step where it appears. A module
  whose page could not be read is listed as missing, not as a failed check.
  The step counts in your final message and under "Result" are the checker's
  counts; where a reader counted differently, say so.
- **Must exist before it starts:** the published link and the page files in
  `playground-easier/`.
- **Can run alongside:** nothing that changes the page. You fix what it found,
  publish again, and run the checker once more before showing me. If that
  second check still finds problems, show me the page anyway and list them.

## Claude decides
- The exact colours per module.
- The kind and number of animations.
- How the step list and Back / Next look in detail.
- How the page files are split, apart from one content file per module ("Agents").
Claude lists what it chose in its final message.

## Result

## What was decided
