# TaskMaster Pro — UX Research Plan and Case Study Framework

**Status: research plan, not a completed user research study.**

This document turns the product's existing workflows and interaction design rationale into a researchable case study. It separates what can be established from repository and implementation evidence from assumptions that still need to be tested with people.

## 1. Project context and provenance

TaskMaster Pro is a browser-based productivity application that brings task management, priorities, deadlines, a focus timer, hackathon tracking, organiser-email triage and related workflow tools into one product.

It originated inside the AK Build workspace, an AI-assisted application-building environment adapted from Cloudflare's VibeSDK. The public Git history provides a useful provenance trail:

- [AK Build identity commit, 25 September 2026](https://github.com/andiekobbietks/ak-build/commit/00a694685fba8baa016a3e8af324567f6be92a42): introduces the AK Build Dev identity and platform workflow changes.
- [TaskMaster Pro think-space initialisation, 26 September 2026](https://github.com/andiekobbietks/taskmaster-pro-ultimate-todo-productivity-suite/commit/dd54eefb533919434ee256c21c4452749e99a308): an agent-authored commit creates the project's think-space metadata.
- [TaskMaster Pro initial working-tree snapshot, 27 September 2026](https://github.com/andiekobbietks/taskmaster-pro-ultimate-todo-productivity-suite/commit/eda3a6c6a2d66798a6a7488f57dfa5cd60865430): an agent-authored commit records the first substantial application snapshot, including the initial task-management interface and application wiring.
- [First human-authored project commit, 16 October 2026](https://github.com/andiekobbietks/taskmaster-pro-ultimate-todo-productivity-suite/commit/d9a5505): the repository history subsequently records human-authored project work.

These commits support a claim about the project's development origin and sequence: the AK Build environment and its agent were involved in initiating the repository and producing its first substantial application snapshot. They do not, by themselves, prove that an agent independently conceived every later feature, that the current interface was present in the first snapshot, or that users validated the design.

The case-study angle is therefore **AI-assisted product development with traceable provenance, followed by human product direction, engineering and design iteration**. The UX research in this document is intended to investigate whether the resulting workflows meet real user needs.

## 2. Problem framing

### Product hypothesis

People who manage multiple tasks, deadlines and incoming updates may have to move between separate tools to understand what needs attention and convert new information into actionable work. TaskMaster Pro explores whether a single, coherent workflow can reduce that fragmentation by connecting task capture, prioritisation, deadline awareness and inbox triage.

This is a hypothesis derived from the product's feature set and intended workflow. It is not yet a verified statement about users.

### Intended research participants

Recruit people who regularly do one or more of the following:

- manage several concurrent tasks, projects or deadlines;
- participate in hackathons, competitions or other time-limited opportunities;
- receive email or platform updates that contain actions, requirements or deadline changes;
- use digital task lists, calendars, inboxes or productivity tools to organise their work.

Do not assume every participant belongs to every group. Record the relevant behaviours and experience that make each participant suitable for a particular research question.

### Research objectives

1. Understand how people currently capture tasks from messages, reminders and external opportunities.
2. Discover how they decide what to work on next when several deadlines compete.
3. Understand what information they need when triaging incoming messages.
4. Evaluate whether the inbox, message detail and split-view interactions preserve context.
5. Assess whether loading, selection, task-creation and feedback states are understood.
6. Identify accessibility and responsive-layout barriers in important workflows.

## 3. Research questions

These are questions to investigate, not findings already established.

### A. Task management and prioritisation

- How do participants currently record tasks that arise while reading messages or browsing opportunities?
- What information do they need to decide which task should be done first?
- How do they distinguish urgency, importance and deadline proximity?
- What causes tasks or commitments to be forgotten?

### B. Inbox and information triage

- How do participants decide which incoming messages require action?
- Which sender, subject, source and contextual details help them judge relevance?
- When is a message summary sufficient, and when do they need to inspect the full message?
- What information must remain visible while they read and compare messages?

### C. Interaction efficiency and control

- Can participants select several messages without accidentally opening them?
- Do they understand the scope and consequences of bulk actions?
- Can they create a task without losing the context that prompted it?
- Can they recover from an unintended action?

### D. Loading and system feedback

- Can participants distinguish loading, empty, success and error states?
- Does the inbox skeleton communicate that content is being retrieved?
- What do participants do when loading takes longer than expected?
- Do status messages make the outcome of an action clear?

### E. Accessibility and responsive behaviour

- Can participants complete core tasks using only a keyboard?
- Are focus movement, selected states and dialog behaviour understandable?
- Can participants use the interface at narrow viewport sizes?
- Do labels, contrast and status announcements support different access needs?

## 4. Proposed methodology

Use a small, qualitative first round to explore behaviour and evaluate the current implementation. A practical starting point is five participants who match the relevant behavioural criteria. This is a formative sample, not a statistically representative survey.

### Method 1: Semi-structured interviews

**Purpose:** understand current behaviours, tools, frustrations and workarounds before asking participants to evaluate the product.

Ask about recent real examples rather than hypothetical preferences. For example: "Tell me about the last time an email or update created a task you needed to remember."

### Method 2: Moderated usability testing

**Purpose:** observe whether participants can complete important workflows in the running application.

Use neutral tasks such as:

1. Find the items that need attention today.
2. Locate an incoming update and explain what action it requires.
3. Open a message and find the information needed to verify a deadline.
4. Select more than one message without opening either.
5. Create a task based on an incoming update.
6. Explain what the interface is communicating while the inbox loads.

Do not tell participants which control to use. Ask them to think aloud, observe behaviour and record where they hesitate, misinterpret a state or fail to complete a task.

### Method 3: Accessibility and responsive checks

Conduct a separate structured review using keyboard-only navigation, visible focus inspection, semantic and accessible-name checks, screen-reader spot checks, contrast checks and representative narrow viewport sizes. Record the browser, assistive technology and test conditions. A checklist review is not equivalent to testing with disabled participants.

## 5. Recruitment, consent and data handling

Recruit actual or likely users of the workflows being studied. Include a range of experience levels and, where feasible, people with relevant access needs. Do not recruit only people already familiar with the product.

Before each session:

- explain the purpose, activities, recording arrangements and intended use of findings;
- obtain informed consent, including separate permission for audio/video recording;
- make participation voluntary and allow participants to stop;
- avoid collecting unnecessary personal or sensitive information;
- anonymise notes and quotations in public portfolio material;
- store recordings and research notes securely, restrict access and set a deletion date.

Do not publish identifiable participant information, private messages or real competition correspondence. Use synthetic demo data during portfolio demonstrations wherever possible.

## 6. Evidence capture and analysis

For each session, record:

- participant code and relevant recruitment criteria;
- task attempted and whether it was completed;
- observable actions, hesitation, errors and workarounds;
- participant comments, clearly distinguished from researcher interpretation;
- time-on-task only where it is useful and consistently measured;
- severity and frequency of usability issues;
- relevant access needs and test conditions, with consent.

After each round, group observations into themes. Keep a traceable link between raw observations, interpreted findings and resulting design decisions. Do not convert one participant's opinion into a general user need without corroborating evidence.

Use a findings table:

| Observation / evidence | Interpretation | Design implication | Follow-up validation |
|---|---|---|---|
| To be completed from sessions | To be analysed, not assumed | Decision to be made after analysis | Retest the affected task |

## 7. Connecting research to the six interaction patterns

The existing design rationale describes six patterns. Research should test their usefulness in this product context rather than attempt to prove that the patterns are universally good.

| Existing pattern | Research focus | Evidence to collect |
|---|---|---|
| Inbox rows and message summaries | Can users recognise relevant messages from the row? | Correct identification, missed context, requests to open messages |
| Bulk selection | Can users select and act on a batch safely? | Selection errors, confidence, understanding of action scope |
| Message detail | Can users find the evidence needed to make a decision? | Information retrieval, missed attachments or metadata |
| Inbox split view | Does keeping the list visible help preserve context? | Navigation errors, comparison behaviour, preference with observed reasons |
| Skeleton loading | Do users understand the loading state? | Interpretation, unnecessary clicks, confusion with empty/error states |
| Create-task dialog | Can users capture an action without losing their place? | Completion, input errors, cancellation, return-to-context behaviour |

## 8. Evaluation and iteration

After the first research round:

1. Prioritise issues by impact on task completion, frequency and user consequence.
2. Identify which design assumptions were supported, challenged or left unresolved.
3. Make targeted changes rather than redesigning the interface based on preference alone.
4. Repeat the relevant usability tasks with participants in a later round.
5. Record what changed, why it changed and whether the observed problem improved.

Potential measures include task completion, critical errors, assistance required, time-on-task and participant confidence. Report the sample size and conditions alongside any figures. Small qualitative samples support formative insights, not broad statistical claims.

## 9. Limitations and current evidence status

At the time this plan was written:

- The repository contains a working product, screenshots, component examples, interaction-pattern documentation and a development provenance trail.
- The commit history supports the account of the application's AI-assisted origin and subsequent development.
- The six patterns and four design principles are documented design decisions and rationale.
- The repository documentation does not establish that the proposed interviews or usability sessions have been conducted.
- No participant findings, validated personas, measured usability outcomes or before-and-after research results are claimed here.
- Accessibility items in the design rationale are criteria to verify, not a declaration of formal accessibility conformance.

The next step is to conduct and document the research, then replace the proposed evidence placeholders with anonymised observations and findings. Until then, describe this as a **UX research plan and design case-study framework**, not a completed UX research study.

## 10. Guidance informing this plan

- [GOV.UK Service Manual — Plan user research](https://www.gov.uk/service-manual/user-research/plan-user-research-for-your-service): research objectives, questions, user groups, methods, recruitment and participant numbers.
- [GOV.UK — Finding participants for user research](https://www.gov.uk/service-manual/user-research/find-user-research-participants): recruiting actual or likely users and considering access needs.
- [GOV.UK — Plan a round of user research](https://www.gov.uk/service-manual/user-research/plan-round-of-user-research): objectives, consent, session preparation and recording.
- [GOV.UK — Moderated usability testing](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing): observing participants complete tasks and identifying usability issues.
- [GOV.UK — Analyse a research session](https://www.gov.uk/service-manual/user-research/analyse-a-research-session): turning observations into findings.
- [ISO 9241-210:2019](https://www.iso.org/standard/77520.html): human-centred design principles and activities across the lifecycle of interactive systems.

---

## Case-study positioning

The defensible story is not that the commit history proves the UX is effective. It proves an unusually traceable development origin: an AI-assisted application-building environment produced the first substantial application snapshot, after which the product was developed into a richer workflow.

The UX case study can examine how that product evolved, why familiar interaction patterns were selected, what assumptions informed them, and whether research with actual users supports or changes those decisions.
