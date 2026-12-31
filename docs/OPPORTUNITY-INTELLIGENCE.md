# Opportunity intelligence and source monitoring

TaskMaster Pro uses a single opportunity-sync route for both scheduled and
operator-triggered refreshes.

## Runtime behaviour

- The existing hourly Worker cron calls `POST /api/opportunities/sync`.
- The same authenticated route is available for an operator-triggered refresh.
- A durable lock prevents overlapping refreshes.
- Each source attempt is written to `source_sync_runs`; inspect
  `GET /api/opportunities/sources` for the latest 50 attempts.
- A partial upstream failure returns HTTP 207 and is recorded as
  `degraded` or `failed`. Successful sources are not discarded.
- The CLI `npm run sync:opportunities -- --api <base-url>` uses this same route.

## Automated sources

| Source | Current behaviour | Reliability boundary |
|---|---|---|
| Devpost | Imports up to eight pages of open listings | Uses an undocumented internal endpoint. Schema and availability can change. |
| MLH | Imports current and next UTC calendar-year season pages | Parses embedded page data, not a documented API. |
| Kiro | Discovers Kiro-tagged events if they appear on Devpost | Standalone announcements need manual capture. |

Devpost records are marked closed only after a successful, complete,
non-empty listing snapshot. A failed request, an empty upstream response or a
page-cap-truncated snapshot never closes missing records. This is deliberately
conservative.

## Manual / operator-reviewed sources

| Source | Current behaviour |
|---|---|
| AWS Builder Center | Add or capture official competition pages manually until a stable supported feed is established. |
| HackerEarth | Not automatically imported. No stable public listing feed is configured. |
| Other Devpost-independent competitions | Add manually with the official rules URL and evidence. |

Manual is an explicit coverage state, not a claim that a source is being
monitored automatically.

## Eligibility semantics

Eligibility is now three-state:

- `eligible`: supported rules were parsed and the profile passes.
- `ineligible`: supported rules were parsed and the profile fails.
- `needs_review`: invitation status, rule classification or free-text caveats
  require human verification.

The legacy `eligible` boolean remains for existing clients. It is false for
both `ineligible` and `needs_review`; clients should prefer `status` and
`review_required` to avoid presenting unknown as a confirmed rejection.

## Verification

Run:

```sh
npm run test:opportunities
npm run test:routes
npm test
```

The opportunity regression suite verifies source-run persistence, source
failure isolation, lock handling, MLH year rollover, invitation review, and
safe closure of stale Devpost records after a complete snapshot.

## Known limits

This system is a reliable monitor of configured sources, not a guarantee of
complete coverage of every hackathon worldwide. In particular, AWS Builder
Center and standalone Kiro announcements are not represented as automated
feeds. Each opportunity still needs its official rules checked before entry.
