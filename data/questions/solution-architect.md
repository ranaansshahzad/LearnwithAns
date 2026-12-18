# Solution Architect & Leadership

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## How do you approach the technical architecture of a new Dynamics 365 project?
Level: Advanced

**Simple Answer:** Start from business outcomes and constraints, then define the target architecture: apps and tables, security model, integrations, data migration, reporting, ALM and environments, non-functional requirements (performance, availability, compliance), and a roadmap. Prefer standard features, then low-code, then pro-code, and validate risky parts with early spikes.

**In simple words:** Start with business goals and constraints, then the data model, security, integrations, migration, ALM and non-functional requirements. Standard features first, then low-code, then code.
**Practical Implementation:** The output is a high-level design reviewed with the client's architects, plus spikes for the riskiest integration.

**Real-World Scenario:** A spike in week two proved an ERP API could not handle the planned volume, changing the design before any build started.

**Best Practices:**

- Non-functional requirements up front
- Spikes for risk
- Standard before custom

**Follow-up Questions:**

- What non-functional requirements matter most in CRM?
- How do you present architecture to non-technical stakeholders?

## How do you handle requirement gathering and technical feasibility?
Level: Advanced

**Simple Answer:** Run workshops around processes and user stories, ask "why" to reach the real need, show the standard product early (fit-gap), capture acceptance criteria, data volumes and integrations, and check feasibility against platform limits, licensing and timelines. Unclear requirements become spikes or prototypes, not assumptions.

**In simple words:** In workshops, ask "why" to understand the real need, show the standard product, and check feasibility against platform limits and licensing.
**Practical Implementation:** A requirement traceability matrix links each requirement to design, build items and test cases.

**Real-World Scenario:** A "custom quoting engine" request turned out to need only product bundles and price lists once the real need was understood.

**Best Practices:**

- Demo standard features early
- Write acceptance criteria
- Track assumptions explicitly

**Follow-up Questions:**

- How do you handle a requirement that conflicts with licensing?
- What is a fit-gap analysis?

## What is the difference between functional and technical design, and between HLD and LLD?
Level: Advanced

**Simple Answer:** Functional design describes what the system does for users: processes, screens, rules. Technical design describes how: components, code, integrations, security. High-level design covers architecture, components, data flows, integrations and non-functionals; low-level design covers plugin steps and stages, table and column definitions, API contracts, error handling, and test approach for each component.

**In simple words:** The functional design says "what"; the technical design says "how". The HLD is the whole map; the LLD gives each component's details, such as the plugin stage, fields and API contract.
**Practical Implementation:** My LLD template for a plugin: trigger, stage, mode, filtering attributes, images, logic, errors, performance notes, tests.

**Real-World Scenario:** A clear LLD let a new developer build an integration in a week without daily questions.

**Best Practices:**

- HLD reviewed by client architects
- LLD before build for complex items
- Keep designs updated

**Follow-up Questions:**

- What goes in an integration LLD?
- Who signs off design documents?

## Which design patterns do you use in Dynamics 365 solutions?
Level: Advanced

**Simple Answer:** Code: template method (PluginBase), strategy (pluggable pricing rules), repository and service layers for testability, factory for creating services. Integration: queue-based load leveling, retry with backoff, circuit breaker, idempotent consumer, outbox (write intent to a table, then publish), and canonical data model. SOLID principles guide them (see Q37).

**In simple words:** In code: the PluginBase, strategy and repository patterns. In integrations: queues, retries, circuit breakers and idempotent consumers.
**Practical Implementation:** Patterns are chosen for a problem, never applied by default; small plugins stay simple.

**Real-World Scenario:** The outbox pattern guaranteed that every order saved in CRM eventually reached the ERP, even when Service Bus was briefly unavailable.

**Best Practices:**

- Pattern for a problem, not for show
- Document patterns in the coding standard
- Keep it simple for small code

**Follow-up Questions:**

- What is the outbox pattern?
- When is a circuit breaker harmful?

## How do you design for scalability and maintainability?
Level: Advanced

**Simple Answer:** Scalability: asynchronous processing, queues, bulk APIs, efficient queries, elastic tables or external storage for huge data, and load testing. Maintainability: configuration over code, small solutions, coding standards, automated tests, documentation, naming conventions, and removing unused components. Both need monitoring to know when limits approach.

**In simple words:** For scale: async processing, queues and bulk APIs. For maintainability: configuration, small solutions, standards and tests.
**Practical Implementation:** Volume assumptions are written in the design with a threshold at which the design must be revisited.

**Real-World Scenario:** A design that assumed 10,000 cases a month needed queues when volume reached 200,000; the documented threshold triggered the change before outages.

