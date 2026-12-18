# Dataverse & Security Model

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## What kinds of tables and columns does Dataverse have?
Level: Basic

**Simple Answer:** Standard tables, activity tables (email, task, phone call; shown on the timeline), virtual tables (external data, not copied) and elastic tables (very high volume, Azure Cosmos DB-based). Ownership is user/team or organization and cannot change later. Columns include text, numbers, currency, choice and choices, lookup and customer, date with behavior (user local, date only, time-zone independent), file, image, autonumber, calculated, rollup and formula.

**In simple words:** Dataverse has standard, activity, virtual and elastic tables. A table's ownership can't be changed later, so decide carefully at the start. If the date behavior is wrong, dates show one day earlier or later.
**Practical Implementation:** I document every table in a data dictionary (Metadata Document Generator) with owner, purpose, ownership type and retention.

**Real-World Scenario:** A "date of birth" stored as user local showed the wrong day for users in other time zones; changing to date-only behavior fixed it.

**Best Practices:**

- Decide ownership up front
- Use date-only for birthdays and contract dates
- Use a publisher prefix on every custom item

**Follow-up Questions:**

- When would you use an elastic table?
- What is the maximum length of a text column?

## Explain 1:N, N:1 and N:N relationships and cascade behavior.
Level: Basic

**Simple Answer:** One-to-many and many-to-one are the same relationship seen from each side; the "many" table holds the lookup. Native N:N uses a hidden intersect table with only two IDs; a manual N:N uses a custom table with two lookups when the link needs its own data. Cascade options: Parental, Referential, Referential Restrict Delete and Configurable (per action: assign, share, unshare, reparent, delete, merge).

**In simple words:** 1:N and N:1 are the same relationship seen from both sides. If an N:N relationship needs extra data, we create a custom intersect table. Cascade rules define what an action on the parent does to its children.
**Practical Implementation:** A table can be the child in only one parental relationship. I use Restrict Delete for master data like products that must not disappear when referenced.

**Real-World Scenario:** Deleting an account deleted all its invoices because of a parental relationship; switching to Restrict Delete protected financial history.

**Best Practices:**

- Choose cascade per business rule
- Prefer manual N:N when the link has attributes
- Document relationships in the data model

**Follow-up Questions:**

- How do you associate two records in an N:N via Web API?
- What does Remove Link do on delete?

## What are the default security roles in Dynamics 365?
Level: Basic

Common out-of-the-box roles include:

- **System Administrator** — full access to everything, including customization.
- **System Customizer** — can customize the system and sees records created by the role; used for makers and developers.
- **Environment Maker** — can create apps, flows and other resources in the environment.
- **Basic User** — core access for everyday users of the apps.
- App-specific roles such as **Salesperson**, **Sales Manager** and **Customer Service Representative**.

Best practice: don't edit the default roles — **copy** them and adjust the copy, so updates from Microsoft don't overwrite your changes.

## What are lookup, customer and polymorphic lookups, and choices vs global choices?
Level: Intermediate

**Simple Answer:** A lookup references one table; a customer lookup references account or contact; regarding and some custom polymorphic lookups reference many tables. In code you need both the GUID and the table name. Local choices belong to one column; global choices are shared across columns and tables, so one change updates all.

**In simple words:** A lookup points to one table, a customer lookup points to an account or a contact, and a polymorphic lookup points to several tables. A global choice is defined once and used in many columns.
**Code Example (JSON):**

```json
{
  "customerid_account@odata.bind": "/accounts(5f0c7c3e-1b2a-4c3d-9e8f-123456789abc)",
  "new_region": 100000001
}
```

**Real-World Scenario:** Three tables each had their own "Region" choice with different values, breaking reports; one global choice fixed reporting.

**Best Practices:**

- Use global choices for shared values
- Never reuse choice numbers for new meanings
- Use choice values, not labels, in code

**Follow-up Questions:**

- Can you create a custom polymorphic lookup?
- How do you add a value to a global choice safely?

## What are alternate keys and how do you use upsert?
Level: Intermediate

**Simple Answer:** An alternate key is a unique key on one or more non-GUID columns, like an ERP customer number. Dataverse creates a unique index, blocking duplicates at the database level, and integrations can address records by key. Upsert creates or updates based on the key, which makes retries safe.

**In simple words:** An alternate key lets you identify a record by a business number instead of a GUID, and it blocks duplicates at the database level. Upsert updates the record if it exists, otherwise it creates it.
**Code Example (HTTP):**

```http
PATCH [org]/api/data/v9.2/accounts(accountnumber='ERP-10045')
Content-Type: application/json
{ "name": "Contoso Ltd", "creditlimit": 50000 }
// If-Match: *      -> update only (prevent create)
// If-None-Match: * -> create only (prevent update)
```

**Real-World Scenario:** An ERP sync created duplicate accounts on every retry; an alternate key on accountnumber plus upsert made it idempotent.

**Best Practices:**

