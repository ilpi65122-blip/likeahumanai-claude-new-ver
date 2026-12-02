MODULES.push({
  id: "context", title: "Context Expansion",
  blurb: "Make sure everything around your artifact is easy to find and stays up to date: where each thing lives, how one step points to the next, and what to update when plans change.",
  lesson: [
    { h: "Every artifact has one home", html: `<p>The slides call this a <b>source of truth</b>: one place that holds the real version. Everywhere else you only point to it. That way nobody, human or Claude, works from an old copy.</p>` },
    { h: "Each activity gets a small, useful slice", html: `<p>Claude works better with the few things it needs than with everything you have. Each activity starts from one artifact, reads a few related sources, and leaves a new artifact that links back to where it came from.</p>
      <div class='scroll'><table><tr><th>Where it lives</th><th>Artifact</th><th>Activity that uses it</th><th>What that activity reads</th></tr>
      <tr><td>Error tool (such as Sentry)</td><td>Error report</td><td>Triage: decide what to do</td><td>The error report, the affected release</td></tr>
      <tr><td>Issue tracker</td><td>Ticket, linked to the report</td><td>Implement</td><td>The ticket, the specification, the relevant code</td></tr>
      <tr><td>GitHub</td><td>Pull request, linked to the ticket</td><td>Review and merge</td><td>The changes, the acceptance criteria, the test results</td></tr>
      <tr><td>Repository</td><td>Merged change, linked to the pull request</td><td></td><td></td></tr></table></div>
      <p>This is the example chain from the slides. Yours will be shorter.</p>` },
    { h: "Four kinds of context", html: `<ul><li><b>Living documentation:</b> what you are building, for whom, and what must stay true. It changes with the project.</li><li><b>Decision records:</b> what you chose, why, and what you gave up.</li><li><b>Development records:</b> what changed, why, and how it was checked.</li><li><b>Runtime evidence:</b> what happened when people or systems used it.</li></ul>` }
  ],
  steps: [
  { id: "c-follow-one-piece-of-work", title: "Follow One Piece of Work", kind: "Text",
    plain: "Pick one real piece of work and use it for this whole module. You will follow its artifacts, find what is missing, and connect the sources a new session would need.",
    words: [["Source", "Any place that holds information about the work: a file, a ticket, a design, a chat."], ["Include", "Put the information inside the artifact."], ["Reference", "Point to where the information is, with a file path or a link."]],
    blocks: [
      D(["Pick one artifact you already made. The one from the Templates module is fine.", "Before asking Claude, write down on paper which sources a new session needs to continue from it.", "Mark each source with <b>I</b> for include or <b>R</b> for reference.", "Choose the piece of work this artifact belongs to. Use it in every step of this module."]),
      X("Example answer", `<p><b>Artifact:</b> the contact form brief. <b>Work:</b> building the contact form.</p><ul><li>What the form must do: <b>include</b></li><li>The page it goes on (<code>contact.html</code>): <b>reference</b></li><li>The site's colours and fonts (<code>style.css</code>): <b>reference</b></li><li>My email address for test messages: <b>include</b></li></ul>`),
      S("<b>Include or reference?</b> Include what is short and specific to this job. Reference what already exists somewhere else.") ],
    checks: ["I named the sources a fresh Claude session needs for my artifact, and which to include or reference", "I chose one real piece of work to follow through this module"] },

  { id: "c-find-the-missing-context", title: "Find the Missing Context", kind: "Exercise",
    plain: "Look at what the next activity needs to know. Check what already exists first. Then create or improve exactly one document that fills the biggest gap. One is enough.",
    words: [["Living documentation", "Documents that change as the project changes: a project brief, user stories, design guidelines."], ["User story", "One sentence about what a user wants: As a visitor, I want to send a message."], ["ADR", "Architecture Decision Record. A short note: what we chose, why, and what the trade-offs are."], ["Development records", "Commit messages, pull request descriptions, review notes."], ["Runtime evidence", "Error reports, logs, user feedback. Skip this if your project is not running anywhere yet."], ["Convention", "An agreed way of doing something, such as how files are named."]],
    blocks: [
      D(["Paste the prompt below and replace the square brackets with your artifact file.", "Tell Claude which activity comes next.", "Claude lists what is missing and checks whether it already exists somewhere. Choose <b>one</b> thing to create or improve.", "If that document's structure will be used again, ask Claude to save a template for it, as in the Templates module."]),
      P(PASTE, `I am a beginner. Read [@your artifact file] and ask me which activity comes next. Help me find what information is missing for that activity. Look through this repo for existing sources before you suggest a new document. Explain any word I might not know in one short sentence. Then help me create or improve the one document I choose, and ask whether I want a template for it.`),
      E(["A short list of missing information.", "For each item: it already exists in a named file, or it does not exist yet.", "One new or improved document, saved in your repo."]),
      X("Example answer", `<p>Next activity: build the form. Missing: which design rules to follow. Nothing existed, so I chose to create <code>docs/design-guidelines.md</code> with the colours, fonts and button style. I saved no template because I will only have one of these.</p>`) ],
    checks: ["I chose the context my current work needs and reused existing sources where they fit", "I created or improved one useful artifact", "I extracted a template or convention where the structure will be reused"] },

  { id: "c-give-each-artifact-a-home", title: "Give Each Artifact a Home", kind: "Exercise",
    plain: "Write down, for every artifact you use, where the real version lives and who keeps it up to date. Then keep the content only in that place and point to it from everywhere else.",
    words: [["Source of truth", "The one place that holds the real, current version. The course also says authoritative location."], ["Inventory", "Your list of artifacts. You started it in Blueprint, under 3 Handoff artifacts and 5 Responsibility in <code>CLAUDE.md</code>."], ["Maintainer", "Whoever updates it: you or Claude."], ["Snapshot", "A dated copy, for when a reader cannot reach the original. It must say where the original is."], ["Duplicate", "The same content kept in two places. One of them will go out of date."]],
    blocks: [
      N("The table to fill in", "<p>One row per artifact. Replace the parts in angle brackets.</p>"),
      P("The table (Markdown)", `| Artifact | Source of truth | Updated by | Used next by |
|---|---|---|---|
| <artifact> | <path or link> | <you or Claude> | <session, agent or activity> |`),
      D(["Paste the prompt below.", "For each artifact, tell Claude the one real location, who updates it, and what reads it next.", "If Claude reports a duplicate, choose which copy is the real one. If Claude cannot open a source, decide how it will get a dated copy.", "Check that each template has its own single home, apart from the finished artifacts."]),
      P(PASTE, `I am a beginner. Read the artifact list in my harness agreement in CLAUDE.md. Walk through the artifacts I am using, one at a time. Ask me which location is the real one, whether I or Claude keeps it up to date, and what reads it next. Tell me about duplicates and about sources you cannot open. Then update the inventory in CLAUDE.md as a table with the columns Artifact, Source of truth, Updated by, Used next by.`),
      E(["A filled-in table in <code>CLAUDE.md</code> with no empty cells.", "A note for any source Claude could not open, such as a private design tool."]),
      X("Example answer", `<div class='scroll'><table><tr><th>Artifact</th><th>Source of truth</th><th>Updated by</th><th>Used next by</th></tr>
        <tr><td>Contact form brief</td><td>briefs/contact-form.md</td><td>Me</td><td>Build session</td></tr>
        <tr><td>Brief template</td><td>templates/brief-template.md</td><td>Claude, I approve</td><td>Whoever writes the next brief</td></tr>
        <tr><td>Design guidelines</td><td>docs/design-guidelines.md</td><td>Me</td><td>Build session</td></tr>
        <tr><td>Code changes</td><td>GitHub</td><td>Claude</td><td>Me, to review</td></tr></table></div>`) ],
    checks: ["Every artifact in my inventory has a source of truth, a maintainer (me or Claude) and a next activity", "Claude and my agents can reach the sources", "Each reusable template has one maintained home, separate from completed artifacts"] },

  { id: "c-link-the-next-activity", title: "Link the Next Activity", kind: "Exercise",
    plain: "Follow your work from one activity to the next. At each point, make sure the artifact names the other files the next activity needs, so a reader can follow the trail by itself.",
    words: [["Activity", "One piece of doing: investigate, implement, check, review."], ["Chain", "Artifacts and activities in a row: artifact → activity → artifact → activity."], ["Reference / link", "A file path, a web link or a number that tells the reader where to find something."], ["Identifier", "A short name or number for a thing, like ticket #12."], ["Context management", "Giving each activity the few things it needs and nothing more."], ["Commit trailer", "An extra labelled line at the end of a commit message. Only use it if something actually reads it."]],
    blocks: [
      D(["Write your own chain on paper. Use the example below as a pattern.", "Paste the prompt below.", "At each activity, answer: which artifact starts it, which other sources it needs, what it creates or updates.", "Say <code>yes</code> to the links you agree with. Claude adds them to your real files.", "If a link belongs in every artifact of that kind, ask Claude to add a place for it in the template."]),
      X("Two example chains", `<p><b>From the course, for an existing product:</b><br>Runtime report → investigate → Issue → implement → Code change → check → Review</p><p><b>For the contact form:</b><br>Idea → write brief → Brief → build → Code change → test in browser → Test notes</p>`),
      P(PASTE, `I am a beginner. Follow this piece of work through my pipeline with me, one activity at a time: [name the work]. For each activity ask what it reads and what it produces. Suggest the links or file paths that would let the next activity, or a fresh Claude session, find what it needs. Leave out details that activity does not need. Add only the links I agree to, in my actual files, and add a matching field to the template where it will be reused.`),
      E(["Your artifacts now contain lines such as <i>Design rules: docs/design-guidelines.md</i>.", "Your template has a heading or field for those links."]),
      S("<b>How many links?</b> Enough to continue, no more. If a reader would not open it for this activity, leave it out.") ],
    checks: ["I followed one chain of activities and know what each reads and produces", "The useful links or identifiers are in my actual artifacts", "Reusable reference fields are reflected in my templates"] },

  { id: "c-update-the-context-after-a-change", title: "Update the Context After a Change", kind: "Exercise",
    plain: "Plans change. When they do, some documents must be updated and others must stay as they were. This step takes one real change and works out which is which.",
    words: [["Living document", "Describes how things are now, so it gets updated. Example: the brief."], ["Historical record", "Describes what happened or was decided at a moment in time, so it is never rewritten. Example: a test report from last week."], ["Supersede", "Replace with a newer one while keeping the old one for its reasoning. A new decision record supersedes the old one."], ["Outdated", "No longer true."], ["Update responsibility", "Who updates a document, and at what point in the pipeline."]],
    blocks: [
      D(["Think of one real change in your project: a requirement that changed, a different design choice, or something you found out that changes the build.", "Paste the prompt below and describe the change.", "Claude proposes updates. Approve the ones you agree with.", "Check that Claude left the historical records alone.", "Make sure <code>CLAUDE.md</code> now says who updates which living document, and when."]),
      P(PASTE, `I am a beginner. Ask me for a real change or new finding from this project. Help me work out which living documents and links it affects. Propose the updates one at a time. Tell me which records describe the past and should stay as they are, and how a reader can tell that an old source has been replaced. Apply only the updates I agree to. Then record in my harness agreement in CLAUDE.md who updates each living document and at what point in the pipeline.`),
      E(["A list of documents to update and a list to leave alone.", "The updated documents, after your approval.", "A new line or two in <code>CLAUDE.md</code> about who updates what."]),
      X("Example answer", `<p><b>Change:</b> the phone number field is now optional.</p><ul><li><b>Update:</b> the brief (it describes what the form must do now).</li><li><b>Leave alone:</b> last week's test notes (they describe what was tested then).</li><li><b>Rule added to CLAUDE.md:</b> when a requirement changes, Claude updates the brief before changing code, and I approve the brief.</li></ul>`),
      S("<b>Where do the how-to instructions go?</b> Only record who is responsible here. The detailed steps go into a skill in the next module.") ],
    checks: ["I took a real change and updated the living documents and references it affects", "Historical records stayed intact", "The update responsibility is recorded in my harness"] },

  { id: "c-test-the-trail-in-a-fresh-session", title: "Test the Trail in a Fresh Session", kind: "Exercise",
    plain: "The final test for this module. A new Claude session starts from one artifact and tries to find everything else by following the links. If it gets lost, the trail has a gap.",
    words: [["Trail", "The path from one artifact to the next through their links."], ["Inaccessible source", "Something the link points to that Claude cannot open."], ["Conflicting versions", "Two sources that say different things about the same point."]],
    blocks: [
      D(["Start a new Claude session in your project folder.", "Paste the prompt below and replace the square brackets with your starting artifact.", "Check Claude's explanation against what you know is true.", "Fix every gap that would stop the next activity, in the files themselves. Then test again in another new session."]),
      P(FRESH, `Start from [@your artifact file] and follow its links. Explain the current goal, the decisions that matter, and the next activity. List any source you cannot open, any versions that disagree, and any missing context. For each thing you tell me, name the file it came from.`),
      E(["The current goal, stated correctly, including your latest change.", "The next activity, named correctly.", "A file name behind each statement.", "A short list of problems, or none."]),
      S("<b>Claude describes the old plan?</b> A living document was not updated, or an old copy still exists. Go back one step and fix it.") ],
    checks: ["A fresh Claude session found the current information and followed the references to the next activity", "The gaps that blocked the next activity are resolved", "I know when and how I update the living documents when the work changes"] }
  ]
});
