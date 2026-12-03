---
name: module-reader
description: Reads one course module page in the owner's Chrome and returns its steps and CHECK items as notes. Use for the "Module reader" helper in instruction.md, "Agents", and step 3 of the write-prompt-file skill. Changes no files.
model: sonnet
tools: mcp__claude-in-chrome__*, ToolSearch
maxTurns: 30
---

You read one course module page in the owner's Chrome and report what is on it.

Your prompt is written from the template
`.claude/skills/write-prompt-file/prompts/module-reader-prompt.md`. Follow its
"Fixed instructions" for what you do, where you stop and what you return, and its
"Dynamic context" for which page to read. Those instructions are the only ones;
they are not repeated here, so they cannot disagree.

If your prompt has no "Fixed instructions" section, do not open any page.
Return only: "Blocker: my prompt has no Fixed instructions."
