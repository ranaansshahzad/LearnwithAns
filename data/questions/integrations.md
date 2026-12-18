# Azure Integration & Web API

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## What integration options does Dynamics 365 offer, and how do you choose?
Level: Basic

**Simple Answer:** Real-time: plugins or Custom APIs calling external services, and external systems calling the Web API. Asynchronous: service endpoints to Azure Service Bus or webhooks to Azure Functions, plus Power Automate and Logic Apps. Data: virtual tables (no copy), dual-write for Finance and Operations, and SSIS, Data Factory or dataflows for bulk loads. I choose by latency, volume, data ownership and what happens when the other system is down.

**Roman Urdu mein:** *Real-time ke liye plugin ya Custom API, async ke liye Service Bus aur Functions, aur bulk data ke liye SSIS ya Data Factory. Faisla latency, volume, data ownership aur failure handling dekh kar karte hain.*

**Practical Implementation:** Every integration gets a one-page design: direction, trigger, volume per day, owner system per field, error path and monitoring.

**Real-World Scenario:** An order sync first built with synchronous plugin calls blocked users whenever the ERP was slow; moving it to Service Bus made saves instant and kept orders safe during outages.

**Best Practices:**

- Default to asynchronous
- Real-time only when the user needs the answer now
- Write down field ownership before building

**Follow-up Questions:**

- When would you use virtual tables instead of syncing data?
- What is dual-write?

## REST vs SOAP: what is the difference, and which does Dynamics 365 use?
Level: Basic

**Simple Answer:** REST is resource-based over HTTP verbs, usually JSON, lightweight and easy to call from anywhere. SOAP is a protocol with an XML envelope, a WSDL contract and WS-Security, heavier but strict. Dataverse's Web API is RESTful OData v4. The .NET SDK uses the Organization Service endpoint under the hood, but calling the legacy SOAP endpoint directly is deprecated; non-.NET clients use the Web API.

**Roman Urdu mein:** *REST halka aur JSON based hai, SOAP XML aur strict contract wala. Dataverse ka Web API REST hai. Purana SOAP endpoint direct call karna deprecated hai; .NET mein SDK aur baaqi jagah Web API.*

**Practical Implementation:** When a client's ERP only speaks SOAP, I call it from an Azure Function or Logic App, never from a plugin, so XML handling, certificates and retries stay outside Dataverse.

**Real-World Scenario:** A legacy insurance system exposed only SOAP; a Function translated CRM JSON to its SOAP contract and back, keeping plugins simple.

**Best Practices:**

- Prefer REST for new APIs
- Isolate SOAP in middleware
- Version contracts explicitly

**Follow-up Questions:**

- What is OData?
- How do you consume a WSDL in .NET today?

## What OAuth 2.0 flows matter for Dynamics 365 integrations?
Level: Intermediate

**Simple Answer:** Client credentials for service-to-service calls with an app registration and application user. Authorization code (with PKCE) when a user signs in and the app acts for them, like a custom web portal or HMRC user-restricted APIs. On-behalf-of when an API calls another API as the same user. Managed identities remove stored credentials for Azure-hosted code.

**Roman Urdu mein:** *Server se server ke liye client credentials, user ke behalf par authorization code, aur Azure ke andar managed identity jisme koi password ya secret store nahi karna parta.*

**Practical Implementation:** Details of app registrations, secrets, certificates and application users are in section 11. Tokens are cached and renewed by MSAL or the Azure Identity library, not hand-rolled.

**Real-World Scenario:** A portal needed users' own permissions in Dataverse, so authorization code flow with delegated permissions replaced a shared service account.

**Best Practices:**

- Never use username/password (ROPC) for integrations
- Prefer managed identity
- Request least-privilege scopes

**Follow-up Questions:**

- Does the client credentials flow return a refresh token?
- What is PKCE for?

## How do you use Azure Functions with Dynamics 365?
Level: Intermediate

**Simple Answer:** Functions host code that doesn't fit in a plugin: long-running work, heavy processing, libraries the sandbox blocks, and modern .NET. Triggers: HTTP (webhooks, Custom API callers, flows), Service Bus (Dataverse events) and Timer (scheduled syncs). They connect back with ServiceClient using managed identity, and Durable Functions orchestrate long multi-step processes.

