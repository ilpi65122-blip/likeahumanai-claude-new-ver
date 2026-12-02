MODULES.push({
  id: "agents", title: "Agents",
  blurb: "Hand one clearly limited job from your skill to a helper, called a subagent. You write a reusable prompt for that kind of job, connect it to your skill, and check what comes back.",
  lesson: [
    { h: "Who is who", html: `<ul><li><b>You</b> set the direction.</li><li>The <b>session</b> is the Claude you are talking to. It coordinates, hands out work and puts the results together.</li><li>A <b>subagent</b> is a helper that the session starts for one focused job. It has its own separate memory (its own <b>context window</b>). It receives a prompt, does the job, and sends back a result.</li></ul><p>A subagent does <b>not</b> see your conversation. It only knows what the prompt tells it, plus what it looks up with its tools.</p>` },
    { h: "When can two jobs run at the same time?", html: `<div class='scroll'><table><tr><th>Situation</th><th>Example from the slides</th><th>What to do</th></tr>
      <tr><td>One job needs the other's result</td><td>The login form needs the login endpoint to exist first</td><td>Do them one after the other</td></tr>
      <tr><td>Both jobs edit the same file</td><td>Two subagents both change <code>checkout.ts</code></td><td>Give the file to one of them, or do them one after the other</td></tr>
      <tr><td>The jobs are independent</td><td>A UI review, an AI review and an API review</td><td>Run them together and collect the results</td></tr></table></div>` },
    { h: "A custom subagent is a small settings file", html: `<p>In Claude Code a custom subagent is a Markdown file in <code>.claude/agents/</code>. The top of the file holds settings such as its name, a description, which model it uses, which tools it may use and which it may not. The slides give six reasons to make one:</p>
      <ol><li><b>Point of view:</b> it works as a reviewer, a researcher or an implementer.</li><li><b>Context management:</b> it gets focused information and brings back a short result.</li><li><b>Parallel work:</b> independent jobs run at the same time.</li><li><b>Hooks:</b> automatic checks or actions attached to that helper.</li><li><b>Tools and permissions:</b> you control what it can open and change.</li><li><b>Model:</b> you match capability, speed and cost to the job.</li></ol>
      <p>The file defines the worker. The prompt you send supplies the task.</p>` },
    { h: "A prompt template has a fixed part and a changing part", html: `<div class='scroll'><table><tr><th>Fixed instructions (same every time)</th><th>Dynamic context (the session fills this in)</th></tr>
      <tr><td>Method: how to approach the work</td><td>The assignment: this particular job</td></tr>
      <tr><td>Boundaries: what it is responsible for and where to stop</td><td>Artifacts: the files and sources it needs</td></tr>
      <tr><td>Return format: what to send back and in what shape</td><td>Constraints: limits for this run only</td></tr></table></div>
      <p>You maintain the instructions in one place and only change the context for each task.</p>` },
    { h: "Extra from the slides: four ways to drive a build", html: `<ul><li><b>Spec-driven:</b> you write down what the system must do before any code exists.</li><li><b>Test-driven:</b> a test is written first, and the code is done when the test passes. With agents, a different agent writes the test than the one that writes the code.</li><li><b>Design-driven:</b> the screens are designed first and the build is checked against them.</li><li><b>Domain-driven:</b> the names and concepts are agreed first, in a glossary.</li></ul><p>The slides stack these in layers with spec-driven at the centre. You do not need them for the exercises.</p>` }
  ],
  steps: [
  { id: "a-choose-what-to-delegate", title: "Choose What to Delegate", kind: "Text",
    plain: "Understand the division of work before you set anything up. The session stays in charge. A helper takes one job and reports back.",
    words: [["Delegate", "Hand a job to someone else. Here, to a subagent."], ["Subagent", "A helper Claude that the session starts for one job. The course also calls it a worker."], ["Dispatch", "Send the job to the subagent."], ["Collect", "Receive what the subagent sends back: findings or changed files."], ["Working area", "The folder the subagent is allowed to change files in."], ["Workflow coordination", "Deciding what happens when. This stays with the session."]],
    blocks: [
      N("How one delegated job flows", `<ol><li>The session follows your skill.</li><li>It fills in a prompt template for one job.</li><li>It sends that job to a subagent.</li><li>It collects the result or the changed files.</li><li>It continues with the next step of the skill.</li></ol>`),
      D(["Before asking Claude, say out loud what the session should keep doing.", "Say what a subagent could take over.", "Say what the subagent would need to receive, and what it should send back.", "Remember the rule for these exercises: the session keeps the coordination and everything to do with Git. Subagents only return findings, or change files in the area the session gives them."]),
      X("Example answer", `<ul><li><b>Session keeps:</b> following the build skill, making the branch, committing, asking me.</li><li><b>Subagent could do:</b> check the finished form against the brief.</li><li><b>It needs:</b> the brief and the names of the changed files.</li><li><b>It returns:</b> a list of what matches and what does not.</li></ul>`) ],
    checks: ["I explained what the session keeps doing and what a subagent could take over", "I know the session fills the assignment, dispatches, collects and continues"] },

  { id: "a-select-a-bounded-assignment", title: "Select a Bounded Assignment", kind: "Exercise",
    plain: "Pick one job from the skill you already ran that would be useful to hand over. It must have a clear start, a clear end and a clear result.",
    words: [["Bounded", "With clear limits: what it covers and where it stops."], ["Assignment", "The job you hand over."], ["Dependency", "Something that must be finished first because this job needs its result."], ["Editing conflict", "Two workers changing the same lines of the same file."], ["In parallel", "At the same time as another job."], ["Endpoint", "The part of a program that receives a request, for example the address a form sends its data to."]],
    blocks: [
      N("Four kinds of job that work well", `<ul><li>Investigate the relevant code and report back.</li><li>Implement one limited change.</li><li>Review an implementation against its requirements.</li><li>Propose updates to living documents.</li></ul>`),
      D(["Paste the prompt below.", "Choose one job. A review is the easiest first choice, because it changes no files.", "Answer: what is the helper responsible for, where does it stop, what does it send back, what must exist first?", "Decide whether it could run at the same time as something else."]),
      P(PASTE, `I am a beginner. Read the skill I ran. Ask me where a separate investigation, implementation or review would help. Help me choose one job with clear limits. For that job, help me state what the worker is responsible for, where it stops, what it returns, what must exist before it starts, and whether it can run alongside other work. Explain the difference between needing an earlier result and two workers editing the same code. Do not assume that touching the same file means touching the same code.`),
      E(["One chosen job and the step of the skill it belongs to.", "A short list: inputs, what it returns, what it depends on.", "A yes or no on running it in parallel, with the reason."]),
      X("Example answer", `<ul><li><b>Job:</b> review the contact form against the brief.</li><li><b>Place in the skill:</b> after the build step, before I check.</li><li><b>Inputs:</b> the brief, the list of changed files.</li><li><b>Returns:</b> for each requirement: met, not met, or unclear.</li><li><b>Depends on:</b> the build step being finished.</li><li><b>Parallel:</b> yes. It only reads.</li></ul>`) ],
    checks: ["I chose one bounded job and where it sits in the skill", "Its inputs, expected return and dependencies are identified", "I know whether it can run alongside other work"] },

  { id: "a-configure-your-worker", title: "Configure Your Worker", kind: "Exercise",
    plain: "Decide whether the ordinary helper is good enough or whether a specially set-up one would help. If you make a special one, give it only the settings this job needs.",
    words: [["General-purpose worker", "The ordinary helper that is available without any setup."], ["Custom subagent", "A helper with its own settings file."], ["Configuration", "The settings: model, tools, permissions, working area."], ["Permissions", "What the helper is allowed to do."], ["Model", "Which Claude model the helper runs on."], ["Hook", "An automatic check or action that runs at a fixed moment, such as after every file edit."], ["Standing instructions", "Instructions stored in the agent file that apply to every job it gets."], ["Worktree", "A second folder showing the same repo on another branch. It keeps the helper's files apart from yours."], ["Shell access", "Permission to run commands on your computer."]],
    blocks: [
      D(["Paste the prompt below.", "Listen to whether Claude thinks a custom subagent is worth it for your job. Either answer is fine.", "If yes, decide its model, its tools, what it may and may not do, and where it works.", "Ask which limits are truly enforced by the settings and which only work if the helper follows instructions.", "Approve the creation of the settings file, or note that you use the ordinary helper."]),
      P(PASTE, `I am a beginner. Use the job I chose to explain whether a custom subagent would help or whether an available general-purpose worker is enough. Check which settings my version of Claude Code supports for subagents. Help me choose its model, tools, permissions, working area and any useful hooks, and explain each choice in one plain sentence. Tell me clearly which limits are enforced by the settings and which depend on the worker following instructions. Keep Git and workflow coordination with the main session. If I decide on a custom subagent, create a minimal definition in .claude/agents/ with only the settings this job needs.`),
      E(["A recommendation: custom subagent or ordinary helper, with the reason.", "If custom: a new file such as <code>.claude/agents/brief-reviewer.md</code>.", "A plain list of what the settings enforce and what relies on instructions."]),
      N("Two cautions from the course", `<ul><li>A worktree keeps the helper's <b>files</b> apart. It does not stop the helper from running Git commands.</li><li>Shell access lets a helper run commands beyond the checks you meant it to run. Give it only when the job needs it.</li></ul>`),
      X("Example answer", `<p>Custom subagent <b>brief-reviewer</b>. Tools: read and search only, so it cannot change files. That limit is enforced by the settings. Its instruction to report only against the brief relies on it following instructions. No worktree needed, because it writes nothing.</p>`) ],
    checks: ["I decided whether an available worker is enough or a custom subagent adds something", "The worker has its model, tools, permissions and working environment decided", "I know what the configuration enforces and what relies on instructions"] },

  { id: "a-write-and-fill-a-prompt-template", title: "Write and Fill a Prompt Template", kind: "Exercise",
    plain: "Write the message the session will send to the helper, as a reusable template. Part of it is always the same. Part of it changes with each job.",
    words: [["Prompt template", "A reusable message with blanks for the details of each job."], ["Fixed instructions", "The part that never changes: method, boundaries, return format."], ["Dynamic context", "The part the session fills in each time: the job, the files, the limits for this run."], ["Return format", "The shape of the answer, for example a list with a status for each item."], ["Blocker", "Something that stops the helper from finishing."], ["Filled prompt", "The template with the blanks completed for one real job."]],
    blocks: [
      D(["Paste the prompt below.", "Check the template has two clearly separate parts: fixed and dynamic.", "Read the filled version as if you were the helper and knew nothing else. Could you start?", "If something is missing, add it to the dynamic part.", "Approve saving it in the skill's <code>prompts/</code> folder. If several skills will use it, save it in a shared place."]),
      P(PASTE, `Turn the job I chose into a reusable prompt template. Separate two parts. Fixed instructions: the method, the boundaries including where to stop, and the return format including results, checks done and blockers. Dynamic context, as blanks the session fills in: the particular assignment, the relevant artifacts and working location, and constraints for this run. Point to my existing templates and shared rules instead of copying them. Then show me a filled version for my current work, and list anything the worker would still be missing before I send it. Save the template in the prompts folder of my skill.`),
      E(["A template file such as <code>.claude/skills/build-from-brief/prompts/review-prompt.md</code>.", "A filled version shown in the chat.", "A list of missing context, or a statement that there is none."]),
      X("Example template", `<div class='prompt'><pre># Review against a brief

## Fixed instructions
Method: read the brief, then each changed file. Check every
requirement in the brief, one by one.
Boundaries: do not change any file. Stop after the report.
Return format: for each requirement write met, not met or
unclear, with the file you looked at. List blockers at the end.

## Filled in by the session
Assignment: {what to review}
Brief: {path to the brief}
Changed files: {list}
Constraints for this run: {any}</pre></div>`),
      S("<b>Different jobs need different templates.</b> A review and an implementation have different methods and return different things, even when the same helper does both.") ],
    checks: ["The template separates fixed method, boundaries and return format from the dynamic assignment context", "It is saved in prompts/ or a shared location with one maintained home", "The filled prompt would let the worker begin without the session's conversation"] },

  { id: "a-connect-the-worker-to-your-skill", title: "Connect the Worker to Your Skill", kind: "Exercise",
    plain: "Add the delegation to your skill. The right step must say when to start the helper, what to send it, how to take back the result, and what to do if it gets stuck.",
    words: [["Prerequisites", "What must be true before the helper is started."], ["Launch", "Start the helper."], ["Integrate", "Bring the helper's changes into the main work."], ["Read-only worker", "A helper that only reads and reports."], ["File-changing worker", "A helper that edits files. It needs its own working area that the session can inspect."], ["Orchestration", "The skill's instructions for who does what and in which order."]],
    blocks: [
      D(["Paste the prompt below.", "Open <code>SKILL.md</code> and find the step that changed.", "Check that it answers the five questions below.", "Check that it names the prompt template by file path and does not contain a copy of it."]),
      N("The step must answer five questions", `<ol><li>Which prompt template and which worker?</li><li>How does the session find and fill in the details for this job?</li><li>What must be true before launch, and what can run in parallel?</li><li>How does the session collect the result and check it?</li><li>What happens when information is missing, the helper fails or is interrupted, and how is its working area cleaned up?</li></ol>`),
      P(PASTE, `Use the worker I selected and the prompt template we wrote. Update the right step of my skill so it states: which template and which worker to use, how the session gets and fills in the assignment details, what must be true before launch and what may run in parallel, how the session collects the findings or file changes and checks them, and what happens on missing context, failure or interruption, including cleaning up the working area. Point to the prompt template and output formats by file path instead of copying them. Keep all Git operations with the main session. Show me the changed step.`),
      E(["One updated step in <code>SKILL.md</code> that covers all five questions.", "File paths to the template and the agent, and no copied text."]),
      X("Example of the updated step", `<p><b>Step 3. Review.</b> When the build step has finished and the page loads: fill <code>prompts/review-prompt.md</code> with the brief path and the list of changed files, and send it to the <b>brief-reviewer</b> subagent. Collect its report. If every requirement is met, go to step 4. If any is not met, fix it and send the review again. If the reviewer reports a blocker or returns nothing, stop and ask me.</p>`) ],
    checks: ["The skill step names the template, the worker and the prerequisites for launch", "It says how the session fills the context, collects the return and handles a blocker", "It references the prompt template and output formats instead of copying them"] },

  { id: "a-dispatch-inspect-and-reuse", title: "Dispatch, Inspect and Reuse", kind: "Exercise",
    plain: "Run the skill with the helper connected and look at three things: the message that was sent, what came back, and what the session did next. Then fill the same template for a second job to prove it is reusable.",
    words: [["Dispatch", "Send the job to the helper."], ["The return", "What the helper sent back."], ["Agent configuration", "The helper's settings file."], ["Skill's orchestration", "The step in the skill that says when and how to use the helper."]],
    blocks: [
      D(["Run your skill on the chosen job.", "Ask Claude to show you the filled prompt it sent, the helper's return, and its own next step.", "Note anything that was missing or wrong.", "Paste the prompt below so each fix goes to the right place.", "Look at the second filled prompt. Run it if suitable work is available. If not, write down that the second run is untested."]),
      N("Where does each fix go?", `<div class='scroll'><table><tr><th>The problem was...</th><th>Fix it in...</th></tr>
        <tr><td>The helper could do something it should not, or lacked a tool</td><td>The agent configuration</td></tr>
        <tr><td>The method, limits or answer shape were unclear for every job of this kind</td><td>The fixed part of the prompt template</td></tr>
        <tr><td>This job's details were missing</td><td>The dynamic part, and how the session fills it</td></tr>
        <tr><td>A document it produced lacked a section</td><td>The artifact template</td></tr>
        <tr><td>It was started at the wrong moment or the result was mishandled</td><td>The skill's step</td></tr></table></div>`),
      P(PASTE, `Compare the assignment that was sent with what the worker returned and the corrections I made. Help me decide where each problem belongs: the fixed prompt instructions, the assignment-specific context, the worker configuration, an artifact template, or the skill. Update that one source and tell me what you changed. Then fill the same prompt template for a second assignment of the same kind, show it to me, and tell me whether the fixed part still fits without changes.`),
      E(["The sent prompt, the return and the next step, shown side by side.", "One or more small edits, each in a single place.", "A second filled prompt in which only the dynamic part is different."]) ],
    checks: ["I ran the connected skill and inspected the filled prompt, the return and the next step", "I filled the template for a second assignment, ran it or recorded it as untested", "Each correction went to its one maintained home"] },

  { id: "a-show-the-complete-handoff", title: "Show the Complete Handoff", kind: "Exercise",
    plain: "Get ready to show one complete delegation from start to finish. This is what you present at the show and tell at the end of the course.",
    words: [["Show and tell", "The moment where participants show each other what they built."], ["Complete dispatch", "One delegation from the template to the session's next step."]],
    blocks: [
      D(["Collect four things: the prompt template, the filled version for your first job, the result that came back, and what the session did next.", "Prepare one sentence on what changed for the second job, and whether you ran it.", "Prepare one sentence on the helper's limits: what it may do and where it stops.", "If you want to rehearse, paste the prompt below."]),
      P(PASTE, `Help me rehearse a two-minute explanation of one complete delegation in this project. Ask me to show, in order: the prompt template, the filled assignment, the collected result, and the session's next step. Then ask me what changed for the second assignment and whether it ran. Tell me in plain words if any part is unclear or missing.`),
      E(["You can show all four things without searching for them.", "You can explain the helper's limits and how the template is reused."]),
      S("<b>What comes next?</b> Add delegation only where it helps your real work. Use what you learn to improve your <code>CLAUDE.md</code>, templates and skills.") ],
    checks: ["The session dispatched a templated assignment, collected and checked the result, and continued", "I can explain the worker's boundaries and how the template is reused", "I can show one complete dispatch, start to finish, at the show and tell"] }
  ]
});
