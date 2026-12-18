# SSRS & SSIS

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## How do you build SSRS reports for Dynamics 365, and what about SQL-based reports?
Level: Basic

**Simple Answer:** Dynamics 365 online allows only FetchXML-based reports, built in Visual Studio with the Report Authoring Extension and uploaded to Reports. On-premises allows SQL reports against filtered views (FilteredAccount), which apply user security; querying base tables bypasses security and is unsupported. For new reporting, Power BI and paginated reports are the modern choice.

**In simple words:** Online, only FetchXML reports run. On-premises, SQL reports are built on filtered views so security applies. For new reports, Power BI is the better choice.
**Code Example (FetchXML):**

```xml
<fetch>
  <entity name="opportunity" enableprefiltering="1" prefilterparametername="CRM_FilteredOpportunity">
    <attribute name="name" /><attribute name="estimatedvalue" /><attribute name="estimatedclosedate" />
    <filter><condition attribute="statecode" operator="eq" value="0" /></filter>
  </entity>
</fetch>
```

**Real-World Scenario:** Quote PDFs stayed in SSRS for their precise layout, while pipeline analytics moved to Power BI.

**Best Practices:**

- Build FetchXML first in FetchXML Builder
- Use pre-filtering for context reports
- Plan migration of legacy reports to Power BI

**Follow-up Questions:**

- What is CRMAF\_ in SQL reports?
- Why are filtered views slower than base tables?

## How do you use parameters, subreports and report deployment?
Level: Intermediate

**Simple Answer:** Parameters filter data with defaults and available values, including multi-value. Hidden CRM\_URL builds drill-through links back to records. Subreports receive parameters but run once per parent row, so large data uses grouping or Lookup functions instead. Deployment: upload the .rdl in the app (subreports uploaded separately and linked to the parent) and include reports in solutions for ALM.

**In simple words:** Parameters filter the report; a subreport runs once per row, so it's expensive with large data. Reports are deployed by adding them to a solution.
**Practical Implementation:** Reports live in Git as .rdl files and are added to the solution, so they move through the same pipeline as other components.

**Real-World Scenario:** A statement report with a subreport per account took four minutes for 500 accounts; one dataset with grouping took 15 seconds.

**Best Practices:**

- Avoid subreports for large lists
- Reports in solutions
- Test with production-size data

**Follow-up Questions:**

- How do you pass the record ID to a report?
- How do you schedule report delivery?

## How do you build SSIS packages for ETL between CRM and external databases?
Level: Intermediate

**Simple Answer:** Extract with the KingswaySoft CRM source (FetchXML or table) or SQL sources, transform with data conversion, derived columns, lookups and conditional splits, and load to SQL or Dataverse destinations. Packages are parameterized per environment, logged (start, end, rows, errors) and scheduled with SQL Agent or Azure Data Factory's Azure-SSIS runtime.

**In simple words:** An SSIS package extracts, transforms and loads data. Each environment has its own parameters, and every run is logged.
**Practical Implementation:** For outbound analytics, I now prefer Synapse Link or the Fabric link; SSIS stays for transformations into legacy databases.

**Real-World Scenario:** Finance needed nightly CRM orders in their SQL warehouse; an SSIS package with incremental extraction ran in eight minutes.

**Best Practices:**

- Parameterize connections
- Log every run
- Prefer Microsoft-managed links for analytics copies

**Follow-up Questions:**

- What is the Azure-SSIS integration runtime?
- When would you choose Data Factory over SSIS?

## How do you implement incremental loads, batch processing and error handling in SSIS?
Level: Advanced

**Simple Answer:** Incremental: a modifiedon watermark, or better, Dataverse change tracking (RetrieveEntityChangesRequest) which also returns deletes. Batch: process in chunks with batch size and threads, commit per batch and checkpoint progress. Errors: redirect failed rows to error tables with reasons, use event handlers for package failures, retry transient connection errors, and alert on failure.

**In simple words:** For incremental loads, use a watermark or change tracking, which also reports deletes. Failed rows go to an error table, and an alert fires if the package fails.
**Code Example (C#):**

```csharp
var req = new RetrieveEntityChangesRequest
{
    EntityName = "account", Columns = new ColumnSet("name", "accountnumber"),
    PageInfo = new PagingInfo { Count = 5000, PageNumber = 1 },
    DataVersion = lastToken            // null on the first run
};
var res = (RetrieveEntityChangesResponse)service.Execute(req);
foreach (var change in res.EntityChanges.Changes)
{
    if (change.Type == ChangeType.NewOrUpdated) Upsert(((NewOrUpdatedItem)change).NewOrUpdatedEntity);
    else Delete(((RemovedOrDeletedItem)change).RemovedItem);
}
SaveToken(res.EntityChanges.DataToken);
```

**Real-World Scenario:** A watermark-based sync never removed deleted accounts from the warehouse; change tracking fixed the stale rows.

**Best Practices:**

- Enable change tracking on synced tables
- Store tokens safely
- Make every batch restartable

**Follow-up Questions:**

- How long are change tracking tokens valid?
- How do you handle schema changes in ETL?
