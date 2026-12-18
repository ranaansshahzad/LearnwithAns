# Session 24: Practical Real-World Projects (12)

![3D sketch · 12 projects, 3 levels](assets/img/roadmap/image31.png)

3D sketch · 12 projects, 3 levels

12 projects, 4 at each level. Each project focuses on Copilot Studio, AI Builder and GenAI integrations; where a project is covered in detail in an earlier session, that session is referenced. Keep this order: the 4 beginner projects in 6–8 weeks, intermediate in 8–10, advanced in 10–12.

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

## Beginner projects

### 1. Customer FAQ AI Agent

- **Business purpose:** instant answers for website visitors about products, pricing policy and delivery; fewer support emails.

- **Tools:** Copilot Studio (Standard harness), the public website + PDF FAQs as knowledge, a website or Power Pages channel.

- **Architecture:** Visitor → website chat → Copilot Studio agent → knowledge (website, FAQ files) → a cited answer; if nothing is found, the Escalate topic → a support email/case.

- **Steps:**

  1.  Collect 20 real customer questions (the golden set).

  2.  Build the agent with these instructions: "only from knowledge, brief, and say so if you don't know".

  3.  Knowledge: the company website pages + the FAQ PDF.

  4.  Escalate topic: take the name and email and send a case/email to support.

  5.  Test on the golden set, then embed it on the website (no authentication).

  6.  Use analytics to find unanswered questions and improve the knowledge.

### 2. Invoice Data Extraction

- **Business purpose:** end the AP team's manual data entry and reduce errors.

- **Tools:** AI Builder prebuilt invoice processing, Power Automate, Dataverse, approvals.

- **Architecture:** Shared mailbox → flow → "Extract information from invoices" → Dataverse Vendor Invoice + lines → approval on low confidence or a mismatch.

- **Steps:**

  1.  Dataverse tables: Vendor Invoice, Invoice Line.

  2.  Flow trigger: a new email with an attachment.

  3.  The invoice action; map the fields and check the confidence (for example 0.8).

  4.  Compare with the PO total; if they differ, start an approval.

  5.  Test on 20 sample invoices (from different vendors).

  6.  Note the cost per page (Session 26).

### 3. AI Email Generator

- **Business purpose:** sellers' follow-up emails in seconds instead of minutes, with CRM context.

- **Tools:** AI prompt (prompt builder), Power Apps (canvas or a model-driven custom page), Dataverse, Outlook/email activity.

- **Architecture:** The seller opens an opportunity → "Draft follow-up" → prompt (opportunity stage, last activity, products, tone) → draft → the seller edits → send, or save as an email activity.

- **Steps:**

  1.  Prompt inputs: customer name, stage, last meeting notes, next step, tone.

  2.  Output: subject + body, under 120 words.

  3.  Test in the prompt builder on 10 opportunities.

  4.  A button + an editable text box in the app.

  5.  Never auto-send; a person always reviews.

### 4. Document Summarization Agent

- **Business purpose:** a 1-page summary of long contracts, RFPs and reports, so managers can decide faster.

- **Tools:** AI prompt (document input), SharePoint, Power Automate, Teams; or a Copilot Studio agent (file upload/SharePoint knowledge).

- **Architecture:** A new document in a SharePoint library → flow → prompt (summary, key dates, risks) → a SharePoint column/Dataverse → a Teams message to the owner.

- **Steps:**

  1.  Decide the summary format: 5 bullets, dates, risks, action items.

  2.  Build the prompt and test it on 5 documents.

  3.  Flow: "When a file is created" → Run a prompt → update properties.

  4.  For large documents, check the page limit and cost.

  5.  Version 2: a Copilot Studio agent that also answers questions after the summary.

## Intermediate projects

### 5. Dynamics 365 CRM Customer Support Agent

- **Business purpose:** 24/7 support: order status, troubleshooting and case creation, with human handoff.

- **Tools:** Copilot Studio (Standard harness, because the Dynamics 365 Contact Center channel is only available on Standard), Dataverse (KB articles, Case, Order), Dynamics 365 Customer Service/Contact Center.

- **Architecture:** Customer (website/Contact Center) → agent → KB knowledge → authenticated tools (order lookup, case creation) → Escalate → a live rep (with context) → the Case Management Agent.

- **Steps:**

  1.  Find the top 10 intents from data.

  2.  A topic or tool for each intent; KB articles in knowledge.

  3.  Authentication: tools for signed-in customers.

  4.  Contact Center handoff through the Escalate topic, with a conversation summary.

  5.  Evaluation: 50 conversations, containment rate and CSAT.

- **Reference:** Session 4 (support flow) and Session 5 (Project 6).

### 6. Lead Qualification AI Agent

- **Business purpose:** score, assign and follow up every new lead within minutes.

- **Tools:** a Copilot Studio event trigger, a prompt (BANT scoring JSON), an AI Builder prediction model (lead score from historical wins/losses), Dataverse, Teams approvals.

- **Architecture:** Lead created → agent → prediction score + prompt-based BANT reasoning → lead update → assign owner → email draft → approval → follow-up workflow.

