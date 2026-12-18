# SAP Integration

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## How do you integrate SAP with Dynamics 365, and what are the options?
Level: Basic

**Simple Answer:** Through middleware: Azure Integration Services (Logic Apps, Service Bus, API Management, Functions), SAP Integration Suite, or the client's existing integration platform. SAP interfaces are OData services (standard in S/4HANA), BAPIs and RFCs for function calls, and IDocs for asynchronous documents. Power Automate's SAP connectors suit light scenarios; Logic Apps' SAP connector supports RFC, BAPI and IDoc for enterprise volume.

**Roman Urdu mein:** *SAP aur CRM ke darmiyan middleware hota hai. SAP side par OData, BAPI aur IDoc, aur CRM side par Web API. Bara volume ho to Logic Apps ka SAP connector.*

**Practical Implementation:** On-premises SAP is reached through the on-premises data gateway or a private network link; credentials sit in Key Vault.

**Real-World Scenario:** A manufacturer's ECC system had no OData; BAPIs through the Logic Apps SAP connector handled orders, while S/4HANA later moved to OData.

**Best Practices:**

- Never connect CRM to SAP point-to-point
- Agree data ownership first
- Keep a canonical data model in middleware

**Follow-up Questions:**

- What is an IDoc?
- BAPI vs OData: when do you use each?

## How do you use SAP OData and REST APIs?
Level: Intermediate

**Simple Answer:** S/4HANA publishes standard OData APIs on the SAP Business Accelerator Hub, like API\_BUSINESS\_PARTNER and API\_SALES\_ORDER\_SRV. Write calls need a CSRF token fetched first with a GET using x-csrf-token: fetch. Use $filter, $select and $batch to keep calls efficient. Older ECC systems use BAPIs like BAPI\_SALESORDER\_CREATEFROMDAT2 or custom Gateway services.

**Roman Urdu mein:** *S/4HANA mein OData APIs hoti hain. Likhne se pehle CSRF token lena parta hai, warna 403 aata hai. Purane ECC systems mein BAPI use hoti hai.*

**Code Example (HTTP):**

```http
GET /sap/opu/odata/sap/API_SALES_ORDER_SRV/A_SalesOrder?$top=1
x-csrf-token: fetch
Authorization: Basic <from Key Vault>
```

```http
POST /sap/opu/odata/sap/API_SALES_ORDER_SRV/A_SalesOrder
x-csrf-token: <token from previous response>
Content-Type: application/json
{ "SalesOrderType": "OR", "SoldToParty": "1000045", "to_Item": [{ "Material": "MAT-200", "RequestedQuantity": "5" }] }
```

**Real-World Scenario:** Orders failed with 403 in production because the integration skipped the CSRF fetch on a reused connection; adding the fetch per session fixed it.

**Best Practices:**

- Document SAP technical field names in the mapping
- Reuse the CSRF token with its session cookies
- Use $batch for related writes

**Follow-up Questions:**

- Why does SAP need a CSRF token?
- How do you handle SAP field length differences?

## What is the role of middleware and Azure Integration Services?
Level: Intermediate

**Simple Answer:** Middleware translates and controls traffic: transforms CRM JSON into SAP OData or IDoc XML, bridges protocols, centralizes credentials and network access, and handles queuing, retries and monitoring. In Azure, API Management secures APIs, Service Bus decouples systems, Logic Apps orchestrate with the SAP connector, Functions hold custom logic and Event Grid routes events.

**Roman Urdu mein:** *Middleware dono systems ke beech translator aur traffic controller hai. Is ke baghair har change CRM ya SAP ke code mein karna parta hai aur failed messages dekhne ki koi aik jagah nahi hoti.*

**Practical Implementation:** A canonical "Customer" and "Order" JSON in middleware means CRM and SAP each map only to that model.

**Real-World Scenario:** When the client upgraded ECC to S/4HANA, only middleware mappings changed; CRM was untouched.

**Best Practices:**

- Canonical model
- One owner per flow
- Monitoring in one place

**Follow-up Questions:**

- SAP Integration Suite vs Azure: how do you decide?
- What is Event Grid used for?

## How do you synchronize Customers, Accounts, Orders and Invoices with SAP?
Level: Advanced

