# Power Automate

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## What are automated, instant and scheduled cloud flows? Give examples.
Level: Basic

**Simple Answer:** Automated flows start from an event, such as the Dataverse trigger "When a row is added, modified or deleted". Instant flows start from a person: a button, a Power App, or the Dataverse "When a row is selected" trigger on a model-driven record. Scheduled flows run on a recurrence. Desktop flows (RPA) automate legacy screens, and classic workflows are legacy: new automation goes to cloud flows.

**Roman Urdu mein:** *Automated flow event par chalta hai, instant flow user ke button se, aur scheduled flow time par. Purane classic workflows ki jagah ab cloud flows banaye jate hain.*

**Practical Implementation:** All production flows live in solutions with connection references, owned by a service account or service principal, never by a personal user.

**Real-World Scenario:** Lead created: automated flow notifies the manager on Teams. "Send quote for signature": instant flow from the record. 7 a.m. daily: scheduled flow finds overdue tasks and sends reminders.

**Best Practices:**

- Solution-aware flows only
- Service account ownership
- Descriptive names with the trigger in the name

**Follow-up Questions:**

- How do you migrate classic workflows to cloud flows?
- What is the difference between a real-time workflow and a synchronous plugin?

## What are your best practices for Dataverse triggers and actions?
Level: Intermediate

**Simple Answer:** Narrow the trigger: change type, scope, "Select columns" so it fires only for relevant columns, "Filter rows" with OData, and trigger conditions for anything else. Choose "Run as" (flow owner, row owner or modifying user) deliberately. For actions, use List rows with $select, $filter or FetchXML, and use "Perform a changeset request" when several writes must succeed or fail together.

**Roman Urdu mein:** *Trigger ko jitna ho sake narrow karein: select columns, filter rows aur trigger conditions. Is se API calls bachti hain aur faltu runs nahi hote. Kai writes ek saath chahiye hon to changeset request.*

**Code Example (Expression):**

```
// Filter rows (OData)
statecode eq 0 and prioritycode eq 1
// Trigger condition: ignore changes made by the integration user
@not(equals(triggerOutputs()?['body/_modifiedby_value'], '00000000-0000-0000-0000-00000000abcd'))
```

**Real-World Scenario:** A flow on account update ran 40,000 times a day because it fired on every change; adding select columns for two fields dropped it to 300 runs.

**Best Practices:**

- Always set select columns on update triggers
- Avoid loops by excluding the columns the flow itself updates
- Put the integration user's ID in an environment variable, not hard-coded

**Follow-up Questions:**

- What is the difference between Filter rows and trigger conditions?
- How do you prevent a flow from triggering itself?

## How do you build approval flows, including multi-level approvals?
Level: Intermediate

**Simple Answer:** The Approvals connector's "Start and wait for an approval" supports everyone-must-approve, first-to-respond and custom responses, answered from email, Teams or the approvals center. Multi-level approval is sequential actions with conditions; parallel approvals use parallel branches. A flow run cannot last more than 30 days, so long approvals need reminders, escalation and a restart path.

**Roman Urdu mein:** *Approval connector se approvals bante hain; multi-level ke liye aik ke baad doosra approval. Har step ke baad record par status update karein taa ke business dekh sake approval kahan ruka hai.*

**Practical Implementation:** I write status to the record ("Pending Manager", "Pending Director", "Approved"), store the approver in a lookup, and send the outcome to the requester.

**Real-World Scenario:** Discounts up to 10 % need the manager, above that the director after the manager; finance and legal approve contracts in parallel.

**Best Practices:**

- Keep approval state on the record
- Add escalation for slow approvers
- Store approver logic in a child flow or table, not hard-coded emails

**Follow-up Questions:**

- How do you handle an approver on leave?
- How would you track approval SLA?

## How do you implement Scope, Configure Run After and the Try-Catch-Finally pattern?
Level: Intermediate

**Simple Answer:** Put main actions in a "Try" scope; a "Catch" scope runs after Try has failed or timed out; a "Finally" scope runs after both for cleanup. In Catch, result('Try') returns the failed action's error, and workflow() builds a link to the run. End Catch with Terminate (Failed), otherwise the run shows Succeeded and nobody notices.

