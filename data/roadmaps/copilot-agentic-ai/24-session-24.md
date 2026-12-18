# Session 24: Practical Real-World Projects (12)

![3D khaaka · 12 projects, 3 levels](assets/img/roadmap/image31.png)

3D khaaka · 12 projects, 3 levels

12 projects, har level par 4. Har project ka focus Copilot Studio, AI Builder aur GenAI integrations par hai; jahan koi project pehle session mein detail se hai, wahan hawala diya hai. Order wahi rakhein: beginner ke 4 projects 6–8 hafton mein, intermediate 8–10, advanced 10–12.

| \#  | Project                                | Level        | Main tools                                          |
|-----|----------------------------------------|--------------|-----------------------------------------------------|
| 1   | Customer FAQ AI Agent                  | Beginner     | Copilot Studio, knowledge                           |
| 2   | Invoice Data Extraction                | Beginner     | AI Builder invoice model, Power Automate, Dataverse |
| 3   | AI Email Generator                     | Beginner     | AI prompt, Power Apps, Dataverse                    |
| 4   | Document Summarization Agent           | Beginner     | AI prompt, SharePoint, Power Automate               |
| 5   | D365 CRM Customer Support Agent        | Intermediate | Copilot Studio, Dataverse, Contact Center           |
| 6   | Lead Qualification AI Agent            | Intermediate | Copilot Studio, prompts, AI Builder prediction      |
| 7   | AI-powered Case Classification         | Intermediate | Power Automate, prompt, Dataverse                   |
| 8   | Automated Document Processing Solution | Intermediate | AI Builder custom document processing, agent flows  |
| 9   | Enterprise CRM AI Agent                | Advanced     | Copilot harness, Dataverse MCP, Foundry             |
| 10  | RAG-based Knowledge Assistant          | Advanced     | Foundry IQ / Azure AI Search, Copilot Studio        |
| 11  | Multi-Agent Customer Service Solution  | Advanced     | Connected agents, D365 Customer Service             |
| 12  | Autonomous Business Process Automation | Advanced     | Triggers, workflows, AI Builder, approvals          |

## Beginner Projects

### 1. Customer FAQ AI Agent

- **Business purpose:** website visitors ko products, pricing policy aur delivery ke sawalon ke fori jawab; support emails kam karna.

- **Tools:** Copilot Studio (Standard harness), public website + PDF FAQs as knowledge, website ya Power Pages channel.

- **Architecture:** Visitor → website chat → Copilot Studio agent → knowledge (website, FAQ files) → cited jawab; na mile to Escalate topic → support email/case.

- **Steps:**

  1.  20 asal customer sawal jama karein (golden set).

  2.  Agent banayein, instructions: "sirf knowledge se, mukhtasar, na pata ho to batao".

  3.  Knowledge: company website pages + FAQ PDF.

  4.  Escalate topic: naam, email le kar support ko case/email.

  5.  Golden set par test, phir website par embed (no-auth).

  6.  Analytics se unanswered sawal dekh kar knowledge behtar karein.

### 2. Invoice Data Extraction

- **Business purpose:** AP team ka manual data entry khatam karna aur ghaltiyan kam karna.

- **Tools:** AI Builder prebuilt invoice processing, Power Automate, Dataverse, approvals.

- **Architecture:** Shared mailbox → flow → "Extract information from invoices" → Dataverse Vendor Invoice + lines → low confidence ya mismatch par approval.

- **Steps:**

  1.  Dataverse tables: Vendor Invoice, Invoice Line.

  2.  Flow trigger: new email with attachment.

  3.  Invoice action, fields map karein, confidence check (misaal 0.8).

  4.  PO total se compare; farq ho to approval.

  5.  20 sample invoices (alag vendors) par test.

  6.  Har page ka cost note karein (Session 26).

### 3. AI Email Generator

- **Business purpose:** sellers ke follow-up emails minutes ki jagah seconds mein, CRM context ke saath.

- **Tools:** AI prompt (prompt builder), Power Apps (canvas ya model-driven custom page), Dataverse, Outlook/email activity.

