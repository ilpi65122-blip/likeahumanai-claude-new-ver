# Instruction: <what is being made, in a few words>

<!-- Template for a prompt file. Copy it into the project folder as instruction.md
     and fill in every <hint>. Delete a line only if it truly does not apply.
     Made from the harness course job (harness-course-easier/instruction.md, December 2026). -->

Read this file first. You are a new Claude session. You have not seen the chat
that wrote this file. Follow CLAUDE.md for who does what.

## Task
<One or two sentences: what to make, for whom, and how it should differ from what exists now.>
Work on your own without stopping to ask.
Anything not decided here: you decide, and note it in your final message.

## Links
<Every page or file Claude must read, one per line, with a short name. Say which ones are the source for the content.>

## Can Claude open them?
<Where to open the links (for example Chrome), and whether a sign-in is needed. If it is, say that you are already signed in, or what to do if a page will not open.>

## Start from
<The earlier version to build on. Name the files in this folder AND its published link, if there is one.>
<Say what the local files contain and what is missing (for example: only the content files, no page code).>
<Anything Claude must NOT use, and why.>

## <Word from the task, e.g. "Easier"> means
<Three or four short rules that make the word concrete. Each rule should be something Claude can check on the finished work.>

## Design
<What should stay like the old version (layout, navigation).>
<What should change (colour, motion, feel).>

## Light or dark
<One of: light only / dark only / follow the computer's setting.>

## Where to work
<Usually just: "As CLAUDE.md, 6 Repo, says." Name another worktree or branch only if this job must go there. Never straight on main.>

## Output
<Where the result goes so you can look at it (for example: published as an artifact).>
<New link, or update which existing link. Paste the link if it is an update.>
<Folder and file name for the saved files.>
Claude adds a short README.md in that folder that points back to this prompt file.

## After my yes
<Which files go to GitHub (only the result, or also this prompt file and the old version).>
<How it is committed and reaches main: usually just "As CLAUDE.md, 6 Repo, says." Write more only if this job is different.>

## Done when
- <Something countable that proves nothing is missing (for example: every step from the source pages is on the page). Say what counts and what does not (optional steps, extra examples).>
- You checked the finished work yourself before showing it to me.
- I gave my yes.

## Agents
<The helpers the session starts, or "None: the session does all the work itself." Example: playground-easier/instruction.md, "Agents".>
<For each helper: what it is responsible for; where it stops (which files it may change, and that it does not publish or commit); what it returns; what must exist before it starts; what it can run alongside.>
<The order of the helpers. Which shared parts only the main session edits (for example the step list, the word list, the CSS). Two helpers never edit the same code; needing another helper's result only sets the order.>
<What happens when a helper fails (for example a page will not open), and how many check rounds there are before the work is shown to me.>
<If a helper does the check from "Done when", say that its check counts as yours, which count goes into "Result", and that it cannot judge my yes.>

## Claude decides
<Choices you are happy to leave to Claude (for example: exact colours, kind and number of animations). Claude lists what it chose in its final message.>

<!-- Leave the two headings below empty. Claude fills them in after my yes,
     so a fresh session can see from this file alone that the work is done. -->

## Result
<Claude fills this in after my yes: "Done", the link to the result, the folder with the files, and the countable proof from "Done when".>

## What was decided
<Claude fills this in after my yes: each choice from "Claude decides" and any choice made during the work, one line each, with the answer.>
