# Plugins & Event Pipeline (C#)

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## What is a plugin, and when do you choose a plugin over JavaScript or Power Automate?
Level: Basic

**Simple Answer:** A plugin is a C# class that implements IPlugin and runs on the Dataverse server when a message like Create, Update, Delete or Assign happens. It runs whatever the source of the change: form, Excel import, integration or API. Because synchronous plugins run inside the database transaction, they are the right tool for rules that must never be broken.

**Roman Urdu mein:** *Plugin aik server-side C# code hai jo record create, update ya delete hone par chalta hai. Data form se aaye ya API se, plugin har haal mein chalega. Is liye data integrity wali rules plugin mein, UI wali cheezein JavaScript mein, aur background process Power Automate mein.*

**Practical Implementation:** In projects I build plugins in a class library targeting .NET Framework 4.6.2, sign it, register the assembly and steps with the Plugin Registration Tool, and add the steps to a solution so they move through ALM. Online, every plugin runs in sandbox isolation.

**Real-World Scenario:** A client needed "no opportunity above 1 million without a director lookup". JavaScript alone failed because integrations bypassed the form, so a Pre-Validation plugin enforced it for every channel.

**Best Practices:**

- Plugin for integrity and transactions, JavaScript for user experience, Power Automate for async business processes
- Keep each plugin focused on one responsibility
- Prefer configuration (business rules, formula columns) when it can do the job

**Follow-up Questions:**

- Can a plugin run on Retrieve or RetrieveMultiple, and what is the risk?
- What runs first on a save: a synchronous plugin or a real-time workflow?

## Explain the plugin execution pipeline and its stages.
Level: Basic

**Simple Answer:** Every message passes four stages. Stage 10 Pre-Validation runs before the main operation and outside the database transaction. Stage 20 Pre-Operation runs inside the transaction before the row is written. Stage 30 is the core operation done by the platform. Stage 40 Post-Operation runs after the write, still inside the transaction for synchronous steps, and it is the only stage that allows asynchronous steps.

**Roman Urdu mein:** *Pipeline ke chaar stages hain: Pre-Validation (transaction se bahar), Pre-Operation (save se pehle, transaction ke andar), Main Operation (platform khud record likhta hai) aur Post-Operation (record save ho chuka, ID mil jati hai). Async steps sirf Post-Operation mein register hote hain.*

![Diagram](assets/img/qa/dd23d6608d98.png)

*Figure 1: Plugin pipeline and the transaction boundary*

**Practical Implementation:** When several steps share a stage, the Execution Order number decides the sequence. I document stage choice in the design, because moving a step between stages changes transaction behavior.

**Real-World Scenario:** Auto-numbering a contract reference belongs in Pre-Operation so the value is saved in the same write; creating a welcome task belongs in Post-Operation because it needs the new record ID.

**Best Practices:**

- Validate early (10), change Target values in 20, create related records in 40
- Never update the same record from Post-Operation
- Register async only for work the user should not wait for

**Follow-up Questions:**

- Can you register a step on stage 30?
- What happens to records created in Post-Operation if a later synchronous plugin throws an exception?

## How do you register plugins, and what changed with plugin packages?
Level: Basic

**Simple Answer:** I build a signed assembly, then use the Plugin Registration Tool (installed with pac tool prt) to register the assembly, the steps (message, table, stage, mode, filtering attributes, execution order, run-as user) and images. The steps are added to a solution for deployment. For dependencies, modern projects use plugin packages (dependent assemblies, created with pac plugin init); the old ILMerge approach is legacy and unsupported.

**Roman Urdu mein:** *Registration ke liye assembly sign karte hain, Plugin Registration Tool mein assembly, steps aur images register karte hain, aur sab solution mein add karte hain. Extra DLLs chahiye hon to plugin package use karein, ILMerge purana tareeqa hai.*

**Code Example (Shell):**

```
pac plugin init --outputDirectory ContosoPlugins
dotnet build
pac auth create --environment https://contoso-dev.crm.dynamics.com
pac tool prt   # opens Plugin Registration Tool
```