- **Architecture:** Seller opportunity kholta hai → "Draft follow-up" → prompt (opportunity stage, last activity, products, tone) → draft → seller edit → send ya email activity save.

- **Steps:**

  1.  Prompt inputs: customer name, stage, last meeting notes, next step, tone.

  2.  Output: subject + body, 120 words se kam.

  3.  Prompt builder mein 10 opportunities par test.

  4.  App mein button + editable text box.

  5.  Kabhi auto-send nahi; human hamesha review kare.

### 4. Document Summarization Agent

- **Business purpose:** lambe contracts, RFPs aur reports ka 1-page summary, taa ke managers jaldi faisla karein.

- **Tools:** AI prompt (document input), SharePoint, Power Automate, Teams; ya Copilot Studio agent (file upload/SharePoint knowledge).

- **Architecture:** SharePoint library mein naya document → flow → prompt (summary, key dates, risks) → SharePoint column/Dataverse → Teams message owner ko.

- **Steps:**

  1.  Summary format tay karein: 5 bullets, dates, risks, action items.

  2.  Prompt banayein aur 5 documents par test.

  3.  Flow: "When a file is created" → Run a prompt → update properties.

  4.  Bade documents ke liye page limit aur cost check karein.

  5.  Version 2: Copilot Studio agent jo summary ke baad sawal-jawab bhi kare.

## Intermediate Projects

### 5. Dynamics 365 CRM Customer Support Agent

- **Business purpose:** 24/7 support: order status, troubleshooting aur case creation, human handoff ke saath.

- **Tools:** Copilot Studio (Standard harness, kyun ke D365 Contact Center channel sirf Standard mein hai), Dataverse (KB articles, Case, Order), D365 Customer Service/Contact Center.

- **Architecture:** Customer (website/Contact Center) → agent → KB knowledge → authenticated tools (order lookup, case create) → Escalate → live rep (context ke saath) → Case Management Agent.

- **Steps:**

  1.  Top 10 intents data se nikalein.

  2.  Har intent ka topic ya tool; KB articles knowledge mein.

  3.  Authentication: signed-in customers ke liye tools.

  4.  Escalate topic se Contact Center handoff, conversation summary ke saath.

  5.  Evaluation: 50 conversations, containment rate aur CSAT.

- **Hawala:** Session 4 (support flow) aur Session 5 (Project 6).

### 6. Lead Qualification AI Agent

- **Business purpose:** har naye lead ko minutes mein score, assign aur follow-up.

- **Tools:** Copilot Studio event trigger, prompt (BANT scoring JSON), AI Builder prediction model (historical win/lose se lead score), Dataverse, Teams approvals.

- **Architecture:** Lead created → agent → prediction score + prompt-based BANT reasoning → lead update → owner assign → email draft → approval → follow-up workflow.

- **Steps:**

  1.  Prediction model: closed leads par train (qualified/disqualified).

  2.  Prompt: website/notes se BANT signals.

  3.  Dono ko mila kar final rating rule.

  4.  Approval ke baad email; X din baad reminder.

  5.  OOB Sales Qualification Agent se compare karein (build vs configure).

- **Hawala:** Session 5 (Project 5), Session 4 (OOB agent).

### 7. AI-powered Case Classification

- **Business purpose:** har case ko sahi category, priority aur queue — manual triage ke baghair.

- **Tools:** Power Automate (Dataverse trigger), AI prompt (JSON output) ya AI Builder custom category classification, Dataverse.

- **Architecture:** Case created → flow → prompt (category, sub-category, priority, sentiment, confidence) → case fields update → routing rules → low confidence par manual review queue.

- **Steps:**

  1.  Pichle 6 mahine ke cases se categories aur 100-case golden set.

  2.  Prompt mein categories ki list aur definitions.

  3.  Confidence threshold aur manual review queue.

  4.  Accuracy track karein (agent ki category vs final category).

  5.  Hafte war prompt behtar karein; volume zyada ho to batch ya chhota model.

