/* Extra examples for every step: a sample chat, and answers from two other kinds of project. */
var EXTRA = {};
function CH(lines) {
  return X("How the chat might go (Claude's exact words will differ)", "<div class='chat'>" + lines.map(function (l) {
    return "<p class='" + (l[0] === "You" ? "u" : "c") + "'><b>" + l[0] + ":</b> " + l[1] + "</p>";
  }).join("") + "</div>");
}
function M(team, report) {
  return X("More example answers from other projects", "<p><b>A team of three building a phone app:</b></p>" + team + "<p><b>One person with a weekly sales report script:</b></p>" + report);
}

/* ---------- Blueprint ---------- */
EXTRA["setup"] = [
  CH([["You", "Which folder are you working in? Is it a Git repo? ..."], ["Claude", "I am working in <code>D:\\Projects\\my-site</code>. It is not a Git repo yet. That means there is no saved history of your files. Shall I turn it into one?"], ["You", "yes"], ["Claude", "Done. The folder is now a Git repo."]]),
  M(`<p>The folder was downloaded from GitHub, so Claude answers: it is already a Git repo. Nothing to set up.</p>`, `<p>The folder holds one script and a few spreadsheets. Claude says it is not a repo and offers to set one up. Answer yes.</p>`) ];
EXTRA["start-with-your-project"] = [
  CH([["You", "Here is something I worked on recently: I added a contact form to my site. It mostly works but the thank-you text is missing."], ["Claude", "To continue this tomorrow I would need to know: 1. Which file holds the form? 2. Where do the messages go? 3. What should the thank-you text say? 4. How do you test it? 5. Who decides it is finished?"]]),
  M(`<p>Work described: we added login to the app. Gaps Claude lists: which login method was chosen and why, where the design is, who tests it, what is still open.</p>`, `<p>Work described: I changed the report to show monthly totals. Gaps Claude lists: where the data file is, which columns are used, who receives the report, how the numbers were checked.</p>`) ];
EXTRA["list-your-systems"] = [
  CH([["Claude", "Where do you write or change the code for this project?"], ["You", "In Claude Code."], ["Claude", "Where is the code stored so it is not lost?"], ["You", "On GitHub."], ["Claude", "Where do you keep notes about what to build next?"], ["You", "In my phone's notes app. done"], ["Claude", "Here is your list as a table. Shall I save it under 1 Systems in harness-notes.md?"]]),
  M(`<ul><li>Claude Code: writing code (work)</li><li>Figma: designing screens (work, and the record of the designs)</li><li>GitHub: code and its history (record)</li><li>Linear: the list of tasks (record)</li><li>Slack: talking. Decisions made here get lost.</li></ul>`, `<ul><li>Excel: the sales data (work and record)</li><li>Claude Code: changing the script (work)</li><li>Google Drive: finished reports (record)</li><li>Email: receiving requests and sending the report</li></ul>`) ];
EXTRA["map-your-current-pipeline"] = [
  CH([["Claude", "Which recent piece of work shall we use?"], ["You", "The contact form."], ["Claude", "What started it?"], ["You", "I just had the idea one evening."], ["Claude", "What did you do next?"], ["You", "I told Claude what I wanted and it built it. I tested, it was wrong, I explained again. Three times."], ["Claude", "So testing sent you back to building three times. Did the work ever sit and wait?"], ["You", "Yes, two days before I put it online. done"]]),
  M(`<ol><li>Idea comes up in the weekly meeting</li><li>Someone writes a ticket in Linear</li><li>Designer makes the screen in Figma. <b>Waits</b> about a week.</li><li>Developer builds it with Claude</li><li>Teammate reviews. <b>Loops back</b> to 4 when changes are needed.</li><li>Release to the app store</li></ol>`, `<ol><li>Manager asks for a change by email</li><li>I download the newest data</li><li>I run the script</li><li>I fix wrong numbers by hand. <b>Loops back</b> to 3.</li><li>I email the PDF</li></ol>`) ];
