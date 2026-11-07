# SubZeroDev.Skills

Reusable agent skills for writing and publishing work. General workflows live here; installation settings stay local to each installed copy.

## Journal

[Journal](skills/journal/SKILL.md) turns selected conversation stories into blog posts. It asks for **Full Story Mode or Light Editing**, then independently asks **which voice to use**. Once those choices are resolved, it shows the prose and publishes through a ready PR, checks, merge and verified deployment.

The catalog includes **44 voices**, custom directions and blends: Uncle Ben, Lucifer, Alan Shore, God, Alan Watts, Bubbles, Ricky, Julian, nine Discount Store personas, and broader character, literary and nonfiction directions. [Browse the voices](skills/journal/references/voices.md).

```text
/journal the printer story
/journal the printer story edit=full voice="Discount Store Marcus Aurelius"
/journal this account edit=light voice="Uncle Ben"
/journal the meeting voice="Discount Store Alan Shore" intensity=strong
/journal this passage edit=full voice="God" chat only
```

These are conversational instructions to an agent, not terminal commands. Hosts can expose skills differently; asking the agent to use the Journal skill with the same controls is equivalent.

## Install

1. Clone this repository.
2. Copy `skills/journal` into your host's skill directory, preserving the whole folder. Existing installations in use with this skill include Codex at `~/.codex/skills/journal` and Claude Code at `~/.claude/skills/journal`.
3. Ask the agent to run `/journal:setup`. Setup creates local `journal-settings.json` from the example and verifies the publishing destination. Alternatively configure the example as described in the [configuration guide](docs/configuration.md).
4. Start with `/journal`, or supply editing and voice choices in the request.

For an update, replace the workflow and reference files while preserving the installed `journal-settings.json`. Do not commit that file to this repository.

## Documentation

| Guide | Contents |
| --- | --- |
| [Usage and all options](docs/journal-usage.md) | Commands, writing choices, controls and examples. |
| [Configuration](docs/configuration.md) | Destination, local settings, installation and updates. |
| [Publishing behavior](docs/publishing.md) | Defaults, explicit holds, revisions and verification. |
| [Voice catalog](skills/journal/references/voices.md) | All voices, aliases, Discount Store variants and blends. |
| [Agent entrypoint](skills/journal/SKILL.md) | Instructions the agent follows. |

## Storage and publication

Journal stores the narrative in the publishing repository and uses Git/PR history for revisions. It writes no duplicate stories, source archives or trackers to Notes. Explicit `chat only`, `draft only` or `do not publish` instructions keep prose in chat without creating a PR.

The default workflow creates **ready PRs**, never new draft PRs. It follows checks and deployment through completion. It does not implicitly bypass branch protections or publish an existing held backlog when installed or updated.

The agent needs access to the conversation, publishing repository, checks and deployment status, and live HTTPS article routes. A GitHub connector or authenticated local Git/GitHub tools can supply repository access. The skill is instructions and reference material; it does not install a standalone CLI or a deployment service.
