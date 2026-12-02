MODULES.push({
  id: "blueprint", title: "Blueprint",
  blurb: "Write a short agreement between you and Claude about how you work together. It ends up as a section in one file, <code>CLAUDE.md</code>, inside your project folder. Claude reads that file every time it starts. About 60 minutes.",
  lesson: [
    { h: "Work goes round in a loop", html: `<p>Software work moves through five stages and then starts again: <b>Plan → Code → Test → Deploy → Maintain</b>. Deploy means putting it online. Maintain means keeping it working. The slides sum up the roles in three short lines: people set the direction, agents (Claude) do the work, and what you learn from the result decides the next step.</p>` },
    { h: "There are two loops, not one", html: `<p>The <b>build loop</b> makes your product. The <b>harness loop</b> makes the things that help Claude build well: templates, skills, agents, prompts and hooks. This course is about the second loop. The two loops meet at the <b>artifacts</b>.</p>` },
    { h: "What an artifact is", html: `<p>An artifact is something written down that stays after the work is done, so the next step can read it. One step creates it, the next step uses it. Example: planning creates a specification, and building reads that specification.</p>
      <div class='scroll'><table><tr><th>Kind</th><th>Examples</th></tr>
      <tr><td>Living documents</td><td>Plain Markdown files: a brief, user stories, a decision record (ADR), a spec</td></tr>
      <tr><td>Code</td><td>The source code, tests, design prototypes</td></tr>
      <tr><td>Forge (GitHub)</td><td>Issues or tickets, pull requests, comments, labels</td></tr>
      <tr><td>Git</td><td>Commits and their messages</td></tr>
      <tr><td>Runtime evidence</td><td>Error reports, performance measurements, user feedback</td></tr></table></div>` },
    { h: "Four questions for every artifact", html: `<ol><li><b>Who owns it?</b> A human. You sign it off.</li><li><b>Where does it live?</b> In the repo, on GitHub, in a project tool, or in Git.</li><li><b>Who reads it?</b> An AI, a human, or both.</li><li><b>What does it look like?</b> A template with clear fields and one real example.</li></ol><p>The Blueprint exercises below turn these ideas into six answers in your <code>CLAUDE.md</code>.</p>` }
  ],
  steps: STEPS
});