EXTRA["find-your-handoff-artifacts"] = [
  CH([["Claude", "After the Idea stage, what is passed on to the next stage?"], ["You", "Nothing really. I just know what I want."], ["Claude", "So that handoff lives only in your head. After you describe it to Claude, what is passed on?"], ["You", "The chat message."], ["Claude", "And where is that kept after the session ends?"], ["You", "Nowhere."]]),
  M(`<ul><li>Meeting → a ticket, in Linear</li><li>Design → a Figma file. The link is in the ticket.</li><li>Build → a pull request, on GitHub</li><li>Review → comments on the pull request</li><li>Informal: why we chose this design was only said in a call</li></ul>`, `<ul><li>Request → an email in my inbox</li><li>Data → a spreadsheet, in Downloads and also on Drive. Drive is the one to trust.</li><li>Manual fixes → only in my head</li><li>Result → a PDF on Drive</li></ul>`) ];
EXTRA["simplify-your-pipeline"] = [
  CH([["Claude", "Which part made you explain the same thing more than once?"], ["You", "Telling Claude what I wanted, three times."], ["Claude", "Suggestion: write the idea once in a short brief file, and have every session read it. You would still need to test in the browser. Do you want that?"], ["You", "yes"], ["Claude", "Next suggestion: keep your test results in the brief so they survive the session. Do you want that?"], ["You", "yes. done"]]),
  M(`<ul><li>Combine: write the ticket during the meeting, using a ticket template</li><li>Keep: the review by a teammate</li><li>New artifact: a short decision note when a design choice is made</li></ul>`, `<ul><li>Remove: fixing numbers by hand. Write the fixes as rules in <code>fix-rules.md</code> so the script applies them.</li><li>Keep: my final look at the totals before sending</li><li>Changed artifact: the request email becomes a line in a change list</li></ul>`) ];
EXTRA["assign-responsibility"] = [
  CH([["Claude", "The brief. If you sign it off, nothing is built until you approve it. If I decide, I would write it and start building straight away. Which do you want?"], ["You", "I sign off"], ["Claude", "File and variable names in the code?"], ["You", "Claude can decide"], ["Claude", "Putting the site online?"], ["You", "I sign off. done"]]),
  M(`<ul><li>Ticket: the product owner signs off</li><li>Code: Claude writes it, a teammate reviews and approves</li><li>Commit messages: Claude can decide</li><li>Release: always a human</li></ul>`, `<ul><li>Fix rules: I sign off</li><li>Script changes: Claude writes them, I check the output numbers</li><li>Layout of the PDF: Claude can decide</li><li>Sending the email: me</li></ul>`) ];
EXTRA["agree-your-repo-practices"] = [
  CH([["Claude", "I looked at your repo. You have one branch called main and no others. Have you used branches before?"], ["You", "No."], ["Claude", "A branch is a separate line of changes. Your main version stays untouched until you choose to bring the changes in. The simplest rule is one branch for each piece of work. Do you want that?"], ["You", "yes"], ["Claude", "How do you want changes checked before they go into main?"], ["You", "I try the site in the browser first."]]),
  M(`<ul><li>One branch per ticket</li><li>A teammate reviews the pull request before it is merged</li><li>Each parallel Claude session gets its own worktree</li></ul>`, `<ul><li>One branch per change to the script</li><li>Check: run the script on last week's data and compare the totals with last week's report</li><li>One Claude session at a time</li></ul>`) ];
EXTRA["adapt-the-route-as-you-learn"] = [
  M(`<ul><li>A typo in a button text: skip the design stage</li><li>A new screen: the full pipeline</li></ul>`, `<ul><li>Renaming a column heading: just do it and look at the PDF</li><li>A new calculation: write the rule first and check it against old data</li></ul>`) ];
EXTRA["walk-through-your-agreement"] = [
  CH([["Claude", "Which small piece of work do you plan to do?"], ["You", "Add a phone number to the contact page."], ["Claude", "In your pipeline that starts with a brief. Your agreement says Claude drafts it and you sign it off. The artifact is a brief file. One gap: the agreement does not say where briefs are saved. Where should they go?"], ["You", "In a folder called briefs."], ["Claude", "I will add that under 3 Handoff artifacts. Shall I save it?"]]),
  M(`<p>Job: add a forgot-password link. First activity: write the ticket. Who: Claude drafts, the product owner signs off. First artifact: the ticket.</p>`, `<p>Job: add a total row. First activity: add a rule to <code>fix-rules.md</code>. Who: me. First artifact: the updated rules file.</p>`) ];

