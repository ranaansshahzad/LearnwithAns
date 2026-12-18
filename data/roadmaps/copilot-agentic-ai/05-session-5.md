# Session 5: Practical Projects – Beginner to Advanced

![3D sketch · 9 projects, 3 levels](assets/img/roadmap/image8.png)

3D sketch · 9 projects, 3 levels

There are 9 projects, 3 at each level. Each project builds on the previous one, and each shows a different skill in your portfolio. Project 4 is closest to a real-world CRM assistant.

| \#  | Project                                 | Level        | Main skill                                    |
|-----|-----------------------------------------|--------------|-----------------------------------------------|
| 1   | Company Knowledge Agent (Teams)         | Beginner     | Knowledge grounding, publishing               |
| 2   | Email-to-CRM AI Flow                    | Beginner     | AI prompts, JSON output, Dataverse writes     |
| 3   | AI-enabled Model-Driven App             | Beginner     | Copilot chat, row summaries, generative pages |
| 4   | CRM Sales Assistant (Ask + Act)         | Intermediate | Dataverse knowledge + tools, user auth        |
| 5   | Lead Qualification & Follow-up Agent    | Intermediate | Triggers, autonomy, approvals                 |
| 6   | Customer Support Agent on Power Pages   | Intermediate | External channel, case creation, handoff      |
| 7   | Multi-Agent Sales Ops System            | Advanced     | Orchestration, MCP, governance                |
| 8   | Autonomous Case Triage Agent            | Advanced     | Classification, RAG, evaluation               |
| 9   | Foundry + Copilot Studio Contract Agent | Advanced     | Pro-code agent, A2A/MCP, Foundry IQ           |

## Level 1 — Beginner

### Project 1: Company Knowledge Agent (Teams)

- **Purpose:** instant, cited answers to the sales and support teams' product and policy questions.

- **Business problem:** senior staff lose time on FAQs; new joiners take longer to become productive.

- **Tools:** Copilot Studio, SharePoint (knowledge), Teams and the Microsoft 365 Copilot channel.

- **Architecture:** User (Teams) → Copilot Studio agent → SharePoint documents → an answer with its source; if no answer is found, an escalation topic.

- **Steps:**

  1.  Put 10–20 documents in a SharePoint library (pricing policy, product sheets, SLAs).

  2.  Copilot Studio → New agent → describe it in natural language.

  3.  Add SharePoint as a knowledge source.

  4.  Instructions: always cite the source, never guess, and escalate when you don't know.

  5.  A "Talk to a human" topic: a Teams message to the support lead.

  6.  Build a golden test set of 20 questions and test.

  7.  Publish to Teams and Microsoft 365 Copilot; review the analytics.

- **Dynamics 365 integration:** in version 2, add the product catalog Dataverse table to the knowledge.

### Project 2: Email-to-CRM AI Flow

- **Purpose:** classify shared-mailbox emails with AI and create the right record in Dynamics 365.

- **Business problem:** manual triage and data entry; emails get lost.

- **Tools:** Power Automate, prompt builder (AI prompt), Dataverse connector, Outlook shared mailbox, Teams.

- **Architecture:** Shared mailbox → flow trigger → AI prompt (JSON: intent, sentiment, summary, company, product) → Switch on intent → create a Lead, Case or Email activity → Teams notification.

- **Steps:**

  1.  In the prompt builder, create a prompt that returns only JSON; test it on 10 sample emails.

  2.  Flow trigger: "When a new email arrives in a shared mailbox".

  3.  Run the prompt and parse the JSON.

  4.  Create Dataverse rows based on the intent (set "regarding").

  5.  Try/catch error handling with scope blocks.

  6.  Test end to end with 30 realistic emails.

- **Dynamics 365 integration:** Lead, Case and Email activity; owner assignment rules.

- **Next step:** this is the natural next step after meeting → Call Log flows. Billing is in Copilot Credits.

### Project 3: AI-enabled Model-Driven App

