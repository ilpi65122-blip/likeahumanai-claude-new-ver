var SAVE = "\n\nWhen I say \"done\", show me the result, let me correct it, then save it in a file called harness-notes.md in this folder under the heading ";
var STEPS = [
{ id: "setup", eyebrow: "Before you start", title: "Get Claude Code open in your project", kind: "Setup", mins: 5,
  plain: "Every prompt in this module is typed into Claude Code while it is looking at your project folder. This step makes sure that is true. It is not in the original course page; it is added so you are never unsure where to type.",
  words: [["Claude Code", "The Claude tool that can read and change files in a folder on your computer."],
          ["Repo", "Short for repository. Your project folder, once Git is keeping a history of it."],
          ["Git", "A free tool that remembers every saved version of your files, so you can go back."],
          ["Terminal", "A window where you type commands instead of clicking. Claude Code's message box works the same way for this course."],
          ["Prompt", "The message you type to Claude."]],
  blocks: [
    { t: "do", items: [
      "Pick the project folder you will use for this course. If you have none, make an empty folder and give it a simple name.",
      "Open Claude Code in that folder. <b>Desktop app:</b> open the Code tab and choose the folder. <b>Terminal:</b> open a terminal inside the folder, type <code>claude</code> and press Enter.",
      "Paste the prompt below into the message box and press Enter." ] },
    { t: "prompt", label: "Paste this into Claude Code", text: "Which folder are you working in? Is it a Git repo? If it is not, explain in one sentence what that means and ask me if you should turn it into one." },
    { t: "expect", items: [
      "Claude names your folder. Check it is the right one.",
      "Claude says whether it is a Git repo. If it offers to set one up, say yes.",
      "Claude may ask permission before running a command or saving a file. That is normal. Read what it wants to do and approve it." ] },
    { t: "stuck", html: "<b>Wrong folder?</b> Close the session and open Claude Code again from the right folder. Everything Claude saves goes into the folder it was opened in." } ],
  checks: ["Claude Code is open and names the right project folder", "The folder is a Git repo", "I know prompts go in the Claude Code message box"] },

{ id: "start-with-your-project", eyebrow: "Blueprint · Step 1", title: "Start with Your Project", kind: "Text", mins: 5,
  plain: "A new Claude session knows nothing about your earlier work. This step lets you feel that gap once, so you see why writing things down matters. Then it shows the six questions the rest of the module answers.",
  words: [["Session", "One conversation with Claude. A <b>fresh session</b> is a new conversation that remembers nothing from the last one."],
          ["Harness", "Everything you set up around Claude so it works well: instructions, files, habits and rules."],
          ["Harness contract", "The short written agreement about who does what. The course also calls it a harness agreement. Same thing."],
          ["CLAUDE.md", "A plain text file in your project folder. Claude reads it automatically at the start of every session."],
          ["Sign off", "You look at something and say \"yes, this is approved\"."]],
  blocks: [
    { t: "do", items: [
      "Think of one thing you worked on recently. It can be small: a page, a document, a bug fix.",
      "Start a new Claude session so it has no memory of that work.",
      "Paste the prompt below and replace the part in square brackets with your own two or three sentences." ] },
    { t: "prompt", label: "Paste this into a new Claude session", text: "I want to test what a new session needs. Here is something I worked on recently: [describe it in 2 or 3 sentences]. Imagine you had to continue this work tomorrow. List what you would need to know that I have not told you. Keep the list short and use plain words." },
    { t: "expect", items: [
      "A list of 5 to 10 gaps, such as \"Where are the files?\", \"What is finished?\", \"Who decides if it is good?\".",
      "Those gaps are what your contract will fill. You do not need to answer them now." ] },
    { t: "note", title: "The six questions you will answer", html:
      "<div class='scroll'><table><tr><th>#</th><th>Name</th><th>The question in plain words</th><th>Step</th></tr>" +
      "<tr><td>1</td><td>Systems</td><td>Which tools do I use?</td><td>2</td></tr>" +
      "<tr><td>2</td><td>Current pipeline</td><td>What steps does my work go through today, start to finish?</td><td>3</td></tr>" +
      "<tr><td>3</td><td>Handoff artifacts</td><td>What gets passed from one step to the next?</td><td>4</td></tr>" +
      "<tr><td>4</td><td>Simplify</td><td>Which steps can I drop or join together?</td><td>5</td></tr>" +
      "<tr><td>5</td><td>Responsibility</td><td>What do I approve myself, and what can Claude do alone?</td><td>6</td></tr>" +
      "<tr><td>6</td><td>Repo</td><td>How do I keep changes tidy in my project folder?</td><td>7</td></tr></table></div>" +
      "<p>Questions 1 to 3 describe how you work <b>today</b>. Questions 4 to 6 are <b>decisions</b> for this project.</p>" } ],
  checks: ["I described a recent piece of work to a fresh Claude session and saw what was missing", "I know the six questions my harness contract answers", "I have 60 minutes set aside to write my first contract"] },

{ id: "list-your-systems", eyebrow: "Blueprint · Step 2", title: "List Your Systems", kind: "Exercise", mins: 5,
  plain: "Make a list of every tool you use for this project. For each one, note whether you do the work there or whether it only keeps the result.",
  words: [["System", "Any tool, app or website you use for the project."],
          ["Where work happens", "The place you actually do things. Example: you write code in Claude Code or an editor."],
          ["Where records live", "The place the result or history is stored. Example: GitHub stores your code history, Google Drive stores your documents."],
          ["GitHub", "A website that stores Git repos online."],
          ["Linear, Asana", "To-do list tools for teams. Skip them if you do not use them."],
          ["Devin", "Another AI coding tool. Skip it if you do not use it."]],
  blocks: [
    { t: "do", items: [
      "Paste the prompt below into Claude Code.",
      "Answer each question in a few words. Only name tools you really use. A short list is fine.",
      "When Claude has no more questions, or you have nothing to add, type <code>done</code>." ] },
    { t: "prompt", label: "Paste this into Claude Code", text: "I am a beginner. Interview me about the tools I use for this project. Ask one question at a time and wait for my answer. For each tool, ask whether I do the work there or whether it only stores the record of the work. If you use a word I might not know, explain it in one short sentence. Do not add tools I did not mention." + SAVE + "\"1 Systems\"." },
    { t: "expect", items: [
      "One question at a time, such as \"Where do you write your code?\" or \"Where do you keep notes about what to build?\".",
      "After you type done: a short list or table of your tools.",
      "A new file called <code>harness-notes.md</code> appears in your project folder. Open it to check." ] },
    { t: "example", title: "Example answer (a one-person website project)", html:
      "<div class='scroll'><table><tr><th>Tool</th><th>What I use it for</th><th>Work or record?</th></tr>" +
      "<tr><td>Claude Code</td><td>Writing and changing the code</td><td>Work</td></tr>" +
      "<tr><td>Chrome</td><td>Looking at the site to test it</td><td>Work</td></tr>" +
      "<tr><td>GitHub</td><td>Keeps the code and its history</td><td>Record</td></tr>" +
      "<tr><td>Phone notes app</td><td>Ideas for what to build</td><td>Record</td></tr></table></div>" },
    { t: "stuck", html: "<b>Not sure if something counts?</b> If you opened it for this project in the last month, list it." } ],
  checks: ["I listed every system I use today", "I know where work happens and where its records live", "The list is saved in harness-notes.md in my project folder"] },

{ id: "map-your-current-pipeline", eyebrow: "Blueprint · Step 3", title: "Map Your Current Pipeline", kind: "Exercise", mins: 10,
  plain: "Write down the steps your work goes through today, from the first idea to the finished thing. Use one real, recent piece of work so you describe what actually happened and not what should happen.",
  words: [["Pipeline", "The chain of steps from start to finish. Also called a workflow."],
          ["Stage", "One step in that chain, such as \"plan\", \"build\" or \"test\"."],
          ["A to Z", "From the very first request or idea to the end product."],
          ["Loops back", "The work returns to an earlier step. Example: testing finds a bug, so you go back to building."],
          ["Waits", "Nothing happens for a while, for example while you wait for someone's answer."]],
  blocks: [
    { t: "do", items: [
      "Pick one recent piece of work. The one from Step 1 is fine.",
      "Paste the prompt below into Claude Code.",
      "Tell the story in order: what happened first, then what, then what. Mention every time you had to go back or wait.",
      "Read Claude's summary. Correct anything that is wrong, then type <code>done</code>." ] },
    { t: "prompt", label: "Paste this into Claude Code", text: "I am a beginner. Ask me for one recent piece of work. Then walk me through what happened from the first request or idea to the finished result, one step at a time. Ask one question at a time. Ask where the work went backwards and where it sat waiting. Then write my steps as a short numbered list, mark the places where it looped back or waited, and let me correct it." + SAVE + "\"2 Current pipeline\"." },
    { t: "expect", items: [
      "Questions such as \"What started this work?\" and \"What did you do next?\".",
      "A numbered list of 4 to 8 stages with notes where the work looped back or waited.",
      "<code>harness-notes.md</code> now has a second heading." ] },
    { t: "example", title: "Example answer", html:
      "<ol><li>Idea: I want a contact form.</li><li>Describe it to Claude in chat.</li><li>Claude builds it.</li><li>I try it in the browser. <b>Loops back</b> to 3 when something is wrong (happened three times).</li><li>I put it online. <b>Waited</b> two days because I forgot how.</li></ol>" },
    { t: "stuck", html: "<b>Your pipeline looks messy?</b> Good. Write the messy truth. You tidy it in Step 5." } ],
  checks: ["I traced a recent piece of work from request to end product", "The stages and their order are written down", "I marked where work loops back or waits"] },

{ id: "find-your-handoff-artifacts", eyebrow: "Blueprint · Step 4", title: "Find Your Handoff Artifacts", kind: "Exercise", mins: 10,
  plain: "Between every two stages, something gets passed on: a note, a file, a message. Find those things. Pay special attention to the ones that only exist in your head or in a chat, because a new Claude session cannot see them.",
  words: [["Artifact", "A thing the next stage, or a fresh Claude session, can pick up and use to continue the work. Usually a file or a written record."],
          ["Handoff", "The moment work passes from one stage to the next."],
          ["Brief", "A short description of what you want built and why."],
          ["Ticket", "One to-do item in a tracking tool."],
          ["Pull request", "A request on GitHub to add your changes to the main version, so they can be looked at first. Often shortened to PR."],
          ["Review findings", "Notes about what a check or review discovered."],
          ["Informal handoff", "Information that is passed on without being written down anywhere lasting."]],
  blocks: [
    { t: "do", items: [
      "Stay in the same Claude session as Step 3 so Claude still knows your pipeline. If you started a new one, first type: <code>Read harness-notes.md</code>.",
      "Paste the prompt below.",
      "For each stage, say what you hand over, who or what uses it, and where it is kept. If the honest answer is \"only in my head\", say so.",
      "Type <code>done</code> when every stage is covered." ] },
    { t: "prompt", label: "Paste this into Claude Code", text: "I am a beginner. Use the pipeline in harness-notes.md. Go through it one stage at a time. For each stage ask me: what is passed on to the next stage, who or what uses it, and where it is kept. Also ask what I only keep in my head or in chat. Explain any word I might not know in one short sentence. Record only things I actually use. Show the result as a table with the columns Stage, What is passed on, Where it lives." + SAVE + "\"3 Handoff artifacts\"." },
    { t: "expect", items: [
      "One or two questions per stage.",
      "A table with one row per stage.",
      "At least one row that says \"in my head\" or \"in chat\". Almost everyone has some." ] },
    { t: "example", title: "Example answer", html:
      "<div class='scroll'><table><tr><th>Stage</th><th>What is passed on</th><th>Where it lives</th></tr>" +
      "<tr><td>Idea</td><td>What I want</td><td>Only in my head</td></tr>" +
      "<tr><td>Describe to Claude</td><td>My chat message</td><td>In chat, lost when the session ends</td></tr>" +
      "<tr><td>Build</td><td>The changed code</td><td>Project folder and GitHub (GitHub is the one to trust)</td></tr>" +
      "<tr><td>Test</td><td>What was wrong</td><td>In chat</td></tr></table></div>" },
    { t: "stuck", html: "<b>Two copies of the same thing?</b> Write down which copy is the real one. That is what the course means by \"the version you should use\"." } ],
  checks: ["Each stage has its handoff artifacts listed next to it, with where they live", "I included the informal handoffs that happen in chat or in my head"] },

{ id: "simplify-your-pipeline", eyebrow: "Blueprint · Step 5", title: "Simplify Your Pipeline", kind: "Exercise", mins: 10,
  plain: "Steps 2 to 4 described today. Now you decide how you want to work on this project with Claude. Remove or join steps that only cause delay, and keep the ones that protect quality.",
  words: [["Simplify", "Remove a stage, join two stages into one, or make one shorter."],
          ["Preserve", "Keep. Some steps feel slow but stop mistakes, such as testing."],
          ["Starting workflow", "Your first version of the new pipeline. You will change it as you learn."]],
  blocks: [
    { t: "do", items: [
      "Paste the prompt below.",
      "Tell Claude which parts were slow or made you explain the same thing twice.",
      "Claude suggests one change at a time. Answer <code>yes</code>, <code>no</code> or <code>change it like this</code>. You decide, not Claude.",
      "Type <code>done</code> when you are happy with the new list." ] },
    { t: "prompt", label: "Paste this into Claude Code", text: "I am a beginner. Read my current pipeline and handoff artifacts in harness-notes.md. Ask me which parts cause delay or make me explain things twice. Then suggest one simplification at a time, in plain words, and tell me what I would still need to keep for a good result. Wait for my yes or no after each one. Record only what I decide. At the end, show the new pipeline as a numbered list with the artifact each stage produces." + SAVE + "\"4 Simplify\"." },
    { t: "expect", items: [
      "Suggestions such as \"Write the idea in a short brief file so you stop re-explaining it. Do you want that?\".",
      "A new, shorter numbered list. Each stage names one artifact.",
      "Some artifacts stay, some change, some disappear, and one or two new ones may appear." ] },
    { t: "example", title: "Example answer", html:
      "<ol><li>Write a short brief → <code>brief.md</code> (new; replaces \"in my head\" and the chat message)</li><li>Claude builds it → changed code</li><li>I test in the browser → a short list of what is wrong, written in the brief (was: in chat)</li><li>Put online → the live site</li></ol>" },
    { t: "stuck", html: "<b>Nothing to simplify?</b> Then turn one \"in my head\" handoff into a written file. That alone is a real improvement." } ],
  checks: ["I decided which stages and handoffs to remove, combine or shorten", "My simplified pipeline and its artifacts are written down"] },

{ id: "assign-responsibility", eyebrow: "Blueprint · Step 6", title: "Assign Responsibility", kind: "Exercise", mins: 5,
  plain: "Go through the artifacts in your new pipeline. For each one, decide: do I have to approve it, or may Claude make it and decide on its own? Claude can still do the typing on things you approve. The question is who has the final say.",
  words: [["Sign off", "You check it and approve it before the work moves on."],
          ["Produce", "Make the thing."],
          ["Decide alone", "Claude chooses without asking you first."],
          ["Keep current", "Update it whenever something changes, so it is never out of date."]],
  blocks: [
    { t: "do", items: [
      "Paste the prompt below.",
      "For each artifact, answer with one of two phrases: <code>I sign off</code> or <code>Claude can decide</code>.",
      "If you are unsure, choose <code>I sign off</code>. You can relax it later.",
      "Type <code>done</code> at the end." ] },
    { t: "prompt", label: "Paste this into Claude Code", text: "I am a beginner. Take the artifacts from my simplified pipeline in harness-notes.md. Go through them one at a time. For each one ask me: do I sign it off myself, or may Claude produce it or decide on its own? Give me a one-sentence example of what each choice would mean in practice. Record only what I decide. Show the result as a table with the columns Artifact, Where it lives, Who has the final say." + SAVE + "\"5 Responsibility\"." },
    { t: "expect", items: [
      "One question per artifact.",
      "A table where every artifact has either \"me\" or \"Claude\" in the last column. No blanks." ] },
    { t: "example", title: "Example answer", html:
      "<div class='scroll'><table><tr><th>Artifact</th><th>Where it lives</th><th>Who has the final say</th></tr>" +
      "<tr><td>Brief</td><td>brief.md</td><td>Me. Claude may draft it, I approve it.</td></tr>" +
      "<tr><td>Code changes</td><td>Project folder, GitHub</td><td>Claude writes them, I approve before they go into the main version.</td></tr>" +
      "<tr><td>File and variable names</td><td>In the code</td><td>Claude can decide.</td></tr>" +
      "<tr><td>Putting it online</td><td>Live site</td><td>Me, always.</td></tr></table></div>" } ],
  checks: ["Every artifact is marked as signed off by me or open to Claude", "I decided what Claude handles and where I decide"] },

{ id: "agree-your-repo-practices", eyebrow: "Blueprint · Step 7", title: "Agree Your Repo Practices", kind: "Exercise", mins: 5,
  plain: "Later in the course you may have several Claude sessions working at the same time. This step sets simple rules so their changes do not get mixed up, and so nothing reaches your main version without a check.",
  words: [["Branch", "A separate copy of your project's history inside the same repo. You make changes there without touching the main version."],
          ["Main", "The main branch: the version you treat as the real one."],
          ["Merge", "Bring the changes from a branch into main."],
          ["Worktree", "A second folder on your computer that shows the same repo on a different branch. It lets two sessions work at once without overwriting each other's files."],
          ["Parallel sessions", "Two or more Claude sessions running at the same time."],
          ["Checked before merge", "Someone or something confirms the change works before it goes into main. Example: you open the site and try it."]],
  blocks: [
    { t: "do", items: [
      "Paste the prompt below.",
      "Answer honestly, including \"I have never used branches\". Claude will explain.",
      "Make three decisions: how work is kept separate, how it is checked, and how sessions stay apart.",
      "Type <code>done</code> at the end." ] },
    { t: "prompt", label: "Paste this into Claude Code", text: "I am a beginner with Git. Look at how this repo is set up and ask me how I work in it today. Then help me decide three things, one at a time: 1) how to keep each piece of work separate, with a branch or a worktree, 2) how changes are checked before they are merged, 3) how Claude sessions running at the same time stay out of each other's way. Explain each option in one or two plain sentences and suggest the simplest one that fits my setup. Record only what I decide." + SAVE + "\"6 Repo\"." },
    { t: "expect", items: [
      "Claude may run a few read-only Git commands to look at your repo. Approve them.",
      "A plain explanation of branches and worktrees, then three questions.",
      "Three short rules saved under \"6 Repo\"." ] },
    { t: "example", title: "Example answer (a simple starter set)", html:
      "<ul><li>One branch for each piece of work. Claude creates it before changing anything.</li><li>Before merging, I open the site and try the change, and Claude gives me a summary of what it changed.</li><li>For now, one Claude session at a time. When I run two, each gets its own worktree.</li></ul><p>This is one possible set. Yours can differ.</p>" } ],
  checks: ["I decided how work stays separate while in progress", "I decided how changes are checked before merge and how parallel sessions stay apart"] },

{ id: "adapt-the-route-as-you-learn", eyebrow: "Blueprint · Step 8", title: "Adapt the Route as You Learn", kind: "Text", mins: 0,
  plain: "A typing mistake and a whole new feature probably should not go through the same number of steps. This step only asks you to remember that question. There is nothing to type and nothing to decide today.",
  words: [["Adaptation", "Changing your pipeline to fit the size of the task."],
          ["Parked", "Set aside on purpose, to come back to later."]],
  blocks: [
    { t: "do", items: [
      "Read the example below.",
      "Come back to this step when your pipeline feels too heavy for small jobs, or too loose for big ones." ] },
    { t: "example", title: "Example of what you might decide later", html:
      "<ul><li><b>Small fix</b> (a typo, a colour): no brief. Claude makes the change on a branch, I glance at it and merge.</li><li><b>New feature</b>: the full pipeline, starting with a brief.</li></ul>" } ],
  checks: ["I know this question is parked until the pipeline feels too heavy or too light"] },

{ id: "walk-through-your-agreement", eyebrow: "Blueprint · Step 9", title: "Walk Through Your Agreement", kind: "Exercise", mins: 10,
  plain: "First you move your six answers from the notes file into CLAUDE.md, the file Claude reads automatically. Then you test the agreement by talking one small job through it, to see if anything is missing.",
  words: [["Root of your repo", "The top level of your project folder. Not inside a subfolder."],
          ["Markdown", "Plain text with simple marks. A line starting with <code>##</code> is a heading. Files ending in <code>.md</code> use it."],
          ["Walk through", "Follow one job step by step through your pipeline, in words only, without building anything."],
          ["Gap", "Something the agreement does not answer yet."]],
  blocks: [
    { t: "note", title: "Part 1: write the agreement into CLAUDE.md", html: "<p>The section uses these six headings. Claude fills them in for you with the prompt below. If you prefer to do it by hand, copy the headings into <code>CLAUDE.md</code> and replace <code>&lt;project&gt;</code> with your project's name.</p>" },
    { t: "prompt", label: "The six headings (Markdown)", text: "## Harness agreement — <project>\n\n### 1 Systems\n\n### 2 Current pipeline\n\n### 3 Handoff artifacts\n\n### 4 Simplify\n\n### 5 Responsibility\n\n### 6 Repo" },
    { t: "do", items: [
      "Paste the prompt below into Claude Code.",
      "Claude shows you the section before saving. Read it. It should be short enough to read in about two minutes.",
      "Say <code>save it</code>. Then open <code>CLAUDE.md</code> in your project folder and check the six headings are there." ] },
    { t: "prompt", label: "Paste this into Claude Code", text: "Read harness-notes.md. Then open CLAUDE.md in the root of this repo, or create it if it does not exist. Keep everything useful that is already in it. Add a section called \"Harness agreement — \" followed by this project's name, with exactly these six headings: 1 Systems, 2 Current pipeline, 3 Handoff artifacts, 4 Simplify, 5 Responsibility, 6 Repo. Fill each heading from my notes in at most five short lines. Where a longer source already exists, point to it instead of copying it. Show me the section before you save it." },
    { t: "expect", items: [
      "A preview of the section with six headings and a few lines under each.",
      "After you approve: a file named <code>CLAUDE.md</code> at the top level of your project folder.",
      "Anything that was in <code>CLAUDE.md</code> before is still there." ] },
    { t: "note", title: "Part 2: walk one small job through it", html: "<p>Choose one small thing you really plan to do on this project. One sentence is enough, for example \"add a phone number to the contact page\". You do not need a ticket.</p>" },
    { t: "prompt", label: "Paste this into Claude Code", text: "Read my harness agreement in CLAUDE.md. Ask me for one small piece of work I plan to do. Then walk through how it would move through my pipeline, in plain words. Help me name three things: the first activity, whether I or Claude does it, and which artifact it creates. Point out any gap in the agreement that would stop that first activity. Leave later decisions for when I reach them." },
    { t: "expect", items: [
      "Claude asks for your small job, then describes its path stage by stage.",
      "Three clear answers: the first activity, who does it, and the first artifact.",
      "Possibly one or two gaps, such as \"the agreement does not say where briefs are saved\". Fix those in <code>CLAUDE.md</code> now. Ignore anything that only matters later." ] },
    { t: "example", title: "Example answer", html:
      "<ul><li><b>Job:</b> add a phone number to the contact page.</li><li><b>First activity:</b> write a two-line brief.</li><li><b>Who:</b> Claude drafts it, I sign it off.</li><li><b>First artifact:</b> <code>brief.md</code>.</li><li><b>Gap found:</b> no rule for where briefs are saved. Added \"briefs go in a <code>briefs</code> folder\" under 3 Handoff artifacts.</li></ul>" },
    { t: "stuck", html: "<b>What comes next?</b> The next module in your course is Templates. There you create that first artifact for real. Come back and update <code>CLAUDE.md</code> whenever a handoff is unclear, a step feels pointless, or Claude needs more guidance." } ],
  checks: ["My starting agreement is recorded under the six headings in CLAUDE.md", "I can explain the first activity for one small piece of work and whether I or Claude takes it on", "I know which artifact is needed first"] }
];