/* ---------- Templates ---------- */
EXTRA["t-choose-your-first-handoff"] = [
  M(`<p>First artifact: a ticket. Needed by: the Claude session that implements it, and the teammate who reviews. It should let them build and check the feature without asking the product owner.</p>`, `<p>First artifact: the fix rules. Needed by: the Claude session that changes the script. It should let that session apply the rules without asking me what a wrong number is.</p>`) ];
EXTRA["t-identify-your-reader"] = [
  CH([["Claude", "Which artifact do you need first?"], ["You", "The brief for the contact form."], ["Claude", "Who uses it next?"], ["You", "A new Claude session that builds it."], ["Claude", "What does that session already know?"], ["You", "Only what is in the folder."], ["Claude", "Then it is missing your goal, what the form must do, and how to tell it is done. Should the brief be free text or fixed headings?"], ["You", "Fixed headings. done"]]),
  M(`<ul><li>Readers: the implementing session and a human reviewer</li><li>Missing: the acceptance criteria and the link to the design</li><li>Shape: fixed headings, plus one link to Figma</li></ul>`, `<ul><li>Reader: a new session</li><li>Already knows: the script</li><li>Missing: what counts as a wrong number, which columns matter</li><li>Shape: a numbered list of rules, each with one example row</li></ul>`) ];
EXTRA["t-create-the-artifact"] = [
  CH([["Claude", "Which source material should I use?"], ["You", "My notes are in @notes.txt and the page is @contact.html"], ["Claude", "Here is a first version. Under Open questions I listed one thing I could not find: is a phone number field needed? I did not guess."], ["You", "Good. Save it as briefs/contact-form.md"]]),
  X("Two more example artifacts", `<div class='prompt'><pre># Ticket: forgot-password link

## Expected behaviour
A link under the login button opens the reset screen.

## Acceptance criteria
- Link is visible on the login screen
- Tapping it opens the reset screen

## Design
See the Figma link in the project notes.

## Open questions
- What text should the link have?</pre></div><div class='prompt'><pre># Fix rules for the weekly report

1. Empty amount cells count as 0.
   Example: row 14, amount empty -> 0
2. Rows with status "cancelled" are left out.
   Example: order 1032 -> not counted

## Open questions
- Are refunds negative amounts or left out?</pre></div>`) ];
EXTRA["t-pass-it-on"] = [
  CH([["Claude", "Next step: build the contact form on the contact page. Missing before I can start: 1. The email address the messages go to. 2. The exact thank-you text."], ["You", "(You open the brief, add both, save it, and start another new session.)"], ["Claude", "Next step: build the contact form. I have what I need to start."]]),
  M(`<p>The new session asked: which screen does the link go on? Fix: the design link was added to the ticket.</p>`, `<p>The new session asked: what happens with empty cells? Fix: rule 1 was added to the rules file.</p>`) ];
EXTRA["t-extract-and-reuse-the-template"] = [
  X("Artifact line next to template line", `<div class='scroll'><table><tr><th>In the finished artifact</th><th>In the template</th></tr>
    <tr><td># Brief: contact form</td><td># Brief: &lt;name of the feature&gt;</td></tr>
    <tr><td>Visitors can send me a message from the contact page.</td><td>&lt;One sentence: who can do what, and where&gt;</td></tr>
    <tr><td>I receive a test message in my inbox</td><td>&lt;How we will know it works&gt;</td></tr>
    <tr><td>Messages go to my own address</td><td>&lt;Details the builder cannot guess: addresses, exact texts&gt; (added after the handoff)</td></tr></table></div>`),
  M(`<p><code>templates/ticket-template.md</code> with the headings Expected behaviour, Acceptance criteria, Design link, Open questions.</p>`, `<p><code>templates/rule-template.md</code>: each rule gets a number, one sentence, and one example row.</p>`) ];
EXTRA["t-show-what-improved"] = [
  X("The three sentences, filled in", `<p><b>Website:</b> The question that showed something was missing was: where do the messages go? I fixed it by adding the address to the brief. The template now has a heading called Details the builder cannot guess.</p><p><b>App team:</b> The question was: which screen? I added the design link. The template now has a Design link heading.</p><p><b>Report:</b> The question was: what about empty cells? I added rule 1. The template now asks for one example row per rule.</p>`) ];

