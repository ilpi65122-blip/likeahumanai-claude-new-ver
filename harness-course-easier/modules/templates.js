MODULES.push({
  id: "templates", title: "Templates",
  blurb: "Make the first real document your work needs. Give it to a new Claude session and see if that is enough to start. Then turn its headings into a template you can use again.",
  lesson: [
    { h: "Artifact and template are two different things", html: `<p>An <b>artifact</b> is a filled-in document for one job. Example: the brief for your contact form. A <b>template</b> is the empty version of it. It has only the headings and short hints, ready to fill in for the next job.</p><p>You make the artifact first. You make the template only after the artifact has worked.</p>` },
    { h: "From loose notes to fixed headings", html: `<p>The slides show the same information twice: once written loosely, once with fixed headings. The idea: the same headings every time, new content for each job.</p>
      <div class='scroll'><table><tr><th>Artifact</th><th>Loose version</th><th>Template headings</th></tr>
      <tr><td>Ticket</td><td>The login is broken.</td><td>Expected behaviour · Actual behaviour · Reproduction · Acceptance criteria</td></tr>
      <tr><td>Decision record (ADR)</td><td>We decided this in a meeting.</td><td>Status · Context · Decision · Alternatives · Consequences</td></tr>
      <tr><td>Commit message</td><td>Fix stuff.</td><td>A one-line summary, then Why · Change · Checks</td></tr>
      <tr><td>Runtime report</td><td>An error pasted into a chat</td><td>Impact · Environment · Evidence · Reproduction · Unknowns</td></tr></table></div>
      <p><b>Ticket:</b> a written task, often in a tool like GitHub Issues. <b>Reproduction:</b> the steps to make the problem happen again. <b>Acceptance criteria:</b> what must be true before the work counts as done. <b>ADR:</b> a short note that records a decision and why it was made. <b>Commit message:</b> the note Git saves with each change.</p>` },
    { h: "The cycle you repeat", html: `<ol><li><b>Reader:</b> who is this written for?</li><li><b>Create:</b> what does the reader need to start?</li><li><b>Handoff:</b> can a new session continue from it alone?</li><li><b>Template:</b> what is worth using again?</li></ol><p>Do these steps while you build. Each time you reach a new kind of handoff, go round the cycle again. Your templates get better each time you use them.</p>` }
  ],
  steps: [
  { id: "t-choose-your-first-handoff", eyebrow: "Templates · Step 1", title: "Choose Your First Handoff", kind: "Text", mins: 5,
    plain: "In Blueprint you listed the documents that carry your work from one stage to the next. Now pick the first one you need for real work. You will make it, test it on a new Claude session, and only then make a template from it. Artifact first, template second.",
    words: [["Artifact", "A filled-in document for one specific job, like the brief for your contact form."],
            ["Template", "The empty version of that document: only headings and short hints, ready to use again."],
            ["Handoff", "The moment work passes to the next stage or to the next Claude session."],
            ["Pipeline", "The stages your work goes through, in order, for example plan, build, check."],
            ["Session", "One conversation with Claude. A <b>fresh session</b> is a new one that remembers nothing from before."],
            ["Agent", "A Claude worker that gets a task and does it by itself. Module 5 covers agents."],
            ["CLAUDE.md", "The text file in your project folder that Claude reads at the start of every session. Your agreement from Blueprint is in it."]],
    blocks: [
      { t: "do", items: [
        "Open Claude Code in your project folder. You type in its message box: in the desktop app that is the box at the bottom of the chat, in a terminal it is the line where you type after starting <code>claude</code>.",
        "First test yourself. Without looking at the slides, say out loud the difference between an artifact and its template.",
        "Open <code>CLAUDE.md</code> and look under <b>4 Simplify</b>. Find the first artifact in your simplified pipeline that you need for real work.",
        "Decide who needs that artifact next: a fresh Claude session, an agent, or both. Decide what they should be able to do with it.",
        "To check your answers, paste the prompt below into the Claude Code message box and press Enter." ] },
      { t: "prompt", label: "Paste this into Claude Code", text: `Read CLAUDE.md. Tell me which artifact comes first in my simplified pipeline and which stage, session or agent uses it next. Then ask me to explain in my own words the difference between an artifact and a template, and correct me in plain words if I get it wrong.` },
      { t: "expect", items: [
        "Claude names your first artifact and who uses it next.",
        "Claude asks you one question. After your answer it tells you if you got the difference right." ] },
      { t: "note", title: "The four questions of the cycle", html: `<ol><li><b>Reader:</b> who is this written for?</li><li><b>Create:</b> what does it need to start?</li><li><b>Handoff:</b> can a fresh session continue?</li><li><b>Template:</b> what is worth reusing?</li></ol><p>Steps 2 to 5 of this module follow these four questions in order. Repeat the cycle each time you reach a new handoff while you build.</p>` },
      { t: "example", title: "Example answer", html: `<ul><li><b>Artifact vs template:</b> the artifact is the filled-in brief for the contact form. The template is the same headings with nothing filled in.</li><li><b>First artifact:</b> the brief for the contact form.</li><li><b>Who needs it:</b> a new Claude session that will build the form.</li><li><b>What it should be able to do:</b> build the form without asking me what I want.</li></ul>` },
      { t: "stuck", html: "<b>No section called 4 Simplify in CLAUDE.md?</b> Then the Blueprint module is not finished yet. Just pick the first document you would need to start your next piece of work, for example a short brief." } ],
    checks: ["I can explain the difference between an artifact and its template", "I picked the first artifact I need for real work and which session or agent needs it"] },

  { id: "t-identify-your-reader", eyebrow: "Templates · Step 2", title: "Identify Your Reader", kind: "Exercise", mins: 10,
    plain: "Before you write anything, decide who will read the artifact and what they need from it. The reader starts from the artifact alone. It has seen none of your earlier chats.",
    words: [["Reader", "Whoever uses the artifact next. The course also says recipient. Here it is usually a new Claude session or an agent."],
            ["Context", "The background knowledge needed to do the job well."],
            ["Structured fields", "Fixed labels with a value each, like a form: <i>Goal:</i>, <i>Deadline:</i>."],
            ["Markdown", "Plain text with simple marks, like # for a heading. Files end in <code>.md</code>."]],
    blocks: [
      { t: "do", items: [
        "Stay in Claude Code, in the same project folder.",
        "Paste the prompt below into the message box and press Enter.",
        "Answer Claude's questions one at a time. Short answers are fine.",
        "Type <code>done</code> when every question in the list below has an answer." ] },
      { t: "note", title: "The questions to answer", html: `<ul><li>Who creates this artifact, and which session or agent uses it next?</li><li>What will the reader do with it?</li><li>What does the reader already know, and what is it missing?</li><li>What must the reader understand before it can continue?</li><li>What should it look like: a readable explanation, fixed fields, code, or a mix?</li></ul>` },
      { t: "prompt", label: "Paste this into Claude Code", text: `Ask me which artifact I need first and who will use it. Ask one question at a time about: who creates it, what that reader must do with it, what it already knows, what context it is missing, what it must understand before it can continue, and what the artifact should look like (plain explanation, fixed fields, code, or a mix). Help me decide what to include. I am a beginner, so explain any word I might not know in one short sentence. When I say "done", show me a short summary of what the artifact must include.` },
      { t: "expect", items: [
        "About five or six short questions, one at a time.",
        "After you type <code>done</code>: a short summary with the reader, its job, and the things the artifact must contain." ] },
      { t: "example", title: "Example answer", html: `<ul><li><b>Created by:</b> Claude drafts it, I sign it off.</li><li><b>Reader:</b> a new Claude session that builds.</li><li><b>Will do:</b> build the contact form.</li><li><b>Already knows:</b> the code in the folder and <code>CLAUDE.md</code>.</li><li><b>Missing:</b> what I want, why, and what counts as done.</li><li><b>Must understand first:</b> which page the form goes on.</li><li><b>Shape:</b> a short Markdown file with four headings.</li></ul>` },
      { t: "stuck", html: "<b>Not sure what the reader already knows?</b> Assume it knows only the files in your project folder and <code>CLAUDE.md</code>. Everything you said in chat is unknown to it." } ],
    checks: ["I named who creates this artifact and who uses it next", "I listed the context the reader is missing", "I decided what the artifact should look like"] },

  { id: "t-create-the-artifact", eyebrow: "Templates · Step 3", title: "Create the Artifact", kind: "Exercise", mins: 15,
    plain: "Now make the real artifact for your real project. Claude helps you write it from material you already have. If something is not decided yet, the artifact says so openly. Claude must not make it up. The template comes later, after the handoff.",
    words: [["Source material", "Anything that already holds the information: notes, chats, earlier files, designs, existing code."],
            ["Open question", "Something not decided yet. You write it down as a question so the reader can see it."],
            ["Link instead of repeat", "Point to the file that already holds the detail. Do not copy its text over."],
            ["@ file name", "In Claude Code, type <code>@</code> and a file name to show Claude that file."],
            ["Blueprint decisions", "What you wrote in <code>CLAUDE.md</code> about who does the work and who decides."]],
    blocks: [
      { t: "do", items: [
        "Stay in the same Claude Code session as step 2, so Claude still knows the reader you agreed on.",
        "Paste the prompt below into the message box and press Enter.",
        "Give Claude your source material when it asks. Paste notes, or type <code>@</code> and a file name, for example <code>@notes.txt</code>.",
        "Read the first version Claude shows you. Correct what is wrong. Check that undecided things are listed under <b>Open questions</b>.",
        "Tell Claude where to save it, for example <code>briefs/contact-form.md</code>. Claude asks permission to create the file: approve it." ] },
      { t: "note", title: "Ask yourself while you review", html: `<ul><li>Which sources give the reader the context it needs?</li><li>Which decisions or open questions must be visible?</li><li>What can you link to instead of repeating it?</li></ul>` },
      { t: "prompt", label: "Paste this into Claude Code", text: `Use my chosen reader and purpose. Ask me for the relevant source material, then help me create this artifact for my actual project. Follow CLAUDE.md for who does the work and who decides. Flag missing decisions rather than inventing them: list them under a heading "Open questions". Link to existing files instead of repeating them. Show me a first version to review, then ask me where to save it.` },
      { t: "expect", items: [
        "Claude asks for your notes or files.",
        "A first version appears in the chat, with an <b>Open questions</b> section.",
        "After you approve: a new file in the place you chose. You can open it in your project folder." ] },
      { t: "example", title: "Example artifact", html: `<div class='prompt'><pre># Brief: contact form

## Goal
Visitors can send me a message from the contact page.

## What it must do
- Fields: name, email, message
- Show a thank-you text after sending

## Done when
- I receive a test message in my inbox

## Open questions
- Is the phone number field needed?</pre></div>` },
      { t: "stuck", html: "<b>No notes at all?</b> Tell Claude in a few sentences what you want. That chat is your source material. Ask Claude to put anything you have not decided under Open questions." } ],
    checks: ["The artifact is created from real sources and reviewed", "Open decisions are visible, not invented", "It is saved where the recipient can find it"] },

  { id: "t-pass-it-on", eyebrow: "Templates · Step 4", title: "Pass It On", kind: "Exercise", mins: 15,
    plain: "Test the artifact on a reader that knows nothing. Open a new Claude session, or start an agent, and give it only the artifact. Do not explain anything first. The questions it asks show you what the artifact is missing.",
    words: [["Fresh session", "A new conversation with no memory of the old one. In the desktop app, start a new session in the same folder. In a terminal, type <code>/clear</code>."],
            ["Recipient", "The session or agent that receives the artifact. Same as the reader."],
            ["Verbal briefing", "Explaining things in chat first. Avoid it here, because it hides the gaps."],
            ["Linked sources", "Other files the artifact points to."]],
    blocks: [
      { t: "do", items: [
        "Start a fresh Claude session in the same project folder.",
        "Paste the prompt below into its message box. Replace the part in square brackets with your file, for example <code>@briefs/contact-form.md</code>. Press Enter.",
        "Do not add any explanation of your own. Let the artifact speak for itself.",
        "Read the list of missing information. Fix each gap <b>in the artifact file</b>, not by answering in chat. You can open the file and edit it, or ask Claude in your old session to add it.",
        "Start another fresh session and paste the prompt again. Repeat until Claude says it can start.",
        "Then let that session begin the next stage, for example: type <code>Go ahead and start.</code>" ] },
      { t: "prompt", label: "Paste this into a new Claude session", text: `Read [@your artifact file] and the context it links to. Explain the next step in my pipeline in plain words, and flag any missing information that would prevent you from starting. Do not assume access to the conversation that created it.` },
      { t: "expect", items: [
        "First time: a short description of the next step and a list of 1 to 5 missing things.",
        "After your fixes: Claude says it has what it needs.",
        "The session starts the next stage, for example building the form." ] },
      { t: "note", title: "Ask yourself after each try", html: `<ul><li>Is the work it should do clear?</li><li>Is anything missing that stops it from starting?</li><li>Which information helped the fresh session take the next step?</li></ul><p>Write down the questions it asked. You need them in step 5 to shape the template.</p>` },
      { t: "stuck", html: "<b>Tempted to just answer in chat?</b> Then the next fresh session will ask the same thing again. Put the answer in the file." } ],
    checks: ["A fresh session used the artifact without a verbal briefing from me", "Missing context is resolved in the artifact itself", "The fresh session has started the next stage"] },

  { id: "t-extract-and-reuse-the-template", eyebrow: "Templates · Step 5", title: "Extract and Reuse the Template", kind: "Exercise", mins: 10,
    plain: "The artifact worked. Now make an empty copy of its headings, so the next one is quick to write and has no gaps. Keep the filled-in artifact as it is. Later, test the template on a second job of the same kind.",
    words: [["Extract", "Take out the part you can use again."],
            ["Assignment-specific", "True for this one job only, like the words contact form."],
            ["Short prompt (in a template)", "A hint under a heading that says what to write there, like &lt;one sentence: who can do what&gt;."],
            ["templates/", "A folder named templates in your project folder. The slash means it is a folder."],
            ["Harness agreement", "The section in <code>CLAUDE.md</code> you wrote in Blueprint about how you and Claude work together."],
            ["Reference it", "Add a line in <code>CLAUDE.md</code> that says where the template is."]],
    blocks: [
      { t: "do", items: [
        "Go back to the Claude Code session where you made the artifact. Or start a new one and name the artifact file with <code>@</code>.",
        "Paste the prompt below into the message box and press Enter.",
        "Approve when Claude asks to create the template file and to change <code>CLAUDE.md</code>.",
        "Open the template. It should have headings and short hints, and none of your real content.",
        "Open your finished artifact. It should be unchanged." ] },
      { t: "note", title: "Ask yourself before you accept the template", html: `<ul><li>What will the next handoff of this kind need?</li><li>Which parts were only true for this job?</li><li>What did the fresh session ask about in step 4? The template should have a heading for it.</li></ul>` },
      { t: "prompt", label: "Paste this into Claude Code", text: `Use the final artifact and the corrections from this handoff. Extract a reusable template: keep the useful structure and replace assignment-specific content with short prompts. Add headings for the things the fresh session had to ask about. Explain what you kept and why. Save the template in a templates folder in this repo, separately from the completed artifact, and leave the completed artifact untouched. Then add a line to the harness agreement in CLAUDE.md that points to the template.` },
      { t: "expect", items: [
        "A new file such as <code>templates/brief-template.md</code>.",
        "A short explanation of what was kept and why.",
        "One new line in <code>CLAUDE.md</code> naming the template.",
        "Your artifact file still holds its real content." ] },
      { t: "note", title: "Test the reuse (when a second job comes)", html: `<ol><li>When the next job of the same kind comes up, ask Claude: <i>Fill in @templates/your-template.md for this new job.</i></li><li>Give the result to a fresh session with the prompt from step 4.</li><li>Check: did the questions from the first handoff stay away?</li><li>If something is still missing, correct the new artifact. Then update the template with the same fix, and try that part again in a fresh session.</li></ol><p>No second job yet? Add one line under the template line in <code>CLAUDE.md</code>: <i>Template reuse not tested yet.</i></p>` },
      { t: "stuck", html: "<b>The template still has your real text in it?</b> Type: <code>Replace every detail that is only about this job with a short hint in angle brackets.</code>" } ],
    checks: ["The template is saved in templates/ and referenced from CLAUDE.md", "The completed artifact is kept separate with its real content", "I used the template a second time, or recorded that reuse still needs testing"] },

  { id: "t-show-what-improved", eyebrow: "Templates · Step 6", title: "Show What Improved", kind: "Exercise", mins: 5,
    plain: "Look at the first version of your artifact and the corrected one. Say which question showed that something was missing, and where the template now helps the writer include it. This is what you would show the group.",
    words: [["Corrected artifact", "The version after you fixed the gaps the fresh session found."],
            ["Author", "Whoever fills in the template next time: you, a teammate or Claude."]],
    blocks: [
      { t: "do", items: [
        "Put the first version and the corrected version side by side. If you did not keep the first one, ask Claude in Claude Code: <code>Show me what changed in my artifact since the first version.</code>",
        "Complete the three sentences below, in your head or in writing.",
        "Or let a fresh session do the comparison: paste the prompt below into a new Claude session and replace the parts in square brackets." ] },
      { t: "note", title: "Three sentences to complete", html: `<ul><li>The question that showed something was missing was: ...</li><li>I fixed it in the artifact by adding: ...</li><li>The template now has a heading for it, called: ...</li></ul>` },
      { t: "prompt", label: "Paste this into a new Claude session", text: `Read [@your artifact file] and [@your template file]. I will tell you what the first version of the artifact was missing. Then explain back to me, in three short sentences, which question revealed the missing context, how the artifact fixes it, and where the template now helps the author include it.` },
      { t: "expect", items: [
        "Three short sentences you could read out to someone else.",
        "They name one question, one fix in the artifact, and one heading in the template." ] },
      { t: "stuck", html: "<b>What comes next?</b> Keep building. Use the template the next time you need this kind of artifact, and improve it from what you learn. For a new kind of artifact, go round the cycle again: create it, hand it over, then make the template." } ],
    checks: ["A fresh session used the artifact to start the next stage", "I extracted a reusable template from that handoff", "I compared both versions and saw what the handoff revealed and where the template helps now"] }
  ]
});