- Clean duplicates before creating the key
- Keep keys small
- Monitor the key's index status (Pending, Active, Failed)

**Follow-up Questions:**

- Which column types can be in an alternate key?
- How do you use an alternate key in a lookup binding?

## Calculated vs rollup vs formula columns: what is the difference?
Level: Intermediate

**Simple Answer:** Calculated columns compute on read from the same or parent record. Rollup columns aggregate child records, recalculated by a background job (hourly by default) or on demand, so they are not real-time. Formula columns use Power Fx, calculate in real time and are Microsoft's modern direction. Changes in calculated or formula values do not fire Update events.

**In simple words:** A calculated column is calculated when the record is read, a rollup totals child records through a background job, and a formula column uses Power Fx in real time. Changes to their values don't trigger plugins or flows.
**Practical Implementation:** For real-time child totals I use a plugin (see Q15); for simple derived fields, formula columns.

**Real-World Scenario:** A dashboard used a rollup "Open cases" count that lagged an hour behind; the business accepted it once we explained, saving a plugin.

**Best Practices:**

- Prefer formula columns for simple logic
- Explain rollup timing to users
- Avoid chains of calculated columns

**Follow-up Questions:**

- How do you force a rollup recalculation?
- Can you filter a view by a calculated column?

## How does duplicate detection work, and what are its limits?
Level: Intermediate

**Simple Answer:** Duplicate detection rules (published, up to five per table) warn users in the UI, can run during imports, and scheduled jobs find existing duplicates. Users can ignore warnings, and API calls skip checks unless the caller sets SuppressDuplicateDetection to false. For real prevention, use alternate keys or plugin validation.

**In simple words:** Duplicate detection rules only show a warning: the user can ignore it and API calls skip it. To truly block duplicates, use an alternate key or a plugin.
**Code Example (HTTP):**

```http
POST [org]/api/data/v9.2/contacts
MSCRM.SuppressDuplicateDetection: false
Content-Type: application/json
{ "firstname": "Ali", "lastname": "Raza", "emailaddress1": "ali.raza@contoso.com" }
```

**Real-World Scenario:** Marketing imports created thousands of duplicate contacts; enabling detection on import plus a weekly duplicate job and merges cleaned the data.

**Best Practices:**

- Normalize data (lowercase email, formatted phone) before matching
- Combine rules with keys
- Schedule regular duplicate jobs

**Follow-up Questions:**

- How does Merge handle child records?
- Why is a plugin check not enough under concurrency?

## How do you configure auditing?
Level: Intermediate

**Simple Answer:** Enable auditing for the environment, then per table and per column, and set a retention period. Users see the Audit History tab; admins see audit summaries; code can read audit data, for example with RetrieveRecordChangeHistory. Audit data uses log storage, so audit only what the business needs.

**In simple words:** Auditing is turned on at three levels: environment, table and column. Don't audit everything, because the logs fill up storage; always set a retention policy.
**Practical Implementation:** I agree audited columns with compliance, enable access logging only where required, and add Microsoft Purview activity logging for user activity across the platform (see Q135).

**Real-World Scenario:** An integration updated 2 million rows nightly with full auditing and filled log capacity; auditing only the business-relevant columns fixed it.

**Best Practices:**

- Audit only needed columns
- Set retention
- Review audit volume monthly

**Follow-up Questions:**

- How do you delete old audit logs?
- Does auditing capture read access?

## Explain the Dataverse security model, ownership and access.
Level: Intermediate

**Simple Answer:** Business units structure data separation. Security roles grant privileges at user, BU, parent-child BU or organization level. Users get roles directly or through owner teams, Entra ID group teams and access teams. Access can also come from sharing, hierarchy security and field security. Modernized business units let a record's owning BU differ from its owner's BU, which helps matrix organizations.

**In simple words:** Business units separate data, roles grant privileges, and users can get roles through teams. Sharing, hierarchy security and field security are extra layers. For access issues, "Check access" shows where a user's access comes from.
**Practical Implementation:** I design security with a matrix of roles vs business units, use Entra group teams so IT manages membership, and avoid mass sharing because it bloats the PrincipalObjectAccess table.

**Real-World Scenario:** A salesperson saw other regions' accounts through an org-level read inherited from a team role; Check access found it in a minute.

**Best Practices:**

- Teams over individual role assignments
- Avoid mass sharing
- Test with real user personas

**Follow-up Questions:**

- What is the PrincipalObjectAccess table?
- How do access team templates work?

## How do you use the Dataverse Web API?
Level: Intermediate

**Simple Answer:** It is a RESTful OData v4 endpoint (/api/data/v9.2/). GET with $select, $filter, $expand, $orderby and $top reads data; POST creates; PATCH updates or upserts; DELETE deletes. It supports FetchXML queries, functions, actions and Custom APIs. Useful headers: Prefer return=representation, odata.include-annotations, odata.maxpagesize and If-Match for concurrency.

