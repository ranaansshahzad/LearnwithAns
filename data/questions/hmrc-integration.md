# HMRC Integration

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## What is HMRC, and why would a CRM integrate with it?
Level: Basic

**Simple Answer:** HMRC (HM Revenue & Customs) is the UK tax authority. Its Developer Hub publishes REST APIs, for example Making Tax Digital VAT, Self Assessment and agent services. Accounting firms and businesses integrate so CRM shows clients' VAT obligations and deadlines and can submit approved returns.

**Roman Urdu mein:** *HMRC UK ka tax department hai. Accounting firms CRM ko HMRC se jor kar clients ki VAT deadlines CRM mein dekhti hain aur approved returns submit karti hain.*

**Practical Implementation:** The CRM stores each client's VAT registration number (VRN) on the account and a VAT Obligation table holds periods and due dates.

**Real-World Scenario:** A firm with 1,200 VAT clients replaced a spreadsheet of deadlines with CRM tasks created automatically 14 days before each due date.

**Best Practices:**

- Store only the tax data you need
- Treat tax data as sensitive
- Involve the client's compliance team early

**Follow-up Questions:**

- What is Making Tax Digital?
- Which data would you store in CRM vs fetch live?

## How does HMRC authentication work?
Level: Intermediate

**Simple Answer:** Open endpoints need no auth. Application-restricted endpoints use OAuth 2.0 client credentials. User-restricted endpoints use the authorization code grant: the taxpayer or agent signs in with HMRC sign-in details, passes 2-step verification and grants scopes. The access token lasts 4 hours; the single-use refresh token works until authority expires after 18 months.

**Roman Urdu mein:** *Sensitive data ke liye user khud HMRC mein sign in karke app ko ijazat deta hai. Token 4 ghante chalta hai, refresh token aik dafa use hota hai, aur 18 mahine baad dobara authorization chahiye.*

**Practical Implementation:** For an agent (accounting firm), one agent authorization covers access to its clients' data. A "Connect to HMRC" page hosted in Azure runs the OAuth journey with an HTTPS redirect URI registered with HMRC.

**Real-World Scenario:** Tokens failed every morning because two Functions refreshed the same token in parallel; a lock around refresh fixed it, since refreshing invalidates the previous access token.

**Best Practices:**

- Store tokens in Key Vault or an encrypted store, never a plain Dataverse column
- Refresh under a lock
- Alert before the 18-month expiry

**Follow-up Questions:**

- Why can't HMRC be called from a form script?
- What happens when the refresh token expires?

## What is the difference between HMRC's sandbox and production environments?
Level: Intermediate

**Simple Answer:** They are separate applications with separate credentials: sandbox base URL test-api.service.hmrc.gov.uk, production api.service.hmrc.gov.uk. The sandbox uses test users and test data created with test support APIs, and many APIs let you simulate scenarios. Production credentials require HMRC approval, so plan time for it.

**Roman Urdu mein:** *Sandbox mein test users aur test data hota hai, production mein asli taxpayers. Production credentials ke liye HMRC ki approval chahiye, is liye project plan mein waqt rakhein.*

**Practical Implementation:** Dev and UAT CRM environments point to the sandbox through environment variables; only Production points to the live API, with credentials in a separate Key Vault.

**Real-World Scenario:** A UAT environment accidentally pointed at production credentials after a copy; separate Key Vaults per environment and a post-copy checklist prevented a repeat.

**Best Practices:**

- Never share credentials across environments
- Test error scenarios in the sandbox
- Track production approval in the plan

**Follow-up Questions:**

- How do you create sandbox test users?
- How do you simulate an HMRC error?

## How do you retrieve VAT obligations from HMRC into CRM?
Level: Intermediate

**Simple Answer:** A scheduled Function (or a "Refresh from HMRC" button through a Custom API) gets a valid token and calls the obligations endpoint for the VRN and date range, with the Accept header selecting the API version. Results are upserted into a VAT Obligation table using an alternate key of VRN plus period key, then a flow creates reminder tasks.

**Roman Urdu mein:** *Function HMRC se VAT obligations laata hai aur VRN aur period key ki alternate key se upsert karta hai, taa ke dobara chalne par duplicate na bane.*

**Code Example (HTTP):**

```http
GET https://test-api.service.hmrc.gov.uk/organisations/vat/{vrn}/obligations?from=2026-01-01&to=2026-12-31&status=O
Accept: application/vnd.hmrc.1.0+json
Authorization: Bearer <user-restricted access token>
Gov-Client-Connection-Method: WEB_APP_VIA_SERVER
```