**Real-World Scenario:** A team merged Newtonsoft and a PDF library with ILMerge and hit version conflicts after an update; moving to a plugin package fixed deployment and removed the unsupported merge.

**Best Practices:**

- Register in Dev only, then move steps via solutions
- **Name steps clearly:** Table, message, stage, purpose
- Keep assemblies small and dependencies minimal

**Follow-up Questions:**

- What is the difference between isolation mode Sandbox and None?
- How do you update an assembly without breaking registered steps?

## Pre-Validation vs Pre-Operation vs Post-Operation: how do you choose?
Level: Intermediate

**Simple Answer:** Pre-Validation is for stopping an operation early and cheaply, because nothing has entered the transaction yet; it also runs before security checks and sees child rows that cascade delete may remove later. Pre-Operation is for changing values on the record being saved. Post-Operation is for work that needs the saved record, such as creating related rows.

**Roman Urdu mein:** *Rokna ho to Pre-Validation, isi record ki value badalni ho to Pre-Operation, aur related records banane hon to Post-Operation. Post-Operation mein Target change karne se kuch save nahi hota.*

**Practical Implementation:** On Delete with cascade, I read child rows in Pre-Validation. For calculated values like total amount I set Target attributes in Pre-Operation, so no extra Update call is needed.

**Code Example (C#):**

```csharp
// Pre-Operation: set a value on the record being saved
var target = (Entity)context.InputParameters["Target"];
if (target.Contains("estimatedvalue"))
{
    var value = target.GetAttributeValue<Money>("estimatedvalue")?.Value ?? 0m;
    target["new_band"] = new OptionSetValue(value > 1000000m ? 3 : value > 100000m ? 2 : 1);
}
```

**Real-World Scenario:** A developer updated the same opportunity with service.Update in Post-Operation; it re-fired other plugins and flows and created an infinite loop. Moving the logic to Pre-Operation removed the extra update entirely.

**Best Practices:**

- Throw validation errors as early as possible
- Use Pre-Operation for same-record changes
- Use Post-Operation only for related-record work

**Follow-up Questions:**

- Why can't you see the new record ID in Pre-Operation of Create?
- Which stage would you use to stop deleting an account with open orders?

## What is the difference between synchronous and asynchronous plugins?
Level: Intermediate

**Simple Answer:** A synchronous plugin runs immediately, the user waits, and in stages 20 and 40 it shares the transaction, so an exception rolls everything back. It has a two-minute limit. An asynchronous plugin is queued as a system job, runs shortly after outside the transaction, cannot roll back the original save, and the user does not wait.

**Roman Urdu mein:** *Sync plugin foran chalta hai aur user intezar karta hai; error aaye to sab rollback. Async plugin system job ban kar baad mein chalta hai, rollback nahi kar sakta, lekin user ko wait nahi karna parta.*

**Practical Implementation:** I use async for heavy work and external calls, tick "Delete AsyncOperation if StatusCode = Successful" to keep the system job table small, and monitor failures in System Jobs or with alerts.

**Real-World Scenario:** Creating 300 project tasks after an order was won made the save slow; moving it to an async step cut save time from 20 seconds to under one, with progress visible in a status column.

**Best Practices:**

- Synchronous only when the user needs the result or a rollback
- Async for heavy or non-critical work
- Monitor failed system jobs with a dashboard

**Follow-up Questions:**

- How do you notify a user when an async plugin fails?
- Can an async plugin be registered in Pre-Operation?

## What is the plugin execution context, and which properties do you use most?
Level: Intermediate

**Simple Answer:** IPluginExecutionContext describes the event: MessageName, PrimaryEntityName, Stage, Mode, Depth, InputParameters (Target), OutputParameters (id after Create), PreEntityImages, PostEntityImages, SharedVariables, UserId and InitiatingUserId. From IServiceProvider I also get IOrganizationServiceFactory and ITracingService.

**Roman Urdu mein:** *Execution context plugin ko batata hai ke kya hua: kaunsa message, kaunsi table, kaunsa stage, Target record, images aur user. Target Create/Update par Entity hota hai aur Delete par EntityReference.*

**Code Example (C#):**

```csharp
public class AccountPreCreate : IPlugin
{
    public void Execute(IServiceProvider serviceProvider)
    {
        var context = (IPluginExecutionContext)serviceProvider.GetService(typeof(IPluginExecutionContext));
        var factory = (IOrganizationServiceFactory)serviceProvider.GetService(typeof(IOrganizationServiceFactory));
        var tracing = (ITracingService)serviceProvider.GetService(typeof(ITracingService));
        var service = factory.CreateOrganizationService(context.UserId);
```

```csharp
        if (context.MessageName != "Create" || !(context.InputParameters["Target"] is Entity target)) return;
        tracing.Trace("Depth {0}, user {1}", context.Depth, context.InitiatingUserId);
        // business logic
    }
}
```

**Real-World Scenario:** An audit requirement needed "who really clicked the button" even when the step ran as a service user; InitiatingUserId gave the real person while UserId was the impersonated account.

**Best Practices:**

- Always check MessageName and Target type before casting
- Trace key decisions, not every line
- Never cache context or service in class fields

**Follow-up Questions:**

- What is the difference between UserId and InitiatingUserId?
- What does OutputParameters contain after Create?

## What is Depth, and how do you prevent infinite loops? How do filtering attributes help?
Level: Intermediate

**Simple Answer:** Depth counts nested calls: a user save is 1, a plugin update that triggers another plugin is 2, and so on. Past the limit (8 by default) Dataverse stops the chain as an infinite loop. Filtering attributes make an Update step fire only when listed columns change, which is the first and best loop protection.

**Roman Urdu mein:** *Depth batata hai ke chain kitni gehri hai. 8 se upar platform loop samajh kar rok deta hai. Filtering attributes se Update step sirf zaroori columns change hone par chalta hai, is se loops aur faltu executions dono kam hote hain.*

**Practical Implementation:** I avoid blanket "if (Depth &gt; 1) return;", because it also skips legitimate calls from integrations. Instead: filtering attributes, compare old and new values before updating, and a SharedVariables flag when two plugins update each other.

**Real-World Scenario:** Two plugins (Account updates Contacts, Contact updates Account) kept firing each other. Filtering attributes plus a value comparison stopped the loop without breaking the integration that also created contacts.

**Best Practices:**

- Always set filtering attributes on Update steps
- Update only when a value really changed
- Use Depth checks only with a clear reason

**Follow-up Questions:**

- Why can a Depth &gt; 1 check break an integration?
- How do you detect loops in production logs?

## What are Pre-Images and Post-Images, and when do you use them?
Level: Intermediate

**Simple Answer:** Images are snapshots registered on a step. A Pre-Image holds values before the operation and a Post-Image after it. On Update, Target only contains changed columns, so I read unchanged columns or old values from the image instead of calling Retrieve. There is no Pre-Image on Create, no Post-Image on Delete, and Post-Images exist only in Post-Operation.

**Roman Urdu mein:** *Update par Target mein sirf badle hue columns hotay hain. Purani value ya baaqi columns chahiye hon to Pre-Image use karte hain, is se extra Retrieve call bachti hai.*

**Code Example (C#):**

```csharp
var pre = context.PreEntityImages.Contains("PreImage") ? context.PreEntityImages["PreImage"] : null;
var oldOwner = pre?.GetAttributeValue<EntityReference>("ownerid");
var newOwner = target.GetAttributeValue<EntityReference>("ownerid");
if (oldOwner != null && newOwner != null && oldOwner.Id != newOwner.Id)
{
    // owner changed: reassign open tasks
}
```

**Real-World Scenario:** A "credit limit changed" notification needed old and new values; a Pre-Image with just creditlimit gave the old value with zero extra queries.

**Best Practices:**

- Include only needed columns in images
- Keep the image alias identical in code and registration
- Null-check images before use

**Follow-up Questions:**

- Can you use a Post-Image in a Pre-Operation step?
- Which image would you use on Delete?

## What is the difference between secure and unsecure configuration?
Level: Intermediate

**Simple Answer:** Both are strings set on the step and passed to the plugin constructor. Unsecure configuration travels with the solution and is visible to anyone who can read step registrations. Secure configuration is visible only to System Administrators and does not travel with solutions, so it is set per environment.

**Roman Urdu mein:** *Unsecure config solution ke saath move hoti hai aur sab dekh sakte hain; secure config sirf admin dekh sakta hai aur har environment mein alag set hoti hai. Aaj kal secrets ke liye environment variables (Key Vault secret) behtar hain.*

**Practical Implementation:** Modern approach: environment variables for settings and Azure Key Vault-backed secret environment variables for credentials, read in the plugin by querying environment variable values, so nothing is hard-coded and no registration is edited after deployment.

**Code Example (C#):**

```csharp
public class ErpPlugin : IPlugin
{
    private readonly string _unsecure, _secure;
    public ErpPlugin(string unsecureConfig, string secureConfig)
    { _unsecure = unsecureConfig; _secure = secureConfig; } // read-only after construction: safe
    public void Execute(IServiceProvider sp) { /* use _unsecure / _secure */ }
}
```

**Real-World Scenario:** After a release, a plugin failed only in Production because its secure configuration had never been set there; moving the value to an environment variable with a deployment settings file fixed it permanently.

**Best Practices:**

- Never store secrets in unsecure config
- Prefer environment variables for per-environment values
- Treat constructor values as read-only

**Follow-up Questions:**

- Where do Key Vault secret environment variables get their value?
- Why is secure configuration not exported?

## How do you handle exceptions in plugins?
Level: Intermediate

**Simple Answer:** Wrap logic in try/catch, catch FaultException of OrganizationServiceFault for Dataverse errors, trace details, and throw InvalidPluginExecutionException with a business-friendly message. That exception shows the message to the user and, in synchronous steps, rolls back the transaction. Never swallow exceptions silently.

**Roman Urdu mein:** *Error aaye to tracing mein detail likho aur user ko InvalidPluginExecutionException ke zariye saaf message do. Error chhupana sab se bura hai kyun ke data adha process ho jata hai.*

**Code Example (C#):**

```csharp
try
{
    // business logic
}
catch (FaultException<OrganizationServiceFault> ex)
{
    tracing.Trace("Dataverse error: {0}", ex.Detail?.Message);
    throw new InvalidPluginExecutionException("Could not update the related order. Please contact support with time " + DateTime.UtcNow.ToString("u"), ex);
}
catch (Exception ex)
{
    tracing.Trace(ex.ToString());
    throw new InvalidPluginExecutionException("Unexpected error while saving. Please try again.", ex);
}
```

**Real-World Scenario:** Users saw "Generic SQL error" with no context. Wrapping the plugin with friendly messages plus a timestamp let support find the exact trace log entry in seconds.

**Best Practices:**

- Business message for users, technical detail in traces
- Set Plug-in Trace Log to Exception in Production
- Include a correlation hint (time or ID)

**Follow-up Questions:**

- What does the user see if you throw a NullReferenceException?
- How do you show a warning without blocking the save?

## What happens when several plugins are registered on the same message and stage?
Level: Intermediate

- Synchronous steps run in pipeline order: **stage** first (10 → 20 → 40), then the **Execution Order** (rank) number within the same stage. Steps with the same rank have no guaranteed order.
- Asynchronous steps are queued after the operation and have **no guaranteed order** between them.
- All synchronous steps in stages 20 and 40 share one **transaction** — an exception in any of them rolls back everything.
- Plugins can pass data with **SharedVariables**.

Best practice: don't rely on fragile ordering — set the Execution Order deliberately, document dependencies, or combine tightly related logic into one plugin.

## How do you unit test a plugin?
Level: Intermediate

- Use a testing framework such as **FakeXrmEasy** (or your own mocks) to fake the `IServiceProvider`, `IPluginExecutionContext`, `IOrganizationService` and `ITracingService`.
- **Arrange** an in-memory set of records and a context (message, stage, Target, images), **act** by executing the plugin, and **assert** on the records created or changed or on the exception thrown.
- Cover the important cases: create vs update, missing attributes, wrong entity, depth greater than 1, and error paths.
- Keep business logic in separate classes so it can be tested without the plugin wrapper, and run the tests in the CI pipeline.

## What are Shared Variables, and how does parent-child plugin execution work?
Level: Advanced

**Simple Answer:** SharedVariables is a property bag that passes data between plugins in the same pipeline, for example a value calculated in Pre-Operation and reused in Post-Operation. When a plugin performs an operation that triggers another pipeline, the new execution is a child: its ParentContext points to the caller. Values set in Pre-Validation are read later from context.ParentContext.SharedVariables.

**Roman Urdu mein:** *SharedVariables se aik plugin doosre plugin ko data pass karta hai. Agar plugin ke andar se doosra operation trigger ho to wo child execution hota hai, aur ParentContext se parent ki information milti hai.*

**Practical Implementation:** I also read the "tag" optional parameter: a caller can pass a tag on an SDK or Web API request and it appears in SharedVariables, so plugins can skip user-only logic for integration traffic.

**Code Example (C#):**

```csharp
// Pre-Operation
context.SharedVariables["discountTier"] = "Gold";
// Post-Operation (same pipeline)
var tier = context.SharedVariables.Contains("discountTier") ? (string)context.SharedVariables["discountTier"] : null;
// Integration flag sent by the caller as the 'tag' parameter
var fromIntegration = context.SharedVariables.Contains("tag") && (string)context.SharedVariables["tag"] == "erp-sync";
```

**Real-World Scenario:** An ERP integration created accounts that triggered a welcome-email plugin; passing tag=erp-sync on the request let the plugin skip emails for migrated customers.

**Best Practices:**

- Use clear, namespaced keys
- Prefer flags over Depth checks
- Remember the Pre-Validation ParentContext rule

**Follow-up Questions:**

- How do you pass the tag parameter from the Web API?
- What does ParentContext contain for a top-level user save?

## How do transactions work in plugins?
Level: Advanced

**Simple Answer:** Synchronous steps in Pre-Operation and Post-Operation run in the same database transaction as the main operation, so any exception rolls back all data changes, including records my plugin created. Pre-Validation of the initial operation and all asynchronous steps run outside it. External calls (HTTP, email providers) are never rolled back, so they need compensation logic.

**Roman Urdu mein:** *Sync plugin ka sara kaam aik transaction mein hota hai; exception aaye to sab wapas ho jata hai. Lekin external API call rollback nahi hoti, is liye usay async ya compensate karna parta hai.*

**Practical Implementation:** For "all or nothing" across several records inside a plugin, I rely on the pipeline transaction, not ExecuteTransactionRequest (batch requests are discouraged inside plugins). From external code, ExecuteTransactionRequest or a Web API $batch change set gives atomic multi-record writes.

**Real-World Scenario:** A plugin created an invoice and then called a payment API; when a later step failed, the invoice rolled back but the payment did not. We moved the payment call to an async step after commit, with a status column and retry.

**Best Practices:**

- Keep transactions short to reduce blocking
- Never call slow external APIs inside a synchronous transaction
- Use idempotency keys for external side effects

**Follow-up Questions:**

- Does a failed async plugin roll back the original Create?
- How would you make two Dataverse writes atomic from an Azure Function?

## What is impersonation, and which user does a plugin run as?
Level: Advanced

**Simple Answer:** By default the step runs as the calling user (context.UserId). The step's "Run in user's context" can force a specific user, and in code factory.CreateOrganizationService(null) runs as SYSTEM, while a specific GUID impersonates that user. InitiatingUserId always keeps the real person. External code impersonates with CallerId on ServiceClient.

**Roman Urdu mein:** *Plugin by default usi user ke naam par chalta hai jis ne action kiya. Zarurat ho to SYSTEM ya kisi aur user ke naam par service bana sakte hain, lekin audit ke liye InitiatingUserId hamesha asli user batata hai.*

**Code Example (C#):**

```csharp
var asCaller = factory.CreateOrganizationService(context.UserId); // respects caller security
var asSystem = factory.CreateOrganizationService(null);          // elevated: use sparingly
// External code
serviceClient.CallerId = salesUserId; // records created on behalf of a real user
```

**Real-World Scenario:** Sales reps could not read the Credit table, but the plugin had to check credit holds; a SYSTEM service just for that read solved it without giving reps the privilege.

**Best Practices:**

- Use elevated services only for the specific call that needs them
- Log when you elevate
- Prefer least-privilege service accounts over SYSTEM in integrations

**Follow-up Questions:**

- Does impersonation change the createdby value?
- What privilege does a user need to impersonate others?

## How do you make plugins fast and why must they be stateless?
Level: Advanced

**Simple Answer:** Performance: right message and table, filtering attributes, no ColumnSet(true), images instead of Retrieve, minimal writes, heavy work async or in Azure, short HTTP timeouts, and no ExecuteMultiple inside plugins. Stateless: the platform caches one plugin instance and may run it on many threads at once, so any per-request data in class fields can leak between users.

**Roman Urdu mein:** *Plugin tez banane ke liye kam queries, sirf zaroori columns, aur heavy kaam async mein. Plugin class mein request ka data field mein store na karein, warna aik user ka data doosre user ke execution mein ja sakta hai.*

**Code Example (C#):**

```csharp
public class BadPlugin : IPlugin
{
    private Entity _target; // WRONG: shared across threads
    public void Execute(IServiceProvider sp) { /* ... */ }
}
public class GoodPlugin : IPlugin
{
    public void Execute(IServiceProvider sp)
    {
        var context = (IPluginExecutionContext)sp.GetService(typeof(IPluginExecutionContext));
        var target = (Entity)context.InputParameters["Target"]; // local variable: safe
    }
}
```

**Real-World Scenario:** Under load, an order plugin occasionally wrote one customer's discount on another customer's order. The cause was a class-level field; making the plugin stateless fixed it.

**Best Practices:**

- Measure with trace timings before optimizing
- Run Solution Checker for known anti-patterns
- Keep static members immutable

**Follow-up Questions:**

- Is a static HttpClient safe in a plugin?
- What is the timeout for a plugin execution?

## How do you write a plugin for a Many-to-Many relationship?
Level: Advanced

**Simple Answer:** N:N links fire Associate and Disassociate, not Create. I register the step on Associate without a primary entity, because the message fires for every relationship, then check the relationship name and exit early if it isn't mine.

Target is an EntityReference and "RelatedEntities" is an EntityReferenceCollection. Example: when a Contact is linked to a Training Course through a custom N:N, I update the course's enrolment count.

**Roman Urdu mein:** *N:N par Create nahi, Associate message chalta hai, is liye relationship ka naam check karna zaroori hai.*

**Code Example (csharp):**

```
if (context.MessageName != "Associate") return;
var relationship = (Relationship)context.InputParameters["Relationship"];
if (relationship.SchemaName != "new_contact_trainingcourse") return;
var target = (EntityReference)context.InputParameters["Target"];
var related = (EntityReferenceCollection)context.InputParameters["RelatedEntities"];
```

**Follow-up Questions:**

- *Why doesn't adding a contact to a marketing list fire Associate?*
- *How do you handle Disassociate?*

## How do you debug and trace plugins in Dataverse online?
Level: Advanced

- **ITracingService** — write trace messages and read them in the **Plug-in Trace Log**. Turn logging on in System Settings → Customization → "Enable logging to plug-in trace log" (Exception or All).
- **Plugin Profiler** — in the Plugin Registration Tool, profile the step, reproduce the issue, then **replay** it in Visual Studio with breakpoints.
- **Unit tests** — test logic with a fake context (for example FakeXrmEasy) without deploying.
- Throw clear `InvalidPluginExecutionException` messages for business errors so users know what to fix.

## What is a Custom API and when would you use it?
Level: Advanced

A Custom API lets you define **your own Dataverse message** with typed request parameters and response properties, implemented by a plugin on the MainOperation stage.

- Callable from the Web API, JavaScript (`Xrm.WebApi.online.execute`), Power Automate (Perform a bound/unbound action), Power Apps and other plugins.
- Can be **bound** to a table or unbound, and a **function** (GET) or an **action** (POST).
- Can be marked private and protected by a privilege.
- It replaces custom process actions as the recommended way to expose server-side logic.

Example: `new_CalculateDiscount` takes an opportunity ID and returns a discount — the logic stays on the server and is reused everywhere.

## How do you call a Custom API (or a custom action) from a plugin?
Level: Advanced

Build an `OrganizationRequest` with the API's unique name and parameters, then call `Execute`:

```csharp
var request = new OrganizationRequest("new_CalculateDiscount")
{
    ["OpportunityId"] = new EntityReference("opportunity", opportunityId),
    ["Region"] = "EMEA"
};
var response = service.Execute(request);
var discount = (decimal)response["Discount"];
```

- Early-bound request classes (generated with the Power Platform CLI) give compile-time checking.
- The Custom API runs in the **same transaction** when called synchronously, so its exception can roll back the caller.
- Watch **depth** and performance — chained calls add up quickly.

## Scenario: The client wants a real-time "Total Open Pipeline" on each Account. How would you build it?
Level: Scenario

**Simple Answer:** A rollup column is not real-time, so I use a plugin registered in Post-Operation on opportunity Create, Update (filtered to estimated value, status and the account lookup), Delete, and Win/Lose. A Pre-Image gives the old account so a moved opportunity updates both accounts. I recalculate with a FetchXML aggregate instead of adding or subtracting, which stays correct when two users save at the same time.

**Roman Urdu mein:** *Rollup real-time nahi hota, is liye plugin har event par account ka total dobara calculate karta hai. Plus/minus ke bajaye poora sum dobara nikalte hain taa ke concurrency mein bhi total sahi rahe.*

**Code Example (FetchXML):**

```xml
<fetch aggregate="true">
  <entity name="opportunity">
    <attribute name="estimatedvalue" alias="total" aggregate="sum" />
    <filter>
      <condition attribute="parentaccountid" operator="eq" value="{ACCOUNT-ID}" />
      <condition attribute="statecode" operator="eq" value="0" />
    </filter>
  </entity>
</fetch>
```

**Real-World Scenario:** Sales leadership wanted pipeline visible on account forms and views instantly; the plugin updated the account only when the total changed, so audit history stayed clean.

**Best Practices:**

- Recalculate rather than increment
- Update only when the value changes
- Consider async if volume is very high and near real-time is acceptable

**Follow-up Questions:**

- Why might you choose async here?
- How would you backfill totals for existing accounts?

## Scenario: When an Opportunity is closed as Won, create a Project with its products. How would you design it?
Level: Scenario

Closing an opportunity as Won doesn't go through a normal Update; it uses the Win message. So I register a Post-Operation plugin on Win for opportunity. The InputParameters contain “OpportunityClose,” and from it I get the opportunity ID.

Then I retrieve the opportunity and its products with a QueryExpression, and create the Project and its lines. If users need the project immediately, I make it synchronous. Since it's in the same transaction, a failure rolls back the win, so nothing is half-created.

If volume is high and users can wait, I make it async and monitor System Jobs. I also handle edge cases: an opportunity can be reopened and won again, so I check whether a Project already exists first. Settings like the default project template go into an environment variable, not hard-coded values.
