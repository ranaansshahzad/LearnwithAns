# Data Migration

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## How do you approach data migration in Dynamics 365, and how do you choose the tool?
Level: Basic

**Simple Answer:** Phases: analysis and mapping, building packages, trial runs, validation, cutover and sign-off. Tools by need: Import Data wizard for small simple files; Configuration Migration tool for configuration data with the same GUIDs; dataflows (Power Query) for medium loads with transformations; SSIS with KingswaySoft or Azure Data Factory for large or complex migrations; custom SDK code only for logic no tool handles.

**Roman Urdu mein:** *Migration aik project hai: mapping, packages, trial runs, validation aur cutover. Chhota data wizard se, config data CMT se, aur bara ya complex data SSIS/KingswaySoft ya Data Factory se.*

**Practical Implementation:** Every migration gets a mapping document signed by the business, a staging database, re-runnable packages and a reconciliation report template before the first load.

**Real-World Scenario:** A client tried migrating 2 million records with Excel imports; moving to SSIS with staging finished in a weekend with full traceability.

**Best Practices:**

- Never migrate straight from source to target
- Agree what not to migrate
- Rehearse at least twice

**Follow-up Questions:**

- What would you not migrate?
- How do you estimate migration duration?

## What is the difference between the Data Import Wizard and the Configuration Migration Tool?
Level: Basic

**Simple Answer:** The Import Data wizard is in-app: upload Excel or CSV, map columns, create records. Good for business users and small loads, but no GUID preservation and little error control. The Configuration Migration tool (or pac data commands) moves reference data between environments with a schema, keeps the same GUIDs so lookups and code still work, and can be packaged with Package Deployer.

**Roman Urdu mein:** *Wizard chhote, simple imports ke liye; CMT configuration data environments ke beech same GUID ke saath le jane ke liye. Lakhon transactional records ke liye dono munasib nahi.*

**Code Example (Shell):**

```
pac data export --schemaFile config-schema.xml --dataFile config-data.zip --environment https://contoso-dev.crm.dynamics.com
pac data import --data config-data.zip --environment https://contoso-uat.crm.dynamics.com
```

**Real-World Scenario:** Price lists were re-created manually in each environment with different GUIDs, breaking flows; CMT with the same GUIDs fixed it.

**Best Practices:**

- Version the CMT schema in Git
- Include config data in the release pipeline
- Use the wizard only for one-off small files

**Follow-up Questions:**

- Does CMT handle relationships?
- How do you update existing config records with CMT?

## How do you use SSIS and KingswaySoft in a real migration?
Level: Intermediate

**Simple Answer:** One package per table or table group; the KingswaySoft connection uses an application user with OAuth, parameterized per environment. Packages read staging, transform, and write with the CRM destination: create, update, upsert by alternate key, batch size, multiple threads, and lookups resolved by business key or text. Error outputs write failed rows and messages to an error table; a control package runs packages in order and can restart from a failed step.

**Roman Urdu mein:** *Har table ka package, staging se data, KingswaySoft destination se upsert, aur fail rows error table mein. Control package sab ko sahi order mein chalata hai.*

**Practical Implementation:** SSIS projects deploy to SSISDB or Azure-SSIS IR with environment references for Dev, UAT and Production connections.

**Real-World Scenario:** A rerun after a network glitch created duplicates in an earlier project; switching every destination to upsert by legacy ID made reruns safe.

**Best Practices:**

- Upsert, never plain create
- Error outputs on every destination
- Log row counts per package

**Follow-up Questions:**

- How do you resolve owners during load?
- What batch size do you start with?

## How do you handle data mapping, transformation, validation and reconciliation?
Level: Intermediate

**Simple Answer:** A mapping document lists every target column: source, rule, default and owner. Transformations run in staging: trim and format, convert dates to UTC, map old choice values, split or merge fields, translate IDs. Validation runs before loading (required fields, lengths, valid choices, references) and after loading (counts, totals, samples). Reconciliation compares source and target per table and is signed off by the business.

**Roman Urdu mein:** *Har column ki mapping likhi hui ho. Staging mein data saaf hota hai, load se pehle aur baad dono jagah validation, aur akhir mein source aur target ki ginti aur totals ka muqabla.*

