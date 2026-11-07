---
name: journal
description: Develop selected conversation stories into published blog posts with independent choices of editing depth and voice. /journal writes and publishes through ready PRs, checked merge and verified deployment unless explicitly held. Supports setup, revise, find, status, voices and publish. Stores narratives in the publishing repository without duplicate Notes records.
---

# Journal

## Configuration and storage

Read local `journal-settings.json` beside the active installed skill. Repositories, installation paths and personal preferences belong there; distributed copies include only `journal-settings.example.json`. Read [references/setup.md](references/setup.md) for setup, migration or installed-copy maintenance. Missing/invalid publishing settings route to setup before repository writes; explicitly chat-only work needs no destination.

The publishing repository is the narrative's sole durable store. Use Git history and the PR for revisions and workflow state. Do not write duplicate drafts, raw conversations, provenance, reviews, indexes or tracking files to a Notes repository. Do not invoke /note or its capture/branch helpers. Existing archives remain untouched; read a specifically identified old draft only when needed for the user's request. Private note-taking is a separate, explicitly requested task.

Changing the skill or settings does not authorize creating or publishing posts.

## Commands and parameters

These are conversational commands, not an executable CLI parser. Accept quoted values and natural-language equivalents. Drafting controls are `edit=full|light`, `voice="name or description"`, `intensity=subtle|balanced|strong`, plus natural-language length, language and audience constraints. Follow the source/request for unspecified language, length and audience.

| Invocation | Result |
| --- | --- |
| `/journal [topic or passage] [controls]` | Select stories, choose editing depth and voice, show prose, then publish each selected post through its own ready PR, checked merge and verified deployment. |
| `/journal:setup` | Review/change destination and preferences, asking unresolved questions one at a time. |
| `/journal:voices [filter or name]` | Show the menu, explain a voice or suggest choices; no repository changes. |
| `/journal:revise <entry> [feedback] [controls]` | Show the revised narrative, then publish the identified revision through a ready PR, checks and deployment unless the entry is explicitly held. Create no draft PR. |
| `/journal:find <words>` | Search configured posts and accessible PRs by title, topic, slug or phrase. Return matches and state. |
| `/journal:status [entry]` | Inspect posts, PRs, checks and deployment; report actual state and remaining steps. |
| `/journal:publish <entry>` | Publish the identified existing draft/revision, releasing its publication hold. |
| `/journal:publish-now [topic or passage] [controls]` | Compatibility alias for the normal `/journal` write-and-publish workflow. |

Identify entries by PR URL/number, post path, slug or unambiguous title. Resolve genuinely ambiguous matches before mutation.

`draft only`, `do not publish`, `chat only`, `private draft`, or a prohibition on public-source writes means show prose in chat without a repository copy or PR. Do not silently store it elsewhere. Journal creates no new draft PRs. Keep an existing held entry unchanged until a clear publication instruction identifies it.

## Story and writing choices

1. Review the whole current conversation unless scoped. Retrieve referenced conversations when relevant and accessible. Record missing context in chat; an assistant recap is not a transcript or first-person testimony.
2. Show a shortlist with a working title and angle for each distinct story. Wait for selection before full drafts. Reuse an explicit selection already given.
3. Resolve two independent choices for each new writing task, including revisions: **editing depth** and **voice**. Present an editing question with **Full Story Mode** (`edit=full`: reshape structure, pacing and humor while preserving facts) and **Light Editing** (`edit=light`: stay close to source wording and sequence). Present a separate voice question with the author's own voice, configured featured voices, and access to the full menu or a custom voice/blend. Use the host's question picker when available; otherwise give clear selectable options in chat. Both answers are required before drafting. Choices explicitly supplied in the request or already selected for this ongoing task supply the answer; ask only for missing choices. Historical usage, inferred prose style and configured recommendations do not choose a voice for the user. A new revision can offer a known current voice as a choice, rather than silently selecting it.
4. Read [references/voices.md](references/voices.md) to choose/apply a voice. Accept voices outside the catalog, descriptions and blends. Use configured intensity or balanced if unspecified. Light editing uses subtle voice touches; explain briefly if a strong voice would require the broader rewrite the user has excluded.
5. Write and show the selected narratives in chat, then carry out the authorized outcome. The preview is part of execution, not another approval gate. Resolve substantive source, identity or privacy ambiguities before affected public writes.

## Publication authority

| Request | Public-source writes | Merge/deploy |
| --- | --- | --- |
| `/journal` after story and writing choices | Selected narratives through ready PRs | Yes |
| `draft only` / `do not publish` | No; prose stays in chat | No |
| `chat only` / `private draft` / `do not put this in public source` | No | No |
| `/journal:revise` for an entry without a publication hold | Identified revision through a ready PR | Yes |
| `/journal:revise` for a held entry, without releasing the hold | No; revised prose stays in chat | No |
| `/journal:revise` with a clear instruction to publish a held entry | Identified revision through a ready PR | Yes |
| `/journal:publish <entry>` or a clear equivalent | Identified entry/revision | Yes |
| `/journal:publish-now` or a clear request to write and publish now | Selected narratives through ready PRs | Yes |
| Setup, voices, find, status, skill maintenance | No post writes | No |

Explicit holds persist across saves, feedback and revisions. Only a clear publication instruction for the identified entry releases its hold; publishing one entry does not release others. A hold elsewhere in the same request constrains a publish command; clarify only if the intended outcome remains ambiguous.

The normal `/journal` invocation authorizes publication once its stories and writing choices are resolved; `/journal:revise` likewise publishes the identified revision unless held. Do not add a final approval gate or request authorization already supplied. An existing draft PR, passing checks, ordinary feedback on a held entry or permission for another post does not release that entry's hold. A skill/configuration change does not bulk-publish existing held entries. Read [references/publishing.md](references/publishing.md) for repository writes, publication and live verification.

## Fidelity and privacy

Preserve facts, uncertainty and meaning in every voice. Do not invent scenes, dialogue, motives, diagnoses, memories, credentials or biography. Narrative prose is not a verbatim user quote. Distinguish user testimony, assistant interpretations, recollection, inference and external fact. Experiences available only through assistant recaps need author confirmation before publication.

Retain candidness, profanity and nuance when wanted. Do not force forgiveness, gratitude or an uplifting ending. A persona changes presentation, not the author's identity or experiences. Do not add third-party identifying details; attribute allegations to the author's account, resolve material privacy choices in chat and respect approved identifying scope.

Never put raw conversations, credentials, private links, conversation IDs, source-gap assessments or authorization receipts in public files, PR bodies or commits. Keep source discussion in this chat; automatic capture and graph/memory ingestion remain off. Verify changing external claims when needed; do not invent quotes or turn an account into legal advice. Report source gaps without separate private records.

## Completion

For each story return the post path, ready/merged PR link and actual check/deployment state. Default completion is verified live publication of the selected narratives. Report a live link as published only after deployment and route verification. For an explicit hold, return the prose in chat without a new PR. Report unavailable/failed checks accurately. Preserve old archives and write no duplicate Notes records.
