# Session 4: Copilot in Dynamics 365 CRM

![3D sketch · the levels of AI in Dynamics 365](assets/img/roadmap/image7.png)

3D sketch · the levels of AI in Dynamics 365

AI in Dynamics 365 comes in three layers: built-in Copilot (helping the rep), prebuilt agents (doing whole tasks by themselves), and your own custom Copilot Studio agents (for what the out-of-the-box agents don't do). A developer adds the most value in the third layer.

## 1. Dynamics 365 Sales Copilot

Copilot in Dynamics 365 Sales is the seller's assistant, and the Sales agents are its autonomous part.

- **Copilot in Dynamics 365 Sales:** lead and opportunity summaries, meeting prep summaries, email summaries and reply drafts, recent changes, and natural-language chat. Dynamics 365 records can also be created, read and updated from Outlook and Teams.

- **Sales agents:** Sales Qualification Agent, Sales Opportunity Agent, Sales Research Agent (natural-language analysis of data), Recommended Actions Agent, AI-powered Data Enrichment, and the Sales agent in Microsoft 365 Copilot.

- **Dynamics 365 inside Copilot:** with the Dynamics 365 Sales plugin (GA at Ignite 2026), sellers build account plans, meeting prep, deal insights and PowerPoint decks in Copilot. The Sales MCP tools are also available to other agents through Work IQ.

- **Licensing (US list price, yearly):** Sales Professional \$65, Enterprise \$105, Premium \$150 per user/month. Premium includes 1,000 Copilot Credits per user per month; agents consume Copilot Credits (Session 7).

## 2. Customer Service Copilot

For the service rep, Copilot finds and writes answers; the service agents run a large part of the case lifecycle by themselves.

- **Copilot for reps:** case and conversation summaries, email reply drafts, "ask a question" over the knowledge base, and next-best actions.

- **Case Management Agent:** creates, updates, follows up, resolves and closes cases; admin rules control its behavior.

- **Customer Intent Agent:** discovers intents by itself from past and live conversations, improving self-service and routing.

- **Customer Knowledge Management Agent:** creates or updates knowledge articles from closed cases, emails and notes.

- **Quality Evaluation Agent:** scores both AI and human interactions against the supervisor's criteria.

- **Contact Center:** Customer Assist Agent and Service Operations Agent (preview); real-time agents on the voice channel.

## 3. AI in Customer Insights

Customer Insights has two parts, and both now work for agents.

- **Customer Insights – Journeys:** email content and segments with Copilot; the **Journey Creation Agent** (GA May 2026) builds a whole journey from natural language; **Conversational Journeys** add two-way AI conversations with Copilot Studio agents to marketing journeys; and the **Dynamics 365 AI Hub** manages all agents and Copilot features in one place.

- **Customer Insights – Data:** a customer data platform (CDP) that builds unified profiles, segments and predictions, and can be a grounding knowledge source for CRM copilots and agents.

- **Example:** "Contacts who attended a webinar in the last 90 days but have no opportunity" → a segment → a journey → a lead is created on an interested reply → the Sales Qualification Agent takes it forward.

## 4. Integrating AI agents with Dataverse

Dataverse is the agent's "system of record": it reads from there, writes there, and follows the security there.

| Integration                        | What it does                                                          | When to use it                                  |
|------------------------------------|-----------------------------------------------------------------------|-------------------------------------------------|
| Dataverse as knowledge             | The agent answers natural-language questions over selected tables     | Read-only Q&A: "my open opportunities?"         |
| Dataverse connector actions        | Create, update, list rows, related records                            | When the agent must write records               |
| Dataverse MCP server               | Exposes Dataverse as MCP tools                                        | From Copilot Studio or any MCP client           |
| Custom API (C# plugin)             | Calls your business logic through the connector's "perform action"    | Complex validation or multi-table transactions  |
| Prompt columns and business skills | Reusable AI logic and skills inside Dataverse                         | An AI summary on every record, standard skills  |
| Business apps in Work IQ (preview) | Dynamics 365 data in the context of Copilot and agents                | CRM-grounded answers in Copilot                 |

**The real security question: whose identity does the agent use to read data?**

- **User authentication:** the agent runs as the user, so Dataverse security roles apply automatically. Make this the default for CRM data.

- **Maker/shared credentials:** every user gets the maker's access — risky for CRM data.

- **The agent's own identity:** for autonomous agents, an Entra Agent ID and agent accounts (preview); give this identity a least-privilege security role.

## 5. Custom AI agents based on CRM data

Most CRM agents follow three patterns:

1.  **Ask (Q&A):** "What was agreed in the last 3 meetings with Contoso?" — Dataverse knowledge + activities.

2.  **Act (action agent):** "Qualify this lead and create a follow-up task" — Dataverse tools + workflows.

3.  **Watch (autonomous):** runs by itself on a new record or a schedule — trigger + tools + approval.

**Design tips:**

- Don't give the agent the whole database; only the tables and columns it needs.

- Keep business logic in plugins/Custom APIs and let the agent only call them — this makes testing and reuse easier.

- Add a confirmation topic or an approval for every write action.

- A Dataverse-based CRM assistant maps onto exactly these three patterns; classifying every use case as Ask, Act or Watch in the functional design document makes the design clear.

## 6. Customer support automation

An end-to-end support flow, where a different AI piece works at each step:

1.  The customer arrives on the website, a Power Pages portal or by email.

2.  A customer-facing Copilot Studio agent answers from the knowledge base; questions like order status come from Dataverse.

3.  If the issue isn't resolved, the agent creates a case and hands off to a human rep through Contact Center/Omnichannel.

4.  The Customer Intent Agent recognizes the intent and routes the case to the right queue.

5.  Copilot gives the rep a summary and a reply draft; the Case Management Agent handles case fields and follow-ups.

6.  When the case is closed, the Customer Knowledge Management Agent drafts a new article.

7.  The Quality Evaluation Agent scores the interaction and suggests coaching.

## 7. Sales process automation

| Stage        | What gets automated                       | Tool                             |
|--------------|-------------------------------------------|----------------------------------|
| Lead         | Research, ICP fit, outreach               | Sales Qualification Agent        |
| Opportunity  | Risks, promising deals, research          | Sales Opportunity Agent          |
| Daily focus  | Prioritized next actions                  | Recommended Actions Agent        |
| Data quality | Updating opportunity fields from emails   | AI-powered Data Enrichment       |
| Leadership   | Pipeline and performance analysis         | Sales Research Agent             |
| Custom steps | Quote approval, ERP sync, notifications   | Copilot Studio agent + workflows |

Note: new instances of the Sales Close Agent can't be created from Sept 30, 2026; Microsoft's docs point to the Sales Development agent instead.

## 8. Lead qualification and follow-up automation

There are two routes, and in an interview you should be able to explain the difference.

**Option A — the out-of-the-box Sales Qualification Agent (configure):**

1.  Define your products and your Ideal Customer Profile (ICP), including custom criteria.

2.  Choose the mode: research only, or research + outreach emails.

3.  Activate the agent; it starts with the 100 newest leads.

4.  Test it, then monitor the Agent insights dashboard and your Copilot Studio capacity.

**Option B — a custom agent (Copilot Studio):** when the scoring rules, data sources or approval process differ from the out-of-the-box agent.

1.  Trigger: a Lead is created in Dataverse.

2.  Tools: company research (web/connector), history from Dataverse, a BANT scoring prompt.

3.  Action: update the lead score and rating, assign the owner, draft an intro email.

4.  Human in the loop: the seller approves the email, and then it is sent.

5.  Follow-up: if there's no reply in X days, the agent drafts a reminder and creates a task.

6.  Monitoring: how many leads qualified, response time, false positives.

**Sources and further reading**

- [AI agents in Dynamics 365 Sales](https://learn.microsoft.com/en-us/dynamics365/sales/ai-agent-overview) (updated Nov 2026)

- [Configure the Sales Qualification Agent](https://learn.microsoft.com/en-us/dynamics365/sales/configure-sales-qualification-agent)

- [Dynamics 365 Sales pricing](https://www.microsoft.com/en-us/dynamics-365/products/sales/pricing)

- [Autonomous agents in Customer Service and Contact Center](https://learn.microsoft.com/dynamics365/contact-center/administer/autonomous-agents-overview)

- [AI Hub in Customer Insights – Journeys](https://learn.microsoft.com/en-gb/dynamics365/customer-insights/journeys/ai-hub)

- [Sales Close Agent overview](https://learn.microsoft.com/dynamics365/sales/sales-close-agent) — retirement note
