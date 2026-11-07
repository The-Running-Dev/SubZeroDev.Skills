# Setup and installation

Read for setup, missing/invalid settings, schema migration or installed-copy maintenance. Discussing setup does not itself configure destinations or publish stories.

## Setup

Ask unresolved questions one at a time; reuse explicit choices. Discover repositories to suggest destinations. Choose publishing repository, optional checkout, post directory, target branch, live base URL and publishing workflow path. Verify remote/access, conventions and workflow before completing a new setup. Explain that the normal workflow publishes selected stories through ready PRs. Chat-only work needs no setup.

Offer editing and voice recommendations independently. Both remain user choices unless specified in the request. Featured voices are suggestions, not a closed list.

Start from `journal-settings.example.json` when no local settings exist. Summarize resolved choices and save UTF-8 `journal-settings.json` beside the installed skill. Local settings are installation-specific and must not be committed to the distributed skill repository; ship only the unconfigured example. Synchronize only configured installed copies. Preserve unrelated settings/files; reuse choices without another approval ceremony. Setup never moves entries, modifies repository protections or publishes posts.

## Settings, version 2

| Field | Meaning |
| --- | --- |
| `version` | `2`. |
| `setup_complete` | Completed publishing setup; revalidate availability before writes. |
| `publishing.repository` | Destination in `owner/name` form. |
| `publishing.local_root` | Checkout or `null` for connected access. |
| `publishing.posts_directory` | Repository-relative post directory. |
| `publishing.target_branch` | Integration branch, discovered from the destination. |
| `publishing.workflow_path` | Repository-relative procedure, or `null` if instructions live elsewhere. |
| `publishing.live_base_url` | HTTPS publication base URL. |
| `preferences.editing_recommendation` | `full` or `light`; recommendation for the required choice. |
| `preferences.featured_voices` | Names to feature alongside the author's own voice; others remain available. |
| `preferences.voice_intensity` | `subtle`, `balanced` or `strong` when unspecified. |
| `installation.source_directory` | Canonical installed skill directory for maintenance, not story storage. |
| `installation.mirror_directories` | Other installed skill directories to synchronize; may be empty. |

Settings contain installation data/preferences, never credentials or story text. Do not add Notes/private draft/raw/review/tracking destinations. Default publication through ready PRs and explicit holds are workflow rules, not configurable permission switches.

Validate JSON, version, required fields, enums, HTTPS URL and relative paths within the repository. Verify remote identity/access through local or connected tools before writing. Repair unavailable destinations rather than guessing replacements. Preserve incomplete configuration while resolving missing choices.

## Version 1 migration

Reuse the publishing destination and completed setup without claiming fresh remote verification. Fill new publishing fields from documented destination conventions; revalidate access at the next repository operation. Remove the old `private` block. Do not delete, move, rewrite or synchronize old archives. An old workflow copy in an archival repository ceases to be an active skill source. Maintain only configured installed copies; migration authorizes no archival commit/push.

If publishing was deferred, leave setup incomplete until chosen. Existing PRs and entry holds retain state; new defaults never release historical holds.

## Maintenance and history

General workflow belongs in `SKILL.md`; conditional procedures and voices belong in references. Paths, repository names and personal recommendations belong only in settings. Entry history belongs in Git/PRs. Existing archival records remain historical; consult only records needed for an identified entry. Do not promote assistant summaries or historical permissions into new authorization.

Validate the canonical installation, then synchronize task-owned files/settings to configured mirrors. Do not synchronize to former archival/versioned locations unless separately requested. Preserve unrelated files.