/* ---------- Context Expansion ---------- */
EXTRA["c-follow-one-piece-of-work"] = [
  M(`<p>Artifact: the forgot-password ticket. Sources: acceptance criteria (include), the Figma design (reference), the login code (reference), why email login was chosen (reference, once it is written down).</p>`, `<p>Artifact: the fix rules. Sources: the rules themselves (include), the meaning of each column (reference), last week's report for comparison (reference).</p>`) ];
EXTRA["c-find-the-missing-context"] = [
  CH([["Claude", "Which activity comes next?"], ["You", "Building the form."], ["Claude", "The brief says to match the site's style, but I found no file describing that style. I looked in the repo: there is a style.css but no written guidelines. Do you want a short design guidelines document, or should the brief point to style.css?"], ["You", "Make the short document."]]),
  M(`<p>Missing: why the team chose email login over Google login. Created: a decision record, <code>docs/decisions/001-login-method.md</code>, with what was chosen, why, and the trade-off.</p>`, `<p>Missing: what each column in the data means. Created: <code>docs/data-columns.md</code>, one line per column.</p>`) ];
EXTRA["c-give-each-artifact-a-home"] = [
  CH([["Claude", "The brief exists in two places: briefs/contact-form.md and a copy in notes.txt. Which is the real one?"], ["You", "The one in briefs."], ["Claude", "I will mark that as the source of truth. Shall I replace the copy in notes.txt with a line that points to it?"], ["You", "yes"]]),
  M(`<ul><li>Ticket: Linear, updated by the product owner, used next by the implementing session</li><li>Design: Figma, updated by the designer. Claude cannot open Figma, so the ticket carries a dated screenshot with the link.</li><li>Decision record: docs/decisions/, updated by Claude, approved by the team</li></ul>`, `<ul><li>Fix rules: fix-rules.md, updated by me, used next by the script session</li><li>Column guide: docs/data-columns.md, updated by Claude, approved by me</li><li>Data: the Drive folder, updated by the sales system</li></ul>`) ];
EXTRA["c-link-the-next-activity"] = [
  X("What the added links look like", `<div class='prompt'><pre>## Sources
- Design rules: docs/design-guidelines.md
- Page to change: contact.html
- Test notes go in: notes/contact-form-tests.md</pre></div>`),
  M(`<p>Chain: Ticket → implement → Pull request → review → Review comments → merge. Links added: the pull request names the ticket number, and the ticket links to the Figma screen and the decision record.</p>`, `<p>Chain: Request email → update rules → Rules file → change script → Code change → run on old data → Check notes. Links added: the check notes name which rules were tested.</p>`) ];
EXTRA["c-update-the-context-after-a-change"] = [
  CH([["You", "The phone number field is now optional."], ["Claude", "That affects the brief, which still says the field is required. I propose changing that line. The test notes from last week describe what was tested then, so I will leave them as they are. Shall I update the brief?"], ["You", "yes"]]),
  M(`<p>Change: login must also work with a phone number. Update: the ticket and the user story. Write a new decision record 002 and mark 001 as superseded by 002, keeping its reasoning. Leave alone: old review comments.</p>`, `<p>Change: the manager wants the report weekly, not monthly. Update: the fix rules and the column guide. Leave alone: last month's check notes.</p>`) ];
EXTRA["c-test-the-trail-in-a-fresh-session"] = [
  CH([["Claude", "Current goal: a contact form with name, email, message and an optional phone number (from briefs/contact-form.md). Decision that matters: follow the site style (from docs/design-guidelines.md). Next activity: build. Problem: the brief links to notes/tests.md, which does not exist."], ["You", "(You fix the file name in the brief, then test again in another new session.)"]]),
  M(`<p>Problem found: Claude cannot open the Figma link. Fix: put the dated screenshot in the repo and reference it from the ticket.</p>`, `<p>Problem found: two rule files disagree about refunds. Fix: delete the old copy and point to <code>fix-rules.md</code>.</p>`) ];

/* ---------- Skills ---------- */
EXTRA["s-choose-what-to-make-repeatable"] = [
  X("More examples of where an instruction belongs", `<div class='scroll'><table><tr><th>Instruction you keep repeating</th><th>Where it belongs</th><th>Why</th></tr>
    <tr><td>Always explain things in simple English</td><td>CLAUDE.md</td><td>Always true in this project</td></tr>
    <tr><td>A ticket must have acceptance criteria</td><td>The ticket template</td><td>It is about what a document contains</td></tr>
    <tr><td>When reviewing: read the ticket, then the changes, then write findings</td><td>A review skill</td><td>It is a sequence of steps for one phase</td></tr>
    <tr><td>Run the script on last week's data before saying it works</td><td>A skill for updating the report</td><td>It is a step in carrying out a phase</td></tr></table></div>`) ];