- **Steps:**

  1.  Prediction model: train on closed leads (qualified/disqualified).

  2.  Prompt: BANT signals from the website/notes.

  3.  A final rating rule that combines the two.

  4.  Email after approval; a reminder after X days.

  5.  Compare with the out-of-the-box Sales Qualification Agent (build vs configure).

- **Reference:** Session 5 (Project 5), Session 4 (out-of-the-box agent).

### 7. AI-powered Case Classification

- **Business purpose:** the right category, priority and queue for every case — without manual triage.

- **Tools:** Power Automate (Dataverse trigger), an AI prompt (JSON output) or AI Builder custom category classification, Dataverse.

- **Architecture:** Case created → flow → prompt (category, sub-category, priority, sentiment, confidence) → update the case fields → routing rules → a manual review queue on low confidence.

- **Steps:**

  1.  Categories and a 100-case golden set from the last 6 months of cases.

  2.  The list of categories and their definitions in the prompt.

  3.  A confidence threshold and a manual review queue.

  4.  Track accuracy (the agent's category vs the final category).

  5.  Improve the prompt every week; for high volume, use batch or a smaller model.

### 8. Automated Document Processing Solution

- **Business purpose:** data from customer onboarding forms (KYC, application forms) goes into Dataverse automatically.

- **Tools:** AI Builder custom document processing (several layouts), a Copilot Studio agent flow, Dataverse, a SharePoint archive, approvals.

- **Architecture:** Upload (Power Pages/email) → agent flow → document processing → validation rules → Dataverse Application row → human review on low confidence → SharePoint archive.

- **Steps:**

  1.  Tag 5+ samples of each form layout; train and quick-test.

  2.  Validation rules (date formats, required fields).

  3.  A review screen (model-driven app) where staff fix the fields.

  4.  Archiving and a retention policy.

  5.  A monthly report of per-page cost and accuracy.

## Advanced projects

### 9. Enterprise CRM AI Agent

- **Business purpose:** one agent for sellers and managers that does CRM Q&A, updates, deal analysis and reports.

- **Tools:** Copilot Studio (Microsoft Copilot harness, skills, memory), Dataverse MCP/tools, a connected Foundry agent (contract/deal analysis), Agent 365.

- **Architecture:** Teams/Microsoft 365 Copilot → Copilot harness agent → skills (pipeline review, account plan) → Dataverse tools → Foundry specialist agent → approvals → Dataverse.

- **Steps:** use cases (Ask/Act/Watch) → write the skills → user authentication → checks before writes through hooks → evaluation sets → ALM → Agent 365 governance.

- **Reference:** Session 17 (enterprise architecture) and Session 5 (Project 4).

### 10. RAG-based Knowledge Assistant

- **Business purpose:** cited answers over thousands of manuals, policies and SOPs — for support and field teams.

- **Tools:** a Foundry IQ knowledge base (SharePoint + Blob + website) or Azure AI Search; a Copilot Studio agent (Copilot harness: Foundry IQ preview; Standard: Azure AI Search).

- **Architecture:** Sources → indexing (chunking, vectors) → knowledge base → agent → permission-trimmed, cited answers.

- **Steps:** map the sources and permissions → knowledge base → tune the retrieval effort → a golden set (50 questions) → groundedness evaluation → a freshness schedule.

- **Reference:** Session 16 (RAG and Foundry IQ).

### 11. Multi-Agent Customer Service Solution

- **Business purpose:** split a large support volume among specialist agents to improve resolution and quality.

- **Tools:** a parent customer-facing agent (Standard/Customer Conversation harness), connected agents (Orders, Billing, Technical troubleshooting — Foundry), Dynamics 365 Customer Service agents (Case Management, Quality Evaluation), Contact Center.

- **Architecture:** Customer → parent agent (intent) → Orders / Billing / Technical agent → a human rep when needed → the Case Management Agent closes the case → Quality Evaluation Agent scoring.

- **Steps:** build and evaluate each specialist separately → connect them in the parent → handoff rules → end-to-end tests → shadow mode → gradual autonomy.

### 12. Autonomous Business Process Automation

- **Business purpose:** for example, handling the whole process of supplier invoice exceptions without daily manual work.

- **Tools:** Copilot Studio triggers or Workflows (Agent Node), AI Builder document processing, prompts/skills, an ERP API (custom connector), approvals, an agent account identity, Agent 365 cost limits.

- **Architecture:** An invoice arrives (trigger) → document processing → the agent matches it against the PO/receipt → understands the reason for a mismatch and drafts an email to the supplier → manager approval for large differences → ERP update → audit log.

- **Steps:**

  1.  Map the process and rules; which decisions the agent may make.

  2.  An agent identity with least privilege.

  3.  Shadow mode: suggestions only for 2 weeks.

  4.  Then autonomy for small amounts and approval for large ones.

  5.  Monitoring: exceptions resolved, time saved, cost per invoice.

**For your portfolio, with every project:** the solution zip, a README (problem, architecture, steps), test cases and evaluation results, a demo video, and a cost estimate.
