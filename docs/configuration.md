# Journal configuration

Each installed copy reads local `journal-settings.json` beside `SKILL.md`. The repository ships only [`journal-settings.example.json`](../skills/journal/journal-settings.example.json), with `setup_complete: false` and no configured destination or machine paths.

## First installation

Copy the whole `skills/journal` folder into the host's skill directory and run `/journal:setup`. The agent starts from the example, resolves missing choices, verifies repository access and publishing conventions, then writes local settings. Chat-only writing needs no publishing destination.

For manual configuration, copy the example to `journal-settings.json` in the installed folder, set the fields below, and have setup verify access before setting `setup_complete` to `true`.

## Fields

| Field | Meaning |
| --- | --- |
| `version` | Settings schema version, currently `2`. |
| `setup_complete` | `true` only after publishing setup is complete. Repository access is rechecked before writes. |
| `publishing.repository` | Publishing repository in `owner/name` form; unset before setup. |
| `publishing.local_root` | Optional checkout path; `null` allows connected repository access. |
| `publishing.posts_directory` | Repository-relative posts directory. |
| `publishing.target_branch` | Integration branch. Verify it against the destination rather than assuming `main`. |
| `publishing.workflow_path` | Repository-relative publishing instructions, or `null`. |
| `publishing.live_base_url` | Canonical HTTPS site URL; unset before setup. |
| `preferences.editing_recommendation` | `full` or `light`; a recommendation, not an automatic choice. |
| `preferences.featured_voices` | Names offered prominently alongside the author's own voice. Other catalog/custom voices remain available. |
| `preferences.voice_intensity` | Default `subtle`, `balanced` or `strong`. |
| `installation.source_directory` | Canonical local directory for installed-copy maintenance; unset before setup. |
| `installation.mirror_directories` | Other installed skill folders to synchronize; may be empty. |

Use valid UTF-8 JSON, no credentials or story text, and repository-relative paths within the destination. Unconfigured fields can remain `null` while `setup_complete` is `false`. Setup resolves and validates required fields before repository writes. Recommendations never answer the required editing/voice questions on the user's behalf.

## Updates and mirrors

Update `SKILL.md`, the example settings and `references/` from this repository. Preserve each installation's local settings and unrelated files. Validate the canonical installation, then synchronize only configured mirrors. Never overwrite local settings with the example during an update.

If changing a destination, rerun setup. Installing or updating this skill does not publish any posts, change repository protections or release existing publication holds.

## Separation of workflow and installation

Workflow and references are versioned here. The `.gitignore` excludes active `journal-settings.json` files at any depth. Only the unconfigured example is distributed. Personal destinations, machine paths and archival exceptions do not belong in general skill instructions.

Narratives and revisions belong to the configured publishing repository. Journal does not create parallel Notes records, source archives, review files or publication trackers. Old archives are left alone. See the agent's [setup reference](../skills/journal/references/setup.md) for migration details.