**In simple words:** The Web API is a REST endpoint that lets any language talk to Dataverse. $select and $filter fetch only the data you need, and If-Match gives you concurrency control.
**Code Example (HTTP):**

```http
GET [org]/api/data/v9.2/accounts?$select=name,revenue&$filter=statecode eq 0 and revenue gt 1000000&$expand=primarycontactid($select=fullname)&$top=50
Authorization: Bearer <token>
Prefer: odata.include-annotations="OData.Community.Display.V1.FormattedValue"
```

**Real-World Scenario:** A Python service needed CRM data; the Web API with client credentials gave it access without any .NET dependency.

**Best Practices:**

- Always $select
- Page with nextLink
- Use the SDK in .NET and the Web API elsewhere

**Follow-up Questions:**

- How do you run FetchXML through the Web API?
- How do you call an unbound action?

## Choices, global choices or a lookup table: how do you choose?
Level: Intermediate

**Simple Answer:** A choice suits a small, stable set used by one table; a global choice shares the same values across tables, like a region list used everywhere. Values are integers, so integrations map numbers, not labels.

A lookup table wins when values need extra attributes, ownership, security, or business users adding values without a deployment, like product categories with a manager and a commission rate.

**In simple words:** Use a choice for a small, fixed list; use a lookup table when you need extra data or admins need to edit the list.
**Follow-up Questions:**

- *What happens to existing data when you delete a choice value?*
- *How do you translate choice labels?*

## How do you protect data integrity and use transactions?
Level: Advanced

**Simple Answer:** Integrity comes from required columns, alternate keys, relationships with restrict delete, plugins for complex rules and optimistic concurrency (If-Match with the ETag) so one user doesn't overwrite another's change. For atomic multi-record writes, use a Web API $batch change set or ExecuteTransactionRequest; synchronous plugins already share the pipeline transaction.

**In simple words:** To keep data correct, use keys, required fields, plugins and concurrency control. If several records must be saved together, use a $batch changeset or ExecuteTransaction so either all of them save or none do.
**Code Example (C#):**

```csharp
var tx = new ExecuteTransactionRequest { Requests = new OrganizationRequestCollection(), ReturnResponses = true };
tx.Requests.Add(new CreateRequest { Target = order });
tx.Requests.Add(new UpdateRequest { Target = quoteClosed, ConcurrencyBehavior = ConcurrencyBehavior.IfRowVersionMatches });
service.Execute(tx); // all or nothing
```

**Real-World Scenario:** Two agents edited the same case and one overwrote the other's resolution; If-Match checks returned a conflict and the second agent reloaded instead.

**Best Practices:**

- Use row version checks for critical updates
- Keep transactions small
- Validate on the server

**Follow-up Questions:**

- What does HTTP 412 mean in the Web API?
- How large can an ExecuteTransaction be?

## How do you handle large data volumes and optimize Dataverse performance?
Level: Advanced

**Simple Answer:** Query with selective, indexed filters and $select; avoid leading-wildcard searches and unfiltered views; use bulk messages (CreateMultiple, UpdateMultiple) and parallel batches within service protection limits (about 6,000 requests and 20 minutes of execution per user per five minutes, plus a concurrency limit). Move analytics to Synapse Link or Fabric, use the TDS endpoint for read-only SQL, elastic tables for huge logs, and retention or bulk delete for old data.

**In simple words:** With large data: filter on the server, select only the columns you need, and use bulk operations and parallel batches. For reporting, use Synapse Link or Fabric Link, and archive or bulk-delete old data.
**Code Example (SQL):**

```sql
-- Read-only TDS endpoint (enable in environment settings)
SELECT TOP 100 name, revenue, createdon
FROM account
WHERE statecode = 0 AND revenue > 1000000
ORDER BY revenue DESC;
```

**Real-World Scenario:** A view on 12 million activities timed out; adding a date filter on an indexed column and moving analytics to Fabric fixed both the view and the reports.

**Best Practices:**

- Design for volume early
- Archive what users don't need
- Monitor API usage and storage in the admin center

**Follow-up Questions:**

- What happens when you hit service protection limits?
- When would you use an elastic table?

## Can you query Dataverse with SQL?
Level: Advanced

Yes, read-only, through the TDS (SQL) endpoint once it's enabled for the environment. I connect with SQL Server Management Studio or Power BI using a subset of T-SQL, and security roles still apply.

There are no writes through SQL, and plugins can't use it. For heavy analytics I replicate data with Synapse Link or Fabric instead of loading the live database.

## Scenario: how would you design security for a company with regional sales teams?
Level: Advanced

One practical design:

- Create a **business unit per region** under the root business unit.
- Salespeople get a role with **Business Unit** read on accounts and opportunities and **User** level write; regional managers get Business Unit write.
- Head office and leadership get **Organization** level read.
- Use **owner teams** per region for shared records and **access teams** for cross-region deals.
- Protect commission or pricing data with **column security**.
- If people must work across regions, use **record ownership across business units** instead of moving users between business units.

Before go-live, test with real user accounts in every role.