### 8. Automated Document Processing Solution

- **Business purpose:** customer onboarding forms (KYC, application forms) se data khud Dataverse mein.

- **Tools:** AI Builder custom document processing (kai layouts), Copilot Studio agent flow, Dataverse, SharePoint archive, approvals.

- **Architecture:** Upload (Power Pages/email) → agent flow → document processing → validation rules → Dataverse Application row → low confidence par human review → SharePoint archive.

- **Steps:**

  1.  Har form layout ke 5+ samples tag karein; train aur quick test.

  2.  Validation rules (date formats, required fields).

  3.  Review screen (model-driven app) jahan staff fields theek kare.

  4.  Archive aur retention policy.

  5.  Per-page cost aur accuracy monthly report.

## Advanced Projects

### 9. Enterprise CRM AI Agent

- **Business purpose:** sellers aur managers ke liye ek agent jo CRM par sawal-jawab, updates, deal analysis aur reports kare.

- **Tools:** Copilot Studio (Microsoft Copilot harness, skills, memory), Dataverse MCP/tools, connected Foundry agent (contract/deal analysis), Agent 365.

- **Architecture:** Teams/M365 Copilot → Copilot harness agent → skills (pipeline review, account plan) → Dataverse tools → Foundry specialist agent → approvals → Dataverse.

- **Steps:** use cases (Ask/Act/Watch) → skills likhein → user auth → hooks se write se pehle checks → evaluation sets → ALM → Agent 365 governance.

- **Hawala:** Session 17 (enterprise architecture) aur Session 5 (Project 4).

### 10. RAG-based Knowledge Assistant

- **Business purpose:** hazaron manuals, policies aur SOPs par cited jawab — support aur field teams ke liye.

- **Tools:** Foundry IQ knowledge base (SharePoint + Blob + website) ya Azure AI Search; Copilot Studio agent (Copilot harness: Foundry IQ preview; Standard: Azure AI Search).

- **Architecture:** Sources → indexing (chunking, vectors) → knowledge base → agent → permission-trimmed, cited jawab.

- **Steps:** sources aur permissions map → knowledge base → retrieval effort tune → golden set (50 sawal) → groundedness evaluation → freshness schedule.

- **Hawala:** Session 16 (RAG aur Foundry IQ).

### 11. Multi-Agent Customer Service Solution

- **Business purpose:** bara support volume specialist agents mein baant kar resolution aur quality barhana.

- **Tools:** Parent customer-facing agent (Standard/Customer Conversation harness), connected agents (Orders, Billing, Technical troubleshooting — Foundry), D365 Customer Service agents (Case Management, Quality Evaluation), Contact Center.

- **Architecture:** Customer → parent agent (intent) → Orders / Billing / Technical agent → zaroorat par human rep → Case Management Agent case close kare → Quality Evaluation Agent scoring.

- **Steps:** har specialist alag banayein aur evaluate karein → parent mein connect karein → handoff rules → end-to-end test → shadow mode → dheere autonomy.

### 12. Autonomous Business Process Automation

- **Business purpose:** misaal: supplier invoice exceptions ka poora process bina roz ke manual kaam ke.

- **Tools:** Copilot Studio triggers ya Workflows (Agent Node), AI Builder document processing, prompts/skills, ERP API (custom connector), approvals, agent account identity, Agent 365 cost limits.

- **Architecture:** Invoice aata hai (trigger) → document processing → agent PO/receipt se match karta hai → mismatch ki wajah samajh kar supplier ko email draft → bare farq par manager approval → ERP update → audit log.

- **Steps:**

  1.  Process map aur rules; kaunse faisle agent kar sakta hai.

  2.  Agent identity least privilege ke saath.

  3.  Shadow mode: 2 hafte sirf suggest.

  4.  Phir chhote amounts par autonomy, bare par approval.

  5.  Monitoring: exceptions resolved, time saved, cost per invoice.

**Har project ke saath portfolio:** solution zip, README (problem, architecture, steps), test cases aur evaluation results, demo video, aur cost estimate.