- **Purpose:** turn on AI features in an existing model-driven/Dynamics 365 app to save users time.

- **Business problem:** users take too long to understand a record's context.

- **Tools:** Power Apps (model-driven), generative pages, Power Platform admin center (Copilot settings).

- **Architecture:** Account form → row summary + Microsoft 365 Copilot chat → an "Account Health" generative page tab (context through the recordId).

- **Steps:**

  1.  Turn on the environment's Copilot settings in the admin center.

  2.  Configure a row summary for Account.

  3.  Build a generative page: open cases, the last 5 activities, a risk summary.

  4.  Embed the page in a tab on the Account form.

  5.  Test with users who have different security roles.

- **Dynamics 365 integration:** directly inside the Dynamics 365 Sales/Service app.

## Level 2 — Intermediate

### Project 4: CRM Sales Assistant (Ask + Act)

- **Purpose:** sellers ask about and update the CRM in natural language — from Teams, Microsoft 365 Copilot or the Dynamics 365 app.

- **Business problem:** time lost finding and updating data; low CRM adoption.

- **Tools:** Copilot Studio (Microsoft Copilot harness), Dataverse (knowledge + tools), Power Automate workflows, prompt builder, Teams, model-driven app, Entra ID.

- **Architecture:** see the diagram below.

- **Steps:**

  1.  Write the use cases: 10 questions (Ask) and 5 actions (Act).

  2.  A solution and a DEV environment.

  3.  Build the agent; turn on **user authentication** so Dataverse security roles apply.

  4.  Knowledge: the Account, Contact, Opportunity and Activity tables (only the columns you need).

  5.  Tools: Create Task, Update Opportunity stage, Log Call (workflow), Draft Email (prompt).

  6.  A confirmation topic before every write.

  7.  A 30-prompt evaluation set that includes security tests (user A can't see user B's records).

  8.  Publish to Teams and Microsoft 365 Copilot; add the agent to the model-driven app.

  9.  UAT/Prod through a solution, environment variables and a pipeline.

  10. Monitor analytics and Copilot Credits.

- **Dynamics 365 integration:** native through Dataverse; one agent on three channels.

![Project 4 architecture · channels, agent, knowledge and tools](assets/img/roadmap/image9.png)

Project 4 architecture · channels, agent, knowledge and tools

The seller asks from any channel; the agent reads Dataverse with the user's identity (knowledge) and writes after confirmation (tools).

### Project 5: Lead Qualification & Follow-up Agent

- **Purpose:** research, score, assign and follow up every new lead within minutes.

- **Business problem:** slow lead response; qualification depends on each seller's own judgement.

- **Tools:** Copilot Studio (trigger), Dataverse, a web research tool, a BANT scoring prompt, workflows, Outlook, Teams approvals.

- **Architecture:** Lead created (trigger) → agent → research → scoring prompt → lead update (score, rating, reasoning note) → assign owner → email draft → Teams approval → send → follow-up check after X days.

- **Steps:**

  1.  Write the ICP and BANT rules (for your business).

  2.  An autonomous agent with a Dataverse "row added" trigger.

  3.  Tools: research, scoring prompt (JSON output), update lead, assign, draft email.

  4.  Approval workflow: the seller approves or edits in Teams.

  5.  Scheduled workflow: if there's no reply, draft a reminder and create a task.

  6.  Check accuracy and false positives on 50 test leads.

- **Interview angle:** the out-of-the-box Sales Qualification Agent does the same job — learn to explain when to configure it and when to build a custom agent (Session 4).

### Project 6: Customer Support Agent on Power Pages

- **Purpose:** a 24/7 customer self-service portal.

- **Business problem:** a heavy support load; delays even on simple questions.

- **Tools:** Power Pages, Copilot Studio, Dataverse (KB articles, Case, Order), Dynamics 365 Customer Service / Contact Center.

- **Architecture:** Visitor → site agent (web roles) → answers from the knowledge base → tools for signed-in users (order status, create case) → live agent handoff when needed → the Case Management Agent takes the case forward.

