# Deterministic repository audit

The README remains the human-maintained catalog. The audit produces evidence and review proposals; it never edits the README, removes projects, changes its verification date, or publishes unreviewed pricing.

## Run locally

Requires Node.js 24 or later. No npm dependencies.

```sh
node --test scripts/audit.test.ts
GITHUB_TOKEN="$(gh auth token)" node scripts/audit.ts
```

Use a read-only token. Unauthenticated GitHub API requests are subject to a lower rate limit and may produce incomplete evidence. The token is sent only to api.github.com. External link requests are unauthenticated. Only run live checks on trusted catalog content.

## Scheduled audit

GitHub Actions runs every Monday at 00:00 UTC (08:00 Singapore time), or manually via Actions > Repository audit > Run workflow on main. Pull requests run only offline unit tests. Download the dated Markdown and JSON evidence from the workflow's artifacts (90-day retention); the Markdown review summary also appears in the run summary. No repository write permissions are granted to the workflow.

## Identity and eligibility

- `data/projects.json` stores explicit upstream repository paths from the README, observed stable numeric IDs where independently verified, license claims and optional pricing sources.
- The initial seed is not a complete identity audit. A null ID means identity review is required. Confirm the project's official website, upstream documentation or existing identity evidence before accepting an observed ID. Do not approve a candidate based on its name or star count alone.
- A pinned ID is checked using GitHub's /repositories/{id} endpoint, and the listed owner/repo is checked independently. A reused path with a different ID is an identity mismatch, not a replacement. A matching ID with a different canonical name proposes a link correction.
- A verified, non-archived, non-disabled, non-fork repository with at least 1,000 stars passes the automated eligibility check. Forks need additional identity review; no automatic removals. For unpinned repositories, observed counts are evidence only.
- Monorepo subdirectory links count the canonical parent repository, not an unrelated template; the subdirectory itself is checked as a link.
- The audit detects new and stale inventory entries. New README links are checked with unpinned identity until reviewed. Update the inventory during the same PR as curated additions and removals.
- `data/watchlist.json` tracks previously excluded exact upstreams. Unresolved historical names are recorded but not queried by name. Resolve official links and IDs before moving them to the tracked list.

## Human review workflow

1. Inspect the report, including HTTP status, canonical repository names, stable IDs, stars, license SPDX, archive/disabled/fork flags, and source URLs.
2. Confirm proposed identity pins and renames from authoritative project sources. Update the inventory and README links in a reviewed PR.
3. Review threshold or archive findings; move confirmed exclusions to the watchlist. When a tracked project qualifies again, verify its actual orchestration capabilities before restoring it.
4. Check license files where SPDX is unknown or differs from the README. Monorepos and source-available projects may have multiple licenses.
5. Check official vendor pricing pages, published plans, usage limits and dates manually; HTTP reachability does not prove price accuracy. Review orchestration descriptions against current upstream docs.
6. Review exact GitHub links from the current my-ai-tools README as possible discovery leads, not recommendations. Add new credible candidates from official sources to the watchlist; verify identity and scope first.
7. Treat 404/410 link results as possible breakage, and 403/429/timeouts as inconclusive. The HTTP checker covers external Markdown/HTML URLs; it does not validate every local anchor or dynamically rendered page.
8. Update the README-wide verification date only after the full manual and automated audit is complete.

The initial report may have many unpinned entries. This is deliberate: it avoids pretending that a previous curated URL establishes an independently verified immutable repository identity.

## Report storage

Reports are timestamped under `reports/` and uploaded as workflow artifacts, not committed automatically. Keep reviewed changes in Git history. Download an artifact before expiry if long-term evidence is needed.