**Simple Answer:** Customers are Business Partners in S/4HANA. An approved CRM account creates the Business Partner with the customer role; SAP returns the customer number, stored as an alternate key, and SAP then owns financial fields. Accepted quotes create SAP sales orders because pricing and delivery live in SAP; order number and status events flow back. Invoices are created in SAP and shown in CRM through nightly summaries or a virtual table.

**Roman Urdu mein:** *Account approve ho kar SAP mein Business Partner banta hai, quote accept ho kar sales order, aur invoices SAP se CRM mein sirf dekhne ke liye aati hain. Har field ka malik pehle tay karte hain.*

**Practical Implementation:** Materials and price lists flow SAP to CRM nightly as deltas so quotes always use current prices.

**Real-World Scenario:** Sales created accounts that finance rejected in SAP; adding a CRM approval step before sending cut rejections by 90 %.

**Best Practices:**

- SAP owns finance, CRM owns relationship data
- Store SAP numbers as alternate keys
- Send only approved records to SAP

**Follow-up Questions:**

- How would you handle a customer blocked in SAP?
- Where would invoice PDFs live?

## How do you handle real-time integration, batch processing and large volumes with SAP?
Level: Advanced

**Simple Answer:** Real-time reads (credit exposure, order status) call SAP OData through API Management with short timeouts and caching. Real-time writes happen only if the user needs the SAP number immediately, with fallback to async "Pending". Large volumes use delta extraction (change pointers or delta-enabled extraction, for example with Data Factory's SAP connectors), staging, and bulk upserts into Dataverse outside business hours.

**Roman Urdu mein:** *Real-time sirf wahan jahan user ko foran jawab chahiye. Bara data delta mein, staging ke zariye, raat ko bulk upsert se.*

**Practical Implementation:** First question: does CRM need all 2 million materials? Often only sellable ones are needed, and the rest are looked up live.

**Real-World Scenario:** Syncing all materials nightly took nine hours; delta-only extraction of changed materials ran in 20 minutes.

**Best Practices:**

- Delta over full loads
- Question the volume requirement
- Reconcile counts after each batch

**Follow-up Questions:**

- What are SAP change pointers?
- How do you load 2 million rows into Dataverse quickly?

## Scenario: Design an enterprise SAP integration with failed-transaction handling, logging and retries.
Level: Scenario

**Simple Answer:** Dataverse events go to Service Bus topics; Logic Apps with the SAP connector and Functions transform and call SAP; inbound IDocs or events come through middleware and upsert into Dataverse. Technical errors retry with backoff then dead-letter; business errors (blocked material, failed credit check) go back to CRM as Failed with SAP's message. Every message carries a correlation ID; SAP-side IDoc errors (like status 51) are monitored and reprocessed, for example with BD87.

**Roman Urdu mein:** *Technical error par retry, business error CRM mein wapas jata hai taa ke user theek kare. Correlation ID se har message CRM se SAP tak track hota hai.*

**Architecture Breakdown:**

- **Components:** Dataverse, API Management, Service Bus topics, Logic Apps with SAP connector, Functions, Key Vault, data gateway, Application Insights
- **Data flow:** approved account to Business Partner; accepted quote to sales order; status and invoices back
- **Authentication:** managed identities in Azure; SAP technical user with least privilege
- **Error handling:** retry, dead-letter, business errors written back to CRM
- **Logging:** correlation IDs end to end, IDoc monitoring, failure dashboard with resubmit
- **Performance:** deltas, batching, caching for live reads
- **Deployment:** Bicep plus Logic App templates per environment

**Real-World Scenario:** A weekly reconciliation report compared order counts and totals between CRM and SAP and caught three silently dropped orders in the first month.

**Best Practices:**

- Separate technical and business errors
- Resubmit tooling for support
- Weekly reconciliation

**Follow-up Questions:**

- How do you avoid duplicate orders on replay?
- What would you alert on?

## Scenario: SAP has 2 million materials with nightly price updates. How do you handle the volume and batch processing?
Level: Scenario

First I question the requirement: maybe only sellable materials, say 50,000, are needed for quotes, and the rest can be looked up live. That one question often removes most of the volume.

For the initial load, I extract from SAP into staging, for example with Azure Data Factory's SAP connectors, then bulk upsert into Dataverse by material number. I use multiple threads and application users and bypass plugins during the load.

After that, only deltas move: SAP change pointers or a delta-enabled extraction send only changed materials and prices each night, outside business hours. Each batch logs counts, failures go to an error table, and a reconciliation report compares totals with SAP.