**Code Example (SQL):**

```sql
-- Pre-load checks in staging
SELECT 'Missing lastname' AS issue, COUNT(*) FROM stg.Contact WHERE ISNULL(LastName,'') = ''
UNION ALL SELECT 'Email too long', COUNT(*) FROM stg.Contact WHERE LEN(Email) > 100
UNION ALL SELECT 'Orphan contact', COUNT(*) FROM stg.Contact c LEFT JOIN stg.Account a ON a.LegacyId = c.AccountLegacyId
          WHERE c.AccountLegacyId IS NOT NULL AND a.LegacyId IS NULL;
```

**Real-World Scenario:** Reconciliation showed 1,200 fewer contacts than the source; the error table revealed invalid emails, fixed in staging before the final run.

**Best Practices:**

- Business signs off mapping and reconciliation
- Automate checks as SQL scripts
- Track every rejected row

**Follow-up Questions:**

- How do you map retired choice values?
- Who owns data quality issues?

## Full vs incremental migration: what is the difference, and what is your cutover strategy?
Level: Intermediate

**Simple Answer:** A full migration loads everything at once: simpler, but long downtime. Incremental (delta) loads only changes since the last run, using a modified-date watermark or change tracking, and shortens cutover. My cutover: bulk history weeks before go-live, nightly deltas, two dress rehearsals, then at cutover freeze the source, run the last delta, reconcile, get sign-off and go live.

**Roman Urdu mein:** *Full migration sab data aik dafa, incremental sirf tabdeel shuda data. Bara project ho to history pehle, phir roz delta, aur cutover par sirf aakhri din ka data.*

**Practical Implementation:** The cutover runbook lists each step with owner, start time, duration from rehearsal, go/no-go checkpoints and the rollback trigger.

**Real-World Scenario:** A weekend cutover planned for 40 hours finished in 9 because 95 % of the data was already loaded through deltas.

**Best Practices:**

- Rehearse with timings
- Freeze source changes at cutover
- Clear go/no-go criteria

**Follow-up Questions:**

- How do you handle deletes in delta loads?
- What goes in a cutover runbook?

## What are dataflows, and when do you use them?
Level: Intermediate

Dataflows are a low-code **ETL** feature (built on Power Query) that extracts data from many sources, transforms it, and loads it into Dataverse tables.

- Good for **recurring imports** from Excel, SQL, SharePoint or other systems, and for moderate one-off migrations.
- Can run on a **schedule** and support incremental refresh in some scenarios.
- For very large or complex migrations (millions of rows, complex lookups and owners) use SSIS with KingswaySoft or Azure Data Factory instead.

## How do you map lookups, parent-child data and relationships?
Level: Advanced

**Simple Answer:** Load parents before children and resolve lookups to GUIDs through a source-to-target cross-reference or an alternate key on the legacy ID. Owners map by email or domain name with a fallback user. Self-references (parent account) and circular references (account primary contact and contact company) need two passes: load without the lookup, then update it. Polymorphic lookups need GUID plus table; many-to-many links load last by associating records.

**Roman Urdu mein:** *Pehle parent, phir child. Self-reference jaise parent account ke liye do pass: pehle record, phir lookup update. Polymorphic lookup mein GUID ke saath table ka naam bhi chahiye.*

**Practical Implementation:** Load order: users and business units, currencies and reference data, accounts (pass 1), contacts, accounts (pass 2 for parent and primary contact), opportunities and products, activities, notes and attachments, then status changes.

**Real-World Scenario:** Activities failed because their regarding opportunity hadn't loaded; reordering packages and adding a pre-check fixed it.

**Best Practices:**

- Document load order
- Two passes for circular references
- Pre-check lookup coverage in staging

**Follow-up Questions:**

- How do you migrate activity parties?
- How do you set the owner of inactive users' records?

## How do you handle migration failures and rollback?
Level: Advanced

**Simple Answer:** Dataverse can't roll back millions of rows in one transaction, so design for failure: a migration batch ID on every record, idempotent upsert packages, error tables for row-level failures, an on-demand backup before the final load, and agreed go/no-go criteria. Rollback options: restore the backup, or bulk delete by batch ID, while the legacy system stays available until sign-off.

