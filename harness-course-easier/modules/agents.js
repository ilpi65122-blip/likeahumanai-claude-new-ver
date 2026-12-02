MODULES.push({
  id: "agents", title: "Agents",
  blurb: "Give one small, clear job from your skill to a helper. That helper is called a subagent. You write a reusable message for that kind of job, link it to your skill, and check what comes back.",
  lesson: [
    { h: "Who is who", html: `<ul><li><b>You</b> decide what should happen.</li><li>The <b>session</b> is the Claude you are talking to. It plans, hands out jobs and puts the results together.</li><li>A <b>subagent</b> is a helper that the session starts for one job. It has its own separate memory (its own <b>context window</b>). It gets a message, does the job, and sends back a result.</li></ul><p>A subagent does <b>not</b> see your chat with the session. It only knows what the message tells it. It can look up more with its own <b>tools</b>, such as reading or searching files.</p>` },
    { h: "When can two jobs run at the same time?", html: `<div class='scroll'><table><tr><th>Situation</th><th>Example</th><th>What to do</th></tr>
      <tr><td>One job needs the other's result</td><td>The login form needs the login endpoint to exist first</td><td>Do them one after the other</td></tr>
      <tr><td>Both jobs edit the same file</td><td>Two subagents both change <code>checkout.ts</code></td><td>Check if they change the same lines. If they do, give the file to one of them, or do them one after the other</td></tr>
      <tr><td>The jobs do not need each other</td><td>A UI review, an AI review and an API review</td><td>Run them together and collect the results</td></tr></table></div>` },
    { h: "A custom subagent is a small settings file", html: `<p>In Claude Code a custom subagent is a Markdown file in the folder <code>.claude/agents/</code>. The top of the file holds settings: its name, a short description, which model it uses, and which tools it may and may not use. The course gives six reasons to make one:</p>
      <ol><li><b>Point of view:</b> it works as a reviewer, a researcher or a builder.</li><li><b>Context management:</b> it gets only the information it needs and brings back a short result.</li><li><b>Parallel work:</b> jobs that do not need each other run at the same time.</li><li><b>Hooks:</b> automatic checks or actions attached to that helper.</li><li><b>Tools and permissions:</b> you decide what it can open and change.</li><li><b>Model:</b> you pick a Claude model that fits the job, its speed and its cost.</li></ol>
      <p>The file sets up the helper. The message you send gives it the job.</p>` },
    { h: "A prompt template has a fixed part and a changing part", html: `<div class='scroll'><table><tr><th>Fixed instructions (same every time)</th><th>Dynamic context (the session fills this in)</th></tr>
      <tr><td>Method: how to do the work</td><td>The assignment: this one job</td></tr>
      <tr><td>Boundaries: what it is responsible for and where to stop</td><td>Artifacts: the files and sources it needs, and where it works</td></tr>
      <tr><td>Return format: what to send back and in what shape</td><td>Constraints: limits for this run only</td></tr></table></div>
      <p>You keep the fixed instructions in one place. For each job, only the changing part is new.</p>` },
    { h: "Extra from the slides: four ways to drive a build", html: `<ul><li><b>Spec-driven:</b> you write down what the system must do before any code exists.</li><li><b>Test-driven:</b> a test is written first. The code is done when the test passes. With agents, one agent writes the test and a different agent writes the code.</li><li><b>Design-driven:</b> the screens are designed first, and the build is checked against them.</li><li><b>Domain-driven:</b> the names and ideas are agreed first, in a word list (a glossary).</li></ul><p>The slides stack these in layers with spec-driven in the middle. You do not need them for the exercises.</p>` }
  ],
  steps: [
  { id: "a-choose-what-to-delegate", eyebrow: "Agents · Step 1", title: "Choose What to Delegate", kind: "Text", mins: 5,
    plain: "In the Skills module you gave one phase of your work its steps. Now pick a part of that work to hand to a helper. The session stays in charge. The helper takes one job and reports back.",
    words: [["Delegate", "Hand a job to someone else. Here, to a subagent."],
            ["Subagent", "A helper Claude that the session starts for one job. The course also calls it a worker."],
            ["Session", "The Claude you are chatting with. It stays in charge of the whole job."],
            ["Assignment", "The one job the session hands to the subagent."],
            ["Prompt template", "A reusable message with blanks. The session fills in the blanks for each job."],
            ["Dispatch", "Send the job to the subagent."],
            ["Collect", "Receive what the subagent sends back: findings or changed files."],
            ["Tools", "The actions a helper may take, such as reading files, searching or running commands."],
            ["Working area", "The folder the subagent is allowed to change files in. The session chooses it."],
            ["Workflow coordination", "Deciding what happens when. This stays with the session."]],
    blocks: [
      N("How one delegated job flows", `<ol><li>The session follows your skill.</li><li>It fills in a prompt template for one job.</li><li>It sends that job to a subagent.</li><li>It collects the result or the changed files.</li><li>It goes on with the next step of the skill.</li></ol>`),
      N("Who does what", `<p>The session writes the message with everything this one job needs. The subagent gets that message. It may look up more with its own tools. It does <b>not</b> get the session's whole chat.</p><p>For these exercises: the session keeps the planning and everything to do with Git. Subagents only send back findings, or change files in the working area the session gives them. You will write this split into your skill.</p>`),
      D(["No typing yet. Think, or say it out loud, before you ask Claude anything.", "Say what the session should keep doing.", "Say what a subagent could take over.", "Say what the subagent would need to receive, and what it should send back."]),
      E(["Four short answers: what the session keeps, what the helper takes, what it needs, what it returns.", "You can name the five steps: follow the skill, fill the template, dispatch, collect, continue."]),
      X("Example answer", `<ul><li><b>Session keeps:</b> following the build skill, making the branch, committing, asking me.</li><li><b>Subagent could do:</b> check the finished form against the brief.</li><li><b>It needs:</b> the brief and the names of the changed files.</li><li><b>It returns:</b> a list of what matches and what does not.</li></ul>`),
      S("<b>No idea what to hand over?</b> Start with a review. A helper that only reads and reports cannot break anything.") ],
    checks: ["I explained what the session keeps doing and what a subagent could take over", "I know the session fills the assignment, dispatches, collects and continues"] },

  { id: "a-select-a-bounded-assignment", eyebrow: "Agents · Step 2", title: "Select a Bounded Assignment", kind: "Exercise", mins: 10,
    plain: "Pick one job from the skill you already ran that would be useful to hand over. It needs a clear start, a clear end and a clear result.",
    words: [["Bounded", "With clear limits: what it covers and where it stops."],
            ["Dependency", "Something that must be finished first, because this job needs its result."],
            ["Editing conflict", "Two helpers changing the same lines of the same file."],
            ["Integration", "Putting the changes of several helpers together into one working whole."],
            ["In parallel", "At the same time as another job."],
            ["Endpoint", "The part of a program that receives a request, for example the address a form sends its data to."],
            ["Interface", "The agreed shape of how two parts talk, for example which fields a form sends."],
            ["Living document", "A document that keeps being updated as the work goes on, such as a brief or a decision record."]],
    blocks: [
      N("Four kinds of job that work well", `<ul><li>Investigate: look through the code that matters and report back.</li><li>Implement: make one limited change.</li><li>Review: check a finished change against its requirements.</li><li>Propose: suggest updates to living documents.</li></ul>`),
      N("Waiting for a result is not the same as editing the same file", `<ul><li><b>Waiting for a result:</b> connecting a form may need the endpoint's interface to be decided first. So the form job waits.</li><li><b>Same file:</b> two helpers may edit different parts of one file. That can work, but the session still has to check for overlapping changes and put them together.</li><li><b>Reviews:</b> they change no files, so several can run at the same time.</li></ul>`),
      D(["Open the Claude Code window for your project.", "Paste the prompt below into the message box and press Enter.", "Choose one job. A review is the easiest first choice, because it changes no files.", "Answer four questions with Claude: What is the helper responsible for, and where does it stop? What result or changed files should the session collect? What must exist before it starts? Can it run at the same time as another job?", "Write down the job, its inputs, what it returns and what it waits for. Do this before you choose any helper settings."]),
      P(PASTE, `I am a beginner. Read the skill I ran. Ask me where a separate investigation, implementation or review would help. Help me choose one bounded job. For that job, help me state what the worker is responsible for, where it stops, what it returns, what must exist before it starts, and whether it can run alongside other work. Explain the difference between needing an earlier result and two workers editing the same code. Do not assume that touching the same file means touching the same code.`),
      E(["Claude asks you where a helper would be useful.", "One chosen job and the step of the skill it belongs to.", "A short list: inputs, what it returns, what it waits for.", "A yes or no on running it in parallel, with the reason."]),
      X("Example answer", `<ul><li><b>Job:</b> review the contact form against the brief.</li><li><b>Place in the skill:</b> after the build step, before I check.</li><li><b>Inputs:</b> the brief, the list of changed files.</li><li><b>Returns:</b> for each requirement: met, not met, or unclear.</li><li><b>Depends on:</b> the build step being finished.</li><li><b>Parallel:</b> yes. It only reads.</li></ul>`),
      S("<b>Claude cannot find your skill?</b> Tell it the path, for example <code>.claude/skills/build-from-brief/SKILL.md</code>. If you have no skill yet, finish the Skills module first.") ],
    checks: ["I chose one bounded job and where it sits in the skill", "Its inputs, expected return and dependencies are identified", "I know whether it can run alongside other work"] },

  { id: "a-configure-your-worker", eyebrow: "Agents · Step 3", title: "Configure Your Worker", kind: "Exercise", mins: 15,
    plain: "Decide if the ordinary helper is good enough, or if a specially set-up helper would help. If you make a special one, give it only the settings this job needs.",
    words: [["General-purpose worker", "The ordinary helper that Claude Code has without any setup."],
            ["Custom subagent", "A helper with its own settings file in <code>.claude/agents/</code>."],
            ["Agent definition", "That settings file: a name, a description, settings at the top and instructions below."],
            ["Configuration", "The settings: model, tools, permissions, working area."],
            ["Discovery location", "The folder where Claude Code looks for agent files. For Claude Code that is <code>.claude/agents/</code>."],
            ["Context window", "The helper's own memory for one job. It is separate from the session's memory."],
            ["Point of view", "The role the helper takes, such as reviewer, researcher or builder."],
            ["Permissions", "What the helper is allowed to do."],
            ["Model", "Which Claude version the helper runs on. Bigger ones are smarter, smaller ones are faster and cheaper."],
            ["Hook", "An automatic check or action that runs at a fixed moment, such as after every file edit."],
            ["Enforced", "Made sure by the settings. The helper cannot get around it."],
            ["Standing instructions", "Instructions stored in the agent file that apply to every job it gets."],
            ["Worktree", "A second folder with the same repo on another branch. It keeps the helper's files apart from yours."],
            ["Shell access", "Permission to run commands on your computer."]],
    blocks: [
      N("Six reasons to make a custom subagent", `<p>An ordinary helper can do any job. Make a custom one only if it adds something:</p><ol><li><b>Point of view:</b> which role should it take?</li><li><b>Context management:</b> what should be looked into in a separate memory, so the session's memory stays clean?</li><li><b>Parallel work:</b> which jobs can run at the same time?</li><li><b>Hooks:</b> which automatic check or action should run around this helper?</li><li><b>Tools and permissions:</b> what may it do, and what must be blocked for sure?</li><li><b>Model:</b> which Claude model fits this job?</li></ol>`),
      N("Keep settings and job instructions apart", `<p>The agent file holds the <b>settings</b>. The instructions for a kind of job go in a <b>prompt template</b> (next step), so they live in one place. If you add standing instructions to the agent file, say clearly what they are for, and do not repeat them in the template.</p>`),
      D(["In the Claude Code window, paste the prompt below and press Enter.", "Read whether Claude thinks a custom subagent is worth it for your job. Both answers are fine.", "If yes, decide its model, its tools, what it may and may not do, and where it works.", "Ask which limits the settings really enforce, and which only work if the helper follows the instructions.", "When Claude asks to create the file, read it and approve. If you use the ordinary helper, write down that choice instead."]),
      P(PASTE, `I am a beginner. Use the job I chose to explain whether a custom subagent would help or whether an available general-purpose worker is enough. Check which settings my version of Claude Code supports for subagents. Help me choose its model, tools, permissions, working area and any useful hooks, and explain each choice in one plain sentence. Tell me clearly which limits are enforced by the settings and which depend on the worker following instructions. Keep Git and workflow coordination with the main session. If I decide on a custom subagent, create a minimal definition in .claude/agents/ with only the settings this job needs.`),
      E(["A recommendation: custom subagent or ordinary helper, with the reason.", "If custom: a new file such as <code>.claude/agents/brief-reviewer.md</code>. Claude asks your permission before saving it.", "A plain list of what the settings enforce and what relies on instructions."]),
      N("Working area and reach", `<ul><li>A helper that changes files needs a place to write. Decide where, and how the session looks at and collects its changes.</li><li>A worktree keeps the helper's <b>files</b> apart. It does not stop the helper from running Git commands.</li><li>Shell access lets a helper run more commands than the checks you meant it to run. Give it only when the job needs it.</li></ul>`),
      X("Example answer", `<p>Custom subagent <b>brief-reviewer</b>. Tools: read and search only, so it cannot change files. That limit is enforced by the settings. Its instruction to report only against the brief relies on it following instructions. No worktree needed, because it writes nothing.</p>`),
      S("<b>Not sure which settings exist?</b> Ask Claude: \"Show me an example agent file for my version of Claude Code.\" You can also type <code>/agents</code> in Claude Code to see and manage your helpers.") ],
    checks: ["I decided whether an available worker is enough or a custom subagent adds something", "The worker has its model, tools, permissions and working environment decided", "I know what the configuration enforces and what relies on instructions"] },

  { id: "a-write-and-fill-a-prompt-template", eyebrow: "Agents · Step 4", title: "Write and Fill a Prompt Template", kind: "Exercise", mins: 15,
    plain: "Write the message the session will send to the helper, as a template you can reuse. One part is always the same. The other part changes with each job.",
    words: [["Fixed instructions", "The part that never changes: method, boundaries, return format."],
            ["Dynamic context", "The part the session fills in each time: the job, the files, the limits for this run."],
            ["Method", "How the helper should go about the work, step by step."],
            ["Boundaries", "What the helper is responsible for, and where it must stop."],
            ["Return format", "The shape of the answer, for example a list with a status for each item."],
            ["Blocker", "Something that stops the helper from finishing."],
            ["Artifact", "A written thing that stays after the work, such as a brief, a file or a report."],
            ["Output template", "A ready-made layout for a document the helper produces."],
            ["Filled prompt", "The template with the blanks completed for one real job."],
            ["Pipeline", "Your whole chain of work steps, from idea to finished result."]],
    blocks: [
      N("What goes in each part", `<p><b>Fixed instructions</b></p><ul><li>Method: how to do the work.</li><li>Boundaries: what it is responsible for and where it stops.</li><li>Return format: the results, the checks it did, and any blockers.</li></ul><p><b>Dynamic context, filled in by the session</b></p><ul><li>This one job.</li><li>The files, sources and working folder it needs.</li><li>Limits that only apply to this run.</li></ul><p>The fixed part may point to shared rules and output templates instead of copying them. The dynamic part may hold the information itself, or point to files the helper can open. Give the helper enough to start, and say what it may look into by itself.</p>`),
      D(["In the Claude Code window, paste the prompt below and press Enter.", "Check that the template has two clearly separate parts: fixed and dynamic.", "Read the filled version as if you were the helper and knew nothing else. Could you start?", "If something is missing, add it to the dynamic part.", "Approve saving it in the skill's <code>prompts/</code> folder. If several skills will use it, save it in one shared place instead."]),
      P(PASTE, `Turn the job I chose into a reusable prompt template. Separate two parts. Fixed instructions: the method, the boundaries including where to stop, and the return format including results, checks done and blockers. Dynamic context, as blanks the session fills in: the particular assignment, the relevant artifacts and working location, and constraints for this run. Point to my existing templates and shared rules instead of copying them. Then show me a filled version for my current work, and list anything the worker would still be missing before I send it. Save the template in the prompts folder of my skill.`),
      E(["A template file such as <code>.claude/skills/build-from-brief/prompts/review-prompt.md</code>.", "A filled version shown in the chat.", "A list of missing information, or a statement that nothing is missing."]),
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
      S("<b>Different jobs need different templates.</b> A review and a build job have different methods and return different things, even when the same helper does both. One pipeline can have several templates.") ],
    checks: ["The template separates fixed method, boundaries and return format from the dynamic assignment context", "It is saved in prompts/ or a shared location with one maintained home", "The filled prompt would let the worker begin without the session's conversation"] },

  { id: "a-connect-the-worker-to-your-skill", eyebrow: "Agents · Step 5", title: "Connect the Worker to Your Skill", kind: "Exercise", mins: 10,
    plain: "Add the hand-over to your skill. The right step must say when to start the helper, what to send it, how to take back the result, and what to do if it gets stuck.",
    words: [["SKILL.md", "The main instruction file of your skill. Claude follows it step by step."],
            ["Prerequisites", "What must be true before the helper is started."],
            ["Launch", "Start the helper."],
            ["Integrate", "Bring the helper's changes into the main work."],
            ["Commit", "Save a snapshot of the changes in Git. Here, only the session does this."],
            ["Read-only worker", "A helper that only reads and reports. It can send its findings straight back."],
            ["File-changing worker", "A helper that edits files. It needs its own working area that the session can look at."],
            ["Clean up", "Remove the helper's working area when the job is done or stopped."],
            ["Orchestration", "The skill's instructions for who does what and in which order."]],
    blocks: [
      N("The step must answer five questions", `<ol><li>Which prompt template and which helper?</li><li>How does the session find and fill in the details for this job?</li><li>What must be true before launch, and what can run at the same time?</li><li>How does the session collect the result and check it?</li><li>What happens when information is missing, or the helper fails or is stopped? How is its working area cleaned up?</li></ol>`),
      N("Who does the Git work", `<p>For this exercise the <b>session</b> collects the changes, puts them into the main work, makes the commits and carries on with the pipeline. A read-only helper just sends back its findings. A helper that changes files needs a real working area, so the session can look at the changes.</p>`),
      D(["In the Claude Code window, paste the prompt below and press Enter.", "When Claude has finished, open <code>SKILL.md</code> and find the step that changed. You can also ask Claude to show it.", "Check that it answers the five questions above.", "Check that it names the prompt template by its file path and does not hold a copy of it."]),
      P(PASTE, `Use the worker I selected and the prompt template we wrote. Update the right step of my skill so it states: which template and which worker to use, how the session gets and fills in the assignment details, what must be true before launch and what may run in parallel, how the session collects the findings or file changes and checks them, and what happens on missing context, failure or interruption, including cleaning up the working area. Point to the prompt template and output formats by file path instead of copying them. Keep all Git operations with the main session. Show me the changed step.`),
      E(["One updated step in <code>SKILL.md</code> that covers all five questions.", "File paths to the template and the agent, and no copied text."]),
      X("Example of the updated step", `<p><b>Step 3. Review.</b> When the build step has finished and the page loads: fill <code>prompts/review-prompt.md</code> with the brief path and the list of changed files, and send it to the <b>brief-reviewer</b> subagent. Collect its report. If every requirement is met, go to step 4. If any is not met, fix it and send the review again. If the reviewer reports a blocker or returns nothing, stop and ask me.</p>`),
      S("<b>The step copies the whole template?</b> Ask Claude: \"Replace the copied text with the file path of the template.\"") ],
    checks: ["The skill step names the template, the worker and the prerequisites for launch", "It says how the session fills the context, collects the return and handles a blocker", "It references the prompt template and output formats instead of copying them"] },

  { id: "a-dispatch-inspect-and-reuse", eyebrow: "Agents · Step 6", title: "Dispatch, Inspect and Reuse", kind: "Exercise", mins: 15,
    plain: "Run the skill with the helper linked in. Look at three things: the message that was sent, what came back, and what the session did next. Then fill the same template for a second job, to show it can be reused.",
    words: [["The return", "What the helper sent back."],
            ["Agent configuration", "The helper's settings file."],
            ["Artifact template", "A ready-made layout for a document, such as a report or a brief."],
            ["Untested", "Written down and checked by eye, but not yet run for real."],
            ["One maintained home", "Each set of instructions lives in exactly one file, so you fix it in one place."]],
    blocks: [
      D(["In the Claude Code window, start your skill on the chosen job. For example, type <code>/build-from-brief</code> and the brief, or ask Claude to run the skill.", "When it is done, ask Claude: \"Show me the filled prompt you sent, the helper's return, and what you did next.\"", "Write down anything that was missing or wrong.", "Paste the prompt below so each fix goes to the right place.", "Look at the second filled prompt. Run it if you have a suitable job. If not, write down that the second run is untested."]),
      N("Where does each fix go?", `<div class='scroll'><table><tr><th>The problem was...</th><th>Fix it in...</th></tr>
        <tr><td>The helper could do something it should not, or lacked a tool</td><td>The agent configuration</td></tr>
        <tr><td>The method, limits or answer shape were unclear for every job of this kind</td><td>The fixed part of the prompt template</td></tr>
        <tr><td>This job's details were missing</td><td>The dynamic part, and how the session fills it</td></tr>
        <tr><td>A document it produced lacked a section</td><td>The artifact template</td></tr>
        <tr><td>It was started at the wrong moment or the result was mishandled</td><td>The skill's step</td></tr></table></div><p>Fix each problem in one place only. Then every set of instructions keeps one home.</p>`),
      P(PASTE, `Compare the assignment that was sent with what the worker returned and the corrections I made. Help me decide where each problem belongs: the fixed prompt instructions, the assignment-specific context, the worker configuration, an artifact template, or the skill. Update that one source and tell me what you changed. Then fill the same prompt template for a second assignment of the same kind, show it to me, and tell me whether the fixed part still fits without changes.`),
      E(["The sent prompt, the return and the next step, shown one after the other.", "One or more small edits, each in a single file.", "A second filled prompt in which only the dynamic part is different."]),
      S("<b>You cannot see what was sent to the helper?</b> Ask Claude to print the filled prompt in the chat before it sends it next time.") ],
    checks: ["I ran the connected skill and inspected the filled prompt, the return and the next step", "I filled the template for a second assignment, ran it or recorded it as untested", "Each correction went to its one maintained home"] },

  { id: "a-show-the-complete-handoff", eyebrow: "Agents · Step 7", title: "Show the Complete Handoff", kind: "Exercise", mins: 5,
    plain: "Get ready to show one complete hand-over from start to finish. You present this at the show and tell at the end of the course.",
    words: [["Show and tell", "The moment where participants show each other what they built."],
            ["Handoff", "Passing a job, with everything it needs, from one worker to the next."],
            ["Complete dispatch", "One hand-over, from the template to the session's next step."],
            ["Harness", "Everything you set up around Claude so it works well: instructions, files, templates, skills and helpers."]],
    blocks: [
      D(["Collect four things: the prompt template, the filled version for your first job, the result that came back, and what the session did next.", "Prepare one sentence on what changed for the second job, and whether you ran it.", "Prepare one sentence on the helper's limits: what it may do and where it stops.", "To practise, paste the prompt below into the Claude Code window and press Enter."]),
      P(PASTE, `Help me rehearse a two-minute explanation of one complete delegation in this project. Ask me to show, in order: the prompt template, the filled assignment, the collected result, and the session's next step. Then ask me what changed for the second assignment and whether it ran. Tell me in plain words if any part is unclear or missing.`),
      E(["Claude asks for the four things one at a time.", "You can show all four things without searching for them.", "You can explain the helper's limits and how the template is reused."]),
      S("<b>What comes next?</b> Hand over more jobs only where it helps your real work. Use what you learn to improve your harness: your <code>CLAUDE.md</code>, templates and skills.") ],
    checks: ["The session dispatched a templated assignment, collected and checked the result, and continued", "I can explain the worker's boundaries and how the template is reused", "I can show one complete dispatch, start to finish, at the show and tell"] }
  ]
});
