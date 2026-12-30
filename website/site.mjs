// One entry per site. Every statement comes from the named repository's source on 2026-12-30.
const gh = (r) => `https://github.com/The-Running-Dev/SubZeroDev.${r}`;

export const site = { name: "skills", title: "Skills", projects: "Skills", group: "Writing and Work",
  card: "Agent skill that turns conversation stories into blog posts.",
  headline: "Tell the Story, Pick the Voice, Publish",
  source: gh("Skills"),
  intro: "Reusable agent skills for writing and publishing work. The first is Journal, which turns selected conversation stories into blog posts.",
  picture: (h) => h.flow(["Pick a story", "Full or light editing", "Choose a voice", "Pull request and checks", "Live article"], "Journal, start to finish"),
  overview: (h) => h.part("Journal", ["Asks for full story mode or light editing, then which voice to use.", "A catalog of 44 voices, plus custom directions and blends.", "Publishes through a ready pull request, then checks the article is live.", "Say chat only or draft only and nothing is published."]),
  docs: (h) => h.head("Install") + h.steps(["Clone the repository.", "Copy the whole skills/journal folder into your agent's skill directory.", "Ask the agent to run /journal:setup.", "Start with /journal."]) + h.head("Examples") + h.code('/journal the printer story\n/journal this account edit=light voice="Uncle Ben"\n/journal this passage edit=full voice="God" chat only') + h.p("These are instructions to an agent, not terminal commands.") };
