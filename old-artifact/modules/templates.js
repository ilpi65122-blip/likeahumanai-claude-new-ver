MODULES.push({
  id: "templates", title: "Templates",
  blurb: "Make the first real artifact your pipeline needs, hand it to a new Claude session to see if it is enough, then turn its structure into a template you can reuse.",
  lesson: [
    { h: "Artifact and template are two different things", html: `<p>An <b>artifact</b> is a filled-in document for one specific job, for example the brief for your contact form. A <b>template</b> is the empty version: only the headings and short hints, ready to fill in for the next job.</p>` },
    { h: "From unstructured to structured", html: `<p>The slides show the same information written loosely and then with fixed headings. The idea: same structure every time, different content for each task.</p>
      <div class='scroll'><table><tr><th>Artifact</th><th>Loose version</th><th>Template headings</th></tr>
      <tr><td>Ticket</td><td>The login is broken.</td><td>Expected behaviour · Actual behaviour · Reproduction · Acceptance criteria</td></tr>
      <tr><td>Decision record (ADR)</td><td>We decided this in a meeting.</td><td>Status · Context · Decision · Alternatives · Consequences</td></tr>
      <tr><td>Commit message</td><td>Fix stuff.</td><td>A one-line summary, then Why · Change · Checks</td></tr>
      <tr><td>Runtime report</td><td>An error pasted into a chat</td><td>Impact · Environment · Evidence · Reproduction · Unknowns</td></tr></table></div>
      <p><b>Reproduction</b> means the steps to make the problem happen again. <b>Acceptance criteria</b> are the conditions that must be true before the work counts as done.</p>` },
    { h: "The cycle you repeat", html: `<ol><li><b>Reader:</b> who is this written for?</li><li><b>Create:</b> what does that reader need to start?</li><li><b>Handoff:</b> can a new session continue from it alone?</li><li><b>Template:</b> what is worth reusing next time?</li></ol><p>You repeat this cycle every time you reach a new kind of handoff while building.</p>` }
  ],
  steps: [
  { id: "t-choose-your-first-handoff", title: "Choose Your First Handoff", kind: "Text",
    plain: "Pick the first artifact from your simplified pipeline that you need for real work. You will make it, test it on a new Claude session, and only then make a template from it. Artifact first, template second.",
    words: [["Artifact", "A filled-in document for one specific job."], ["Template", "The empty, reusable version of that document: headings and hints only."], ["Agent", "A Claude worker that is given a task and works on it by itself. Module 5 covers this."], ["Handoff", "The moment work passes to the next stage or the next session."]],
    blocks: [
      D(["Open <code>CLAUDE.md</code> and look under <b>4 Simplify</b>. Find the first artifact in your simplified pipeline.", "Say out loud, without looking at the slides, what the difference is between an artifact and a template.", "Decide who will read that first artifact: a new Claude session, an agent, or both. Decide what they should be able to do with it.", "If you want to check yourself, paste the prompt below."]),
      P(PASTE, `Read CLAUDE.md. Tell me which artifact comes first in my simplified pipeline and which stage uses it next. Then ask me to explain in my own words the difference between an artifact and a template, and correct me in plain words if I get it wrong.`),
      E(["Claude names your first artifact and the stage that reads it.", "Claude asks you one question and tells you if your explanation is right."]),
      X("Example answer", `<ul><li><b>First artifact:</b> the brief for the contact form.</li><li><b>Who needs it:</b> a new Claude session that will build the form.</li><li><b>What it should be able to do:</b> build the form without asking me what I want.</li></ul>`) ],
    checks: ["I can explain the difference between an artifact and its template", "I picked the first artifact I need for real work and which session or agent needs it"] },

  { id: "t-identify-your-reader", title: "Identify Your Reader", kind: "Exercise",
    plain: "Before writing anything, decide who will read the artifact and what they need from it. Assume the reader has only this artifact. It has seen none of your earlier chats.",
    words: [["Reader", "Whoever uses the artifact next. The course also says recipient. Here it is usually a new Claude session."], ["Context", "The background knowledge needed to do the job well."], ["Structured fields", "Fixed labels with a value each, like a form: <i>Goal:</i>, <i>Deadline:</i>."]],
    blocks: [
      D(["Paste the prompt below into Claude Code.", "Answer the questions. There are five things to settle: who creates it, who reads it, what the reader will do with it, what the reader does not know yet, and what the artifact should look like.", "Type <code>done</code> when all five are answered."]),
      P(PASTE, `I am a beginner. Ask me which artifact I need first and who will use it next. Ask one question at a time about: who creates it, what the reader must do with it, what the reader already knows, what context it is missing, and what the artifact should look like (plain explanation, fixed fields, code, or a mix). Explain any word I might not know in one short sentence. When I say "done", show me a short summary of what the artifact must include.`),
      E(["Five or six short questions.", "A summary listing the reader, its job, and the things the artifact must contain."]),
      X("Example answer", `<ul><li><b>Created by:</b> Claude drafts it, I sign it off.</li><li><b>Reader:</b> a new Claude session that builds.</li><li><b>Already knows:</b> the code in the folder and <code>CLAUDE.md</code>.</li><li><b>Missing:</b> what I want, why, and what counts as done.</li><li><b>Shape:</b> a short Markdown file with four headings.</li></ul>`) ],
    checks: ["I named who creates this artifact and who uses it next", "I listed the context the reader is missing", "I decided what the artifact should look like"] },

  { id: "t-create-the-artifact", title: "Create the Artifact", kind: "Exercise",
    plain: "Now make the real artifact for your real project. Claude helps write it from material you already have. Where a decision has not been made, the artifact should say so openly. Claude must not make one up.",
    words: [["Source material", "Anything that already holds the information: notes, chats, earlier files, designs, existing code."], ["Open question", "Something not decided yet. Write it down as a question so the reader can see it."], ["Link instead of repeat", "Point to the file that already holds the detail. Do not copy the text over."]],
    blocks: [
      D(["Stay in the same session as the previous step.", "Paste the prompt below.", "Give Claude your source material: paste notes, or name files by typing <code>@</code> and the file name.", "Read the first version. Correct what is wrong. Check that undecided things are listed as open questions.", "Tell Claude where to save it, for example <code>briefs/contact-form.md</code>. Approve the save."]),
      P(PASTE, `Use the reader and purpose we just agreed. Ask me for the source material you need, then help me create this artifact for my actual project. Follow CLAUDE.md for who does the work and who decides. If a decision is missing, do not invent it: list it under a heading "Open questions". Link to existing files instead of repeating them. Show me a first version to review, then ask me where to save it.`),
      E(["Claude asks for your notes or files.", "A first version appears in the chat, with an <b>Open questions</b> section.", "After you approve: a new file in the place you chose."]),
      X("Example artifact", `<div class='prompt'><pre># Brief: contact form

## Goal
Visitors can send me a message from the contact page.

## What it must do
- Fields: name, email, message
- Show a thank-you text after sending

## Done when
- I receive a test message in my inbox

## Open questions
- Is the phone number field needed?</pre></div>`) ],
    checks: ["The artifact is created from real sources and reviewed", "Open decisions are visible, not invented", "It is saved where the recipient can find it"] },

  { id: "t-pass-it-on", title: "Pass It On", kind: "Exercise",
    plain: "Test the artifact on a reader that knows nothing. Open a new Claude session and give it only the artifact. Do not explain anything first. The questions it asks show you what the artifact is missing.",
    words: [["Fresh session", "A new conversation with no memory of the old one. In Claude Code, type <code>/clear</code> or start a new session."], ["Verbal briefing", "Explaining things in chat. Avoid it here, because it hides the gaps."], ["Linked sources", "Other files the artifact points to."]],
    blocks: [
      D(["Start a new Claude session in the same project folder.", "Paste the prompt below and replace the part in square brackets with your file, for example <code>@briefs/contact-form.md</code>.", "Read the list of missing information. Fix each gap <b>in the artifact file</b>, not by answering in chat.", "Start another new session and run the prompt again. Repeat until Claude says it can start.", "Let that session begin the next stage."]),
      P(FRESH, `Read [@your artifact file] and any files it links to. Explain the next step in my pipeline in plain words. List any missing information that would stop you from starting. Do not assume you can see the conversation that created this file.`),
      E(["First run: a description of the next step and a list of 1 to 5 missing things.", "After your fixes: Claude says it has what it needs.", "The session starts the next stage, for example building."]),
      S("<b>Tempted to just answer in chat?</b> Then the next new session will ask the same thing again. Put the answer in the file.") ],
    checks: ["A fresh session used the artifact without a verbal briefing from me", "Missing context is resolved in the artifact itself", "The fresh session has started the next stage"] },

  { id: "t-extract-and-reuse-the-template", title: "Extract and Reuse the Template", kind: "Exercise",
    plain: "The artifact worked. Now make an empty copy of its structure so the next one is quick to write and has no gaps. Keep the filled-in artifact as it is.",
    words: [["Extract", "Take out the reusable part."], ["Assignment-specific", "True for this one job only, like the words contact form."], ["templates/", "A folder named templates in your project folder. The slash means it is a folder."], ["Reference it", "Add a line in <code>CLAUDE.md</code> that says where the template is."]],
    blocks: [
      D(["Go back to the session where you created the artifact, or start a new one and name the artifact file.", "Paste the prompt below.", "Check the result: the template has headings and short hints, and none of your real content.", "Check that your finished artifact is unchanged."]),
      P(PASTE, `Use the final version of my artifact and the gaps we fixed during the handoff. Extract a reusable template: keep the useful structure and replace everything specific to this job with a short hint of what to write there. Add headings for the things the fresh session had to ask about. Explain what you kept and why. Save the template in a templates folder in this repo, leave the completed artifact untouched, and add a line to the harness agreement in CLAUDE.md that points to the template.`),
      E(["A new file such as <code>templates/brief-template.md</code>.", "A short explanation of what was kept.", "One new line in <code>CLAUDE.md</code> naming the template."]),
      N("Test the reuse", `<p>When the next job of the same kind comes up, fill in the template and hand it to a new session as in the previous step. Did the earlier questions stay away? If something is still missing, fix the artifact, then fix the template. If you have no second job yet, write one line in <code>CLAUDE.md</code>: <i>template reuse not tested yet</i>.</p>`) ],
    checks: ["The template is saved in templates/ and referenced from CLAUDE.md", "The completed artifact is kept separate with its real content", "I used the template a second time, or recorded that reuse still needs testing"] },

  { id: "t-show-what-improved", title: "Show What Improved", kind: "Exercise",
    plain: "Look back at the first version of your artifact and the corrected one. Put into words what the handoff taught you. This is what you would show the group.",
    words: [["Corrected artifact", "The version after you fixed the gaps the fresh session found."]],
    blocks: [
      D(["Put the first version and the corrected version side by side. If you did not keep the first one, ask Claude to list what changed.", "Complete these three sentences, in your head or in writing.", "If you prefer, explain both versions to a new Claude session with the prompt below."]),
      N("Three sentences to complete", `<ul><li>The question that showed something was missing was: ...</li><li>I fixed it in the artifact by adding: ...</li><li>The template now has a heading for it, called: ...</li></ul>`),
      P(FRESH, `Read [@your artifact file] and [@your template file]. I will tell you what the first version of the artifact was missing. Then explain back to me, in three short sentences, what was missing, how the artifact fixes it, and which part of the template now prevents it.`),
      E(["Three short sentences you could read out to someone else."]),
      S("<b>What comes next?</b> Keep building. Use the template the next time you need this kind of artifact. For a new kind of artifact, repeat the cycle: create, hand over, then make the template.") ],
    checks: ["A fresh session used the artifact to start the next stage", "I extracted a reusable template from that handoff", "I compared both versions and saw what the handoff revealed and where the template helps now"] }
  ]
});
