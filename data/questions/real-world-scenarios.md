# Real-World Scenarios

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## Scenario: the client needs an invoice number that resets every year and must never duplicate.
Level: Intermediate

**Simple Answer:** First I check the built-in autonumber column, such as `INV-{DATETIMEUTC:yyyy}-{SEQNUM:5}`; it handles concurrency, though numbers can have gaps and the sequence doesn't reset by year. For a yearly reset, I use a counter table and a synchronous Pre-Operation plugin.

The key is locking: the plugin first updates the counter row, which takes a lock inside the transaction, then reads and increments the value. A parallel save waits for that lock, so two invoices never get the same number.

**In simple words:** For a yearly reset, use a counter table: first update the counter row to lock it, then increase the number.
**Code Example (csharp):**

```
// Synchronous Pre-Operation on Create of new_invoice
var counterId = GetCounterIdForYear(service, DateTime.UtcNow.Year);
service.Update(new Entity("new_counter", counterId) { ["new_lockedon"] = DateTime.UtcNow });  // takes the row lock
var counter = service.Retrieve("new_counter", counterId, new ColumnSet("new_value"));
var next = counter.GetAttributeValue<int>("new_value") + 1;
service.Update(new Entity("new_counter", counterId) { ["new_value"] = next });
target["new_invoicenumber"] = $"INV-{DateTime.UtcNow.Year}-{next:D5}";
```

**Follow-up Questions:**

- *Why does the dummy update come before the read?*
- *What happens to the number if the save fails?*

## A plugin is executing multiple times. How will you troubleshoot it?
Level: Scenario

**Simple Answer:** First, check the Plug-in Trace Log for each execution's Depth, message and correlation ID. Common causes: duplicate step registrations (often after an import), an Update step without filtering attributes firing on every save, the plugin updating its own record and re-triggering itself, other plugins or flows updating the record, or async retries.

**In simple words:** Check the depth and correlation ID in the trace log. Common causes: the step is registered twice, there are no filtering attributes, or the plugin updates its own record.
**Practical Implementation:** Fix by removing duplicate steps, adding filtering attributes, moving same-record changes to Pre-Operation, comparing values before updating, and adding SharedVariables flags for known chains.

**Real-World Scenario:** An account plugin ran six times per save; two duplicate steps plus a flow updating the same record were the cause.

**Best Practices:**

- Filtering attributes on every Update step
- Same-record changes in Pre-Operation
- Review registrations after imports

**Follow-up Questions:**

- How do you see all steps on a table quickly?
- What does a growing Depth tell you?

## A plugin works in Development but fails in Production. How will you investigate?
Level: Scenario

**Simple Answer:** Get the exact error and trace log entry, then compare environments: data (empty lookups causing null references), security (the calling user lacks privileges), configuration (secure config or environment variable values missing), registration (missing step, image or filtering attribute), other plugins or flows in Production, and network rules for external calls. Replay with the Plugin Profiler if needed.

**In simple words:** Get the exact production error and trace log, then look for differences in data, security, configuration and registration. If needed, replay it with the Plugin Profiler.
**Practical Implementation:** After fixing, add null checks and tracing for the gap, and a deployment check so the same configuration is never missed again.

**Real-World Scenario:** A plugin failed only for some Production users; they lacked read access to a custom table used in the plugin's query.

**Best Practices:**

- Same configuration process for every environment
- Trace on Exception in Production
- Test with realistic roles

**Follow-up Questions:**

- How does the Plugin Profiler capture Production executions?
- How do you test with a specific user's role?

## A Dataverse operation is taking too much time. How will you optimize it?
Level: Scenario

**Simple Answer:** Measure where time goes: plugin traces, flow durations, Monitor and network timings. Typical fixes: synchronous plugins chained in one transaction (move work async), queries without good filters or with ColumnSet(true), N+1 lookups in loops, Retrieve plugins, heavy auditing on hot columns, and missing selective filters on large tables.

**In simple words:** First measure where the time goes. Then move heavy work to async, filter queries and fetch only the columns you need, and stop running queries inside loops.
**Practical Implementation:** For bulk operations, use UpdateMultiple and parallel batches; for views, add selective filters; for reporting, move to Synapse Link or Fabric.