EXTRA["s-choose-a-phase-to-run"] = [
  CH([["Claude", "Which phase do you need next?"], ["You", "Build."], ["Claude", "What must exist before build can start?"], ["You", "A brief I have signed off."], ["Claude", "Where does build stop?"], ["You", "Before merging. I check first."], ["Claude", "I created .claude/skills/build-from-brief/SKILL.md. To run it, type /build-from-brief."]]),
  M(`<p>Phase: review. Starts when: a pull request exists. Produces: a list of findings. Stops: before merging.</p>`, `<p>Phase: update the report. Starts when: a new data file is in the data folder. Produces: the PDF and check notes. Stops: before emailing.</p>`) ];
EXTRA["s-connect-your-output-templates"] = [
  X("What the section in SKILL.md might look like", `<div class='prompt'><pre>## Outputs
- Test notes: use templates/test-notes-template.md,
  save in notes/
- Brief (only when a requirement changes): keep the
  existing content, follow templates/brief-template.md</pre></div>`),
  M(`<p>Review findings use <code>templates/finding-template.md</code> and are posted as comments on the pull request.</p>`, `<p>Check notes use <code>templates/check-notes-template.md</code> and are saved in <code>checks/</code> with the date in the file name.</p>`) ];
EXTRA["s-work-out-what-the-skill-must-manage"] = [
  CH([["Claude", "Checks and decisions. Option A: I only confirm the page loads without errors. That proves the code runs, not that the form works. Option B: you also try the form in the browser. That proves it behaves correctly. Which do you want?"], ["You", "Both. I decide after trying it."], ["Claude", "Agent lifecycle: do you want to hand any of this to a helper now?"], ["You", "does not apply"]]),
  M(`<ul><li>Documents: read the ticket, do not change it</li><li>Git: nothing to commit, review only</li><li>Tasks: one pull request at a time</li><li>Agents: does not apply yet</li><li>Checks: the tests must pass, a teammate decides</li><li>Problems: no ticket linked means stop and ask</li></ul>`, `<ul><li>Documents: read the rules, write check notes</li><li>Git: one commit per rule change</li><li>Tasks: done when the totals match</li><li>Agents: does not apply</li><li>Checks: compare with last week, I decide</li><li>Problems: unknown column means stop and ask</li></ul>`) ];
EXTRA["s-write-and-inspect-the-steps"] = [
  X("Two more well-written steps", `<p><b>Step 1. Prepare.</b> Reads: the brief named by the user and <code>CLAUDE.md</code>. Does: checks the brief is signed off, then makes a branch named after it. Leaves behind: a new branch. Next: if the brief has open questions, stop and ask me; otherwise go to step 2.</p><p><b>Step 4. Hand over.</b> Reads: the Done when list in the brief. Does: writes test notes from the template and summarises what changed. Leaves behind: test notes and one commit. Next: stop and ask me to try the form. Do not merge.</p>`) ];
EXTRA["s-run-correct-and-run-again"] = [
  X("A corrections list, sorted", `<ul><li>I had to say which page the form goes on → <b>source document</b>: added to the brief</li><li>Claude merged without asking → <b>skill</b>: step 4 now says stop before merging</li><li>Test notes had no date → <b>template</b>: added a Date field</li><li>I asked for a blue button this time → <b>this run only</b>: nothing changed</li></ul><p>To test in a fresh run: step 4 stops before merging. Still untested: what happens when a check fails twice.</p>`) ];
EXTRA["s-run-your-skill-in-a-fresh-session"] = [
  CH([["You", "/build-from-brief briefs/phone-number.md"], ["Claude", "Reading the brief and the design guidelines. The brief is signed off and has no open questions. Creating a branch..."], ["Claude", "The change is made and the page loads without errors. Test notes are saved in notes/. I have stopped before merging. Please try the form."]]),
  X("What you might say afterwards", `<p>This run proved that a new session finds the brief and the guidelines by itself and stops before merging. Untested: a brief with open questions, and a failing check.</p>`) ];

