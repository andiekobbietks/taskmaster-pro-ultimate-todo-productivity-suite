# TaskMaster Pro — Ultimate Todo & Productivity Suite

> The first concrete reference project produced by **AK Build** and the **`@cf-vibesdk/sdk`** — a deployable, full-stack app that started from a plain-language prompt and was shaped by an AI agent inside the AK Build workspace.

## Interaction design contribution

My contribution is in how I combine and adapt established interaction patterns for the specific workflow TaskMaster Pro supports. The project uses familiar patterns for recognising incoming information, inspecting it, selecting what needs action, and turning that information into work without losing context.

**Research and portfolio documentation:** [UX_RESEARCH_PLAN.md](docs/UX_RESEARCH_PLAN.md) · [Interaction Design Rationale](docs/DESIGN_RATIONALE.md) · [Portfolio Case Study](docs/CASE_STUDY.md) · [Release and AK Build Compatibility Audit](docs/RELEASE_AND_AKBUILD_COMPATIBILITY.md)

![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white)
![Hono](https://img.shields.io/badge/Hono-4.6-000000?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-ESM-3178C6?style=flat-square&logo=typescript&logoColor=white)
![SQLite](https://img.shields.io/badge/Storage-SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white)
[![CI](https://github.com/andiekobbietks/taskmaster-pro-ultimate-todo-productivity-suite/actions/workflows/ci.yml/badge.svg)](https://github.com/andiekobbietks/taskmaster-pro-ultimate-todo-productivity-suite/actions/workflows/ci.yml)
[![Latest release](https://img.shields.io/github/v/release/andiekobbietks/taskmaster-pro-ultimate-todo-productivity-suite?sort=semver)](https://github.com/andiekobbietks/taskmaster-pro-ultimate-todo-productivity-suite/releases)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/andiekobbietks/taskmaster-pro-ultimate-todo-productivity-suite/blob/main/LICENSE)


> **Release status (3 December 2026):** the latest published release is [v1.5.0](https://github.com/andiekobbietks/taskmaster-pro-ultimate-todo-productivity-suite/releases/tag/v1.5.0). The `main` branch contains 17 commits beyond that tag, including authentication/session, checkpoint-recovery and todo-filter changes. Those changes are recorded under [Unreleased](CHANGELOG.md); they are not represented by the v1.5.0 release badge. See the [release and AK Build compatibility audit](docs/RELEASE_AND_AKBUILD_COMPATIBILITY.md) for current evidence and release gates.

## What this is, in plain terms

TaskMaster Pro is a to-do and productivity app that runs in a browser, saves state on the server, and works on a phone or laptop without an install. It handles tasks, lists, priorities, due dates, tags, pinned items, a per-task focus timer, search, a weekly dashboard, hackathon deadline tracking, email digests, web push reminders, and a small diagnostics/checkpoint CLI.

It is **Beta** — deployed API access is protected by a shared access key, with browser sign-in backed by a short-lived HttpOnly session cookie. It remains single-tenant, so do not load it with confidential data until you understand that limit.

## Why it exists

This app is a **reference implementation**: a real, runnable product that exercises the AK Build / VibeSDK platform from prompt to deployment. It is deliberately more than a toy demo — it uses Durable Objects, embedded SQLite, web push, scheduled cron jobs, multi-source importers, settings with masked secrets, and a checkpoint/diagnostics subsystem so the platform is tested against real engineering decisions.

## Built by AK Build

TaskMaster Pro was generated inside the [AK Build](https://github.com/andiekobbietks/ak-build) agent workspace. The repository's earliest commits were authored by the platform agent before any human-authored commit:

| Hash | Date | Message | Author |
|---|---|---|---|
| `dd54eef` | 2026-09-27 | `chore: initialize think space` | `Agent <agent@vibesdk.local>` |
| `eda3a6c` | 2026-09-27 | `deploy: snapshot working tree` | `Agent <agent@vibesdk.local>` |

The first human commit, `d9a5505` on 2026-10-16, arrived more than two weeks later. The agent therefore produced the app's skeleton, build wiring, and first deployable shape.

### What AK Build is

AK Build is a forked and adapted local development workspace originally based on Cloudflare's **VibeSDK**. Its public repository is [`andiekobbietks/ak-build`](https://github.com/andiekobbietks/ak-build); the workspace's `vibesdk/README.md` describes it as the user-facing product of **VibeEdge Studio**, an AndieKobbieTech project building toward the **AKCloud** sovereign-cloud proposition:

> “AK Build gives a founder or small team a focused, inspectable environment for describing an idea, working with an AI agent, and shipping a live preview.”

In plainer terms, AK Build is an **app builder**: you describe what you want in ordinary language, and an AI agent writes a working app — screens, database, routes, and deployment wiring — that you can run locally and iterate.

The lineage, timeline, and fork rationale are recorded in the AK Build workspace's `vibesdk/README.md`, its `provisioner/README.md`, and the builder handbook.

The VibeSDK fork was cloned locally on **24 September 2026**, the `ak-build-local` branch was created on **25 September 2026**, and the working state was tagged **`ak-build-working-2026-10-15`**. The AK Build identity first appears in the VibeSDK history in commit `00a6946` on 2026-09-25:

```text
commit 00a694685fba8baa016a3e8af324567f6be92a42
Author: AK Build Dev <dev@akbuild.local>
Date:   Fri Sep 25 22:00:56 2026 +0100
feat: add gated large-change workflow, project instructions, and skills
```

### The SDK

The SDK that drives the workspace is **`@cf-vibesdk/sdk`**. Its README in the AK Build workspace documents the `AgenticClient`, `BuildSession`, phase-based builds (`wait.deployable()`), file listings, and deployment waits. The provisioner README confirms the SDK already drives the running platform over HTTP and WebSocket.

### Why I call this my first reference project

I call TaskMaster Pro the first reference project for AK Build because the local development history gives me a clear trail from the platform to a working application.

1. **The agent started the application.** I checked the local `.git` history across my application repositories. I did not find an earlier application repository with the `Agent <agent@vibesdk.local>` authorship that appears in TaskMaster Pro's first two commits. Those are the earliest platform-generated application commits I found in that scan.
2. **The dates line up.** The AK Build identity (`AK Build Dev <dev@akbuild.local>`) first appears in the VibeSDK history on **25 September 2026**. The agent initialised TaskMaster Pro on **27 September 2026**, two days later.
3. **I can trace it back to the workspace.** A saved AK Build session snapshot on my local PC shows “TaskMaster Pro - Ultimate T…” listed as a private app in the AK Build interface at `localhost:5173`.

Taken together, these are the strongest pieces of evidence I have for the project's place in the AK Build timeline. That is why I describe TaskMaster Pro as my first concrete reference project: it gives me a real application through which to demonstrate what the workspace can generate, run and evolve.

## Product screenshots

The following screens are captured from the running application using the repository's
deterministic demo API data. They show the main user journeys rather than isolated
UI components.

| Today — daily execution | Hackathons — opportunities and deadlines |
|---|---|
| <img src="docs/samples/views/today.png" alt="TaskMaster Pro Today dashboard showing the daily digest and priorities" width="480"> | <img src="docs/samples/views/hackathons.png" alt="TaskMaster Pro Hackathons tracker showing tracked competitions and deadlines" width="480"> |
| **Inbox — incoming messages and triage** | **Settings — profile and integrations** |
| <img src="docs/samples/views/inbox.png" alt="TaskMaster Pro inbox with message list and detail panel" width="480"> | <img src="docs/samples/views/settings.png" alt="TaskMaster Pro settings screen with configuration tabs" width="480"> |

These are real application captures stored in [docs/samples/views/](docs/samples/views/).
The capture workflow is documented in [scripts/capture-views.py](scripts/capture-views.py).

### Interaction details

The full-screen views show where the work happens. These smaller captures zoom in on the moments where the interface helps someone make a decision, process incoming information, or recover from an empty or loading state. They are rendered from the same components used by the app, through the lightweight [component storybook](src/storybook.jsx).

| Interaction | What is happening, and why it matters |
|---|---|
| **Inbox row — recognise the message**<br><img src="docs/samples/08-email-list-row.png" alt="Email list rows showing sender, subject, platform and linked competition context" width="520"> | A user scans incoming organiser mail and can quickly recognise its source, subject and related competition without opening every message. The unmatched example also makes it clear when a message has not been confidently linked. |
| **Bulk selection — process a batch**<br><img src="docs/samples/09-email-list-row-with-selection.png" alt="Inbox rows with selection checkboxes for bulk processing" width="520"> | When several messages need the same treatment, selection lets the user act on a batch rather than repeat the same action one row at a time. Selecting a row is deliberately separate from opening it. |
| **Message detail — inspect the evidence**<br><img src="docs/samples/10-email-detail-panel.png" alt="Email detail panel showing sender, message content and attachments" width="520"> | Open a message when the subject alone is not enough. The detail view brings the sender, body and attachments together so a user can verify a deadline change or submission instruction before acting. |
| **Inbox split view — keep context while reading**<br><img src="docs/samples/11-inbox-split-view.png" alt="Inbox split view with message list beside the selected message" width="520"> | The list remains visible beside the selected message. This helps users move through a stream of organiser updates without losing their place or repeatedly navigating back and forth. |
| **Loading state — understand that work is in progress**<br><img src="docs/samples/12-inbox-skeleton.png" alt="Inbox skeleton loading state while messages are being retrieved" width="520"> | The skeleton gives the inbox a recognisable shape while data is loading. It communicates that content is on its way instead of leaving the user with a blank panel and no feedback. |
| **Create task dialog — capture an action at the point of need**<br><img src="docs/samples/07-modal-open.png" alt="Create task modal with title field and create or cancel actions" width="520"> | When a user decides something needs doing, the focused dialog captures the task without taking them away from the current workflow. The explicit Cancel and Create actions make the next step clear. |

These are **component-level samples**, not additional full-page application captures. They are kept separate from the product-view gallery above so readers can distinguish the overall workflow from the reusable interface states that support it.

### Design rationale

I have documented the reasoning behind these choices, including the user problem each pattern addresses, implementation decisions, trade-offs, responsive behaviour and accessibility considerations. See [Interaction Design Rationale](docs/DESIGN_RATIONALE.md) for the fuller record.

### Portfolio case study

I have also brought the product story together in a [portfolio case study](docs/CASE_STUDY.md), covering the AK Build origin, product hypothesis, interaction-design decisions, engineering context and the research still needed. It distinguishes repository and implementation evidence from findings that can only come from actual users.

### UX research and case-study framework

The product's origin and Git history provide provenance for how TaskMaster Pro began inside AK Build. They do not establish user needs or prove that the interface is usable. I have therefore separated the evidence already available from the research still required.

The [UX Research Plan and Case Study Framework](docs/UX_RESEARCH_PLAN.md) sets out the product hypothesis, intended participant groups, research objectives, interview and usability-testing methods, research questions, consent and data-handling considerations, and how findings should map back to the six interaction patterns.

**Evidence status:** this is a proposed research plan, not a report of completed participant research. The repository currently demonstrates the implemented product, its interaction patterns, design rationale and development provenance. User needs, usability outcomes and accessibility findings must be established through research and testing before they are presented as findings.

The case-study framing is **AI-assisted product development with traceable provenance, followed by human product direction, engineering and design iteration**. The commit history supports the development-origin story; it does not prove that an AI agent independently conceived every later feature or that users validated the resulting experience.

### Where these interaction patterns came from

I did not invent these interaction patterns, and I do not want to imply that a familiar interface convention has one identifiable inventor when its history is broader. I use them because they solve recurring problems in information-heavy applications. The notes below distinguish documented early examples, people who named or developed a pattern, and later work that helped establish current practice.

- **Inbox rows and message summaries — Xerox PARC's Laurel mail client (1978).** The message-list experience has a long history. Xerox PARC's Laurel email client used a window-oriented interface with one-line message summaries and a separate window for the selected message. That is a documented early graphical precedent for the recognisable sender/subject rows I use here. I have adapted the idea with competition context and match-confidence cues; I am not claiming Laurel invented every modern inbox-row convention. See the [Computer History Museum's Xerox PARC email history](https://archive.computerhistory.org/resources/access/text/2024/06/102803979-05-0001-acc.pdf).

- **Bulk selection — an established GUI convention, not a single-person invention.** Checkboxes and multi-item selection grew out of the wider graphical-interface tradition. A useful documented example is GNOME's content-selection pattern, whose contributors include William Jon McCann, Jakub Steiner and Allan Day. It describes selecting multiple content items so that actions can be applied to them together. My implementation keeps selection distinct from opening a message, reducing accidental navigation while processing a batch. See the [GNOME Content Selection Pattern](https://wiki.gnome.org/Design/OS/SelectionPattern) and the [University of Michigan checkbox guidance](https://design-system.lib.umich.edu/reusable-designs/checkbox/).

- **Message detail — the selected-message view in early graphical email.** Laurel, released to the Xerox PARC research community in 1978, displayed message summaries separately from the contents of an individual message. This separation is the historical foundation I am drawing on: a compact overview for scanning, followed by a fuller reading view when the user needs evidence. The modern version adds attachments and competition-specific context. See the [Computer History Museum's Xerox PARC email history](https://archive.computerhistory.org/resources/access/text/2024/06/102803979-05-0001-acc.pdf).

- **Inbox split view — the master–detail (list–details) pattern.** This pattern does not have a single credited inventor. It is a long-running interaction model in which selecting an item in a master list updates a detail pane. Email clients are a classic use case. Microsoft documents the pattern explicitly for email and address-book applications, while HCI researchers T.-D. Nguyen and Jean Vanderdonckt examined how it can be expressed consistently across platforms. My use keeps the message list in view while the selected message is read. See [Microsoft's list/details guidance](https://learn.microsoft.com/windows/uwp/design/controls-and-patterns/master-details) and [Nguyen and Vanderdonckt's cross-platform pattern research](https://doi.org/10.1007/978-3-319-15687-3_7).

- **Skeleton loading — Luke Wroblewski and the Polar app.** Luke Wroblewski is widely credited with coining and popularising the term *skeleton screen* through his writing about replacing generic spinners in Polar with page-shaped placeholders. The idea is to show the structure of the content before the content itself arrives. Bill Chung later investigated how people perceive different skeleton-screen treatments, while also noting that the evidence base has limits. My inbox skeleton follows that content-shaped approach; it is a loading affordance, not a promise that the request has completed. See [Bill Chung's review and research summary](https://uxdesign.cc/what-you-should-know-about-skeleton-screens-a820c45a571a) and [Tim Kadlec's discussion of effective skeleton screens](https://timkadlec.com/remembers/2020/11/skeleton-screens/).

- **Create-task dialog — the evolution of graphical dialogs and focused forms.** The modal dialog is part of the early graphical-interface vocabulary developed through research at Xerox PARC and brought into a commercial system by the Xerox Star team. The Star's designers included David Canfield Smith, Charles Irby, Bill Verplank and others; it would be misleading to credit one person with inventing the modern task dialog. My version applies that established convention to a narrow job: capture a task, make the available actions explicit, and return the user to the workflow. See the [Xerox Star retrospective](https://www.cs.umd.edu/~bederson/classes/hci/handouts/10%20-%20johnson%20-%20xerox%20star.pdf) and [IEEE Spectrum's history of the graphical interface](https://spectrum.ieee.org/graphical-user-interface).

The common thread is not visual novelty for its own sake. It is continuity: help someone recognise incoming information, inspect it, select what needs action, and turn that information into work without losing their place.

## What it does

- **Tasks** with priority, due dates, tags, notes, and sub-tasks
- **Lists** to group tasks
- **Pinned tasks** and a **focus timer** per task
- **Search** across tasks, lists, and notes, with collapsible categories
- **Dashboard** summarising your week
- **Hackathon tracker** with deadline countdowns, filters, and platform chips
- **Email subscriptions** to receive digest updates
- **Progressive Web App (PWA)** support — installable on desktop and mobile
- **Web push notifications** for reminders and digests
- **Settings** with masked secrets, progressive disclosure, collapsible JMAP/IMAP sections, and revoke controls
- **Diagnostics / checkpoint CLI** for endpoint failure logging and versioned SQLite recovery snapshots, gated behind an Advanced settings toggle
- **Multi-source hackathon importers** (Devpost, MLH, HackerEarth)

### Checkpoints and recovery boundary

Checkpoints are versioned application-database snapshots. They include lists, todos, hackathons and profile data, attachments (including their original BLOB bytes), archive-source configuration, settings, capacity, inbox messages, capture-job metadata, push subscriptions, and email subscription/delivery records. Restore validates the complete table and column inventory before changing data, then replaces those application tables in one Durable Object SQLite transaction.

A restore deliberately does **not** rewind the checkpoint catalogue, rate-limit counters, diagnostics, or audit history. WACZ files and other capture output held on the capture runner's filesystem are outside the Durable Object database and are not included. This is a same-object recovery point, not an independent backup. SQLite-backed Durable Objects also provide Cloudflare [Point-in-Time Recovery](https://developers.cloudflare.com/durable-objects/api/sqlite-storage-api/) for database state up to 30 days in the past; this application checkpoint feature does not configure PITR. Enable and rehearse provider-level recovery separately, and keep an off-platform export for disaster recovery. Individual snapshots are limited to 1 MiB.

## Architecture

- **Cloudflare Worker** (`src/index.ts`) — Hono REST API and static asset serving
- **Durable Object** (`App`) — one per team/user, hosting embedded SQLite state
- **React front end** (`src/app.jsx`) — JSX, Tailwind CSS, Lucide icons
- **Web Push** (`src/push.ts`) — hand-rolled VAPID delivery
- **MCP server** (`src/mcp.ts`) — Streamable HTTP transport for the TaskMaster tool surface
- **Scheduled function** (`scheduled()`) — cron-based digest and hackathon refresh hooks
- **Stateless diagnostics** (`src/diagnostics.ts`, `src/checkpoints.ts`) — endpoint failure logging and versioned application-data snapshots

### Platform model

TaskMaster Pro is a **time-sensitive execution engine**, not a hackathon app. The
hackathon surface is **Module 1** plugged into a shared core that provides tasks,
SQLite storage, attachments + trash, inbound mail, a live iCalendar feed, MCP
tools, timezone scheduling and the security baseline.

Future modules (grants, bug bounties, enterprise tenders) reuse the same core and
add only domain-specific ingest, rules and evidence output. See
[`docs/PLATFORM.md`](docs/PLATFORM.md) for the full module taxonomy and the Open
Core commercial model.

Runtime dependencies are deliberately tiny:

```json
"hono": "^4.6.x",
"lucide-react": "^0.x",
"react": "^18.x",
"react-dom": "^18.x"
```

`zod` is currently required by the MCP tool layer in `src/mcp-tools.ts`, so the dependency count is effectively five until that layer is either inlined or removed.

## Quick start

```bash
git clone https://github.com/andiekobbietks/taskmaster-pro-ultimate-todo-productivity-suite.git
cd taskmaster-pro-ultimate-todo-productivity-suite
npm install
cp .dev.vars.example .dev.vars
npm run build
npm run dev
```

Local proxy via `portless`:

```bash
npx portless proxy start --no-tls
npx portless alias taskmaster 8787   # http://taskmaster.localhost
```

## Developer notes

- `npm test` runs the in-process test harness (36 tests).
- `npm run test:routes` runs the route/bug-fix regression harness (270 tests).
- `npm run test:push` exercises the VAPID + push encryption paths (26 tests).
- `npm run test:timezone` exercises date and iCalendar generation (42 tests).
- `npm run seed` populates a fresh DO with sample data.
- `npm run docs:readiness` exports the readiness checklist.
- The terminal CLI is at `scripts/taskmaster-cli.mjs`.

## Security

Deployed Workers run with `APP_ENV=production` and fail closed with HTTP 503 unless both `API_TOKEN` and `SETTINGS_ENCRYPTION_KEY` are configured as Worker secrets. The browser signs in at `/login.html`; the Worker exchanges the access key for a 12-hour signed HttpOnly cookie, never storing the key in browser JavaScript. External API clients use a bearer token. Local development explicitly opts into `APP_ENV=development` in `.dev.vars`.

Key points:

- Only `GET /health` and the login/logout endpoints are public. The browser signs in at `/login.html`; the Worker exchanges the access key for a 12-hour signed `HttpOnly; SameSite=Strict` cookie. The key is not stored in browser JavaScript or browser storage. External API clients use `Authorization: Bearer <token>` (the `api_token` query parameter remains for compatibility).
- The checkpoint/diagnostics UI widget is gated by an **Advanced** settings toggle. Its API routes are registered but require authentication; the separate `/api/debug/*` endpoints are disabled unless `DEBUG_ROUTES_ENABLED=true`.
- New or rewritten sensitive settings use AES-256-GCM when `SETTINGS_ENCRYPTION_KEY` is configured, and are compared in a masked view. Existing legacy XOR-obfuscated values are not automatically migrated; rewrite or migrate them before relying on AES-256-GCM protection. Non-development deployments refuse API requests without the key. `/api/settings/revoke` provides break-glass removal.
- The token gate is single-tenant: it protects a private deployment, but does not provide per-user data partitions. Do not treat it as multi-user authorization.

## License

MIT — see [LICENSE](LICENSE).