**Real-World Scenario:** Saving an order took 25 seconds because four synchronous plugins and a real-time workflow ran in one transaction; moving three async brought it to two seconds.

**Best Practices:**

- Measure before changing
- Keep transactions short
- Recheck after every fix

**Follow-up Questions:**

- What is SQL blocking in Dataverse?
- How do you find slow plugins across the system?

## How will you migrate 5 million records from a legacy CRM?
Level: Scenario

**Simple Answer:** Staging-based SSIS with KingswaySoft: extract to Azure SQL staging, clean and dedupe, map with a signed mapping document, load parents first with upsert by legacy-ID alternate keys, run on an Azure VM near Dataverse with several application users and plugins bypassed. Bulk history weeks early, nightly deltas, two timed rehearsals, cutover with the final delta, reconciliation and sign-off, rollback via backup.

**In simple words:** Staging, mapping, upserts, parallel loading and several application users. History first, only the delta at cutover, and sign-off after reconciliation.
**Practical Implementation:** Full architecture in Q121; performance techniques in Q120.

**Real-World Scenario:** Five million records including activities went live over one weekend because 95 % was loaded beforehand.

**Best Practices:**

- Rehearse with timings
- Archive old activities
- Batch ID for every row

**Follow-up Questions:**

- What throughput do you expect per hour?
- What would make you abort the cutover?

## How will you prevent duplicate records during integration?
Level: Scenario

**Simple Answer:** Use alternate keys on business identifiers (ERP number, normalized email) with upsert, so retries update instead of create. Normalize data before matching, store each system's ID in the other, make consumers idempotent on message IDs, and let duplicate detection rules warn users for near matches. Only a unique index (alternate key) is safe under concurrent requests.

**In simple words:** With an alternate key and upsert, a retry doesn't create a duplicate. Both systems keep each other's IDs, and if the same message arrives twice, skip it.
**Practical Implementation:** For accounts, a plugin builds a normalized match key (name without punctuation plus country) and an alternate key on it enforces uniqueness.

**Real-World Scenario:** An ERP retry storm created 3,000 duplicate accounts; upsert by ERP number made the next storm harmless.

**Best Practices:**

- Keys over rules
- Idempotent consumers
- Merge existing duplicates once, then prevent

**Follow-up Questions:**

- Why can two plugin checks both pass at the same time?
- How do you merge duplicates in bulk?

## Two systems update the same customer record. How will you resolve conflicts?
Level: Scenario

**Simple Answer:** Prevent most conflicts with field-level ownership agreed with the business (ERP owns credit and billing, CRM owns relationship data). For genuine conflicts, compare versions (ETag, row version or modified timestamps) and apply rules: owner system wins per field, or last-write-wins with audit for low-risk fields. Log conflicts for review instead of silently overwriting.

**In simple words:** Every field should have one owner. If a conflict still happens, apply a rule based on the version and log it; never overwrite silently.
**Practical Implementation:** Business Central's built-in strategies are one example (Q88); custom integrations implement the same idea in middleware.

**Real-World Scenario:** Billing addresses flip-flopped daily between CRM and ERP; making ERP the owner ended it.

**Best Practices:**

- Ownership matrix signed off
- Version checks on writes
- Conflict log reviewed weekly

**Follow-up Questions:**

- When is last-write-wins acceptable?
- How do you show conflicts to users?

## An external API is unavailable. How will CRM handle the failure?
Level: Scenario

**Simple Answer:** CRM should not depend on it to save. Outbound messages wait in Service Bus with retries and backoff; a circuit breaker stops hammering a dead system; records show "Pending sync"; the dead-letter queue keeps failures for replay; alerts tell support. Real-time lookups fall back to a friendly message or cached data.

**In simple words:** If the API is down, messages wait in a queue, users see "pending", and the messages are replayed when the API is back. Saving a record should never be blocked.
**Practical Implementation:** After recovery: replay the dead-letter queue, reconcile counts for the outage window, and tell the business which records were affected.

**Real-World Scenario:** The ERP was down six hours during month-end; 2,400 orders queued safely and synced within 20 minutes of recovery.

**Best Practices:**

- Async by default
- Circuit breaker on real-time calls
- Visible sync status

**Follow-up Questions:**

- What is a circuit breaker's half-open state?
- How do you replay messages in order?

## How will you design a reliable real-time integration?
Level: Scenario