/* ---------- Agents ---------- */
EXTRA["a-choose-what-to-delegate"] = [
  M(`<p>Session keeps: the review skill and posting the findings. Subagent takes over: finding where the login code lives. It needs: the ticket. It returns: a list of files with one line about each.</p>`, `<p>Session keeps: the update skill, the commits and the comparison. Subagent takes over: adding the total row to the script. It needs: the rule and the script path. It returns: the changed file in its working area.</p>`) ];
EXTRA["a-select-a-bounded-assignment"] = [
  CH([["Claude", "In your build skill, a separate review after the build step would help. It could also run an investigation before building. Which is more useful to you now?"], ["You", "The review."], ["Claude", "What must exist before it starts?"], ["You", "The build must be finished."], ["Claude", "It only reads files, so it can run alongside other work."]]),
  M(`<p>Job: investigate where login is handled. Returns: file list. Depends on: nothing. Parallel: yes, it only reads.</p>`, `<p>Job: implement the total row. Returns: changed script. Depends on: the rule being written. Parallel: no, another change edits the same part of the script.</p>`) ];
EXTRA["a-configure-your-worker"] = [
  X("What a minimal settings file might look like", `<div class='prompt'><pre>---
name: brief-reviewer
description: Checks a finished change against its brief.
tools: Read, Glob, Grep
---
You review. You never change files.</pre></div><p>The top part between the lines holds the settings. The text below it is the standing instruction. Ask Claude which settings your version supports before you rely on one.</p>`),
  M(`<p>For investigating, the ordinary helper is enough. Nothing custom is needed, so no file is created.</p>`, `<p>Custom subagent <b>script-editor</b>: may read, edit and run the script, works in its own worktree. Enforced by settings: the tool list. Relies on instructions: only change <code>report.py</code>.</p>`) ];
EXTRA["a-write-and-fill-a-prompt-template"] = [
  X("The same template, filled in for one job", `<div class='prompt'><pre>Assignment: review the contact form change
Brief: briefs/contact-form.md
Changed files: contact.html, style.css
Constraints for this run: ignore the footer</pre></div>`),
  X("A second kind of template: investigation", `<div class='prompt'><pre># Investigate code

## Fixed instructions
Method: search the repo for the topic, open the files you
find, follow what they use.
Boundaries: read only. Stop when you can list the files.
Return format: file path, one line on what it does, and
anything you could not find.

## Filled in by the session
Topic: {what to look for}
Starting point: {file or folder}</pre></div>`) ];
EXTRA["a-connect-the-worker-to-your-skill"] = [
  M(`<p><b>Step 1. Investigate.</b> Before reviewing: fill <code>prompts/investigate-prompt.md</code> with the ticket's topic and send it to a general-purpose helper. Collect the file list. If it is empty, stop and ask.</p>`, `<p><b>Step 2. Change.</b> When the rule is signed off: create a worktree, fill <code>prompts/implement-prompt.md</code> with the rule and the script path, send it to <b>script-editor</b>. Collect the changed file, run the comparison, commit if the totals match, then remove the worktree.</p>`) ];
EXTRA["a-dispatch-inspect-and-reuse"] = [
  X("Corrections sorted into their homes", `<ul><li>The reviewer also commented on code style → <b>fixed part of the template</b>: added only check requirements in the brief</li><li>It did not know which files changed → <b>dynamic part</b>: the skill step now fills the list from Git</li><li>It tried to edit a file → <b>agent configuration</b>: editing tools removed</li><li>The review ran before the build finished → <b>skill step</b>: prerequisite added</li></ul>`),
  X("The second filled prompt", `<div class='prompt'><pre>Assignment: review the phone number change
Brief: briefs/phone-number.md
Changed files: contact.html
Constraints for this run: none</pre></div><p>Only the filled-in part changed. The fixed part was reused as it is. Second run: not done yet, recorded as untested.</p>`) ];
EXTRA["a-show-the-complete-handoff"] = [
  X("A two-minute script you could follow", `<ol><li>This is my review prompt template. The top part never changes.</li><li>Here it is filled in for the contact form: the brief and two changed files.</li><li>This is what the reviewer sent back: three requirements met, one not met.</li><li>The session fixed that one, sent the review again, then stopped and asked me.</li><li>For the second job only the brief and the file list changed. I have not run it yet.</li><li>The reviewer can only read. It cannot change files or use Git.</li></ol>`) ];