- **Steps:**

  1.  Set up the Power Pages site and authentication.

  2.  Turn on the site agent; then add your own Copilot Studio agent.

  3.  Web roles: anonymous users get only FAQs; signed-in users get the order and case tools.

  4.  Tools: order lookup (Dataverse), create case (Dataverse).

  5.  Live agent handoff through an escalation topic.

  6.  Test: anonymous vs signed in, a wrong order number, an angry customer.

- **Dynamics 365 integration:** cases go straight into Dynamics 365 Customer Service queues.

## Level 3 — Advanced

### Project 7: Multi-Agent Sales Ops System

- **Purpose:** run the process from lead to quote and follow-up by splitting it among specialist agents.

- **Business problem:** work is scattered across CRM, ERP and email; every handoff adds delay.

- **Tools:** Copilot Studio multi-agent orchestration, Dynamics 365 Sales, a pricing/ERP API (custom connector), MCP servers (Dataverse, Sales), Agent 365, Power Platform pipelines.

- **Architecture:** Orchestrator agent → Research agent (web + CRM), Quote agent (pricing API + Dataverse Quote), Follow-up agent (email + tasks), Policy check (rules prompt) → human approval for discounts and sending → Dataverse as the system of record → Agent 365 monitoring.

- **Steps:**

  1.  Write down each agent's responsibilities and boundaries.

  2.  Build each child agent separately and test it separately.

  3.  Connect them in the orchestrator; define how context is passed.

  4.  Give each agent its own identity and a least-privilege role.

  5.  Evaluation: per-agent and end-to-end test sets.

  6.  A Copilot Credits cost estimate and Agent 365 spending limits.

### Project 8: Autonomous Case Triage Agent

- **Purpose:** classify, prioritize and route incoming cases; resolve simple cases automatically.

- **Business problem:** high volume, SLA breaches, and reps stuck in repetitive work.

- **Tools:** Copilot Studio (case-created trigger), Microsoft Foundry (a classification model such as Microsoft-Decision-1.1, plus evaluations), Foundry IQ or Azure AI Search (RAG), Dynamics 365 Customer Service.

- **Architecture:** Case created → agent → classify (intent, priority, confidence) → knowledge-base retrieval (RAG) → if confidence is high and the case is simple, resolve + reply; otherwise draft a reply + route → quality review.

- **Steps:**

  1.  Build categories and a golden dataset from the last 6 months of cases.

  2.  Set the classification and the confidence threshold.

  3.  Connect the RAG knowledge source (KB articles).

  4.  Guardrails: which cases must never be auto-resolved.

  5.  Shadow mode: at first it only suggests, and a person compares.

  6.  Once accuracy is good, increase autonomy step by step.

### Project 9: Foundry + Copilot Studio Contract Agent

- **Purpose:** risk analysis of contracts and RFPs linked to an opportunity.

- **Business problem:** legal and commercial review is slow; risky clauses get missed.

- **Tools:** Microsoft Foundry (Foundry Agent Service, Foundry IQ with SharePoint knowledge), Copilot Studio (front door), an A2A/MCP connection, Dataverse, GitHub + CLI for ALM.

- **Architecture:** Seller (Teams) → Copilot Studio agent → connected Foundry agent → Foundry IQ extracts clauses from SharePoint contracts → risk summary → Copilot Studio writes the summary on the Opportunity → legal approval.

- **Steps:**

  1.  A Foundry project and a SharePoint knowledge source.

  2.  A Foundry agent: clause extraction and a risk rubric.

  3.  A quality baseline from Foundry evaluations.

  4.  Connect it to the Copilot Studio agent as a connected agent.

  5.  A tool that writes the summary to Dataverse, with approval.

  6.  Code in GitHub, deployment from the CLI.

**For your portfolio, with every project:** the solution zip, a README (problem, architecture, steps), an architecture diagram, a 2–3 minute demo video, and the evaluation results.
