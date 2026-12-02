MODULES.push({
  id: "skills", title: "Skills",
  blurb: "Write down, once, how Claude should carry out one phase of your pipeline. Then run it, correct it, and run it again in a new session until it works without your help.",
  lesson: [
    { h: "What a skill is", html: `<p>A skill is a folder with written instructions that Claude follows to carry out one phase of your work. You write the instructions once and Claude uses them every time. The slides put it this way: skills guide the work, artifacts carry the context.</p>
      <p>Inside a skill, the work always has the same four parts: <b>read the inputs → do the steps → check → create or update the outputs</b>.</p>` },
    { h: "Where does an instruction belong?", html: `<div class='scroll'><table><tr><th>If the instruction is about...</th><th>Put it in...</th></tr>
      <tr><td>A rule that is always true in this project</td><td><code>CLAUDE.md</code> (the project agreement)</td></tr>
      <tr><td>What a document should contain</td><td>An output template</td></tr>
      <tr><td>How to carry out a phase, step by step</td><td>A skill</td></tr></table></div>` },
    { h: "Six things a skill may have to manage", html: `<div class='scroll'><table><tr><th>Category</th><th>The steps it covers</th><th>In plain words</th></tr>
      <tr><td>Artifact lifecycle</td><td>Create → Read → Update → Archive</td><td>Keeping documents current as the work moves on</td></tr>
      <tr><td>Branch and Git lifecycle</td><td>Commit → Rebase → Fast-forward → Delete branch</td><td>Keeping work separate, saving it, joining it into main, cleaning up</td></tr>
      <tr><td>Task lifecycle</td><td>Select → Assign → Execute → Close</td><td>What can start now, what must wait, what counts as finished</td></tr>
      <tr><td>Agent lifecycle</td><td>Configure → Launch → Collect result → Terminate</td><td>Handing work to a helper and getting the result back</td></tr>
      <tr><td>Checks and decisions</td><td>Validate → Review → Approve or Reject</td><td>What proves it is ready, and who says yes</td></tr>
      <tr><td>Failure and recovery</td><td>Detect → Diagnose → Retry → Escalate</td><td>What to do when something is missing or goes wrong</td></tr></table></div>` },
    { h: "The trainers' example", html: `<p>The slides show a finished build skill with twelve steps, such as: read the tickets, fill a prompt template for each one, start helper agents, collect their results, make one commit per ticket, have the result reviewed, and open pull requests. Each step has one job, one owner and one result. They use one skill for each stage: plan, tickets, build, review, refine. Yours will be much smaller. Start with one skill.</p>` }
  ],
  steps: [
  { id: "s-choose-what-to-make-repeatable", title: "Choose What to Make Repeatable", kind: "Text",
    plain: "Think of something you have told Claude more than once. Decide where that instruction should live so you never have to repeat it. Then get to know what a skill folder looks like.",
    words: [["Skill", "A folder of written instructions for one phase of work."], ["SKILL.md", "The main file in the folder. It explains how the work proceeds."], ["formats/", "A folder inside the skill for output templates that only this skill uses. Optional."], ["prompts/", "A folder inside the skill for templates of tasks you hand to helper agents. You add these in the Agents module."], ["Discovery location", "The place your tool looks for skills. In Claude Code that is the <code>.claude/skills/</code> folder inside your project."]],
    blocks: [
      D(["Write down one instruction you have given Claude more than once.", "Use the table in the lesson above to decide where it belongs: <code>CLAUDE.md</code>, a template, or a skill. Write down why.", "Read the folder layout below so you recognise it in the next step. You do not create anything yet."]),
      P("What a skill folder looks like", `my-skill/
├── SKILL.md     (instructions for carrying out the phase)
├── formats/     (output templates owned by this skill, if needed)
└── prompts/     (templates for delegated tasks, added later)`),
      X("Example answer", `<p><b>Repeated instruction:</b> Before you build, read the brief and the design guidelines, and make a branch first.</p><p><b>Where it belongs:</b> a skill, because it is about how to carry out the build phase step by step.</p>`),
      S("<b>Shared templates</b> can stay in your <code>templates/</code> folder. A skill can point to them. You only move a template into <code>formats/</code> when one skill alone uses it.") ],
    checks: ["I named one instruction I keep repeating and decided where it should live", "I know the three parts of a skill folder: SKILL.md, formats/ and prompts/"] },

  { id: "s-choose-a-phase-to-run", title: "Choose a Phase to Run", kind: "Exercise",
    plain: "Pick the one phase of your pipeline you need next. Decide what must be ready before it starts, what it should produce, and where it stops. Then let Claude create an empty skill for it.",
    words: [["Phase", "One stage of your pipeline, such as build or review."], ["Starting conditions", "What must already exist before the phase can begin."], ["Intended result", "What the phase should leave behind when it finishes."], ["Stopping point", "Where the phase ends and hands over."], ["Skeleton", "An almost empty first version: the folder and a file with headings."]],
    blocks: [
      D(["Paste the prompt below.", "Choose one phase. Leave the other phases for later.", "Answer Claude's questions about what starts it, what it produces and where it ends.", "Approve when Claude asks to create the folder and file.", "Open the new <code>SKILL.md</code> and check it states the purpose, the starting conditions and the intended result."]),
      P(PASTE, `I am a beginner. Read my pipeline in CLAUDE.md and ask which phase I need next. Help me define, for that one phase: what must be available before it starts, what it should produce or change, what must still be true when it finishes, and where it stops. Use my actual work and the responsibilities already in my agreement. Explain any word I might not know in one short sentence. Then create a skill skeleton for that phase in .claude/skills/ and write its purpose, starting conditions and intended result into SKILL.md. Tell me the name I type to run it.`),
      E(["A new folder such as <code>.claude/skills/build-from-brief/</code> with a <code>SKILL.md</code> inside.", "The file starts with a short name and description, followed by your purpose, starting conditions and intended result.", "Claude tells you how to run it, usually by typing a slash and the skill name."]),
      X("Example answer", `<ul><li><b>Phase:</b> build.</li><li><b>Starts when:</b> a brief exists and I have signed it off.</li><li><b>Produces:</b> the code change on its own branch, plus test notes.</li><li><b>Must stay true:</b> the rest of the site still works.</li><li><b>Stops:</b> before merging. I check first.</li></ul>`) ],
    checks: ["I chose the phase I need next and defined where it starts and ends", "One skill skeleton exists in the location my tool supports", "Its purpose, starting conditions and intended result are recorded"] },

  { id: "s-connect-your-output-templates", title: "Connect Your Output Templates", kind: "Exercise",
    plain: "Tell the skill which templates it should use for the things it creates, where those templates are, and where the finished documents go.",
    words: [["Output template", "A template for something this phase produces."], ["One maintained home", "The single place where a template is kept and updated."], ["Reference", "A line in the skill that names the template's file path. The content is not copied in."], ["Preserve existing content", "When updating a document, keep what is already in it."]],
    blocks: [
      D(["Paste the prompt below.", "For each thing the phase creates or updates, confirm which template it uses.", "Decide where each finished document is saved.", "Read the updated <code>SKILL.md</code>. It should name file paths and should not contain copies of the templates."]),
      P(PASTE, `I am a beginner. Look at my templates and at the skill we just created. Help me work out which artifacts this phase creates or updates, and which template each one uses. In SKILL.md, point to each template in its one maintained home by file path, without copying its content, and state where each completed artifact is saved. If a template is used by this skill only, ask me whether to move it into the skill's formats folder, and update every reference if I say yes. Keep existing content when a document is updated.`),
      E(["A short section in <code>SKILL.md</code> that lists each output, its template and where it is saved.", "No template exists in two places."]),
      X("Example answer", `<div class='scroll'><table><tr><th>This phase creates or updates</th><th>Template</th><th>Saved in</th></tr>
        <tr><td>Test notes</td><td>templates/test-notes-template.md</td><td>notes/</td></tr>
        <tr><td>The brief (updates it when a requirement changes)</td><td>templates/brief-template.md</td><td>briefs/</td></tr></table></div>`) ],
    checks: ["Every template this phase uses is matched to the artifacts it creates or updates", "The skill records where it reads each template and where completed artifacts go", "Each template has one maintained home"] },

  { id: "s-work-out-what-the-skill-must-manage", title: "Work Out What the Skill Must Manage", kind: "Exercise",
    plain: "Before writing the steps, find the decisions hiding in the phase. The six categories from the lesson are a checklist for that. Some will not apply to you. Say so on purpose and move on.",
    words: [["Lifecycle", "The stages a thing goes through from start to end."], ["Commit", "One saved set of changes in Git, with a message."], ["Coherent commit", "A commit that contains one complete change and nothing unrelated."], ["Integrate", "Bring the changes into the main branch."], ["Rebase, fast-forward", "One way to integrate that keeps the history in a straight line. It is one option. Use the approach you chose in Blueprint."], ["Delegate", "Hand a piece of work to a helper agent."], ["Compile or type check", "A check that the code is valid. It does not show that it behaves correctly."], ["Unit test", "A small automatic test of one piece of code."], ["Browser check", "Opening the result in a browser and trying it."]],
    blocks: [
      N("The six questions, in plain words", `<ol><li><b>Documents:</b> which documents does this phase create, read or update, and what triggers an update?</li><li><b>Git:</b> how is the work kept separate, saved and joined into main?</li><li><b>Tasks:</b> what can start now, what must wait, and what counts as done?</li><li><b>Agents:</b> is any work handed to a helper? For now you can answer no and add this in the next module.</li><li><b>Checks:</b> what shows the work is ready, and who decides?</li><li><b>Problems:</b> what happens when information is missing, a check fails, or the session is interrupted?</li></ol>`),
      D(["Paste the prompt below.", "Claude proposes a short workflow. Walk through it together.", "For each of the six categories, either make a decision or say <code>does not apply</code>.", "For Git, decide two things: what belongs in one commit, and how changes reach the main branch.", "Check that your decisions are now written in <code>SKILL.md</code>."]),
      P(PASTE, `I am a beginner. Read my harness agreement, the relevant artifacts and my templates. Start from the result this phase must produce and the conditions that must hold. Propose a short workflow and walk through it with me. Then go through these six categories one at a time to find decisions we have not made: artifact lifecycle, branch and Git lifecycle, task lifecycle, agent lifecycle, checks and decisions, failure and recovery. For each one, explain it in one plain sentence, offer two or three concrete options based on my current work, and let me choose or say it does not apply. For each check, tell me what it actually proves. Write my decisions into the skill, pointing to existing files and templates instead of copying them.`),
      E(["A workflow of about 4 to 8 steps.", "Six short conversations, one per category.", "A section in <code>SKILL.md</code> with your decisions, including the categories marked as not applying."]),
      X("Example answer", `<ul><li><b>Documents:</b> read the brief; update it only if I change a requirement.</li><li><b>Git:</b> one branch per brief; one commit per finished brief; I merge after checking.</li><li><b>Tasks:</b> one brief at a time; done when the Done when list in the brief is true.</li><li><b>Agents:</b> does not apply yet.</li><li><b>Checks:</b> Claude confirms the page loads without errors; I try the form in the browser and decide.</li><li><b>Problems:</b> if the brief is unclear, stop and ask me. Do not guess.</li></ul>`),
      S("<b>Keep the categories apart.</b> Commits are a Git matter. Keeping the brief up to date is a document matter.") ],
    checks: ["I worked through the six categories and marked the ones that do not apply", "The sequence and its operational decisions are settled and captured in the skill", "I decided what makes one coherent commit and how changes reach the main branch"] },

  { id: "s-write-and-inspect-the-steps", title: "Write and Inspect the Steps", kind: "Exercise",
    plain: "Turn the workflow into steps that Claude can follow without you filling in gaps. Each step says what to read, what to do, and how to know what comes next.",
    words: [["Executable instructions", "Steps clear enough to follow exactly."], ["Leaves behind", "What exists after the step: a file, a change, a result."], ["Recovery behaviour", "What the skill says to do when something goes wrong."], ["Shared rules", "Rules already written in <code>CLAUDE.md</code>. The skill points to them and does not repeat them."]],
    blocks: [
      D(["Stay in the same session.", "Paste the prompt below.", "Read each step and ask yourself: could a new session do this without asking me?", "Check that the skill says when Claude must stop and ask you, and what you need to see in order to decide.", "Talk your current piece of work through the steps. Fix what does not fit. Leave out things you might need one day."]),
      P(PASTE, `Turn the decisions from this session into the steps of the skill. For each step, state what it reads, what it does, what it leaves behind, and what decides the next action. Name the real templates, file locations and commands from my project. State when to stop and ask me, what information I need to decide, and what you can continue with after my decision. Point to existing rules and templates instead of repeating them. Then walk me through the result against my current piece of work so I can correct it. Only include what this run needs.`),
      E(["Numbered steps in <code>SKILL.md</code>, each with reads, does, leaves behind and next.", "At least one step that says to stop and ask you.", "A spoken walk-through of your current work, step by step."]),
      X("Example of one well-written step", `<p><b>Step 2. Build.</b> Reads: the brief in <code>briefs/</code> and <code>docs/design-guidelines.md</code>. Does: makes the change on the branch from step 1. Leaves behind: changed files, not yet committed. Next: if the page loads without errors, go to step 3; if not, fix and try again, and after two failed tries stop and ask me.</p>`) ],
    checks: ["Each step says what it reads, what it leaves behind and what determines the next action", "The skill names when to ask me and what I need to decide", "I walked the skill through my current change and resolved the decisions this run needs"] },

  { id: "s-run-correct-and-run-again", title: "Run, Correct and Run Again", kind: "Exercise",
    plain: "Run the skill on real work. First predict what it will do, then compare. Every time you have to step in, note it, and afterwards put the fix in the right place so the next run goes better.",
    words: [["Run the skill", "Ask Claude to follow it. In Claude Code, type a slash and the skill name, or ask for it by name."], ["Predict", "Write down beforehand what you expect it to read and produce."], ["This run's assignment", "Details that apply only to the job you are doing right now."], ["Untested", "Written down but not yet tried."]],
    blocks: [
      D(["On paper, write what you expect the skill to read and to produce.", "Run the skill on your chosen piece of work.", "Compare the result with your prediction.", "Correct the result with Claude in the <b>same session</b> until it is useful.", "Keep a list of every time you had to add information, correct a step, make a decision you had not planned, or repair a document.", "Paste the prompt below so Claude puts each fix where it belongs."]),
      N("Where does each fix go?", `<div class='scroll'><table><tr><th>The problem was...</th><th>Fix it in...</th></tr>
        <tr><td>A step was wrong or missing</td><td>The skill</td></tr>
        <tr><td>A document lacked a heading or field</td><td>The template</td></tr>
        <tr><td>Background information was wrong or absent</td><td>The source document, such as the brief or the guidelines</td></tr>
        <tr><td>It only mattered for this one job</td><td>Nowhere permanent. It belongs to this run.</td></tr></table></div>`),
      P(PASTE, `Use the corrections I gave and the final result we reached in this session. Sort them: which guidance should be reused every time, and which applied only to this job. Update the skill, or the template or source document it points to, keeping each one responsible for its own thing. Then tell me exactly which change I should test in a fresh run, and what has not been tested yet.`),
      E(["A list of your corrections, each marked reusable or one-off.", "Small edits to the skill, a template or a source document.", "One sentence naming what to test next, and a short list of what is still untested."]) ],
    checks: ["I predicted the run, compared the actual output and corrected it until useful", "Each correction went to the right source: skill, template, document or this run's assignment", "I know what has actually run and what remains untested"] },

  { id: "s-run-your-skill-in-a-fresh-session", title: "Run Your Skill in a Fresh Session", kind: "Exercise",
    plain: "The real test. A new session, with none of your earlier explanations, runs the skill on real work. You watch and do not help.",
    words: [["Without steering", "You do not correct or hint while it runs."], ["Inputs", "The files the skill needs to read at the start."], ["Maintained source", "The real home of the instruction: the skill, the template or the document."]],
    blocks: [
      D(["Start a new Claude session in your project folder.", "Run the skill on suitable real work. Type a slash and the skill name, then name the work.", "Watch three things: does it find its inputs, does it follow the steps, does it leave a usable result?", "Do not help while it runs. Write down where you wanted to.", "Afterwards, fix those gaps in the skill, template or document. Run the affected part again."]),
      P(FRESH, `/[your-skill-name] [name the piece of work, for example the brief file]`),
      E(["Claude reads the files the skill names, without asking you where they are.", "It follows the steps in order and stops where the skill says to ask you.", "A usable result at the end."]),
      N("What to be ready to show", `<p>The output, one correction you made, and the revised instruction. Then say in two sentences what this run proved and what is still untested.</p>`),
      S("<b>What comes next?</b> Write the next skill only when you reach that phase. Reuse the shared rules and templates you already have.") ],
    checks: ["I ran the skill in a fresh session on real work, without steering it", "I checked its outputs and captured the guidance I had to add", "The next skill is clear, and I know what remains untested"] }
  ]
});
