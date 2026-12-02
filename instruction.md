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

## Claude decides
- The exact colours per module.
- The kind and number of animations.
- How the step list and Back / Next look in detail.
- How the page files are split (one file or one file per module).
Claude lists what it chose in its final message.

## Result

## What was decided