**Roman Urdu mein:** *Try scope mein asal kaam, Catch scope tab chalta hai jab Try fail ho, aur Finally hamesha. Catch ke akhir mein Terminate Failed lagana zaroori hai warna run Succeeded dikhata hai.*

**Code Example (Expression):**

```
// Failed action details
first(filter(result('Try'), item => equals(item['status'], 'Failed')))
// Link to this run
concat('https://make.powerautomate.com/environments/', workflow()?['tags']?['environmentName'], '/flows/', workflow()?['name'], '/runs/', workflow()?['run']?['name'])
```

**Real-World Scenario:** Failed invoice syncs went unnoticed for a week; a Catch scope that logged to an error table and posted to Teams made failures visible within minutes.

**Best Practices:**

- Log errors to a Dataverse table with the run link
- Use Terminate Failed in Catch
- Keep the pattern in a template flow

**Follow-up Questions:**

- How do you get the error message of the failed action?
- What does "has timed out" mean in Run After?

## What are child flows and why use them?
Level: Intermediate

**Simple Answer:** A child flow is a reusable flow called with "Run a Child Flow". It uses a manual trigger with inputs and returns outputs with "Respond to a PowerApp or flow". Both flows must be in a solution, and the child's connections must be fixed ("use this connection"), not "provided by run-only user".

**Roman Urdu mein:** *Child flow dobara use hone wala flow hai, jaise "error log likho" ya "approver dhoondo". Is se logic aik jagah rehta hai aur parent flows chhote rehte hain.*

**Practical Implementation:** I keep a small library of child flows: error logging, approver lookup, Teams notification, and document generation, each with clear input and output contracts.

**Real-World Scenario:** Eleven flows each had their own error logging; one child flow replaced them, and a change to the log format became a single edit.

**Best Practices:**

- Version child flow contracts carefully
- Keep child flows short
- Document inputs and outputs

**Follow-up Questions:**

- Why does the run-only connection setting matter?
- Can child flows run in parallel?

## How do pagination and concurrency control work in Power Automate?
Level: Intermediate

**Simple Answer:** List rows returns 5,000 rows by default; turning on pagination with a threshold returns more, up to the license limit. "Apply to each" can run iterations in parallel with concurrency control (degree up to 50) when order doesn't matter. Concurrency on the trigger limits how many runs execute at once, which protects downstream systems.

**Roman Urdu mein:** *Zyada rows ke liye pagination on karte hain. Loop tez karne ke liye concurrency on karte hain jab order zaroori na ho; trigger concurrency downstream systems ko overload se bachati hai.*

**Practical Implementation:** Inside parallel loops I never use "Set variable" (race conditions); I use Compose or append-to-array. For ordered processing, I keep concurrency at 1.

**Real-World Scenario:** A nightly flow updated 3,000 records one by one in four hours; concurrency 20 cut it to 15 minutes, within API limits.

**Best Practices:**

- Avoid variables inside parallel loops
- Use Filter array and Select before looping
- Limit trigger concurrency for fragile targets

**Follow-up Questions:**

- Why are variables unsafe in parallel loops?
- What is the pagination maximum for List rows?

## How do retry policies and error handling work for flow actions?
Level: Intermediate

**Simple Answer:** Each action has a retry policy: default exponential, fixed interval, or none. Throttling (429) and transient 5xx responses are retried; 4xx validation errors should not be. I combine retry policies with Try-Catch scopes, idempotent design (upsert by alternate key) and an error log, so a retried action never creates duplicates.

**Roman Urdu mein:** *Har action ki retry policy hoti hai. Temporary errors par retry theek hai, lekin galat data par retry bekar hai. Upsert use karein taa ke retry duplicate na banaye.*

**Practical Implementation:** For external APIs I set an explicit exponential policy (count and interval), add a timeout, and send failures to a queue table for later replay.

**Real-World Scenario:** An ERP occasionally returned 503 at night; a retry policy with exponential backoff turned 40 failed runs a week into zero.

**Best Practices:**

- Retry transient errors only
- Make actions idempotent
- Alert after retries are exhausted

**Follow-up Questions:**

- What is the default retry policy?
- How do you retry a whole scope?

