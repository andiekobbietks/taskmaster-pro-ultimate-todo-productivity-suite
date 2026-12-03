# Release and AK Build Compatibility Audit

**Audit date:** 2026-12-03  
**Repository reviewed:** `main`  
**Upstream platform reviewed:** private `andiekobbietks/ak-build`, branch `ak-build-local`

## Executive result

TaskMaster Pro's latest published GitHub release is **v1.5.0 (2026-11-05)**. The current `main` branch is **15 commits ahead** of the v1.5.0 tag and has no commits behind it. The current package version and the public `/health` response still report `1.5.0`. Therefore, the published release is not yet current with the repository.

The latest main-branch CI run inspected for this audit completed successfully. All five jobs passed: Worker bundle, documentation drift, seed validation, API/regression tests and browser/WACZ tests. This is strong evidence that the current source builds and its configured automated checks pass. It is not a production deployment test, and it does not by itself justify claiming every AK Build runtime constraint was exercised.

## 1. Release status

| Check | Observed state | Assessment |
|---|---|---|
| Latest published release | v1.5.0, 5 November 2026 | Behind main |
| Main vs v1.5.0 | 15 commits ahead, 0 behind | Unreleased work exists |
| `package.json` version | 1.5.0 | Needs alignment before next release |
| `/health` version | Hard-coded 1.5.0 | Needs alignment before next release |
| Changelog | Latest section 1.5.0 | No section covering the 15 later commits |
| Release workflow | Publishes on `v*` tag using matching CHANGELOG section | Automation exists, but does not create a release until a tag is pushed |
| Latest inspected CI | All 5 jobs successful | Main passes configured CI |

The 15 commits since v1.5.0 include authentication/session work, checkpoint recovery changes and tests, todo query/filter changes, capture URL hardening, OpenAPI updates, documentation and the UX case-study material. These changes need a reviewed changelog entry and a deliberate semantic-version decision before a new tag is created.

**Release decision:** do not represent v1.5.0 as the current state of main. A next release should be prepared only after version strings, generated readiness/SBOM artefacts, changelog notes and release CI have been brought into agreement. This audit does not claim that a new release has been published.

## 2. AK Build constraints derived from its source

The following are source-defined limits in the reviewed AK Build branch. They are not generic Cloudflare limits and should not be confused with TaskMaster Pro's own runtime limits.

| AK Build constraint | Source-defined value | What it governs |
|---|---:|---|
| App creation | 3 per 24 hours by default | Number of new apps created through the agent API per user |
| LLM usage | 200 credits per UTC calendar day by default | Weighted model-call usage, not necessarily 200 prompts |
| Conversation history | 200 messages maximum at inference boundary | Messages passed into the model; context compactification is expected before the cap |
| Default tool-call depth | 7 | Default maximum tool-call depth for ordinary agent actions |
| Agentic project builder depth | 100 | Special depth override for `agenticProjectBuilder` |
| Deep debugger depth | 40 | Special depth override for `deepDebugger` |
| Deployment retries | 5 | Retry ceiling exposed by the agent constants |
| Public app discovery | 120 requests/minute, burst 40/10 seconds | Per-client public app listing/detail traffic |
| Space preview | 600 requests/minute, burst 120/10 seconds | Per-preview-token preview asset traffic |

Primary source files:

- `shared/constants/limits.ts`
- `worker/services/rate-limit/config.ts`
- `worker/services/rate-limit/rateLimits.ts`
- `worker/services/rate-limit/rateLimits.test.ts`
- `worker/agents/constants.ts`
- `worker/agents/inferutils/core.ts`
- `worker/agents/inferutils/config.ts`
- `docs/usage-limits-ui.md`
- `docs/llm.md`

The platform tests include app-creation limit enforcement, local-only bypass behaviour, LLM credit metering, BYOK exclusions and IP-based request identifiers. The reviewed test file also explicitly tests that the local bypass is not honoured in production.

## 3. Does TaskMaster Pro meet those limits?

The answer depends on which limit is meant:

### Limits that can be assessed from the repository

