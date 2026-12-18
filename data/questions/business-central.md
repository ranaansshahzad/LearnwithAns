# Business Central Integration

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## What are the options to integrate Business Central with Dynamics 365 CRM?
Level: Basic

**Simple Answer:** First, Business Central's built-in Dataverse integration: assisted setup, integration table mappings, couplings and synchronization by job queue entries, plus event-based sync for coupled records. Second, Business Central virtual tables in Dataverse (Business Central Virtual Entity app) for live data without copying. Third, custom integration through Business Central APIs with Power Automate, Logic Apps or Functions.

**In simple words:** Start with the built-in Dataverse integration, use virtual tables for live data, and use Business Central APIs for custom needs. Don't rebuild standard features with custom code.
**Practical Implementation:** Standard master data uses the built-in sync; balances and invoices show through virtual tables; custom documents use APIs.

**Real-World Scenario:** A distributor wanted customers synced and invoices visible in CRM; built-in sync plus virtual tables delivered it without custom code.

**Best Practices:**

- Use built-in sync for standard tables
- Virtual tables for read-heavy live data
- Custom only for gaps

**Follow-up Questions:**

- What does the Dynamics 365 Sales integration add?
- What is a coupling?

## How do you synchronize Accounts, Contacts, Customers and Vendors?
Level: Intermediate

**Simple Answer:** In the standard mapping, Customers and Vendors both map to Dataverse Accounts, separated by Relationship Type, and only active, non-blocked records sync. Contacts sync when the BC contact is a person linked to a company; salespeople come from Dataverse users; currencies flow from BC to Dataverse. Configuration templates (CDSCUST, CDSACCOUNT) fill mandatory fields like posting groups for new records, and transformation rules fix value differences.

**In simple words:** Business Central customers and vendors both map to the Dataverse Account; the Relationship Type tells them apart. For a new customer, the CDSCUST template fills required fields such as posting groups.
**Code Example (HTTP):**

```http
GET https://api.businesscentral.dynamics.com/v2.0/{tenant}/{environment}/api/v2.0/companies({companyId})/customers?$filter=lastModifiedDateTime gt 2026-11-01T00:00:00Z&$select=number,displayName,blocked
Authorization: Bearer <token>
```

**Real-World Scenario:** New CRM customers failed to sync because BC required a customer posting group; adding it to the CDSCUST template fixed every new sync.

**Best Practices:**

- Review default mappings before go-live
- Use filters to sync only relevant records
- Map missing choice values early

**Follow-up Questions:**

- How do multi-company scenarios work?
- What happens to unmapped choice values?

## How do you consume the Business Central API?
Level: Intermediate

**Simple Answer:** BC exposes REST/OData v4 standard APIs (v2.0) for customers, vendors, items, sales orders and invoices, per environment and company, plus custom API pages built in AL. For server-to-server, an Entra app gets the BC application permission (API.ReadWrite.All) with admin consent and is registered on BC's Microsoft Entra Applications page with only the needed permission sets.

**In simple words:** Business Central's REST APIs read and write customers, orders and invoices. The app needs permission in Microsoft Entra ID and permission sets inside Business Central.
**Practical Implementation:** Filter on lastModifiedDateTime for deltas, send If-Match with the ETag on updates, use webhook subscriptions (renewed before they expire) for change notifications, and handle 429.

**Real-World Scenario:** A custom "project invoice" document needed a custom API page in AL, built by the BC developer and consumed by a Logic App.

**Best Practices:**

- Least-privilege permission sets
- Delta queries instead of full reads
- Renew webhook subscriptions automatically

**Follow-up Questions:**

- Why does BC require If-Match on PATCH?
- How do BC webhook subscriptions work?

## How do you prevent duplicates and manage external ID mapping?
Level: Intermediate

**Simple Answer:** Couplings link each Dataverse row to exactly one BC record, and by default only coupled records sync. Before enabling creation of new records, run match-based coupling on fields like name, email or VAT number, otherwise the first full sync duplicates everything. In custom integrations, store the BC number as an alternate key in Dataverse and the CRM ID in BC, and always upsert.

**In simple words:** Coupling links each CRM record to one Business Central record. Run match-based coupling before the first sync, otherwise everything gets duplicated. In a custom integration, store each system's ID in the other system.
**Practical Implementation:** Agree which system creates each record type: customers start in CRM when a deal is won, vendors only in BC.

**Real-World Scenario:** A trial run created 4,000 duplicate accounts because both systems already had customers; match-based coupling on VAT number fixed the real run.

**Best Practices:**

- Couple before syncing
- One creator system per record type
- Unique number prefixes for multiple BC companies

**Follow-up Questions:**

- What fields would you use for matching?
- How do you un-couple a wrong match?

## How do you handle two-way sync, real-time vs scheduled, and conflict resolution?
Level: Advanced

**Simple Answer:** Prevent most conflicts with field ownership: BC owns credit limit, payment terms and blocked status; CRM owns sales data, with each field mapping's direction following that. For real conflicts, table mappings have strategies: Resolve Update Conflicts (send BC version, take Dataverse version or manual) and Resolve Deletion Conflicts (restore, remove coupling or manual), handled on the Coupled Data Synchronization Errors page with Retry All. Scheduled sync suits master data; virtual tables or APIs give real-time reads.

**In simple words:** When every field has one owning system, conflicts are rare. If a conflict still happens, Business Central has strategies that decide which system's data wins. Use virtual tables for real-time data.
**Practical Implementation:** In custom integrations I copy the same rule: compare versions or modified dates, apply ownership, and log conflicts instead of silently overwriting.

**Real-World Scenario:** Credit limits changed in CRM kept overwriting finance's values; making the field BC-to-CRM only ended the dispute.

**Best Practices:**

- Field-level ownership table signed off by business
- Event-based sync off for very high-volume tables
- Review sync errors daily

**Follow-up Questions:**

- What is last-write-wins and when is it acceptable?
- How do you report conflicts to the business?

## Scenario: Design the complete CRM and Business Central integration (tool choice, monitoring, architecture).
Level: Scenario

**Simple Answer:** Customers: built-in Dataverse integration with BC owning financial fields, CDSCUST template and match-based coupling for the initial load. Orders: accepted quote creates a BC sales order through the Sales integration or a Logic App calling the salesOrders API, and the order number and status flow back. Invoices and balances: virtual tables on the account form. Power Automate handles simple maker-owned steps, Logic Apps the IT-owned flows, Functions any heavy logic.

**In simple words:** Customers through the built-in sync, orders through a Logic App or the Sales integration, and invoices through virtual tables. For monitoring, use the sync errors page, the integration log and alerts.
**Architecture Breakdown:**

- **Components:** BC Dataverse integration, virtual tables, Logic Apps, Functions, Service Bus, Key Vault
- **Data flow:** Account to Customer coupling; quote to sales order; invoices read live
- **Authentication:** Entra app with BC permission sets; managed identity for Azure resources
- **Error handling:** Coupled Data Synchronization Errors page, retries, dead-letter queue
- **Logging:** integration log table, Application Insights, daily error review
- **Security:** least-privilege permission sets, no financial data copied unnecessarily
- **Deployment:** BC extensions through BC pipelines, Dataverse solutions through Power Platform pipelines

**Real-World Scenario:** Sales stopped emailing finance for balances; invoices and balances appeared live on the account form.

**Best Practices:**

- Standard first, custom second
- One owner per field
- Daily sync health check

**Follow-up Questions:**

- How would you handle multiple BC companies?
- What would you do if BC is down during order creation?