**Simple Answer:** Keep real-time calls few and fast: API Management in front, short timeouts, retries only for idempotent calls, a circuit breaker, caching of reference data, and a fallback (accept and validate later). Monitor latency and error rates with alerts, and load test the target before go-live.

**In simple words:** Keep real-time calls few and fast, with a short timeout, a fallback ready and latency monitored. If the user doesn't need an immediate answer, async is better.
**Practical Implementation:** A Custom API wraps the call so plugins, flows and portals share one implementation with consistent errors.

**Real-World Scenario:** Address validation added 300 ms to saves with a 3-second timeout and "validate later" fallback, so outages never blocked users.

**Best Practices:**

- Timeouts everywhere
- Fallback path
- Load test the dependency

**Follow-up Questions:**

- How do you choose a timeout value?
- What SLA would you ask the API owner for?

## How will you implement asynchronous processing using Azure Service Bus?
Level: Scenario

**Simple Answer:** Register a service endpoint (or post from a plugin) for the events; use a topic with subscriptions per consumer; Service Bus-triggered Functions process messages idempotently, with max delivery count, dead-lettering, sessions for per-record ordering and managed identity. Update a sync status on the record and log with correlation IDs.

**In simple words:** The event goes to a Service Bus topic, a Function processes it, and on failure it goes to the dead-letter queue. If order matters for the same record, use sessions.
**Code Example (C#):**

```csharp
[Function("OrderOut")]
public async Task Run([ServiceBusTrigger("crm-events", "erp-sub", Connection = "SB", IsSessionsEnabled = true)]
    ServiceBusReceivedMessage msg, ServiceBusMessageActions actions)
{
    var evt = msg.Body.ToObjectFromJson<OrderEvent>();
    if (await _log.AlreadyProcessedAsync(msg.MessageId)) { await actions.CompleteMessageAsync(msg); return; }
    try { await _erp.SendAsync(evt); await _log.MarkDoneAsync(msg.MessageId); await actions.CompleteMessageAsync(msg); }
    catch (ValidationException ex) { await actions.DeadLetterMessageAsync(msg, deadLetterReason: "Validation", deadLetterErrorDescription: ex.Message); }
}
```

**Real-World Scenario:** Order events arrived out of sequence and overwrote newer statuses; sessions keyed by order ID fixed ordering.

**Best Practices:**

- Idempotency on message ID
- Dead-letter permanent errors immediately
- Alert on dead-letter growth

**Follow-up Questions:**

- What is max delivery count?
- How do sessions affect scaling?

## How will you handle API throttling?
Level: Scenario

**Simple Answer:** For Dataverse, service protection returns 429 with Retry-After; respect it, reduce concurrency, use bulk messages and spread load across application users. For external APIs (like HMRC's 3 requests per second), use one queue and a central rate limiter. Add exponential backoff with jitter and monitor throttle counts.

**In simple words:** When you get a 429, wait as long as Retry-After says and try again. A central rate limiter and lower concurrency help you avoid throttling.
**Code Example (C#):**

```csharp
if (response.StatusCode == (HttpStatusCode)429)
{
    var wait = response.Headers.RetryAfter?.Delta ?? TimeSpan.FromSeconds(Math.Pow(2, attempt) + Random.Shared.NextDouble());
    await Task.Delay(wait, ct);
    continue;   // retry
}
```

**Real-World Scenario:** A nightly sync was throttled constantly at 50 parallel threads; ten threads with UpdateMultiple ran faster overall.

**Best Practices:**

- Respect Retry-After
- Fewer, bigger requests
- Measure throttle rate

**Follow-up Questions:**

- What are Dataverse's service protection limits?
- Does ServiceClient retry automatically?

## How will you secure an integration without storing credentials in code?
Level: Scenario

**Simple Answer:** Azure-hosted code uses managed identity, registered as a Dataverse application user, and reads other secrets from Key Vault with the same identity. Pipelines use workload identity federation. Where a secret is unavoidable, it lives in Key Vault with rotation and expiry alerts. Code and config files contain only names and URLs.

**In simple words:** A managed identity can access both Dataverse and Key Vault, with no password in code. Pipelines also run without secrets using federation.
**Code Example (C#):**

```csharp
var credential = new DefaultAzureCredential();   // managed identity in Azure, developer login locally
var secrets = new SecretClient(new Uri("https://kv-crm-prod.vault.azure.net/"), credential);
KeyVaultSecret erpKey = await secrets.GetSecretAsync("erp-api-key");
```

**Real-World Scenario:** A secret leaked through a config file in Git; moving to managed identity removed the last stored credential.

**Best Practices:**

- Managed identity first
- Secret scanning in pipelines
- Rotation runbooks for remaining secrets

**Follow-up Questions:**

- How do you grant a managed identity access to Dataverse?
- How does DefaultAzureCredential work locally?

## How will you manage multiple environments and deployments?
Level: Scenario

**Simple Answer:** A defined environment strategy: developer environments per developer, a shared Dev or integration environment, Test, UAT and Production, each with its own security group, application users, Key Vault and external endpoints. One pipeline builds once and deploys the same artifact with per-environment settings files and approvals; Production is managed-only and pipeline-only.

**In simple words:** Each environment has its own security group, application users and Key Vault. Build once, and deploy that same artifact to every environment with its own settings.
**Practical Implementation:** An environment register documents purpose, owner, refresh schedule and data masking rules for each environment.

**Real-World Scenario:** Testers worked on stale UAT data; a monthly masked refresh from Production with a post-copy script fixed realism without exposing personal data.

**Best Practices:**

- Environment register
- Masked refreshes
- No manual changes outside Dev

**Follow-up Questions:**

- How often do you refresh UAT?
- How do developer environments help?

## A managed solution import fails. How will you troubleshoot it?
Level: Scenario

**Simple Answer:** Download and read the import log for the failing component. Typical causes: missing dependencies, a component existing as unmanaged in the target, publisher mismatch, a lower version than installed, a plugin step referencing a missing assembly, or timeout on a large import. Fix the cause, re-run asynchronously, and add a pre-check to the pipeline.

**In simple words:** Read the import log; the cause is usually a missing dependency, an unmanaged conflict or a version problem. Fix it and run the async import again.
**Practical Implementation:** Solution Checker and a dependency comparison against the target run in the pipeline before import.

**Real-World Scenario:** An import failed on a missing custom API parameter; the base solution had not been deployed to UAT first.

**Best Practices:**

- Deploy base solutions first
- Keep import logs
- Validate before import

**Follow-up Questions:**

- How do you fix an unmanaged conflict?
- What is the import order for multiple solutions?

## How will you implement field-level and record-level security for a sensitive process?
Level: Scenario

**Simple Answer:** Example HR cases: a dedicated business unit or owner team for HR, roles giving HR full access and managers only their teams through hierarchy security, field security profiles for salary and medical notes, auditing on secured columns, and SharePoint documents in an HR-only site. Test with personas: HR officer, manager, employee, admin.

**In simple words:** Business units, teams and hierarchy for records; field security for columns; and a separate SharePoint site for documents. Test with every persona.
**Practical Implementation:** Admin access is limited and reviewed because System Administrators bypass field security.

**Real-World Scenario:** Managers could see medical notes through a subgrid; field security on the notes column closed it.

**Best Practices:**

- Persona-based testing
- Audit secured columns
- Limit administrators

**Follow-up Questions:**

- Does field security apply in Advanced Find exports?
- How do you secure attachments?

## How will you design a scalable WhatsApp integration?
Level: Scenario

**Simple Answer:** Native WhatsApp channel for agents if licensed; for automated messages, a queue-based Cloud API integration: event to Service Bus, Function checks consent and the 24-hour rule and sends templates, webhooks through API Management with signature validation, idempotent processing and activity status updates. Monitor failures and quality ratings.

**In simple words:** A native channel for agents, and a queue with Functions for automatic messages. Consent and the 24-hour rule are checked on the server.
**Practical Implementation:** Full design in Q107.

**Real-World Scenario:** Peak-season order updates went out at scale because the queue absorbed bursts and Functions scaled out.

**Best Practices:**

- Queue every send
- Validate every webhook
- Consent first

**Follow-up Questions:**

- How do you scale webhook processing?
- What limits does Meta apply to new numbers?

## How will you integrate SAP with Dataverse?
Level: Scenario

**Simple Answer:** Through middleware, never point-to-point: Service Bus topics for Dataverse events, Logic Apps with the SAP connector (or SAP Integration Suite) and Functions for transformation, SAP OData or BAPIs for writes and IDocs or events back, upserts into Dataverse with SAP numbers as alternate keys. Agree data ownership first; separate technical errors (retry) from business errors (back to CRM).

**In simple words:** Go through middleware, agree on data ownership first, use SAP numbers as alternate keys, and handle technical and business errors separately.
**Practical Implementation:** Full design in Q95.

**Real-World Scenario:** Orders reached SAP within a minute and status updates flowed back, with a weekly reconciliation report proving both sides matched.

**Best Practices:**

- Canonical data model
- Correlation IDs end to end
- Reconcile weekly

**Follow-up Questions:**

- How do you reach on-premises SAP from Azure?
- What would you sync vs read live?

## How will you synchronize Business Central and CRM?
Level: Scenario

**Simple Answer:** Built-in Dataverse integration for customers, vendors and contacts with match-based coupling before the first sync and field ownership (BC owns finance); virtual tables for live invoices and balances; Logic Apps or the Sales integration for orders; conflict strategies and the Coupled Data Synchronization Errors page for monitoring.

**In simple words:** Standard sync first, virtual tables for live data, a Logic App for orders, and Business Central's conflict strategies for conflicts.
**Practical Implementation:** Full design in Q89.

**Real-World Scenario:** Finance and sales stopped disputing balances because both read the same live BC data.

**Best Practices:**

- Couple before syncing
- Ownership per field
- Daily error review

**Follow-up Questions:**

- What if BC has several companies?
- How do you handle new required BC fields?

## How will you implement HMRC API integration?
Level: Scenario

**Simple Answer:** A "Connect to HMRC" OAuth journey hosted in Azure (authorization code, tokens in Key Vault, refresh under a lock), a queue with a central rate limiter for the 3 requests per second limit, Functions that call HMRC with fraud prevention headers, upserts into VAT Obligation records, approval before submissions and a status check before any resubmission. Sandbox for Dev and UAT, production credentials only in Production.

**In simple words:** An OAuth sign-in journey, Key Vault, a rate limiter, fraud prevention headers, and submission only after approval. Dev and UAT run against the sandbox.
**Practical Implementation:** Full design in Q83.

**Real-World Scenario:** Missed VAT deadlines dropped to zero in the first quarter after go-live.

**Best Practices:**

- Never call HMRC from the browser
- Rate-limit centrally
- Monitor authority expiry

**Follow-up Questions:**

- How do you handle 18-month re-authorization?
- Why check status before resubmitting?

## How will you design an enterprise-level data migration strategy?
Level: Scenario

**Simple Answer:** Strategy before tools: scope and what not to migrate, data ownership and quality rules, mapping signed by the business, staging architecture, load order, archive decisions, rehearsals with timings, cutover runbook with go/no-go and rollback, reconciliation and sign-off, and hypercare. Tools follow: SSIS with KingswaySoft or Data Factory, CMT for configuration.

**In simple words:** Strategy first: what to migrate, mapping, staging, rehearsals, a cutover plan and rollback. Tools are chosen afterwards.
**Practical Implementation:** Architecture in Q121; a 5-million-record example in Q182.

**Real-World Scenario:** A bank migration passed audit because every rejected row had a documented reason and sign-off.

**Best Practices:**

- Business owns data quality decisions
- Rehearse twice
- Hypercare for two weeks

**Follow-up Questions:**

- Who signs off a migration?
- How do you handle data that fails validation at cutover?

## How will you monitor failed Power Automate flows across the organization?
Level: Scenario

**Simple Answer:** Each flow logs failures from its Catch scope to an error table and Teams; the Power Automate Automation center and admin analytics show failures across flows; the CoE Starter Kit inventories flows and owners; alerts fire on failure spikes; and resubmission of failed runs is part of the support runbook. Connections use service accounts so flows don't fail when people leave.

**In simple words:** Every flow logs its own failures, and the Automation center and the CoE kit keep an eye on flows across the whole organization. Owners should be service accounts.
**Practical Implementation:** The Try-Catch template (Q41) is mandatory for production flows.

**Real-World Scenario:** A departing employee's flows silently stopped; moving to service-account connections and a weekly failed-flow report prevented a repeat.

**Best Practices:**

- Standard error template
- Central dashboard
- Service account ownership

**Follow-up Questions:**

- How do you bulk resubmit failed runs?
- What does the CoE Starter Kit provide?

## How will you optimize a slow-running cloud flow?
Level: Scenario

**Simple Answer:** Find the slow actions in run history, then: narrow the trigger, replace loops with Filter array and Select, enable concurrency where order doesn't matter, filter and select on the server, use FetchXML aggregates, batch writes with changesets, and move heavy work to child flows or Azure Functions. Check throttling and license request limits.

**In simple words:** Find the slow action in run history, then reduce loops, filter on the server, process in parallel and move heavy work to a Function.
**Practical Implementation:** Details in Q47.

**Real-World Scenario:** A 90-minute flow ran in four minutes after removing a nested loop and enabling concurrency.

**Best Practices:**

- Measure first
- Remove nested loops
- Know when to move to Azure

**Follow-up Questions:**

- How do you find which action is slow?
- What request limits apply to flows?

## How will you troubleshoot SharePoint document integration?
Level: Scenario

**Simple Answer:** Ask whether all users or some are affected. Some: SharePoint permissions or licenses. All: document management settings, site URL and integration health. Then the record's document location: renamed or moved folders, special characters, broken relative URLs; plus browser cookie issues. Fix locations or recreate folders and locations.

**In simple words:** First check whether the problem affects everyone or only some users, then check the settings and the document location.
**Practical Implementation:** Full design in Q129.

**Real-World Scenario:** After a site migration, a bulk update of document location URLs restored every folder in an hour.

**Best Practices:**

- Keep a repair script
- Folder naming rules
- Retest after SharePoint changes

**Follow-up Questions:**

- Can CRM permissions be synced to SharePoint?
- How do you find broken locations in bulk?

## How will you design a custom PCF control?
Level: Scenario

**Simple Answer:** Start with requirements and alternatives (configuration, community controls). Choose field or dataset type, standard or React, define the manifest properties, design for accessibility and theming, keep secrets server-side, handle loading and error states, unit test logic, test in the harness, and ship through a solution with versioning.

**In simple words:** First check whether configuration can do the job. Then plan the control type, manifest, accessibility and testing, and deploy through a solution.
**Practical Implementation:** Example design in Q163.

**Real-World Scenario:** A dataset kanban control replaced three custom HTML pages and worked on mobile too.

**Best Practices:**

- Accessibility from day one
- Small bundles
- Version every release

**Follow-up Questions:**

- How do you make a PCF control accessible?
- How do you test it automatically?

## How will you implement code quality checks through SonarQube?
Level: Scenario

**Simple Answer:** SonarQube Server or Cloud with a project per repository, the scanner wrapping build and unit tests with coverage, a quality gate on new code, PR decoration and the gate as a required branch policy, exclusions for generated code, and Solution Checker alongside for Dataverse rules. Results feed sprint reviews and a technical debt backlog.

**In simple words:** Analysis on every pull request, the quality gate as a required check, coverage from unit tests, and Solution Checker alongside.
**Practical Implementation:** Pipeline configuration in Q148.

**Real-World Scenario:** Critical issues in new code fell to near zero within three months of making the gate mandatory.

**Best Practices:**

- Gate required for merge
- Coverage from real tests
- Review trends in retrospectives

**Follow-up Questions:**

- How do you handle legacy code with many issues?
- Who owns quality gate settings?

## How will you secure a Power Pages portal?
Level: Scenario

**Simple Answer:** Strong authentication (Entra External ID or OpenID Connect, invitations for B2B), web roles with least-privilege table permissions (Contact or Account scope, never Global for customer data), page permissions, minimal anonymous access, Web API enabled only for needed tables and fields, escaped Liquid output, no secrets in templates, CAPTCHA on public forms, and penetration testing with cross-company users.

**In simple words:** Strong sign-in, table permissions with the right scope, minimal anonymous access, only the necessary fields exposed through the Web API, and security testing before launch.
**Practical Implementation:** Permission design in Q151; Liquid rules in Q157.

**Real-World Scenario:** A penetration test found a Global-scope permission on invoices before go-live; Account scope fixed it.

**Best Practices:**

- Test as two different customers
- Minimal anonymous roles
- Review permissions every release

**Follow-up Questions:**

- How do you prevent form spam?
- How do you log portal user activity?

## How will you design a multi-system integration architecture (CRM, ERP, marketing, data lake)?
Level: Scenario

**Simple Answer:** Hub-and-spoke through middleware: Dataverse events to Service Bus topics with a subscription per consumer, a canonical data model, API Management for inbound APIs, Functions or Logic Apps per flow, Synapse Link or Fabric for analytics, a master data ownership matrix, correlation IDs, central monitoring and reconciliation reports.

**In simple words:** Instead of connecting every system to every other system, use one hub: Service Bus topics, a canonical model and central monitoring. Decide who owns each piece of data first.
**Practical Implementation:** Reference architecture in Q77.

**Real-World Scenario:** Adding a new marketing platform took two weeks because it only needed a new subscription and mapping.

**Best Practices:**

- Topics for fan-out
- Canonical model
- One monitoring view

**Follow-up Questions:**

- How do you version message contracts?
- When would you use Event Grid instead?

## How will you handle production incidents?
Level: Scenario

**Simple Answer:** Triage severity and impact, communicate early to stakeholders, contain (disable a failing flow or feature flag, pause an integration), diagnose with traces, logs and recent changes, fix through the pipeline (hotfix branch from main), verify, and write a blameless post-incident review with actions. Keep a timeline throughout.

**In simple words:** First severity and impact, then communication, then containment, root-cause analysis and a fix through the pipeline. Finish with a post-incident review so it doesn't happen again.
**Practical Implementation:** Runbooks for common incidents (expired secrets, failed imports, integration outages) cut diagnosis time.

**Real-World Scenario:** A pricing bug was contained in ten minutes with a feature flag, fixed by afternoon, and the review added a missing unit test.

**Best Practices:**

- Communicate early and often
- Contain before fixing
- Blameless reviews with owners and dates

**Follow-up Questions:**

- What goes in a post-incident review?
- How do you decide between hotfix and rollback?

## How will you implement logging and monitoring across multiple integrations?
Level: Scenario

**Simple Answer:** One correlation ID per business transaction across Dataverse, Service Bus, Functions and external calls; Application Insights for technical telemetry (including Dataverse export); an Integration Log table for business-facing status; Azure Monitor alerts on failure rates, dead-letter growth and latency; dashboards per integration; and a weekly health review.

**In simple words:** One correlation ID per transaction, technical logs in Application Insights, business status in a Dataverse table, and alerts on trends.
**Practical Implementation:** Details and a sample query in Q76.

**Real-World Scenario:** Mean time to diagnose integration issues fell from hours to minutes after correlation IDs were standardized.

**Best Practices:**

- Standard logging library for all Functions
- Alert on trends
- Weekly health review

**Follow-up Questions:**

- What do you log and what don't you log?
- How long do you keep logs?

## How will you plan disaster recovery for a Dynamics 365 solution?
Level: Scenario

**Simple Answer:** Agree RPO and RTO with the business; rely on Microsoft's platform redundancy and backups for Dataverse, add on-demand backups before risky changes, keep solutions and configuration in Git, make integrations replayable from queues, deploy Azure components with infrastructure as code to a paired region, document a runbook and test it with drills.

**In simple words:** Agree on RPO and RTO with the business. Microsoft provides Dataverse redundancy; our job is Git, replayable integrations, Azure resources deployed as code, and practising the runbook.
**Practical Implementation:** Platform details in Q137.

**Real-World Scenario:** A regional Azure outage stopped integrations for two hours; queued messages replayed automatically when service returned, with no data loss.

**Best Practices:**

- Test the runbook
- Infrastructure as code
- Replayable integrations

**Follow-up Questions:**

- What is the difference between RPO and RTO?
- What does Microsoft guarantee vs what you own?

## How will you lead technical decisions as a Solution Architect?
Level: Scenario

**Simple Answer:** Make decisions explicit: understand the requirement and constraints, list options with trade-offs (cost, risk, effort, maintainability, fit with platform direction), prefer configuration over code, involve the team and stakeholders, record the decision in an Architecture Decision Record, and revisit when facts change. Lead by explaining "why", not by authority.

**In simple words:** Document every decision: the options, the trade-offs and the reason. Involve the team and explain the "why"; don't force decisions.
**Practical Implementation:** ADRs live in the repository next to the code, numbered and dated.

**Real-World Scenario:** Choosing Logic Apps over custom code for ERP sync was documented in an ADR; a year later, a new team understood the reason in minutes.

**Best Practices:**

- Written decisions
- Options with trade-offs
- Revisit decisions on new facts

**Follow-up Questions:**

- What goes in an ADR?
- How do you handle disagreement with a senior stakeholder?

## How would you update 2 million records with new logic?
Level: Scenario

Not with a plugin or a real-time flow; they'd time out and flood the system. I'd write a console app or Azure Function using the ServiceClient with UpdateMultiple or ExecuteMultiple in batches, running several threads in parallel. It respects the service protection limits and the Retry-After header.

I make it restartable: process in pages and save a checkpoint, so if it stops at 1.2 million, it continues from there.

If the business agrees, I skip custom logic during the load with the BypassBusinessLogicExecution optional parameter, so plugins don't fire two million times; there's also an option to stop flows from triggering. I run it outside business hours, test it first on a copy of production, and compare counts at the end. For deletes, I use a bulk delete job instead of code.

## The ERP was down for six hours and some orders didn't sync. How do you recover, and how do you prevent it next time?
Level: Scenario

To recover, I check the dead-letter queue and integration log to find exactly which messages failed, fix any data issues, and replay them once the ERP is back. Then I run a reconciliation, comparing order counts and totals for that period in both systems. I tell the business which orders were affected and confirm when they're fixed.

To prevent it, the design should be asynchronous, so messages wait in Service Bus instead of failing. I'd add retries with backoff, a circuit breaker so we stop hitting a system that's down, and alerts when the queue grows or dead letters appear.

Idempotent processing with alternate keys means replays never create duplicates. A sync status on each order also lets users see “Pending” instead of assuming the order was lost.

## A salesperson can see Accounts from another region that they shouldn't. How do you troubleshoot?
Level: Scenario

I start with “Check access” on one of those records, which shows how the user gets access: a role, a team, a share or the hierarchy. Then I go through the likely causes.

It could be a security role with organization-level read instead of business unit level, or the user sitting in the wrong business unit. It could be a team membership, maybe an Entra ID group team, whose role has broader access. Records may also be shared directly with the user or their team, or hierarchy security may be giving a manager-level view.

Once I find the cause, I fix it with least privilege and test with that user's role in a test environment. I also check whether other users get access through the same configuration, and clean up bulk shares left by old processes.

## A synchronous plugin started timing out after data volumes grew. What do you do?
Level: Scenario

I use the Plug-in Trace Log and timings to find where the time goes. Usually it's a query without a good filter, ColumnSet(true), a loop that retrieves child records one by one, or an external API that became slow. Sometimes it's the chain: several plugins and flows in the same transaction make it long, which also causes database blocking for other users.

The fix depends on the cause. I filter on indexed columns and select only needed columns, replace loops with one query or an aggregate, add timeouts to external calls, and move non-urgent work to an async step or to Azure through Service Bus.

If the logic truly must process lots of data, it doesn't belong in a synchronous plugin. After the fix, I test with production-like data volumes, because the original problem only appeared with real data.

## Production has an urgent bug while the next big release is in UAT. How do you deploy a hotfix safely?
Level: Scenario

I create a hotfix branch from main, which matches production, not from develop, so no untested UAT changes go out. I fix the bug, increase the solution version (for example from 1.4.0.0 to 1.4.1.0), and run it through the same pipeline to a test environment for a quick check, then to production with approval.

Then I merge the fix back into develop, so the next release doesn't bring the bug back.

What I avoid is fixing it directly in production as an unmanaged change. It's quick, but it creates an unmanaged layer that causes trouble in the next deployment, and the fix isn't in source control.

## A client asks for something that needs heavy custom code, but standard features could almost do it. How do you handle it?
Level: Scenario

I do a quick fit-gap. I show what standard features already do, how close they get to the requirement, and the long-term cost of custom code: build time, testing, maintenance, and risk during Microsoft's updates. I usually give options, like a standard feature with a small process change, a low-code extension, or full custom development, each with its effort and risk.

If the business still needs custom development, I build it properly: documented, tested and deployed through ALM.

But many times, once clients understand the trade-offs, they choose the simpler option, and they're happier with it two years later. That judgment is a big part of being a technical consultant, not just a developer.