**Best Practices:**

- Write down volume assumptions
- Automate tests
- Remove dead components each release

**Follow-up Questions:**

- How do you load test Dynamics 365?
- What makes a solution hard to maintain?

## How do you design security architecture for a Dynamics 365 program?
Level: Advanced

**Simple Answer:** Defense in depth: identity (Entra ID, MFA, Conditional Access), environments (security groups, managed environments, data policies), data (business units, roles, teams, field security, auditing), integrations (managed identities, Key Vault, least-privilege application users, private networking), and operations (access reviews, monitoring, incident response). Security requirements are designed in, not added at the end.

**In simple words:** Security at every layer: identity, environment, data, integrations and operations. Security is designed in from the start, not added at the end.
**Practical Implementation:** Detailed least-privilege architecture in Q138.

**Real-World Scenario:** Early security design meant the client's penetration test produced no critical findings.

**Best Practices:**

- Threat model key flows
- Least privilege everywhere
- Regular access reviews

**Follow-up Questions:**

- What is threat modeling?
- How do you secure data in non-production environments?

## How do you approach performance optimization at project level?
Level: Advanced

**Simple Answer:** Set performance budgets (form load, save time, integration latency), baseline early, test with production-like data volumes, monitor in production, and fix the biggest bottleneck first: plugins in transactions, chatty scripts, heavy forms, inefficient queries, or synchronous integrations.

**In simple words:** Agree on targets first, test with realistic data volumes, and fix the biggest bottleneck first.
**Practical Implementation:** Performance tests run before each major release for the five most used forms and the main integrations.

**Real-World Scenario:** A target of three seconds for opportunity form load caught a regression before release, not after.

**Best Practices:**

- Budgets in the requirements
- Realistic data in tests
- Monitor in production

**Follow-up Questions:**

- How do you measure form performance?
- What is your first suspect for slow saves?

## How do you manage technical debt?
Level: Advanced

**Simple Answer:** Make debt visible: a backlog with impact and cost, SonarQube trends, known workarounds and legacy features (classic workflows, Xrm.Page, ILMerge). Reserve capacity each sprint (for example 10 to 20 %), pay down debt in areas you are changing anyway, and stop adding new debt through standards and quality gates.

**In simple words:** Put technical debt on a list, spend some time on it every sprint, and stop new debt with standards and quality gates.
**Practical Implementation:** Debt items carry business impact so product owners can prioritize them against features.

**Real-World Scenario:** Migrating 60 classic workflows to cloud flows over four sprints removed a recurring source of production incidents.

**Best Practices:**

- Visible debt backlog
- Fixed capacity per sprint
- Fix debt where you touch code

**Follow-up Questions:**

- How do you convince a product owner to invest in debt?
- Which legacy items are highest risk?

## How do you run code reviews and define development standards?
Level: Advanced

**Simple Answer:** Standards cover naming (publisher prefix, schema names), plugin patterns, JavaScript namespaces, error handling, logging, security rules and solution structure. Reviews use a checklist, focus on correctness, security, performance and readability, are timely and respectful, and are backed by automation (SonarQube, Solution Checker) so humans focus on design.

**In simple words:** Standards are written down, reviews follow a checklist, and automation catches things like formatting so people can focus on the design.
**Practical Implementation:** New developers get the standards and a sample plugin and script as reference implementations.

**Real-World Scenario:** Review time halved after automating style checks, and comments shifted to design issues.

**Best Practices:**

- Written standards with examples
- Checklist-based reviews
- Automate the boring checks

**Follow-up Questions:**

- What is on your review checklist?
- How do you handle repeated review comments?

## How do you estimate and plan Dynamics 365 work?
Level: Advanced

**Simple Answer:** Break work into components (tables, forms, plugins, flows, integrations, reports, migration), estimate with reference data from past projects and three-point estimates (optimistic, likely, pessimistic), add spikes for unknowns, include testing, deployment and documentation, and keep contingency for integrations and migration, which are the usual overrun areas.

**In simple words:** Break the work into components, use data from past projects and three-point estimates, and keep contingency for integrations and migration.
**Practical Implementation:** Estimates are re-checked after spikes and at each sprint review.

**Real-World Scenario:** An integration estimated at 10 days took 25 in a past project; adding a spike and contingency in the next project kept it on plan.

**Best Practices:**

- Spikes before committing
- Include non-build work
- Track actuals to improve estimates

**Follow-up Questions:**

- How do you estimate data migration?
- How do you handle pressure to cut estimates?

## How do you run Agile/Scrum on Dynamics 365 projects?
Level: Advanced

