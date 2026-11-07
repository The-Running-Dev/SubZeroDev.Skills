# Publish selected stories

Read for repository writes, publication and entry-state checks. Inspect the configured destination's current instructions, workflow, template, controlled tags/authors, validation and deployment procedure. Prefer destination tools when available; otherwise use documented Git/connected fallbacks. The normal Journal flow publishes selected stories. An explicit hold keeps prose in chat rather than creating a draft PR.

## One narrative store

Store the narrative in its publishing repository. Git holds revisions; PRs hold review/merge state. Do not create duplicate narrative stores, source archives, indexes or publication ledgers. Source discussion stays in chat; only publication-safe material goes in the repository and PR.

Inspect remote, branch and working-tree state; preserve concurrent work. Start each new post branch from the latest integration branch, not another post branch. Use an isolated worktree when needed. Never force-push or rewrite published history.

Use destination-required filenames/frontmatter, actual capture/writing dates, controlled authors/tags and excerpt markers. Do not invent event dates. Prefer existing valid author/tag keys. Omit private references, internal prompts, transcript IDs and authorization receipts from public files/PRs/commits.

Use one independent branch and **ready PR** per story unless explicitly bundled. Stage exact post paths and strictly necessary author/tag registrations; inspect/explain supporting changes. Include no unrelated stories/files. Preserve supplied prose unless editing or Markdown validity requires changes.

## Default: write and publish

1. Resolve the selected stories, editing depth and voice, then show the completed narratives in chat. The normal `/journal` request supplies publication authority for these selections; no final approval gate is added. `/journal:publish-now` is a compatibility alias for this same flow.
2. Write publishable frontmatter: omit or disable unpublished/draft flags according to destination conventions. Validate frontmatter, unique slug, authors/tags, excerpt, privacy and the production build as applicable. Use CI when local checks are unavailable and report limitations.
3. Commit/push explicit paths and open a **ready PR directly**. Never create a draft PR as an intermediate step. Capture the validated head SHA and follow the destination's protected merge procedure, including auto-merge against that head where supported.
4. Follow checks, review, merge, deployment and live verification through completion. Resolve task-related findings without expanding narrative scope; preserve unrelated work and entry holds.
5. Report the actual result. A pending/failed build or blocked merge is not a published article.

## Explicit holds and revisions

`draft only`, `do not publish`, `chat only`, `private draft` or a ban on public-source writes holds all repository writes for the affected narrative. Show it in chat and create no PR or duplicate private store. A later clear publication instruction for that narrative releases the hold.

`/journal:revise` shows the revised prose, then publishes it through a ready PR and the checked publication flow unless the identified entry has an explicit hold. For a held entry, show the revision in chat until a clear instruction releases that hold; revision feedback alone does not release it. Create no draft PR for either case.

For `/journal:publish <entry>`, identify the intended existing post/PR or chat revision. That instruction releases its ordinary earlier publication hold, not holds on other entries. Reuse an existing PR when appropriate: remove draft frontmatter, validate the intended revision, mark the PR ready and follow the same merge/deployment procedure. Resolve ambiguous identity or unexpected concurrent changes before merging, without asking for authorization already supplied.

Changing this skill's default does not authorize bulk publication of an existing draft backlog. New stories publish by default; existing held entries require a clear publication instruction identifying their scope. Existing archives and historical restrictions remain untouched.

## Deployment and direct delivery

Ready PRs retain the destination's existing checks and protections. Direct integration-branch pushes are not an implicit fallback. A separately requested genuinely PR-free route requires inspecting supported publishing mechanisms; ordinary story requests do not change protections or deployment configuration.

Follow the exact validated revision through checks, merge and deployment. Fix task-related failures. Leave access-blocked or unresolvable work unmerged and report the specific state. Do not publish unrelated held entries.

Confirm deployment for the resulting commit succeeds, then verify the canonical HTTPS route contains the intended article; an old page at the same URL is insufficient. Only then report the article as published. Return the PR link, resulting commit, check/deployment outcomes and verified live URL. For find/status distinguish PR state (open/merged/closed), any inherited hold and deployment state (not deployed/pending/failed/verified live), using Git/PR evidence rather than new tracking files.