## What are trigger conditions and why use them?
Level: Intermediate

Trigger conditions are expressions in the trigger's **Settings**. The flow only starts when every condition is true, which saves runs and API requests.

```text
@equals(triggerOutputs()?['body/statuscode'], 2)
@and(equals(triggerOutputs()?['body/statecode'], 0), greater(triggerOutputs()?['body/revenue'], 50000))
```

Unlike a Condition action, a run that fails a trigger condition **never starts**, so it doesn't appear in the run history or count as a run.

## When and how do you build a custom connector?
Level: Advanced

**Simple Answer:** When a REST API has no standard connector and several flows or apps need it. I create it from an OpenAPI file, a Postman collection or from scratch; set authentication (API key, Basic, OAuth 2.0); define actions with request and response schemas; test each action; optionally add custom C# code for small transformations. It goes into a solution and must be classified in data policies.

**Roman Urdu mein:** *Jab kisi system ka REST API ho lekin connector na ho, to custom connector banate hain. Authentication, actions aur schemas define karke test karte hain, phir solution mein dal kar deploy karte hain.*

**Code Example (JSON):**

```json
{
  "swagger": "2.0",
  "info": { "title": "Contoso ERP", "version": "1.0" },
  "host": "erp.contoso.com", "basePath": "/api", "schemes": ["https"],
  "paths": { "/orders/{id}": { "get": { "operationId": "GetOrder",
    "parameters": [{ "name": "id", "in": "path", "required": true, "type": "string" }],
    "responses": { "200": { "description": "Order" } } } } }
}
```

**Real-World Scenario:** An in-house ERP was called from 15 flows with raw HTTP actions and copied secrets; one custom connector with OAuth replaced them and removed the secrets from flows.

**Best Practices:**

- Use environment variables for host per environment
- Prefer OAuth over API keys
- Add the connector to DLP policies

**Follow-up Questions:**

- How do you deploy a custom connector to another environment?
- When would you use the HTTP action instead?

## How do you use HTTP actions securely in Power Automate?
Level: Advanced

**Simple Answer:** The premium HTTP action calls any REST API, but secrets in its headers are visible in run history unless secure inputs and outputs are turned on. "HTTP with Microsoft Entra ID" handles Entra authentication, and the Dataverse connector's "Invoke an HTTP request" calls the Dataverse Web API for operations the standard actions don't cover.

**Roman Urdu mein:** *HTTP action se koi bhi API call ho sakti hai, lekin secrets run history mein na dikhen is liye secure inputs/outputs on karein aur secrets Key Vault ya environment variable mein rakhein.*

**Code Example (JSON):**

```json
{
  "method": "POST",
  "uri": "@{parameters('ErpBaseUrl (new_ErpBaseUrl)')}/orders",
  "headers": { "Content-Type": "application/json", "Authorization": "Bearer @{body('Get_token')?['access_token']}" },
  "body": { "orderId": "@{triggerOutputs()?['body/salesorderid']}", "total": "@{triggerOutputs()?['body/totalamount']}" }
}
```

**Real-World Scenario:** An audit found API keys in flow run history; we enabled secure inputs and outputs, moved keys to Key Vault secret environment variables, and rotated the leaked keys.

**Best Practices:**

- Turn on secure inputs and outputs for secrets
- Prefer custom connectors for repeated calls
- Use endpoint filtering in DLP for the HTTP connector

**Follow-up Questions:**

- How do you read a Key Vault secret in a flow?
- What is the risk of an HTTP action in a DLP Business group?

## How do you optimize flow performance?
Level: Advanced

**Simple Answer:** Narrow triggers, avoid loops with Filter array and Select, use OData filters and $select, use FetchXML for aggregates, run loops in parallel where safe, call child flows for reuse, and use batch or changeset requests. For heavy volume, move processing to Azure Functions or Data Factory, because flows have request limits and are built for business processes, not bulk data.

**Roman Urdu mein:** *Flow tez karne ke liye trigger narrow karein, loops kam karein, server par filter karein aur parallel processing karein. Bohat zyada data ho to Azure Function behtar hai.*

**Code Example (Expression):**