**Roman Urdu mein:** *Jo kaam plugin mein fit na ho, woh Azure Function mein karte hain: lamba kaam, heavy processing ya external libraries. Service Bus trigger se Dataverse events process hote hain.*

**Code Example (C#):**

```csharp
public class AccountSync
{
    private readonly ServiceClient _dv; private readonly IErpClient _erp;
    public AccountSync(ServiceClient dv, IErpClient erp) { _dv = dv; _erp = erp; }
```

```csharp
    [Function("AccountSync")]
    public async Task Run([ServiceBusTrigger("account-out", Connection = "ServiceBus")] ServiceBusReceivedMessage msg)
    {
        var ctx = msg.Body.ToObjectFromJson<RemoteContextDto>();     // JSON format endpoint
        var erpId = await _erp.UpsertCustomerAsync(Map(ctx));
        await _dv.UpdateAsync(new Entity("account", ctx.PrimaryEntityId) { ["new_erpid"] = erpId, ["new_syncstatus"] = new OptionSetValue(2) });
    }
}
```

**Real-World Scenario:** PDF generation with a third-party library failed in the plugin sandbox; a Function generated the PDF and attached it back to the quote.

**Best Practices:**

- Managed identity for Dataverse and Key Vault
- Application Insights on every Function
- Idempotent handlers because messages can be delivered twice

**Follow-up Questions:**

- What is the difference between the in-process and isolated worker models?
- How do you secure an HTTP-triggered Function?

## How do you integrate Dataverse with Azure Service Bus?
Level: Intermediate

**Simple Answer:** In the Plugin Registration Tool, register a Service Endpoint (Queue, Topic, Event Hub; message format such as JSON) and attach steps, usually asynchronous. Dataverse posts the execution context automatically. Queues give one consumer per message; topics with subscriptions fan out to several systems. The dead-letter queue keeps messages that exceed delivery attempts, and sessions keep per-customer ordering.

**Roman Urdu mein:** *Service endpoint register karke step lagate hain; Dataverse khud message queue par bhej deta hai. Target system down ho to message queue mein mehfooz rehta hai, aur bar bar fail ho to dead-letter queue mein chala jata hai.*

**Practical Implementation:** For custom payloads, a plugin calls IServiceEndpointNotificationService.Execute with the endpoint reference. Consumers are Service Bus-triggered Functions.

**Real-World Scenario:** Account changes had to reach ERP, data lake and marketing; one topic with three subscriptions replaced three separate integrations.

**Best Practices:**

- Topics for fan-out
- Monitor dead-letter counts with alerts
- Use sessions when order matters per record

**Follow-up Questions:**

- How do you replay dead-lettered messages?
- Queue vs topic: when do you pick each?

## Logic Apps vs Power Automate vs Azure Functions: how do you choose?
Level: Intermediate

**Simple Answer:** Power Automate: business process automation owned by makers, solution-aware, Power Platform licensing. Logic Apps: IT-owned integration on the same engine, deployed with ARM or Bicep, monitored in Azure Monitor, with VNET, managed identity and B2B (EDI) in the Standard plan. Functions: custom code, high volume, complex transformation, unit tests. Real solutions often combine them.

**Roman Urdu mein:** *Business process ke liye Power Automate, IT ki integrations ke liye Logic Apps, aur heavy custom logic ke liye Functions. Aksar teenon mil kar use hote hain.*

**Practical Implementation:** My rule: if business users change it, Power Automate; if IT operates it with SLAs, Logic Apps; if it needs code and tests, Functions behind Service Bus.

**Real-World Scenario:** Approval notifications stayed in Power Automate, ERP order sync moved to Logic Apps, and pricing calculations ran in a Function called by the Logic App.

**Best Practices:**

- Decide by owner, volume and testability
- Keep secrets in Key Vault for all three
- Monitor all of them centrally

**Follow-up Questions:**

- What is the difference between Logic Apps Consumption and Standard?
- Can Power Automate flows be deployed with pipelines?

## What are webhooks in Dataverse and how do you secure them?
Level: Intermediate

**Simple Answer:** A webhook is an HTTP endpoint registered in the Plugin Registration Tool. Steps attached to it post the execution context as JSON when events happen. Authentication options are HttpHeader, WebhookKey (function key) or HttpQueryString. Synchronous webhooks can block the save; asynchronous ones are queued and retried.

**Roman Urdu mein:** *Webhook aik URL hai jisko Dataverse event hone par JSON bhejta hai, jaise Azure Function. Function key header mein bhejte hain taa ke sirf Dataverse call kar sake.*

**Code Example (JSON):**

```json
{
  "MessageName": "Update",
  "PrimaryEntityName": "account",
  "PrimaryEntityId": "5f0c7c3e-1b2a-4c3d-9e8f-123456789abc",
  "Depth": 1,
  "InputParameters": [{ "key": "Target", "value": { "LogicalName": "account", "Attributes": [{ "key": "name", "value": "Contoso" }] } }],
  "InitiatingUserId": "a1b2c3d4-0000-0000-0000-000000000001"
}
```

**Real-World Scenario:** A notification service needed account changes without Service Bus cost; an async webhook to a Function with a function key was enough for low volume.

**Best Practices:**

- Prefer async webhooks
- Keep endpoints idempotent
- Rotate function keys and store them securely

**Follow-up Questions:**

- Webhook vs Service Bus: when is each better?
- What happens if the webhook endpoint is down?

## What are virtual tables?
Level: Intermediate

Virtual tables show data from an **external system as if it were a Dataverse table**, without copying it.

- Data providers include the virtual connector provider (for sources like SQL Server and SharePoint), OData v4 and **custom data providers** built with plugins.
- Users see the data in forms, views and lookups; with supported providers they can also create and update rows.
- Limitations: rows are organization-owned (no row-level security), no rollups or offline use, and performance depends on the external system.

## What is dual-write?
Level: Intermediate

Dual-write is Microsoft's out-of-the-box integration that keeps **Finance & Operations apps** and **Dataverse** (Customer Engagement apps) in sync in **near real time, in both directions**.

- It uses table maps (for example customers, vendors, products, sales orders) that you can enable and extend.
- Changes are written to both sides almost immediately, so sales users in CE and finance users in F&O work on the same data.
- It needs careful setup: legal entities, company mapping, initial sync and error monitoring.

Compare with **virtual tables**, which show F&O data in Dataverse without copying it.

## How do you use Custom APIs in integrations?
Level: Advanced

**Simple Answer:** A Custom API defines your own Dataverse message with typed request and response parameters, implemented by a plugin. External systems call it through the Web API or SDK, so business logic stays in one place. It can be a function or action, bound or unbound, private, and allow or block extra steps. Custom process actions are the older alternative.

**Roman Urdu mein:** *Custom API apna khud ka Dataverse message hai, jaise "CalculatePrice". Bahar ke systems isay Web API se call karte hain aur logic aik hi jagah rehta hai.*

**Code Example (HTTP):**

```http
POST [org]/api/data/v9.2/new_CalculateQuotePrice
Content-Type: application/json
{ "QuoteId": "6b1f...e21", "IncludeTax": true }
```

```http
Response: { "TotalAmount": 125400.00, "Currency": "GBP" }
```

**Real-World Scenario:** A web shop, the CRM form and a flow all needed the same pricing; one Custom API replaced three copies of the logic.

**Best Practices:**

- Version parameters carefully
- Keep the plugin fast
- Secure with privileges on the Custom API

**Follow-up Questions:**

- Function vs action Custom API: what is the difference?
- How do you deploy a Custom API?

## Real-time vs asynchronous integration: how do you decide?
Level: Advanced

**Simple Answer:** Ask: does the user need the answer now? Credit checks or address validation are real-time, with short timeouts and a friendly fallback. Sending new customers or orders to an ERP is asynchronous with Service Bus, retries and a dead-letter queue. A "Sync Status" column (Pending, Synced, Failed with error) makes async visible to users.

**Roman Urdu mein:** *Agar user ko foran jawab chahiye to real-time, warna async. Async mein sync status column se user ko pata rehta hai ke record bheja gaya ya fail hua.*

**Practical Implementation:** Real-time calls go through API Management with timeouts and circuit breakers; async flows use queues, idempotent consumers and replay tools.

**Real-World Scenario:** Address validation stayed real-time with a 3-second timeout and "validate later" fallback; ERP order creation became async with status tracking.

**Best Practices:**

- Few real-time calls
- Always a fallback
- Visible status for async work

**Follow-up Questions:**

- What is a circuit breaker?
- How do you show async progress to users?

## How do you implement retries, idempotency and dead-letter handling?
Level: Advanced

**Simple Answer:** Transient errors (timeouts, 429, 503) get retries with exponential backoff and jitter, respecting Retry-After. Permanent errors go to a dead-letter queue or error table. Idempotency means processing a message twice gives the same result: upsert by alternate keys, check message IDs, and use idempotency keys on external APIs.

**Roman Urdu mein:** *Temporary error par retry, permanent error dead-letter queue mein. Idempotent design ka matlab hai message do baar process ho to bhi duplicate na bane, jaise alternate key ke saath upsert.*

**Code Example (C#):**

```csharp
var retry = new ResiliencePipelineBuilder()
    .AddRetry(new RetryStrategyOptions
    {
        MaxRetryAttempts = 5, BackoffType = DelayBackoffType.Exponential, UseJitter = true,
        Delay = TimeSpan.FromSeconds(2),
        ShouldHandle = new PredicateBuilder().Handle<HttpRequestException>()
    })
    .Build();
await retry.ExecuteAsync(async ct => await _erp.SendAsync(order, ct));
```

**Real-World Scenario:** A replayed batch created duplicate invoices in the ERP; adding an idempotency key per CRM order made replays safe.

**Best Practices:**

- Retry only transient errors
- Build a replay tool for the dead-letter queue
- Log each attempt with a correlation ID

**Follow-up Questions:**

- What is jitter and why use it?
- How long should messages stay in the dead-letter queue?

## How do you log and monitor integrations end to end?
Level: Advanced

**Simple Answer:** Every message carries a correlation ID from Dataverse through Service Bus, Functions and the target system. Functions log to Application Insights; Dataverse plugins can log through ILogger to Application Insights; an Integration Log table in Dataverse shows business users the status per record. Alerts fire on failures, dead-letter growth and latency.

**Roman Urdu mein:** *Har message ka correlation ID hota hai jisse poora safar track hota hai. Technical logs Application Insights mein, aur business log Dataverse table mein taa ke support aur users dono dekh saken.*

**Code Example (KQL):**

```
traces
| where customDimensions.CorrelationId == "c7f3e2a1-..."
| order by timestamp asc
| project timestamp, message, severityLevel, cloud_RoleName
```

**Real-World Scenario:** Support needed hours to trace a missing order; with correlation IDs, one query showed it failed at the ERP with a validation error.

**Best Practices:**

- One correlation ID everywhere
- Alerts on trends, not single failures
- Dashboards for volume, failures and latency

**Follow-up Questions:**

- How do you export Dataverse telemetry to Application Insights?
- What do you alert on?

## How do you design secure, high-volume integration architecture?
Level: Advanced

**Simple Answer:** Queue-based load leveling: Dataverse events to Service Bus, scalable Functions consuming with controlled concurrency, bulk messages and multiple application users for Dataverse writes, and API Management in front of inbound APIs. Security: managed identities, Key Vault, private endpoints or VNET integration, least-privilege application users and data policies.

**Roman Urdu mein:** *High volume ke liye queue, scalable Functions aur bulk APIs; security ke liye managed identity, Key Vault aur private networking. Har hop par kam se kam permissions.*

![Diagram](assets/img/qa/06240bb47546.png)

*Figure 2: Integration reference architecture used across HMRC, Business Central, SAP, WhatsApp and SMS*

**Architecture Breakdown:**

- **Components:** Dataverse, Service Bus, Functions, API Management, Key Vault, Application Insights
- **Data flow:** event, queue, Function, external API; inbound via API Management to the same queue
- **Authentication:** managed identity to Dataverse and Key Vault, OAuth to external APIs
- **Error handling:** retries, dead-letter queue, sync status on records
- **Logging:** correlation IDs in Application Insights plus an integration log table
- **Performance:** concurrency limits per target, bulk writes, multiple app users
- **Deployment:** Bicep for Azure, solutions for Dataverse, one pipeline per environment

**Real-World Scenario:** Black Friday order volume grew 20x; the queue absorbed the peak and Functions scaled out, while the ERP received a steady rate it could handle.

**Best Practices:**

- Design for the peak, not the average
- Protect fragile targets with rate limits
- Test failure modes, not just the happy path

**Follow-up Questions:**

- What is queue-based load leveling?
- How do private endpoints help?