**Simple Answer:** Two-week sprints with a groomed backlog, user stories with acceptance criteria, a definition of done that includes solution in source control, tests, Solution Checker and deployment to Test, sprint demos in a real environment, and retrospectives. Environment and ALM strategy must support parallel work so the sprint isn't blocked by shared environments.

**In simple words:** Sprints, user stories, a definition of done that includes ALM and tests, and a demo at the end of every sprint. Set up environments so people don't block each other.
**Practical Implementation:** Configuration and code changes both go through pull requests, so "done" means deployable.

**Real-World Scenario:** Demos in a real Test environment caught a security role gap that would have surfaced only in UAT.

**Best Practices:**

- Deployable increments
- Demo in real environments
- ALM in definition of done

**Follow-up Questions:**

- How do you handle configuration work in Scrum?
- What is your definition of done?

## How do you communicate with clients, especially when saying no?
Level: Advanced

**Simple Answer:** Translate technology into business impact, give options with trade-offs instead of a flat no, put decisions and risks in writing, report status honestly (including bad news early), and adapt detail to the audience: executives get outcomes and risks, users get workflows, IT gets architecture.

**In simple words:** Instead of saying "no", give options with their trade-offs, record decisions in writing, and share bad news early.
**Practical Implementation:** A weekly status note lists progress, risks, decisions needed and upcoming milestones.

**Real-World Scenario:** Offering a standard alternative with a small process change won approval over an expensive custom build the client had demanded.

**Best Practices:**

- Options over refusals
- Written decisions
- Early bad news

**Follow-up Questions:**

- How do you handle scope creep?
- How do you explain a delay to a sponsor?

## How do you mentor developers and provide technical leadership?
Level: Advanced

**Simple Answer:** Pair programming on hard problems, code reviews that teach, reference implementations and standards, gradually larger ownership, safe space for questions, recognition of good work, and growth plans. As a leader, set direction, unblock the team, protect focus time and make decisions transparent.

**In simple words:** Pairing, reviews that teach, sample code and gradually more responsibility. A leader gives direction, removes blockers and keeps decisions clear.
**Practical Implementation:** Each junior developer owns one component end to end per release, with a senior reviewer.

**Real-World Scenario:** A junior developer who owned the SMS integration with mentoring became the team's go-to person for Azure Functions within six months.

**Best Practices:**

- Teach through reviews
- Give ownership step by step
- Make decisions visible

**Follow-up Questions:**

- How do you handle an underperforming team member?
- How do you share knowledge across teams?

## How do you make and document architecture decisions?
Level: Advanced

**Simple Answer:** Use Architecture Decision Records: context, decision, options considered, consequences, date and status. Decide with criteria agreed up front (cost, risk, time, skills, supportability, platform direction), consult the people affected, and revisit when facts change by adding a new ADR that supersedes the old one.

**In simple words:** An ADR records the context, options, decision and consequences. The decision is based on criteria agreed in advance, and when circumstances change, a new ADR replaces the old one.
**Code Example (Markdown):**

```
# ADR-012: Use Service Bus + Functions for ERP order sync
Status: Accepted (2026-03-14)
Context: 20k orders/day, ERP downtime weekly, need replay and monitoring.
Options: Power Automate; Logic Apps; Service Bus + Functions.
Decision: Service Bus + Functions (volume, testability, replay).
Consequences: Azure skills required; monitoring via Application Insights; cost reviewed quarterly.
```

**Real-World Scenario:** When licensing changed a year later, ADR-012 showed exactly which assumptions to re-check.

**Best Practices:**

- Short ADRs, written promptly
- Agreed criteria
- Supersede, don't delete

**Follow-up Questions:**

- Who approves an ADR?
- How do you avoid analysis paralysis?

## How do you organize production support and incident management?
Level: Advanced

**Simple Answer:** A support model with tiers (L1 service desk, L2 functional support, L3 development), severity definitions with response times, runbooks for common issues, on-call rotation, monitoring and alerting tied to tickets, known-error records, and post-incident reviews feeding a problem backlog. Release and change management keep fixes controlled.

**In simple words:** L1, L2 and L3 support, response times based on severity, runbooks and on-call. After every major incident, a review and a root-cause fix.
**Practical Implementation:** Hypercare after go-live has daily triage for two to four weeks before handing over to business-as-usual support.

**Real-World Scenario:** Runbooks for the five most common incidents let L2 resolve 60 % of tickets without developers.

**Best Practices:**

- Clear severities and SLAs
- Runbooks for frequent issues
- Problem management, not just incident fixing

**Follow-up Questions:**

- What is the difference between incident and problem management?
- How do you run hypercare?
