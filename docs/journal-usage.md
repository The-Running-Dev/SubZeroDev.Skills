# Journal usage and options

Journal reviews the current conversation or a supplied topic/passage, identifies stories, asks for writing choices, shows the completed prose and publishes the selected stories. An explicit story selection or writing choice already supplied for the current task is reused.

## The two writing choices

The agent asks these as separate choices, using the host's question picker when available:

| Choice | Options |
| --- | --- |
| Editing | **Full Story Mode** (`edit=full`) reshapes structure, pacing and humor while preserving facts. **Light Editing** (`edit=light`) keeps source wording and order, with small corrections and subtle voice touches. |
| Voice | Your own voice, the configured featured voices, the full voice menu, a named custom voice, a descriptive direction or a blend. |

Both choices are required before drafting. A configured recommendation or a voice used on a previous post does not select it for the user. For a new revision task, a known existing voice may be offered as **Keep current voice**; it is still a choice unless already specified. Within the same task, the agent remembers the choices and asks only for missing ones.

For example, a request without controls can produce an editing question with **Full Story Mode / Light Editing**, followed by a voice question offering **Your own / Uncle Ben / Lucifer / Alan Shore / God / Alan Watts / Bubbles / Ricky / Julian / Discount Store / Other voices**. Choosing Discount Store opens its named options. This selects a writing direction; it adds no publication approval gate.

## Commands

| Command | Result |
| --- | --- |
| `/journal [topic or passage] [controls]` | Select stories, choose editing and voice, then write and publish each selected story through its own ready PR. |
| `/journal:voices [filter or name]` | List the complete menu, filter it or explain a voice. No story or repository changes. |
| `/journal:revise <entry> [feedback] [controls]` | Revise and publish the identified entry unless it has an explicit publication hold. Resolve missing editing/voice choices first. |
| `/journal:publish <entry>` | Release the identified entry's ordinary publication hold and publish the intended version. |
| `/journal:publish-now [topic or passage] [controls]` | Compatibility alias for the normal write-and-publish command. |
| `/journal:find <words>` | Search configured posts and accessible PRs by title, topic, slug or phrase. |
| `/journal:status [entry]` | Inspect writing, PR, checks, merge and deployment state. |
| `/journal:setup` | Configure or change the publishing destination and writing recommendations. |

An entry can be identified by PR URL/number, post path, slug or unambiguous title. Ambiguous matches are resolved before changes. These commands are conversational conventions, not an executable command-line parser.

## Controls

| Control | Values and behavior |
| --- | --- |
| `edit` | `full` or `light`; equivalent to Full Story Mode / Light Editing. |
| `voice` | Catalog name, supported alias, another name, descriptive direction or blend. |
| `intensity` | `subtle`, `balanced` or `strong`. Defaults to the configured value, normally `balanced`. Light Editing keeps voice touches subtle; a stronger rewrite needs the broader editing choice. |
| Topic or passage | Narrow review to the supplied material. When several stories remain, choose which to develop. |
| Length | Natural language such as `about 700 words`, `short post` or `keep the detail`. |
| Language | Natural language such as `write in English` or `Bulgarian`. |
| Audience | Natural language such as `for engineers` or `for a general audience`. |
| Publication hold | `chat only`, `draft only`, `do not publish`, `private draft` or a prohibition on public-source writes keeps the prose in chat without a repository copy or PR. |

Unspecified language, length and audience follow the source/request. Publication is the default once the story and writing choices are resolved; it is not controlled by a hidden installation preference.

## Voices

The [complete voice catalog](../skills/journal/references/voices.md) defines 44 named choices and their traits. The catalog is open: custom names, descriptions and blends remain available.

Featured personal and ensemble choices are **Your own voice, Uncle Ben, Lucifer, Alan Shore, God, Alan Watts, Bubbles, Ricky and Julian**.

The **Discount Store** choices are **Marcus Aurelius, Alan Shore, Maximus, Sherlock Holmes, MacGyver, House, Hank Moody, Howard Moon and Ivan Danko**. The ordinary Alan Shore, Sherlock Holmes and Dr. House choices are also retained. A Discount Store voice applies the archetype to everyday indignities with self-mockery; it does not import the character's biography.

Aliases include `Discount Marcus Aurelius`, `Discount Alan Shore`, `Allan Watts`, `Hank Moody`, `Howard Moon` and `Ivan Denko`. Full alias behavior lives in the catalog. Custom `Discount Store <name>` variants are accepted as well.

## Examples

```text
/journal the printer story
/journal this account edit=light voice="Uncle Ben"
/journal the meeting edit=full voice="Discount Alan Shore" intensity=strong
/journal this passage edit=full voice="Allan Watts" about 600 words
/journal the failed repair edit=full voice="Discount Store MacGyver"
/journal this account edit=full voice="Hank Moody" chat only
/journal:voices discount
/journal:revise <post slug> edit=light voice="Keep current voice"
/journal:revise <PR URL> edit=full voice="70% Alan Shore, 30% Lucifer" publish this revision
/journal:publish <PR URL>
/journal:status <post slug>
```

For `Keep current voice`, the agent must know which voice was explicitly selected; otherwise it asks instead of guessing from the prose. To stay close to wording but change voice, use `edit=light` with subtle intensity. Voices change presentation; facts, source uncertainty and author identity stay intact.