**Real-World Scenario:** The firm's managers got a dashboard of open obligations by due date, with tasks auto-assigned to the client's accountant.

**Best Practices:**

- Upsert by VRN plus period key
- Fetch only open periods daily
- Keep personal data minimal

**Follow-up Questions:**

- How do you handle clients whose authority has expired?
- How would you show live data without storing it?

## Scenario: a UK charity wants Gift Aid claims generated from its donation data in Dynamics 365.
Level: Intermediate

**Simple Answer:** Gift Aid claims don't use the REST platform: they go to Charities Online through HMRC's XML channel as an R68 claim document with an IRmark security hash, submitted to the Transaction Engine.

Dataverse holds donations and Gift Aid declarations. A scheduled Function selects eligible donations, builds and validates the XML, adds the IRmark and submits it with the charity's gateway credentials from Key Vault. A claim record tracks the result, and each donation is marked as claimed so it can't be claimed twice.

**Roman Urdu mein:** *Gift Aid ka rasta XML channel hai; CRM donations se claim banata hai aur har donation ko "claimed" mark karta hai.*

**Best Practices:** The software vendor registers with HMRC's software developer support team for a vendor ID and test credentials. The technical pack I checked dates from 2018, so I'd confirm the current process with HMRC first. \[Verify\]

**Follow-up Questions:**

- *How do you stop a donation being claimed twice?*
- *What do you show the finance team after submission?*

## How do you handle HMRC rate limits, retries, fraud prevention headers and credential storage?
Level: Advanced

**Simple Answer:** HMRC's standard limit is 3 requests per second per application; exceeding it returns 429 MESSAGE\_THROTTLED\_OUT, and HMRC recommends pausing before retrying. All HMRC traffic goes through one queue with a rate-limited consumer. Fraud prevention headers (user, device and connection data) are mandatory for the VAT API. Secrets and tokens live in Key Vault, TLS 1.2+ is required, and an optional IP allow list works with static outbound IPs.

**Roman Urdu mein:** *HMRC sirf 3 requests per second allow karta hai, is liye aik queue aur rate limiter lagate hain. VAT API ke liye fraud prevention headers lazmi hain, aur secrets Key Vault mein.*

**Practical Implementation:** Transient 503 and 504 errors retry with backoff; 400 and 403 INVALID\_SCOPE go to the dead-letter queue with an alert. For submissions, a timeout is not a failure: check HMRC's status before retrying so a return is never submitted twice.

**Real-World Scenario:** A month-end batch of 1,200 clients hit 429 errors constantly; a token-bucket limiter at 2.5 requests per second finished the run without a single throttle.

**Best Practices:**

- Rate-limit centrally, not per Function instance
- Validate fraud headers in the sandbox
- Rotate client secrets with overlap

**Follow-up Questions:**

- Why does HMRC discourage batching?
- How do you test fraud prevention headers?

## Scenario: Design a complete HMRC integration for an accounting firm (deadlines, tasks and VAT submissions).
Level: Scenario

**Simple Answer:** The agent connects once through a "Connect to HMRC" page; tokens go to Key Vault. A nightly timer queues one message per client; a rate-limited consumer fetches obligations and upserts records; a flow creates tasks 14 days before due dates. VAT returns are prepared in CRM, approved through an approval flow, and a Custom API queues a submission that a Function sends with fraud prevention headers, storing the receipt on the record.

**Roman Urdu mein:** *Agent aik dafa connect karta hai, raat ko obligations aati hain, tasks khud bante hain, aur approved VAT return Function ke zariye submit hota hai jiska receipt CRM mein save hota hai.*

**Architecture Breakdown:**

- **Components:** Dataverse, Azure web app for OAuth, Service Bus, Functions, Key Vault, Application Insights
- **Data flow:** timer to queue to Function to HMRC to Dataverse upsert; approval to Custom API to queue to submission
- **Authentication:** agent OAuth authorization code; managed identity for Key Vault and Dataverse
- **Error handling:** rate limiter, retries for 5xx, dead-letter for 4xx, status check before resubmitting
- **Logging:** correlation ID per client run, integration log table, alerts on failures
- **Security:** tokens in Key Vault, least-privilege application user, minimal tax data stored
- **Deployment:** sandbox for Dev and UAT, production credentials only in the Production Key Vault

**Real-World Scenario:** The firm cut missed deadlines to zero in the first quarter and removed manual copy-paste of returns.

**Best Practices:**

- Approval before any submission
- Never resubmit without checking status
- Monitor authority expiry dates

**Follow-up Questions:**

- How would you support multiple agent accounts?
- What changes for Self Assessment APIs?
