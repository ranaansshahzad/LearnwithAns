# C# & .NET for Dynamics 365

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## Explain the four OOP pillars with a Dynamics 365 example.
Level: Basic

**Simple Answer:** Encapsulation hides details behind a class interface, abstraction exposes only what matters, inheritance reuses a base class, and polymorphism lets the same call run different implementations. A PluginBase class shows all four: it implements IPlugin, hides plumbing (context, services, tracing, error handling), and each plugin inherits it and overrides one method.

**Roman Urdu mein:** *PluginBase sab common kaam karta hai (context, service, tracing). Har plugin is se inherit karta hai aur apna logic override karta hai. Platform sirf Execute call karta hai, lekin har plugin ka apna logic chalta hai; yahi polymorphism hai.*

**Code Example (C#):**

```csharp
public abstract class PluginBase : IPlugin
{
    public void Execute(IServiceProvider sp)
    {
        var ctx = new LocalContext(sp);                    // encapsulation
        try { ExecutePlugin(ctx); }                        // polymorphism
        catch (InvalidPluginExecutionException) { throw; }
        catch (Exception ex) { ctx.Trace(ex.ToString()); throw new InvalidPluginExecutionException("Unexpected error.", ex); }
    }
    protected abstract void ExecutePlugin(LocalContext ctx); // abstraction
}
public class AccountPreCreate : PluginBase                  // inheritance
{
    protected override void ExecutePlugin(LocalContext ctx) { /* only business logic */ }
}
```

**Real-World Scenario:** Thirty plugins each had their own error handling; a PluginBase cut 600 duplicate lines and made every plugin log the same way.

**Best Practices:**

- Keep the base class small and stable
- Put business logic in testable service classes
- Avoid deep inheritance chains

**Follow-up Questions:**

- Is IPlugin an example of abstraction or polymorphism?
- How do you unit test a class that inherits PluginBase?

## What are Entity, EntityReference, OptionSetValue, Money and EntityCollection?
Level: Basic

**Simple Answer:** Entity is a record (logical name, Id and attributes). EntityReference points to a record (logical name and Id), used for lookups. OptionSetValue holds a choice value, OptionSetValueCollection holds multi-select choices, Money wraps currency values, and EntityCollection holds query results.

**Roman Urdu mein:** *Entity poora record hai, EntityReference sirf record ka pointer (lookup), OptionSetValue choice ki value, Money currency, aur EntityCollection query ka result.*

**Code Example (C#):**

```csharp
var contact = new Entity("contact")
{
    ["lastname"] = "Khan",
    ["parentcustomerid"] = new EntityReference("account", accountId),
    ["preferredcontactmethodcode"] = new OptionSetValue(2),
    ["new_creditlimit"] = new Money(50000m)
};
Guid id = service.Create(contact);
EntityCollection rows = service.RetrieveMultiple(new QueryExpression("contact") { ColumnSet = new ColumnSet("fullname") });
```

**Real-World Scenario:** A migration failed with "invalid cast" because code passed an int to a choice column; wrapping it in OptionSetValue fixed it.

**Best Practices:**

- Use GetAttributeValue&lt;T&gt; to avoid null exceptions
- Use constants or early-bound names for logical names
- Remember Money for currency columns

**Follow-up Questions:**

- How do you set a lookup to null?
- How do you read a formatted choice label in C#?

## What is the difference between an interface and an abstract class?
Level: Intermediate

**Simple Answer:** An interface is a contract with no state; a class can implement many. An abstract class can hold fields, constructors and implemented methods, but a class inherits only one. In plugins (.NET Framework 4.6.2, C# 7.3), interfaces have no default implementations, so shared code goes in abstract classes.

**Roman Urdu mein:** *Interface sirf contract hai ke kya karna hai; abstract class mein shared code bhi ho sakta hai. Testing ke liye interfaces bohat kaam aate hain kyun ke fake implementation de sakte hain.*

**Practical Implementation:** I define IPricingService and IAccountRepository interfaces; the plugin uses real implementations and unit tests use fakes, so logic is tested without Dataverse.

**Real-World Scenario:** A pricing rule changed every quarter; isolating it behind IPricingService let us test new rules in minutes with fakes.

**Best Practices:**

- Program to interfaces for testability
- Use abstract classes for shared plumbing
- Keep interfaces small (interface segregation)

**Follow-up Questions:**

- What changed with default interface methods in C# 8?
- When would you prefer composition over inheritance?

## How do you use collections, generics, LINQ and lambda expressions in CRM code?
Level: Intermediate

**Simple Answer:** Generics give type safety, like GetAttributeValue&lt;Money&gt;, List&lt;Entity&gt; or Dictionary&lt;Guid, Entity&gt;. LINQ with lambdas filters, groups and projects collections in memory: Where, Select, GroupBy, Any, ToDictionary. In plugins I filter on the server with QueryExpression first and use LINQ only on the small result set.

**Roman Urdu mein:** *Generics se type safety milti hai aur LINQ se collections ko filter, group aur map karna asaan hota hai. Lekin pehle server par filter karein, bara data memory mein la kar filter karna galat hai.*

**Code Example (C#):**

```csharp
var contacts = service.RetrieveMultiple(query).Entities;
var byAccount = contacts
    .Where(c => c.GetAttributeValue<EntityReference>("parentcustomerid") != null)
    .GroupBy(c => c.GetAttributeValue<EntityReference>("parentcustomerid").Id)
    .ToDictionary(g => g.Key, g => g.Count());
bool anyVip = contacts.Any(c => c.GetAttributeValue<bool>("new_isvip"));
```

**Real-World Scenario:** A plugin loaded 20,000 contacts and filtered them with LINQ; moving the filter into QueryExpression reduced execution from 40 seconds to under one.

**Best Practices:**

- Filter on the server, shape in memory
- Use ToDictionary for repeated lookups
- **Watch deferred execution:** enumerate once

**Follow-up Questions:**

- What is deferred execution in LINQ?
- How would you find duplicate emails in a list with LINQ?

## What are your exception handling best practices in C#?
Level: Intermediate

**Simple Answer:** Catch specific exceptions first, add context, and rethrow with throw; (not throw ex;) to keep the stack trace. Use finally or using for cleanup. Separate transient errors (timeouts, 429, 503) that deserve retry from permanent errors (bad data) that need logging and human action. Custom exception types make intent clear.

**Roman Urdu mein:** *Specific exception pehle pakrein, stack trace bachane ke liye throw; use karein. Temporary errors par retry aur permanent errors par log aur alert; har error ko aik jaisa treat karna galat hai.*

**Code Example (C#):**

```csharp
try { await SendToErpAsync(order); }
catch (HttpRequestException ex) when (IsTransient(ex)) { throw new TransientIntegrationException("ERP temporarily unavailable", ex); }
catch (ValidationException ex) { logger.LogWarning(ex, "Order {Id} rejected", order.Id); await MarkFailedAsync(order, ex.Message); }
finally { activity?.Dispose(); }
```

**Real-World Scenario:** An integration retried invalid orders forever, flooding the ERP; splitting transient and permanent exceptions sent bad orders to a review queue instead.

**Best Practices:**

- Never catch and ignore
- Log with correlation IDs
- Use exception filters (when) for clarity

**Follow-up Questions:**

- Why is throw ex; harmful?
- How do you surface plugin exceptions to users?

## Early-bound vs late-bound: which do you prefer and why?
Level: Intermediate

**Simple Answer:** Late-bound uses Entity with string names: flexible and needs no generation, but typos fail only at runtime. Early-bound uses generated classes (pac modelbuilder build, which replaced CrmSvcUtil): IntelliSense, compile-time checks and enums for choices, but needs regeneration when the schema changes. I prefer early-bound for large projects and late-bound for generic utilities.

**Roman Urdu mein:** *Late-bound mein strings use hoti hain, galti runtime par pata chalti hai. Early-bound mein generated classes hoti hain, galti compile time par pakri jati hai. Bare project mein early-bound behtar hai.*

**Code Example (C#):**

```csharp
// Late-bound
var acc = new Entity("account") { ["name"] = "Contoso", ["revenue"] = new Money(1000000m) };
// Early-bound (generated)
var acc2 = new Account { Name = "Contoso", Revenue = new Money(1000000m), IndustryCode = account_industrycode.Consulting };
service.Create(acc2);
```

**Real-World Scenario:** A renamed column broke three late-bound plugins in UAT; after moving to early-bound, the build failed immediately on the next rename, before deployment.

**Best Practices:**

- Generate only the tables you use
- Regenerate in the pipeline when metadata changes
- Exclude generated code from code analysis

**Follow-up Questions:**

- How do you enable proxy types in a console app?
- What tool generates early-bound classes today?

## QueryExpression vs FetchXML vs LINQ, and how do you page past 5,000 records?
Level: Intermediate

**Simple Answer:** QueryExpression is best for dynamic queries in C#; FetchXML for aggregates and for reuse in JavaScript, Web API, SSRS and views; LINQ (OrganizationServiceContext) for simple readable queries. RetrieveMultiple returns up to 5,000 rows per page, so I loop with PageInfo and the paging cookie (FetchXML uses page and paging-cookie attributes; the Web API uses odata.maxpagesize and @odata.nextLink).

**Roman Urdu mein:** *Dynamic query ke liye QueryExpression, aggregate aur reuse ke liye FetchXML. Aik page mein 5,000 records aate hain, is liye paging cookie ke saath loop chalate hain.*

**Code Example (C#):**

```csharp
var query = new QueryExpression("contact") { ColumnSet = new ColumnSet("fullname", "emailaddress1"), PageInfo = new PagingInfo { Count = 5000, PageNumber = 1 } };
query.Criteria.AddCondition("statecode", ConditionOperator.Equal, 0);
EntityCollection page;
do
{
    page = service.RetrieveMultiple(query);
    Process(page.Entities);
    query.PageInfo.PageNumber++;
    query.PageInfo.PagingCookie = page.PagingCookie;
} while (page.MoreRecords);
```

**Real-World Scenario:** A report export silently stopped at 5,000 contacts; adding paging returned all 48,000.

**Best Practices:**

- Never ColumnSet(true)
- Filter on indexed columns
- Use aggregate queries when you only need counts or sums

**Follow-up Questions:**

- What is the aggregate record limit in FetchXML?
- How do you build FetchXML quickly?

## How does async/await work in .NET, and why are plugins synchronous?
Level: Advanced

**Simple Answer:** async/await frees threads while waiting for I/O, which matters in Azure Functions and web APIs handling many requests. The plugin Execute method is synchronous, so I keep plugin code synchronous; when a library offers only async HTTP methods, I wait with GetAwaiter().GetResult() and a short timeout. Real async work belongs in Functions.

**Roman Urdu mein:** *Async/await I/O ke dauran thread free karta hai, Functions mein bohat useful hai. Plugin ka Execute synchronous hai, is liye plugin mein heavy async kaam nahi; woh Azure Function mein karte hain.*

**Code Example (C#):**

```csharp
// Azure Function (truly async)
[Function("SyncOrder")]
public async Task Run([ServiceBusTrigger("orders", Connection = "SB")] string msg)
{
    var order = JsonSerializer.Deserialize<OrderMessage>(msg);
    await _erp.SendAsync(order);                       // non-blocking
    await _dataverse.UpdateAsync(BuildStatus(order));
}
```

**Real-World Scenario:** A plugin called three slow APIs and timed out at two minutes; moving the calls to a Service Bus-triggered Function made the save instant and the calls reliable.

**Best Practices:**

- Never use async void
- Pass CancellationToken in Functions
- Keep plugins free of long waits

**Follow-up Questions:**

- What is a deadlock risk with .Result in UI apps?
- Does Dataverse ServiceClient support async methods?

## What are the main IOrganizationService operations, and how do you do bulk work?
Level: Advanced

**Simple Answer:** Create, Retrieve, RetrieveMultiple, Update, Delete, Associate, Disassociate and Execute for any other message. For bulk: CreateMultiple, UpdateMultiple and UpsertMultiple (best throughput for one table), ExecuteMultipleRequest (up to 1,000 requests per call, ContinueOnError) and ExecuteTransactionRequest for atomic sets. External code uses ServiceClient (Microsoft.PowerPlatform.Dataverse.Client); CrmServiceClient is legacy.

**Roman Urdu mein:** *Bulk kaam ke liye CreateMultiple/UpdateMultiple sab se tez hain. Sab ya kuch nahi chahiye ho to ExecuteTransaction. Bahar ke code mein ServiceClient use karein, CrmServiceClient purana hai.*

**Code Example (C#):**

```csharp
var targets = new EntityCollection { EntityName = "account" };
foreach (var row in rows)
    targets.Entities.Add(new Entity("account", row.Id) { ["new_region"] = row.Region });
service.Execute(new UpdateMultipleRequest { Targets = targets });   // one call, many rows
```

```csharp
using var client = new ServiceClient($"AuthType=ClientSecret;Url={url};ClientId={id};ClientSecret={secret}");
```

**Real-World Scenario:** A nightly update of 200,000 records took six hours with single updates; UpdateMultiple with parallel batches finished in under an hour within service protection limits.

**Best Practices:**

- Batch sizes of 100 to 1,000 depending on payload
- Respect Retry-After on throttling
- Avoid batch requests inside plugins

**Follow-up Questions:**

- Do plugins fire for UpdateMultiple?
- What is the difference between ExecuteMultiple and ExecuteTransaction?

## How do you manage dependencies in plugins and Azure code?
Level: Advanced

**Simple Answer:** In plugins, extra libraries go into a plugin package (NuGet-based dependent assemblies); ILMerge is legacy and unsupported. In Azure Functions and console tools, I use NuGet with pinned versions, dependency injection in Program.cs, and Azure Key Vault plus app settings for configuration. Fewer dependencies in plugins means faster loading and fewer conflicts.

**Roman Urdu mein:** *Plugin mein extra DLL ke liye plugin package use karein, ILMerge mat karein. Functions mein NuGet, dependency injection aur Key Vault se configuration aati hai.*

**Code Example (C#):**

```csharp
// Azure Functions isolated worker: Program.cs
var host = new HostBuilder()
    .ConfigureFunctionsWorkerDefaults()
    .ConfigureServices(s =>
    {
        var credential = new DefaultAzureCredential();          // managed identity in Azure
        s.AddSingleton(sp => new ServiceClient(
            new Uri(Environment.GetEnvironmentVariable("DataverseUrl")),
            async resource => (await credential.GetTokenAsync(new TokenRequestContext(
                new[] { $"{new Uri(resource).GetLeftPart(UriPartial.Authority)}/.default" }))).Token));
        s.AddScoped<IOrderService, OrderService>();
    }).Build();
host.Run();
```

**Real-World Scenario:** Two plugins shipped different Newtonsoft versions merged with ILMerge and broke each other; a single plugin package with one pinned version fixed it.

**Best Practices:**

- Keep plugin dependencies minimal
- Pin package versions
- Scan dependencies for vulnerabilities in the pipeline

**Follow-up Questions:**

- What is the size limit concern for plugin assemblies?
- How does dependency injection help testing?

## Explain SOLID principles with Dynamics 365 examples.
Level: Advanced

**Simple Answer:** Single responsibility: one plugin, one job. Open/closed: add new pricing rules as new strategy classes without editing old ones. Liskov: any IPricingService implementation works in the plugin. Interface segregation: small interfaces like IAccountReader instead of one huge repository. Dependency inversion: business logic depends on interfaces, and the plugin wires real implementations.

**Roman Urdu mein:** *SOLID ka matlab hai har class ka aik kaam, nayi rules naye classes se, aur logic interfaces par depend kare. Is se code test karna aur badalna asaan hota hai.*

**Code Example (C#):**

```csharp
public interface IDiscountRule { bool AppliesTo(Entity quote); decimal Discount(Entity quote); }
public class VolumeDiscount : IDiscountRule { /* ... */ }
public class LoyaltyDiscount : IDiscountRule { /* ... */ }
public class DiscountService
{
    private readonly IEnumerable<IDiscountRule> _rules;
    public DiscountService(IEnumerable<IDiscountRule> rules) => _rules = rules;
    public decimal Calculate(Entity q) => _rules.Where(r => r.AppliesTo(q)).Select(r => r.Discount(q)).DefaultIfEmpty(0).Max();
}
```

**Real-World Scenario:** Marketing added a new discount every quarter; with the strategy pattern, each new rule was one new class and one unit test, with zero changes to tested code.

**Best Practices:**

- Do not over-engineer small plugins
- Keep logic out of Execute
- Let code reviews enforce the principles

**Follow-up Questions:**

- Which SOLID principle does PluginBase follow?
- How do you apply dependency inversion without a DI container in plugins?
