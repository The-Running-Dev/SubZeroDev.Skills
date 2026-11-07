# Journal publishing behavior

## Normal request

`/journal` writes and publishes the selected stories once story, editing and voice choices are resolved. `/journal:revise` likewise publishes the identified revision unless the entry has an explicit hold. The agent shows the prose as part of execution; it does not add a final approval question.

The normal path is:

1. Inspect the destination's current instructions and publishing conventions.
2. Create one independent branch and **ready PR** per selected story, unless explicitly bundled.
3. Validate the intended post, follow required checks/reviews and merge the validated revision.
4. Follow deployment for the resulting commit.
5. Verify that the canonical HTTPS route contains the intended article, then report it as published.

Journal creates no new draft PRs and no duplicate Notes store. It retains the destination's branch protections and checks. A ready PR is still part of this workflow; a genuinely PR-free route is a separate destination workflow change.

## Explicit holds

`chat only`, `draft only`, `do not publish`, `private draft` or a prohibition on public-source writes keeps prose in chat without a repository copy or PR. A clear later instruction to publish that identified entry releases its ordinary hold.

For an existing held entry, revision feedback alone leaves the hold intact. `/journal:publish <entry>` or an explicit request to publish the revision releases it for that entry. When appropriate, the agent reuses an existing PR, removes unpublished frontmatter, marks it ready and follows the same checks and deployment flow.

Installing/updating the skill or changing the default does not bulk-publish an existing draft backlog. Publishing one entry does not release holds on others.

## State and completion

An open PR, passing checks or a merged commit does not by itself establish a live article. Report pending/failed checks, blocked merges and deployment failures accurately. Verify the resulting commit's deployment and intended live content before claiming publication; an older page at the same URL is insufficient.

For each published story, return the post path, PR link, resulting commit, check/deployment results and verified live URL. For a held story, return the prose in chat. Status/find operations distinguish PR state from deployment state without writing tracking files.

The detailed operational instructions are in the [publishing reference](../skills/journal/references/publishing.md).