- **Application shape:** TaskMaster Pro is a single application repository with a Cloudflare Worker entry point and a Durable Object-backed SQLite store. The repo is not itself a collection of three newly created AK Build apps.
- **TaskMaster API rate limit:** its own Worker currently applies a 100-request-per-minute per-IP limit to most application routes, excluding internal diagnostics and checkpoint routes. This is TaskMaster's own control, not the AK Build app-creation quota.
- **Build and deployment compatibility:** the latest inspected TaskMaster CI successfully built the front end, asserted the generated JS/CSS assets, and completed `wrangler deploy --dry-run`.
- **Agent history and tool depth:** the source repository does not preserve a complete AK Build generation transcript with the exact model message count and tool-call depth for the original build session.

### Limits that cannot be retrospectively certified from Git alone

The current code cannot prove that the original AK Build session stayed below the 200-message inference cap, the configured tool-call depth, or the daily weighted LLM credit budget. Those are runtime/session measurements. A Git commit records the resulting files, not the full model request history, rate-limit bucket state or tool-call trace.

Likewise, the three-apps-per-day quota is a limit on creating applications through the AK Build agent endpoint. It is not a limit on the number of features or files inside one generated application, and it does not constrain TaskMaster Pro after it has been created.

### Practical compatibility verdict

**No source-level incompatibility is apparent from the inspected constraints.** TaskMaster Pro builds and passes its current repository CI. However, **historical compliance with every AK Build session quota is unverified**, because the necessary generation telemetry is not present in the repository evidence reviewed.

For a repeatable future test, capture the AK Build session's message count, action key, maximum observed tool-call depth, weighted LLM credits, app-creation counter and deployment retry count. Compare those values with the constants/configuration above and preserve the resulting trace alongside the generated project's provenance.

## 4. TaskMaster Pro limits are separate

The TaskMaster Worker currently defines its own API limiter as 100 requests per minute per IP. It skips the diagnostics and checkpoint paths. In local development, requests without a Cloudflare IP header are not throttled by that middleware. This is separate from AK Build's 3-app/day and 200-LLM-credit/day limits.

The app also uses Cloudflare Durable Objects with SQLite. The successful CI dry-run confirms bundling against the checked-in Worker configuration; it does not validate production account quotas, Durable Object throughput under load, storage growth or external mail-provider availability.

## 5. Recommended release gates

Before publishing the next version:

1. Add a changelog section covering all user-visible and operational changes since v1.5.0.
2. Align `package.json`, the `/health` version and generated readiness/SBOM version metadata.
3. Regenerate readiness artefacts using the repository's documented generator, then ensure the docs-drift CI job passes.
4. Run the complete CI workflow on the release commit.
5. Create the matching `vX.Y.Z` tag only after the changelog extractor can resolve that version.
6. Verify the resulting GitHub Release notes, tag target and source archive.

## 6. Evidence links

- [TaskMaster Pro releases](https://github.com/andiekobbietks/taskmaster-pro-ultimate-todo-productivity-suite/releases)
- [TaskMaster Pro v1.5.0](https://github.com/andiekobbietks/taskmaster-pro-ultimate-todo-productivity-suite/releases/tag/v1.5.0)
- [Latest inspected TaskMaster CI run](https://github.com/andiekobbietks/taskmaster-pro-ultimate-todo-productivity-suite/actions/runs/47166836620)
- [AK Build limits constants](https://github.com/andiekobbietks/ak-build/blob/ak-build-local/shared/constants/limits.ts)
- [AK Build rate-limit configuration](https://github.com/andiekobbietks/ak-build/blob/ak-build-local/worker/services/rate-limit/config.ts)
- [AK Build rate-limit tests](https://github.com/andiekobbietks/ak-build/blob/ak-build-local/worker/services/rate-limit/rateLimits.test.ts)
- [AK Build agent limits](https://github.com/andiekobbietks/ak-build/blob/ak-build-local/worker/agents/constants.ts)
- [AK Build inference enforcement](https://github.com/andiekobbietks/ak-build/blob/ak-build-local/worker/agents/inferutils/core.ts)
