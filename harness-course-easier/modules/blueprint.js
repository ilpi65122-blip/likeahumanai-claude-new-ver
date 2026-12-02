MODULES.push({
  id: "blueprint", title: "Blueprint",
  blurb: "Write a short agreement between you and Claude about how you work together. It ends up as a section in one file, <code>CLAUDE.md</code>, inside your project folder. Claude reads that file every time it starts. About 60 minutes.",
  lesson: [
    { h: "Work goes round in a loop", html: `<p>Software work moves through five stages, then starts again: <b>Plan → Code → Test → Deploy → Maintain</b>. Deploy means putting it online. Maintain means keeping it working. The roles fit in three short lines: people set the direction. Agents (Claude) do the work. What you learn from the result decides the next step.</p>` },
    { h: "There are two loops, not one", html: `<p>The <b>build loop</b> makes your product. The <b>harness loop</b> makes the things that help Claude build well. Those are templates (fill-in forms), skills (saved how-to instructions), agents (helper Claude sessions), prompts and hooks (rules that run by themselves). This course is about the second loop. The two loops meet at the <b>artifacts</b>.</p>` },
    { h: "What an artifact is", html: `<p>An artifact is something written down that stays after the work is done. One step makes it, the next step reads it. Example: planning makes a spec (a description of what to build), and building reads that spec.</p>
      <div class='scroll'><table><tr><th>Kind</th><th>Examples</th></tr>
      <tr><td>Living documents (files you keep updating)</td><td>Plain Markdown files: a brief, user stories, a decision record (also called ADR), a spec</td></tr>
      <tr><td>Code</td><td>The program files, tests, early design versions</td></tr>
      <tr><td>The code website (GitHub)</td><td>Issues or tickets (to-do items), pull requests (changes waiting for a check), comments, labels</td></tr>
      <tr><td>Git</td><td>Commits (saved versions) and their short messages</td></tr>
      <tr><td>Evidence from real use</td><td>Error reports, speed measurements, what users say</td></tr></table></div>` },
    { h: "Four questions for every artifact", html: `<ol><li><b>Who owns it?</b> A human. You sign it off.</li><li><b>Where does it live?</b> In the repo, on GitHub, in a project tool, or in Git.</li><li><b>Who reads it?</b> An AI, a human, or both.</li><li><b>What does it look like?</b> A template with clear fields and one real example.</li></ol><p>The Blueprint exercises below turn these ideas into six answers in your <code>CLAUDE.md</code>.</p>` }
  ],
  steps: STEPS
});
