var SAVE = "\n\nWhen I say \"done\", show me the result, let me correct it, then save it in a file called harness-notes.md in this folder under the heading ";
var STEPS = [
{ id: "setup", eyebrow: "Before you start", title: "Get Claude Code open in your project", kind: "Setup", mins: 5,
  plain: "You type every prompt in this module into Claude Code. Claude Code must be open in your project folder. This step checks that. It is not on the course page. It is added so you always know where to type.",
  words: [["Claude Code", "The Claude tool that can read and change files in a folder on your computer."],
          ["Repo", "Short for repository. Your project folder, once Git keeps a history of it."],
          ["Git", "A free tool that remembers every saved version of your files, so you can go back."],
          ["Terminal", "A window where you type commands instead of clicking."],
          ["Command", "A short instruction for the computer, typed as text. Example: <code>claude</code> starts Claude Code."],
          ["Prompt", "The message you type to Claude."],
          ["Message box", "The text box at the bottom of the Claude Code window. You type or paste your prompt there and press Enter."]],
  blocks: [
    { t: "do", items: [
      "Pick the project folder you will use for this course. Have none? Make an empty folder with a simple name, such as <code>my-project</code>.",
      "Open Claude Code in that folder. <b>Desktop app:</b> open the Code tab and choose the folder. <b>Terminal:</b> open a terminal in the folder, type <code>claude</code> and press Enter.",
      "Click the copy button on the prompt below.",
      "Click in the Claude Code message box, paste (Ctrl+V, or Cmd+V on a Mac) and press Enter." ] },
    { t: "prompt", label: "Paste this into Claude Code", text: "Which folder are you working in? Is it a Git repo? If it is not, explain in one sentence what that means and ask me if you should turn it into one." },
    { t: "expect", items: [
      "Claude names your folder. Check it is the right one.",
      "Claude says if it is a Git repo. If it offers to make one, type <code>yes</code> and press Enter.",
      "Claude may ask before it runs a command or saves a file. That is normal. Read what it wants to do, then allow it." ] },
    { t: "stuck", html: "<b>Wrong folder?</b> Close Claude Code. Open it again from the right folder. Claude saves everything in the folder it was opened in." } ],
  checks: ["Claude Code is open and names the right project folder", "The folder is a Git repo", "I know prompts go in the Claude Code message box"] },

{ id: "start-with-your-project", eyebrow: "Blueprint · Step 1", title: "Start with Your Project", kind: "Text", mins: 5,
  plain: "A new Claude session knows nothing about your earlier work. In this step you feel that gap once. Then you see why writing things down matters. You also meet the six questions the rest of the module answers.",
  words: [["Session", "One conversation with Claude. A <b>fresh session</b> is a new conversation. It remembers nothing from the last one."],
          ["Handoff", "The moment work passes from one step to the next, or from one session to the next."],
          ["Harness", "Everything you set up around Claude so it works well: instructions, files, habits and rules."],
          ["Harness contract", "A short written agreement about how you and Claude work together. The course also calls it a harness agreement. Same thing."],
          ["CLAUDE.md", "A plain text file in your project folder. Claude reads it by itself at the start of every session."],
          ["Sign off", "You look at something and say \"yes, this is approved\"."],
          ["Pipeline", "The chain of steps your work goes through, from idea to finished result."],
          ["Artifact", "Something written down that the next step, or a fresh session, can pick up and use. Usually a file."],
          ["Park", "Put a question aside on purpose. You answer it later, when it matters."]],
  blocks: [
    { t: "do", items: [
      "Think of one thing you worked on recently. It can be small: a page, a document, a bug fix.",
      "Start a fresh Claude session, so Claude has no memory of that work. <b>Desktop app:</b> click New session. <b>Terminal:</b> type <code>/clear</code> and press Enter.",
      "Copy the prompt below into the message box. Replace the part in square brackets with two or three sentences about your work. Press Enter." ] },
    { t: "prompt", label: "Paste this into a new Claude session", text: "I want to test what a new session needs. Here is something I worked on recently: [describe it in 2 or 3 sentences]. Imagine you had to continue this work tomorrow. List what you would need to know that I have not told you. Keep the list short and use plain words." },
    { t: "expect", items: [
      "A list of 5 to 10 gaps, such as \"Where are the files?\", \"What is finished?\", \"Who decides if it is good?\".",
      "Those gaps show what did <b>not</b> travel with your work. Your contract will fill them. You do not answer them now." ] },
    { t: "note", title: "The six questions you will answer", html:
      "<div class='scroll'><table><tr><th>#</th><th>Name</th><th>The question in plain words</th><th>Step</th></tr>" +
      "<tr><td>1</td><td>Systems</td><td>Which tools do I use?</td><td>2</td></tr>" +
      "<tr><td>2</td><td>Current pipeline</td><td>How does my work get from A (idea) to Z (finished) today?</td><td>3</td></tr>" +
      "<tr><td>3</td><td>Handoff artifacts</td><td>What does that pipeline produce and pass on?</td><td>4</td></tr>" +
      "<tr><td>4</td><td>Simplify</td><td>Which steps can I drop, join or shorten?</td><td>5</td></tr>" +
      "<tr><td>5</td><td>Responsibility</td><td>Which artifacts do I sign off? Which can Claude make or decide?</td><td>6</td></tr>" +
      "<tr><td>6</td><td>Repo</td><td>How do I work in this repo, alone and with several Claude sessions at once?</td><td>7</td></tr>" +
      "<tr><td>Extra</td><td>Adaptation (optional)</td><td>Does every change need the whole pipeline?</td><td>8</td></tr></table></div>" +
      "<p>Questions 1 to 3 describe how you work <b>today</b>. Questions 4 to 6 are your <b>starting decisions</b> for this project. Write them down in any form that is clear to you.</p>" },
    { t: "note", title: "How to spend the hour", html: "<p>Set aside 60 minutes for your first contract. Make practical choices for the work just ahead. If a question can wait until you are building, park it. You will update the agreement as you learn.</p>" },
    { t: "stuck", html: "<b>No recent work to describe?</b> Use something you plan to do next week. Tell Claude what you want and ask what it would need to know." } ],
  checks: ["I described a recent handoff to a fresh Claude session and saw what travelled with it and what was missing", "I know the six questions my harness contract answers", "I have 60 minutes set aside to write my first contract"] },

{ id: "list-your-systems", eyebrow: "Blueprint · Step 2", title: "List Your Systems", kind: "Exercise", mins: 5,
  plain: "Make a list of every tool you use for this project. For each tool, say if you do the work there, or if it only keeps the result.",
  words: [["System", "Any tool, app or website you use for the project. The course also says platform."],
          ["Inventory", "A complete list of what you have."],
          ["Where work happens", "The place you actually do things. Example: you write code in Claude Code."],
          ["Where records live", "The place the result or its history is stored. Example: GitHub keeps your code history."],
          ["GitHub", "A website that stores Git repos online."],
          ["Google Drive", "Google's online storage for documents and files."],
          ["Linear, Asana", "To-do list tools for teams. Skip them if you do not use them."],
          ["Devin CLI, Devin Cloud", "Another AI coding tool, in a terminal (CLI) or online (Cloud). Skip it if you do not use it."],
          ["harness-notes.md", "The notes file Claude creates in this module. It collects your answers until Step 9."]],
  blocks: [
    { t: "do", items: [
      "Go to the Claude Code window that is open in your project folder.",
      "Copy the prompt below into the message box and press Enter.",
      "Claude asks one question at a time. Type a short answer and press Enter. Only name tools you really use. Think of: GitHub, Linear, Asana, Claude Code, Google Drive, Devin, email, chat apps.",
      "When you have nothing to add, type <code>done</code> and press Enter.",
      "Check the list Claude shows. Type corrections if needed. Allow Claude to save the file." ] },
    { t: "prompt", label: "Paste this into Claude Code", text: "I am a beginner. Interview me about the systems (tools) I use for this project. Ask one question at a time and wait for my answer. Help me tell apart where work happens and where its records live: for each tool, ask whether I do the work there or whether it only stores the record of the work. If you use a word I might not know, explain it in one short sentence. Record my answers without adding tools I did not choose." + SAVE + "\"1 Systems\"." },
    { t: "expect", items: [
      "One question at a time, such as \"Where do you write your code?\" or \"Where do you keep notes about what to build?\".",
      "After you type done: a short list or table of your tools, each marked work or record.",
      "A new file called <code>harness-notes.md</code> in your project folder. Open it to check it is there." ] },
    { t: "example", title: "Example answer (a one-person website project)", html:
      "<div class='scroll'><table><tr><th>Tool</th><th>What I use it for</th><th>Work or record?</th></tr>" +
      "<tr><td>Claude Code</td><td>Writing and changing the code</td><td>Work</td></tr>" +
      "<tr><td>Chrome</td><td>Looking at the site to test it</td><td>Work</td></tr>" +
      "<tr><td>GitHub</td><td>Keeps the code and its history</td><td>Record</td></tr>" +
      "<tr><td>Phone notes app</td><td>Ideas for what to build</td><td>Record</td></tr></table></div>" },
    { t: "stuck", html: "<b>Not sure if something counts?</b> If you opened it for this project in the last month, list it. <b>No file appeared?</b> Type: <code>Please save it now in harness-notes.md</code>." } ],
  checks: ["I listed every system I use today", "I know where work happens and where its records live", "The list is written down in my repo (harness-notes.md) where Claude can read it"] },

{ id: "map-your-current-pipeline", eyebrow: "Blueprint · Step 3", title: "Map Your Current Pipeline", kind: "Exercise", mins: 10,
  plain: "Write down the steps your work goes through today, from first idea to finished thing. Use one real, recent piece of work. Then you describe what really happened, not what should happen.",
  words: [["Pipeline", "The chain of steps from start to finish. Also called a workflow."],
          ["Stage", "One step in that chain, such as \"plan\", \"build\" or \"test\"."],
          ["A to Z", "From the very first request or idea to the end product."],
          ["End product", "The finished result: a page that is online, a sent report, a fixed bug."],
          ["Loops back", "The work returns to an earlier step. Example: testing finds a bug, so you build again."],
          ["Waits", "Nothing happens for a while. Example: you wait for someone's answer."]],
  blocks: [
    { t: "do", items: [
      "Pick one recent piece of work. The one from Step 1 is fine.",
      "Go to the Claude Code window in your project folder. Copy the prompt below into the message box and press Enter.",
      "Answer Claude's questions and tell the story in order. Keep three questions in mind: <b>Which stages</b> did the work pass through? <b>In what order?</b> <b>Where did it go back, change direction or wait?</b>",
      "Read Claude's summary. Type any corrections. Then type <code>done</code> and press Enter." ] },
    { t: "prompt", label: "Paste this into Claude Code", text: "I am a beginner. Ask me for one recent piece of work. Then walk me through what happened from the first request or idea to the finished result, one step at a time. Ask one question at a time. Ask where the work went backwards, changed direction or sat waiting. Then summarise my steps as a short numbered list, mark the places where it looped back or waited, and let me correct it." + SAVE + "\"2 Current pipeline\"." },
    { t: "expect", items: [
      "Questions such as \"What started this work?\" and \"What did you do next?\".",
      "A numbered list of 4 to 8 stages, with notes where the work looped back or waited.",
      "<code>harness-notes.md</code> now has a second heading, \"2 Current pipeline\"." ] },
    { t: "example", title: "Example answer", html:
      "<ol><li>Idea: I want a contact form.</li><li>Describe it to Claude in chat.</li><li>Claude builds it.</li><li>I try it in the browser. <b>Loops back</b> to 3 when something is wrong (happened three times).</li><li>I put it online. <b>Waited</b> two days because I forgot how.</li></ol>" },
    { t: "stuck", html: "<b>Your pipeline looks messy?</b> Good. Write the messy truth. A short list or rough sketch is enough. You tidy it in Step 5." } ],
  checks: ["I traced a recent piece of work from request to end product", "The stages and their order are written down", "I marked where work loops back or waits"] },

{ id: "find-your-handoff-artifacts", eyebrow: "Blueprint · Step 4", title: "Find Your Handoff Artifacts", kind: "Exercise", mins: 10,
  plain: "Between two stages, something gets passed on: a note, a file, a message. Find those things. Look hard for the ones that live only in your head or in a chat. A fresh Claude session cannot see those.",
  words: [["Artifact", "Something the next stage, or a fresh Claude session, can use to continue the work. Usually a file or a written record."],
          ["Handoff", "The moment work passes from one stage to the next."],
          ["Context", "The background facts Claude needs to do the job well. It \"travels\" when it is written down and passed on."],
          ["Brief", "A short description of what you want built and why."],
          ["Design", "A picture or mock-up of how something should look."],
          ["Ticket", "One to-do item in a tracking tool."],
          ["Pull request", "A request on GitHub to add your changes to the main version, so they can be checked first. Often shortened to PR."],
          ["Review findings", "Notes about what a check or review found."],
          ["Informal handoff", "Information passed on without being written down anywhere that lasts."]],
  blocks: [
    { t: "do", items: [
      "Stay in the same Claude Code session as Step 3, so Claude still knows your pipeline. Started a new one? First type <code>Read harness-notes.md</code> and press Enter.",
      "Copy the prompt below into the message box and press Enter.",
      "For each stage, answer four things: <b>What is passed on?</b> <b>What does it tell the next stage, or a fresh session?</b> <b>Where is it kept?</b> <b>If there are two copies, which one is the real one?</b>",
      "If the honest answer is \"only in my head\" or \"only in chat\", say so.",
      "Type <code>done</code> and press Enter when every stage is covered." ] },
    { t: "prompt", label: "Paste this into Claude Code", text: "I am a beginner. Use the workflow I just mapped in harness-notes.md. Go through it one handoff at a time. For each stage ask me: what is passed on to the next stage, what it tells the next stage or a fresh Claude session, who or what uses it, and where it lives. If it lives in more than one place, ask which copy is the one to use. Also ask what I only keep in my head or in chat. Explain any word I might not know in one short sentence. Help me record only the artifacts I actually use. Show the result as a table with the columns Stage, What is passed on, Where it lives." + SAVE + "\"3 Handoff artifacts\"." },
    { t: "expect", items: [
      "One or two questions per stage.",
      "A table with one row per stage.",
      "At least one row that says \"in my head\" or \"in chat\". Almost everyone has some. That is how context travels today.",
      "<code>harness-notes.md</code> now has a third heading, \"3 Handoff artifacts\"." ] },
    { t: "example", title: "Example answer", html:
      "<div class='scroll'><table><tr><th>Stage</th><th>What is passed on</th><th>Where it lives</th></tr>" +
      "<tr><td>Idea</td><td>What I want</td><td>Only in my head</td></tr>" +
      "<tr><td>Describe to Claude</td><td>My chat message</td><td>In chat, lost when the session ends</td></tr>" +
      "<tr><td>Build</td><td>The changed code</td><td>Project folder and GitHub (GitHub is the one to trust)</td></tr>" +
      "<tr><td>Test</td><td>What was wrong</td><td>In chat</td></tr></table></div>" },
    { t: "stuck", html: "<b>Two copies of the same thing?</b> Write down which copy is the real one. The course calls it \"the version you should use\". <b>Nothing is passed on at some stage?</b> Write \"nothing\". That is useful to know." } ],
  checks: ["Each stage has its handoff artifacts listed next to it, with where they live", "I included the informal handoffs that happen in chat or in my head"] },

{ id: "simplify-your-pipeline", eyebrow: "Blueprint · Step 5", title: "Simplify Your Pipeline", kind: "Exercise", mins: 10,
  plain: "Steps 2 to 4 described today. Now you decide how you want to work on this project with Claude. Remove or join steps that only cause delay. Keep the steps that protect quality.",
  words: [["Simplify", "Remove a stage, join two stages into one, or make one shorter."],
          ["Preserve", "Keep. Some steps feel slow but stop mistakes. Testing is one."],
          ["Starting workflow", "Your first version of the new pipeline. You will change it as you learn."]],
  blocks: [
    { t: "do", items: [
      "Go to the Claude Code window in your project folder. Copy the prompt below into the message box and press Enter.",
      "Tell Claude which parts were slow, or made you explain the same thing twice.",
      "Think about three questions: Which stages or handoffs can I <b>remove, join or shorten</b>? What <b>must still happen</b> for a good result? Which artifacts <b>stay, change, disappear or become new</b>?",
      "Claude suggests one change at a time. Answer <code>yes</code>, <code>no</code> or <code>change it like this: ...</code>. You decide, not Claude.",
      "Type <code>done</code> and press Enter when you are happy with the new list." ] },
    { t: "prompt", label: "Paste this into Claude Code", text: "I am a beginner. Read my current workflow and handoff artifacts in harness-notes.md. Ask me which parts cause delay or make me explain things more than once. Then offer one simplification at a time, in plain words, and explain what I would still need to keep (preserve) for a good end product. Wait for my yes or no after each one. Help me decide, and record only what I decide. At the end, show the new pipeline as a numbered list with the artifact each stage produces, and say which artifacts stay, change, disappear or are new." + SAVE + "\"4 Simplify\"." },
    { t: "expect", items: [
      "Suggestions such as \"Write the idea in a short brief file so you stop explaining it again. Do you want that?\".",
      "A new, shorter numbered list. Each stage names one artifact.",
      "Some artifacts stay, some change, some disappear, and one or two new ones may appear.",
      "<code>harness-notes.md</code> now has a heading \"4 Simplify\". This is your starting workflow." ] },
    { t: "example", title: "Example answer", html:
      "<ol><li>Write a short brief → <code>brief.md</code> (new; replaces \"in my head\" and the chat message)</li><li>Claude builds it → changed code</li><li>I test in the browser → a short list of what is wrong, written in the brief (was: in chat)</li><li>Put online → the live site</li></ol>" },
    { t: "stuck", html: "<b>Nothing to simplify?</b> Then turn one \"in my head\" handoff into a written file. That alone is a real improvement." } ],
  checks: ["I decided which stages and handoffs to remove, combine or shorten", "My simplified pipeline and its artifacts are written down"] },

{ id: "assign-responsibility", eyebrow: "Blueprint · Step 6", title: "Assign Responsibility", kind: "Exercise", mins: 5,
  plain: "Go through the artifacts in your new pipeline. For each one, decide: do I approve it, or may Claude make it and decide alone? Claude can still do the typing on things you approve. The question is who has the final say.",
  words: [["Sign off", "You check it and approve it before the work moves on."],
          ["Produce", "Make the thing."],
          ["Decide alone", "Claude chooses without asking you first."],
          ["Keep current", "Update it whenever something changes, so it is never out of date."],
          ["Draft", "A first version that someone still checks."]],
  blocks: [
    { t: "do", items: [
      "Go to the Claude Code window in your project folder. Copy the prompt below into the message box and press Enter.",
      "For each artifact, think: Do I <b>make or keep it current</b> myself? Do I <b>check and sign it off</b> before the next stage? Or may <b>Claude make it and decide alone</b>?",
      "Answer with a short phrase: <code>I make it</code>, <code>I sign off</code> or <code>Claude can decide</code>.",
      "Unsure? Choose <code>I sign off</code>. You can relax it later.",
      "Type <code>done</code> and press Enter at the end." ] },
    { t: "prompt", label: "Paste this into Claude Code", text: "I am a beginner. Take the artifacts from my simplified pipeline in harness-notes.md. Walk through them one at a time. For each one ask me: do I create or keep it current myself, do I sign it off before the next stage, or may Claude produce it or decide it alone, even when Claude does the work? Give me a one-sentence example of what each choice would mean in practice. Help me decide, and record only what I decide. Show the result as a table with the columns Artifact, Where it lives, Who has the final say." + SAVE + "\"5 Responsibility\"." },
    { t: "expect", items: [
      "One question per artifact, with a short example of each choice.",
      "A table where every artifact has \"me\" or \"Claude\" in the last column. No blanks.",
      "<code>harness-notes.md</code> now has a heading \"5 Responsibility\"." ] },
    { t: "example", title: "Example answer", html:
      "<div class='scroll'><table><tr><th>Artifact</th><th>Where it lives</th><th>Who has the final say</th></tr>" +
      "<tr><td>Brief</td><td>brief.md</td><td>Me. Claude may draft it, I approve it.</td></tr>" +
      "<tr><td>Code changes</td><td>Project folder, GitHub</td><td>Claude writes them, I approve before they go into the main version.</td></tr>" +
      "<tr><td>File and variable names</td><td>In the code</td><td>Claude can decide.</td></tr>" +
      "<tr><td>Putting it online</td><td>Live site</td><td>Me, always.</td></tr></table></div>" },
    { t: "stuck", html: "<b>Claude lists an artifact you do not recognise?</b> Type <code>That is not in my pipeline, skip it</code>." } ],
  checks: ["Every artifact is marked as signed off by me or open to Claude", "I decided what Claude handles and where I decide"] },

{ id: "agree-your-repo-practices", eyebrow: "Blueprint · Step 7", title: "Agree Your Repo Practices", kind: "Exercise", mins: 5,
  plain: "Later you may have several Claude sessions working at the same time. This step sets simple rules so their changes stay apart and come together safely. Nothing reaches your main version without a check.",
  words: [["Branch", "A separate line of changes inside the same repo. You change things there without touching the main version."],
          ["Main", "The main branch: the version you treat as the real one."],
          ["Merge", "Bring the changes from a branch into main."],
          ["Worktree", "A second folder on your computer that shows the same repo on a different branch. Two sessions can work at once without overwriting each other's files."],
          ["Parallel sessions", "Two or more Claude sessions running at the same time."],
          ["Git practices", "Your habits for using Git: when you save versions, whether you use branches, who checks changes."],
          ["Checked before merge", "Someone or something confirms the change works before it goes into main. Example: you open the site and try it."]],
  blocks: [
    { t: "do", items: [
      "Go to the Claude Code window in your project folder. Copy the prompt below into the message box and press Enter.",
      "Answer honestly, even \"I have never used branches\". Claude will explain.",
      "Make three decisions: <b>1</b> a branch or a worktree for each piece of work? <b>2</b> how is a change checked before you merge it? <b>3</b> how do parallel Claude sessions stay out of each other's way?",
      "Type <code>done</code> and press Enter at the end." ] },
    { t: "prompt", label: "Paste this into Claude Code", text: "I am a beginner with Git. Look at how this repo is set up and ask me how I work in it today and what my existing Git practices are. Then help me decide three things, one at a time: 1) how to keep each piece of work separate, with a branch or a worktree, 2) how changes are checked before they are merged, 3) how Claude sessions running at the same time stay out of each other's way. Use my actual setup. Explain each unfamiliar option in one or two plain sentences and suggest the simplest one that fits. Record only what I decide." + SAVE + "\"6 Repo\"." },
    { t: "expect", items: [
      "Claude may run a few Git commands that only look and change nothing. Allow them.",
      "A plain explanation of branches and worktrees, then three questions.",
      "Three short rules saved under \"6 Repo\" in <code>harness-notes.md</code>." ] },
    { t: "example", title: "Example answer (a simple starter set)", html:
      "<ul><li>One branch for each piece of work. Claude creates it before changing anything.</li><li>Before merging, I open the site and try the change, and Claude gives me a summary of what it changed.</li><li>For now, one Claude session at a time. When I run two, each gets its own worktree.</li></ul><p>This is one possible set. Yours can differ.</p>" },
    { t: "stuck", html: "<b>Too much new Git talk?</b> Type <code>Explain that again with an everyday example</code>. Or pick the starter set in the example above." } ],
  checks: ["I decided how work stays separate while in progress", "I decided how changes are checked before merge and how parallel sessions stay apart"] },

{ id: "adapt-the-route-as-you-learn", eyebrow: "Blueprint · Step 8", title: "Adapt the Route as You Learn", kind: "Text", mins: 0,
  plain: "Does every change need the whole pipeline? A typo fix and a big new feature probably should not take the same number of steps. This step only asks you to remember that question. There is nothing to type and nothing to decide today.",
  words: [["Adaptation", "Changing your pipeline to fit the size of the task."],
          ["Feature", "A new thing your product can do, such as a contact form."],
          ["Parked", "Set aside on purpose, to come back to later."]],
  blocks: [
    { t: "do", items: [
      "Nothing to type. Read the example below.",
      "Come back here when your pipeline feels too heavy for small jobs, or too loose for big ones. Then ask: which steps can I shorten or skip, and when do I need more care?" ] },
    { t: "example", title: "Example of what you might decide later", html:
      "<ul><li><b>Small fix</b> (a typo, a colour): no brief. Claude makes the change on a branch, I glance at it and merge.</li><li><b>New feature</b>: the full pipeline, starting with a brief.</li></ul>" } ],
  checks: ["I know this question is parked until the pipeline feels too heavy or too light"] },

{ id: "walk-through-your-agreement", eyebrow: "Blueprint · Step 9", title: "Walk Through Your Agreement", kind: "Exercise", mins: 10,
  plain: "First you move your six answers from the notes file into CLAUDE.md, the file Claude reads by itself. Then you test the agreement: you talk one small job through it and look for anything missing.",
  words: [["Root of your repo", "The top level of your project folder. Not inside a subfolder."],
          ["Markdown", "Plain text with simple marks. A line starting with <code>##</code> is a heading. Files ending in <code>.md</code> use it."],
          ["Section", "A part of a file that starts with a heading."],
          ["Reference", "Point to another file instead of copying its text. Example: \"see harness-notes.md\"."],
          ["Walk through", "Follow one job step by step through your pipeline, in words only, without building anything."],
          ["Gap", "Something the agreement does not answer yet."],
          ["Template", "A fill-in form for an artifact, so it looks the same each time. The next module is about these."]],
  blocks: [
    { t: "note", title: "Part 1: write the agreement into CLAUDE.md", html: "<p>The section uses these six headings. Claude fills them in for you with the prompt below. If you prefer to do it by hand, copy the headings into <code>CLAUDE.md</code> and replace <code>&lt;project&gt;</code> with your project's name.</p>" },
    { t: "prompt", label: "The six headings (Markdown)", text: "## Harness agreement — <project>\n\n### 1 Systems\n\n### 2 Current pipeline\n\n### 3 Handoff artifacts\n\n### 4 Simplify\n\n### 5 Responsibility\n\n### 6 Repo" },
    { t: "do", items: [
      "Go to the Claude Code window in your project folder. Copy the prompt below into the message box and press Enter.",
      "Claude shows you the section before saving. Read it. It should take about two minutes to read.",
      "Type <code>save it</code> and press Enter. Then open <code>CLAUDE.md</code> in your project folder and check the six headings are there." ] },
    { t: "prompt", label: "Paste this into Claude Code", text: "Read harness-notes.md. Then open CLAUDE.md in the root of this repo, or create it if it does not exist. Keep any useful instructions that are already in it. Add a section called \"Harness agreement — \" followed by this project's name, with exactly these six headings: 1 Systems, 2 Current pipeline, 3 Handoff artifacts, 4 Simplify, 5 Responsibility, 6 Repo. Fill each heading from my notes in at most five short lines, short enough for me and you to read before starting work. Where a longer source already exists, reference it instead of copying it. Show me the section before you save it." },
    { t: "expect", items: [
      "A preview of the section with six headings and a few lines under each.",
      "After you approve: a file named <code>CLAUDE.md</code> at the top level of your project folder.",
      "Anything that was in <code>CLAUDE.md</code> before is still there." ] },
    { t: "note", title: "Part 2: walk one small job through it", html: "<p>Choose one small thing you really plan to do on this project. One sentence is enough, for example \"add a phone number to the contact page\". You do not need a ticket yet. You will talk through three things: where you would begin, whether you or Claude takes it on, and what is made for the next stage.</p>" },
    { t: "do", items: [
      "Stay in the same Claude Code window. Copy the prompt below into the message box and press Enter.",
      "When Claude asks, type your small job in one sentence and press Enter.",
      "If Claude finds a gap that blocks the first activity, fix it in <code>CLAUDE.md</code> now. Ask Claude: <code>Add that to CLAUDE.md</code>." ] },
    { t: "prompt", label: "Paste this into Claude Code", text: "Read my harness agreement in CLAUDE.md. Ask me for one small piece of work I plan to do. Then walk through how it would move through my pipeline, in plain words. Help me name three things: the first activity, whether I or Claude takes it on, and which artifact it creates. Point out any gap in the agreement that would stop that first activity. Leave later decisions for when I reach them." },
    { t: "expect", items: [
      "Claude asks for your small job, then describes its path stage by stage.",
      "Three clear answers: the first activity, who does it, and the first artifact.",
      "Maybe one or two gaps, such as \"the agreement does not say where briefs are saved\". Fix those now. Ignore anything that only matters later." ] },
    { t: "example", title: "Example answer", html:
      "<ul><li><b>Job:</b> add a phone number to the contact page.</li><li><b>First activity:</b> write a two-line brief.</li><li><b>Who:</b> Claude drafts it, I sign it off.</li><li><b>First artifact:</b> <code>brief.md</code>.</li><li><b>Gap found:</b> no rule for where briefs are saved. Added \"briefs go in a <code>briefs</code> folder\" under 3 Handoff artifacts.</li></ul>" },
    { t: "note", title: "Next: Templates", html: "<p>At the end of the hour, go to the next module, Templates. There you create the first artifact this job needs. As you use the pipeline, update <code>CLAUDE.md</code> when a handoff is unclear, a step feels unnecessary, or Claude needs more guidance.</p>" },
    { t: "stuck", html: "<b>CLAUDE.md not there?</b> Claude may still be waiting for your yes. Type <code>save it</code>. Still nothing? Check that Claude Code is open in the right folder (see Before you start)." } ],
  checks: ["My starting agreement is recorded under the six headings in CLAUDE.md", "I can explain the first activity for one small piece of work and whether I or Claude takes it on", "I know which artifact is needed first"] }
];