```
// Select action: shape 5,000 rows without a loop
{ "id": "@item()?['accountid']", "name": "@item()?['name']", "region": "@item()?['address1_country']" }
```

**Real-World Scenario:** A flow with nested loops took 90 minutes; replacing the inner loop with a Filter array lookup took it to four minutes.

**Best Practices:**

- Measure run duration and action counts
- Remove nested loops first
- Know when to leave Power Automate

**Follow-up Questions:**

- What are Power Platform request limits?
- When would you move a flow to Logic Apps?

## What hard limits should you design around in Power Automate cloud flows?
Level: Advanced

These limits break flows in production if you ignore them. Values below are Microsoft's documented defaults; confirm them on Microsoft Learn ("Limits of automated, scheduled and instant flows") before quoting exact numbers. [Verify]

| Limit | Value | How to design around it |
|---|---|---|
| Actions per flow | 500 | Split work into child flows; big flows get slow to edit long before 500 |
| Nesting depth | 8 levels | Move deep logic into child flows |
| Switch cases | 25 | Use a lookup table or a child flow |
| Variables per flow | 250 | Group related values in one object variable |
| Characters per expression | 8,192 | Break long expressions into Compose steps |
| Run duration | 30 days (includes pending approvals) | Add reminders and escalation to approvals |
| Apply to each items | 100,000 (5,000 on the Low performance profile) | Filter the array first with a query |
| Apply to each concurrency | 1 by default, up to 50 | Turn on concurrency when order doesn't matter |
| Do until iterations | 60 by default, up to 5,000 | Raise the count in the loop's limits |
| Synchronous HTTP timeout | 120 seconds | Use the asynchronous polling pattern for long jobs |
| Message size | 100 MB (1 GB with chunking) | Turn on chunking where the action supports it |
| Flows turned off | After 14 days of continuous failures; inactive non-premium flows after 90 days | Monitor failures and keep owners informed |

In an interview, mention one limit you actually hit and how you redesigned the flow.

## Scenario: When a high-priority Case is created, notify the account manager on Teams, create a follow-up task, and escalate if there's no response in 4 hours. How would you design it?
Level: Scenario

For the first part, I use an automated flow on Case create, with Filter rows on priority equals High. I expand the account and its owner, post an adaptive card in Teams to the account manager, and create a follow-up task assigned to them.

For the 4-hour escalation, I don't keep a flow waiting with a Delay for every case. Thousands of waiting runs are hard to track, and they break if the flow is changed.

If the client has Customer Service, the right tool is an SLA with a first-response KPI, which has built-in warning and failure actions. Without SLAs, I use a scheduled flow every 15 or 30 minutes that escalates high-priority cases older than 4 hours with no response. It's easy to monitor, and if one run fails, the next run catches up.

## Scenario: a flow must process 50,000 records every night. How do you design it?
Level: Scenario

First I challenge the tool choice. Looping over 50,000 rows is slow and burns Power Platform request limits; flows are built for event-driven work, not bulk jobs.

If it must be a flow: fetch only matching rows with a tight FetchXML or OData filter, turn on pagination in "List rows", enable concurrency in "Apply to each", and avoid variables inside concurrent loops. Better, the flow only triggers an Azure Function or Custom API that uses bulk operations like UpdateMultiple.

For pure data movement, I'd use a dataflow, Azure Data Factory or SSIS instead.

## Scenario: How would you monitor Dataverse storage capacity with Power Automate and alert on unusual growth?
Level: Scenario

A small scheduled flow can warn admins before capacity becomes a problem:

1. **Recurrence** trigger, once a day.
2. Read tenant capacity with the Power Platform admin connector's tenant capacity action (or the Power Platform API). [Verify] the action name in your tenant.
3. **Parse JSON**, then **Filter array** to keep the database, file and log capacity entries you care about.
4. Calculate today's usage.
5. Save today's value as a row in a small Dataverse "capacity snapshot" table.
6. Read yesterday's row and compare.
7. If growth is above a threshold (for example 5% in a day) or usage is near the entitlement, post to a Teams admin channel and send an email.

Best practices: run it with a service account, keep it in a solution, store thresholds in environment variables, add Try–Catch error handling, and build a Power BI trend report on the snapshot table.
