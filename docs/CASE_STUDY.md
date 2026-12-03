# TaskMaster Pro — AI-Assisted Product Engineering and Interaction Design

**Case-study status:** product and design case study; user-research validation pending.

## At a glance

| | |
|---|---|
| Project | TaskMaster Pro — Ultimate Todo & Productivity Suite |
| Product type | Browser-based productivity application |
| Platform origin | AK Build, an AI-assisted application-building workspace adapted from Cloudflare VibeSDK |
| My role | Platform maintainer, product direction, engineering and interaction-design decisions |
| Evidence in this repository | Git history, working application, screenshots, component examples, interaction rationale and UX research plan |
| Research status | Research questions and protocol prepared; participant findings not yet collected or claimed |

## The story

I developed TaskMaster Pro as a reference application for AK Build. I wanted a real product to exercise the workspace beyond a small generated demo: something with connected workflows, persistent data, deadlines, incoming information and user-facing states that could expose the strengths and limitations of the platform.

The repository history gives the project a traceable starting point. Its earliest commits were made by the platform agent, followed by later human-authored development. That makes TaskMaster Pro a useful example of an AI-assisted development workflow with a visible provenance trail.

I do not treat that origin as proof that the agent independently designed the whole product. The history establishes how the repository began; the current product reflects subsequent product direction, implementation and iteration.

## The product problem I chose to explore

TaskMaster Pro brings task capture, prioritisation, deadlines, hackathon tracking and organiser-email triage into one application.

The product hypothesis is that people managing multiple commitments may need to move between separate tools to understand what needs attention and convert incoming information into actionable work. TaskMaster Pro explores whether connecting those activities can make that workflow more coherent.

This is a hypothesis based on the product's intended use, not a user-research finding. I still need to test how closely it reflects the experiences of actual users.

## How the interface is organised

The interface uses familiar interaction patterns to help people move from incoming information to action:

1. **Inbox rows and message summaries** help people scan sender, subject and context before opening a message.
2. **Bulk selection** supports batch processing while keeping selection separate from opening a message.
3. **Message detail** provides space to inspect the full content and attachments.
4. **Inbox split view** keeps the message list visible while a selected message is read.
5. **Skeleton loading** preserves the expected content structure while data is retrieved.
6. **Create-task dialog** supports focused task capture without navigating away from the current workflow.

I did not invent these patterns. My design contribution is in selecting and combining them for this product's workflow, deciding what information each state should expose, and considering the trade-offs between efficiency, clarity and continuity.

See [Interaction Design Rationale](DESIGN_RATIONALE.md) for the pattern-level discussion and historical references.

## Engineering and product decisions

The application is a working browser-based product rather than a static prototype. Its documented architecture includes a Cloudflare Worker and Hono API, a Durable Object with SQLite storage, a React front end, web push, scheduled jobs and supporting diagnostics/checkpoint functionality.

That engineering context matters to the design story. Loading states, message detail, selection, task creation and recovery feedback are not isolated mock-ups: they sit within a functioning application and its data flows.

The repository README documents the architecture, setup, security boundary and current beta limitations. Those implementation details should be read alongside the interface screenshots rather than treated as proof of usability.

## What I have documented so far

- **Product evidence:** a working application, repository source, screenshots and component samples.
- **Provenance evidence:** Git history connecting the AK Build workspace to the initial TaskMaster Pro application snapshot.
- **Interaction-design evidence:** six patterns and four broader principles documented in the design rationale.
- **Research preparation:** a product hypothesis, research objectives, participant criteria, interview questions, usability tasks, consent considerations and analysis approach.

The provenance is especially useful: it lets me explain the environment from which the reference application emerged and distinguish platform-generated starting work from subsequent development. It does not establish user needs, validate the interface, or prove that the product improves task completion.

## What I want to learn from users

I have translated the product hypothesis into research questions:

- How do people currently turn incoming messages and opportunities into tasks?
- What information helps them decide which messages deserve attention?
- How do they prioritise competing commitments and deadlines?
- Does keeping the inbox list visible help them maintain context while reading?
- Can they select multiple messages and create tasks without confusion?
- Do loading, empty, success and error states communicate what the system is doing?
- Can people complete the important workflows using a keyboard and at narrow viewport sizes?

The next research round will combine semi-structured interviews with moderated usability testing. Participants should have relevant experience managing multiple tasks, deadlines or actionable incoming messages. The study will use neutral tasks and record observable behaviour, not just whether participants say they like the interface.

The research plan is in [UX Research Plan](UX_RESEARCH_PLAN.md). It is a plan, not a report of sessions already completed.

## What I will measure and change

During usability sessions I intend to record:

- whether each task is completed;
- critical errors and misunderstandings;
- where participants hesitate or need assistance;
- whether they correctly interpret loading and selection states;
- whether they can find the information needed to act;
- relevant accessibility and responsive-layout barriers.

I will separate direct observations and participant quotations from my interpretation. Findings will be grouped into themes and mapped to design decisions. Where a pattern causes confusion, I will change the implementation and retest the affected task.

I will not claim a success rate, time saving or usability improvement until I have collected comparable evidence. Any small qualitative sample will be reported as formative research, not as a statistically representative result.

## Current limitations

- No completed participant interviews or usability sessions are claimed in this case study.
- The product hypothesis remains to be tested with people who match the intended workflows.
- Accessibility considerations are documented as checks to perform; this is not a formal accessibility conformance claim.
- The product is beta and has documented single-tenant and deployment security limitations.
- The Git history supports the development-origin narrative, not the effectiveness of the UX.

## What this project demonstrates today

TaskMaster Pro currently demonstrates an AI-assisted application-development workflow, a traceable project origin, a functioning product with multiple connected workflows, and deliberate use of established interaction patterns.

The next stage is to put those design decisions in front of actual users, learn where the product helps or gets in their way, and show how that evidence changes the interface.

## Supporting project evidence

- [Project README and screenshots](../README.md)
- [Interaction Design Rationale](DESIGN_RATIONALE.md)
- [UX Research Plan and Case Study Framework](UX_RESEARCH_PLAN.md)
- [AK Build repository](https://github.com/andiekobbietks/ak-build)
- [Cloudflare VibeSDK upstream](https://github.com/cloudflare/vibesdk)