**Roman Urdu mein:** *Lakhon records ek transaction mein rollback nahi hote, is liye batch ID, upsert aur backup pehle se tayyar rakhte hain. Legacy system sign-off tak band nahi karte.*

**Practical Implementation:** Row-level failures are fixed in staging and reprocessed alone; package-level failures restart from the failed step.

**Real-World Scenario:** A mapping bug assigned wrong owners to 300,000 contacts; a bulk update by batch ID corrected them in an hour, no full restore needed.

**Best Practices:**

- Batch ID on everything
- Backup before final load
- Keep legacy read-only, not switched off

**Follow-up Questions:**

- How long do you keep the legacy system?
- When would you choose restore over fix-forward?

## How do you optimize migration performance and prevent duplicates?
Level: Advanced

**Simple Answer:** Performance: bypass custom plugins and flows with approval (BypassBusinessLogicExecution), pause duplicate jobs and heavy rollups, upsert by alternate key instead of lookup calls, multiple threads and parallel packages, several application users (service protection limits are per user), SSIS in the same Azure region, only needed columns, and attachments separately. Duplicates: clean in staging (exact SQL matches plus SSIS Fuzzy Grouping), and legacy-ID keys with upsert.

**Roman Urdu mein:** *Tezi ke liye plugins bypass, parallel threads, kai app users aur same region. Duplicates staging mein saaf karein aur legacy ID ki key se upsert.*

**Practical Implementation:** Timed trial runs on a production-like copy give real throughput numbers that drive the cutover plan.

**Real-World Scenario:** Throughput rose from 40 to 400 records per second after bypassing plugins, using five app users and moving SSIS into the same region.

**Best Practices:**

- Measure throughput in trials
- Get written approval for bypassing logic
- Dedupe before load, not after

**Follow-up Questions:**

- What privilege allows bypassing plugins?
- How does Fuzzy Grouping work?

## Scenario: Describe a complete enterprise-level migration architecture.
Level: Scenario

**Simple Answer:** Source systems are extracted to an Azure SQL staging database with cross-reference, error and reconciliation tables. SSIS with KingswaySoft runs on an Azure VM near Dataverse and loads through several application users with upsert by legacy-ID keys. Old activities and attachments go to an archive. Reconciliation and business sign-off gate the go-live, with the pre-load backup as rollback.

**Roman Urdu mein:** *Source se staging, staging se KingswaySoft ke zariye Dataverse, purana data archive mein, aur reconciliation ke baad sign-off. Rollback ke liye backup aur legacy system tayyar.*

![Diagram](assets/img/qa/d4c7030aad9a.png)

*Figure 3: Enterprise data migration architecture*

**Architecture Breakdown:**

- **Components:** legacy source, Azure SQL staging, SSIS with KingswaySoft, Dataverse, archive storage
- **Data flow:** extract, cleanse and map, load parents then children, two-pass lookups, status updates last
- **Authentication:** application users with least privilege, secrets in Key Vault
- **Error handling:** error tables, row-level reprocessing, restartable packages
- **Monitoring:** row counts and durations per package, reconciliation dashboards
- **Performance:** parallel packages, multiple app users, bypassed plugins, same region
- **Deployment:** SSIS project to SSISDB with environment references

**Real-World Scenario:** A 5-million-record migration (see Q182) went live on schedule with 99.97 % of rows loaded and every rejected row explained.

**Best Practices:**

- Staging always
- Rehearse twice
- Sign-off on numbers, not feelings

**Follow-up Questions:**

- How would you migrate from Salesforce specifically?
- How do you migrate attachments efficiently?

## Scenario: migrate a legacy CRM into Dataverse over one weekend.
Level: Scenario

Weeks before: profiling, signed-off mappings, history loaded incrementally with plugins and flows bypassed, and two full rehearsals in a copy of Production to time every step.

Friday night: freeze the legacy system, run the final delta, reconcile counts and totals per table. Saturday: business testers check agreed samples, then I re-enable plugins, flows and integrations. Sunday: go/no-go, with the legacy system read-only as the fallback.

I preserve three things explicitly: created dates through `overriddencreatedon`, original owners, and closed activities in their final status.
