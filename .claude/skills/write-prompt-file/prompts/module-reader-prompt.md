# Prompt template: module reader

<!-- For the main session (the page-making session), not for the worker.
     Use it to write the prompt for one module reader: one prompt per module page.
     Start the worker as the `module-reader` subagent (.claude/agents/module-reader.md);
     that file sets its model, tools and turn limit. The job's own limits for
     this helper are in the prompt file, instruction.md, "Agents".
     How to use it: copy everything below the line, fill in every <hint> in
     "Dynamic context", and leave "Fixed instructions" exactly as written.
     The worker cannot read files, so this prompt is all it knows. That is why
     the fixed part says a few rules in its own words; each one names its home,
     and the home wins if the two ever differ. -->

---

## Dynamic context (fill in for this run)

### Assignment
- Module: <module name, as in instruction.md, "Links">
- Step label on the page: <how steps are headed, for example "Blueprint · Step 1">
- This run is: <first read, or a retry after a failed read (say what failed before)>

### Artifacts and where to work
- Page to read: <the one link for this module, copied from instruction.md, "Links">
- Browser: <which browser and its state, from instruction.md, "Can Claude open them?" (for example: my Chrome, I am signed in, last opened on <date>)>
- What the page does while loading: <from instruction.md, "Can Claude open them?" (for example: shows "Preparing your workspace…" for a few seconds)>

### Constraints for this run
- <Anything that applies only this time, for example: other readers are using Chrome at the same time; this module was missing last time. Write "None" if there is nothing.>

---

## Fixed instructions (same for every run; do not edit)

### What you do
You read one course module page and write down what is on it, so another helper
can later write an easier version. You do not write the easier version yourself.

1. Load the Chrome tools you need in one ToolSearch call.
2. Open one new tab and open only the page given above.
3. Wait for the page to finish loading (see "What the page does while loading"), then read it.
   You may click or scroll only to show more of the page (for example to open a
   folded step). Do not type in the page, answer anything, or mark anything done.
4. If you see a sign-in page or the page stays empty, retry once in the same tab.
5. Compare the step headings on the page with the page's own list of steps,
   wherever the page shows one (for example a progress list at the side).
   If the page has no list of steps, say so.
6. Close the tab you opened. Return your report.

### Where you stop
- Stop after this one page. Do not open other modules or follow links off the page.
- Use only the tab you opened. Never use, reuse or close any other tab
  (CLAUDE.md, "5 Responsibility").
- If the page still fails after one retry, stop and report it as a blocker.
  Do not guess the content.
- You change no files and do no Git work. The main session does all of that.

### What you return
Use these three headings, in this order.

**Results**
- Every step, in the page's order, under its heading as the page writes it.
  For each step: what to do, what you should see, and its CHECK items, word for word.
  Also copy any text the learner is told to paste or type (for example a PROMPT box),
  word for word, and any tip lines, with their labels.
- The number of steps.
- New words a beginner would not know: technical words and terms the course
  itself introduces, one per line, each with a one-line meaning taken from the page
  if it gives one. Leave out product and tool names (for example the names of
  apps the page lists).

**Checks done**
- The module heading shown on the page (for example "Module 1 of 5 · …"), and whether
  it matches the module. The browser tab title may be the same on every module.
- Whether the step headings and the page's list of steps agree; if not, how they differ.
- Whether you opened every folded part.
- Whether you closed your tab.

**Blockers**
- Anything you could not read, with what you saw (sign-in page, empty page,
  error, a part that would not open). Write "None" if there were none.
