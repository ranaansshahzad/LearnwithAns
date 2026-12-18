# Session 2: The Different Types of Microsoft Copilot

![3D sketch · 8 Copilot types](assets/img/roadmap/image4.png)

3D sketch · 8 Copilot types

"Copilot" is not one product but a whole family: each member is for a different user, but behind all of them are the same basic ingredients — an LLM, your data and tools.

## At a glance: 8 types

| Type                   | Who it's for                                   | Where you find it                                    | How agents are built                            |
|------------------------|------------------------------------------------|------------------------------------------------------|-------------------------------------------------|
| Microsoft 365 Copilot  | Every employee                                 | Copilot app, Teams, Outlook, Word, Excel, PowerPoint | Simple agents with Agent Builder                |
| GitHub Copilot         | Developers                                     | IDE, GitHub.com, CLI, GitHub Copilot app             | Coding agent; embed in apps with the Copilot SDK |
| Copilot Studio         | Makers and developers                          | Copilot Studio portal + CLI                          | The main agent platform                         |
| Power Platform Copilot | Makers and app users                           | Power Apps, Power Automate, Power Pages, Power BI    | Helps you build; agents come from Copilot Studio |
| Dynamics 365 Copilot   | Sellers, service reps, ERP users               | D365 apps + D365 plugins in Copilot                  | Prebuilt agents; extend with Copilot Studio     |
| Security Copilot       | Security and IT teams                          | Defender, Entra, Intune, Purview, standalone portal  | Built-in security agents + Agent Builder        |
| Custom Copilot         | Any organization that wants its own assistant  | Teams, website, apps, Copilot                        | Declarative, Copilot Studio or pro-code         |
| Autonomous Agents      | Business processes                             | In the background, on triggers and schedules         | Copilot Studio triggers, D365 agents, Autopilot |

## 1. Microsoft 365 Copilot

The Copilot that boosts productivity in everyday office work (email, meetings, documents, analysis), grounded in your organization's data within your permissions.

- **Features:** Chat, Cowork (delegating work), Office in Copilot, Teams meeting recap and @Copilot shared context, Skills (finance in Excel, legal in Word), a plugin registry, and Agent Builder for simple agents.

- **Use cases:** meeting recaps and action items, drafting a proposal from CRM data, Excel analysis, inbox triage.

- **Real example:** a sales manager says, "Build a deck for tomorrow's Contoso QBR — last quarter's deals, open cases and the action items from our last meeting." Cowork prepares the deck end to end.

- **Licence:** a Microsoft 365 Copilot user licence; agentic features such as Cowork, Code and Autopilot use usage-based billing (Session 7).

## 2. GitHub Copilot

The AI pair programmer and coding agent for developers, which speeds up writing, reviewing and shipping code.

- **Features:** code completions, chat, agent mode in the IDE, the coding agent (issue → pull request), code review (local reviews in the CLI and app, secret detection), GitHub Copilot CLI and the GitHub Copilot app.

- **Dynamics 365 use cases:** plugin code, refactoring old Xrm.Page scripts to the formContext pattern, unit tests with FakeXrmEasy, PCF control scaffolding, and YAML for Power Platform build pipelines.

- **Real example:** "Convert this form script to the formContext pattern, fix the ESLint errors and write JSDoc for every function."

## 3. Copilot Studio

Microsoft's main platform for building, testing, publishing and governing custom agents and workflows.

- **Features:** a choice of harness (Standard, Microsoft Copilot, Customer Conversation, Copilot Chat), knowledge sources, tools (connectors, workflows, prompts, REST APIs, MCP servers, computer use), topics, triggers, multi-agent orchestration, channels, analytics and evaluation.

- **Governance:** a Microsoft Entra Agent ID for every agent, ALM through Power Platform solutions, DLP policies, and visibility in Agent 365.

- **Use cases:** an HR/IT helpdesk, a customer service agent on a website, a sales assistant on Dataverse, an invoice-processing agent.

- **Real example:** in August 2026, the resolution agent of Microsoft's Customer Service and Support team (on the Copilot harness) was resolving more than 35% of cases without human help.

## 4. Power Platform Copilot

Helps makers build apps, flows, websites and reports with natural language, and brings AI into apps for app users.

- **Power Apps:** describe an app and the tables and app are created; Copilot for users in model-driven apps (record summaries, questions about data).

- **Power Automate:** build a flow by describing it, get help with expressions, and use AI prompts inside flows.

- **Power Pages:** site generation, agents on the site, AI summaries.

- **Power BI:** building reports, natural-language questions about data, Fabric IQ.

- **Real example:** "Build a model-driven app that tracks vendor onboarding, with Vendor, Document and Approval tables." Details in Session 3.

## 5. Dynamics 365 Copilot

Built-in Copilot (assist) and prebuilt autonomous agents (act) for CRM and ERP users.

- **Dynamics 365 Sales agents:** Sales Qualification Agent, Sales Opportunity Agent, Sales Research Agent, Recommended Actions Agent, AI-powered Data Enrichment, and the Sales agent in Microsoft 365 Copilot.

- **Dynamics 365 Customer Service agents:** Case Management Agent, Customer Intent Agent, Customer Knowledge Management Agent, Quality Evaluation Agent.

- **Dynamics 365 in Copilot:** with the Dynamics 365 Sales plugin (GA at Ignite 2026), sellers work on account plans, meeting prep and pipeline reviews inside Copilot; the Sales MCP tools are available to other agents too.

- **The key point:** Dynamics 365 Sales agents use Copilot Studio agents internally (Research, Summary Synthesizer, Competitor). What you learn in Copilot Studio is what Microsoft itself uses.

- **Real example:** the Sales Qualification Agent researches every new lead from the CRM and the public web, decides whether it's a fit, sends an outreach email, and hands the qualified lead to a seller.

## 6. Security Copilot

The AI analyst for security teams: alert triage, incident investigation, threat hunting and policy review.

- **Features:** a standalone portal and embedded experiences in Defender, Entra, Intune and Purview; built-in and partner agents; promptbooks; and custom security agents through Agent Builder and MCP/Graph APIs.

- **Billing:** Security Compute Units (SCU). Microsoft 365 E5 and E7 customers get 400 SCU per month included for every 1,000 paid users (maximum 10,000 SCU).

- **Microsoft Perception** (GA at Ignite 2026): runs red, blue and green team security agents in one closed loop through playbooks.

- **Real example:** a user reports a phishing email → the triage agent classifies and investigates it → it recommends response actions.

- If you have a Microsoft 365 security background, this is a natural side specialization.

## 7. Custom Copilot

An organization's own AI assistant, with its own data and processes. There are three ways to build one:

| Option                            | Who builds it                          | When to use it                                                                                              |
|-----------------------------------|----------------------------------------|-------------------------------------------------------------------------------------------------------------|
| Declarative agent (Agent Builder) | Business users                         | Simple: instructions + SharePoint knowledge + a few actions; uses the Microsoft 365 Copilot orchestrator     |
| Copilot Studio agent              | Makers, D365/Power Platform developers | Most business scenarios: Dataverse, connectors, workflows, multiple channels                                |
| Pro-code agent                    | Developers                             | Custom models, complex orchestration, your own hosting: Microsoft Foundry or the Microsoft Copilot SDK      |

- **Real example:** a "Policy Assistant" in Teams: HR policies from SharePoint, leave balances from the HR system's API, and leave requests created through a workflow.

- For Dynamics 365 and Power Platform developers the default path is Copilot Studio; go pro-code only when the requirement goes beyond low-code.

## 8. Autonomous agents

Agents that start and finish work by themselves on an event or schedule, without a human prompt — within guardrails and approvals.

- **How they run:** triggers (a new Dataverse record, an email in a shared mailbox, a schedule), their own identity (Entra Agent ID, agent accounts), business process memory, and human approval for high-impact actions.

- **Examples:** the Dynamics 365 Sales Qualification Agent, the Case Management Agent, a Copilot Studio agent on a shared mailbox that creates a case and drafts a reply, and Autopilot (a personal agent).

- **Governance is essential:** least privilege, audit logs, approval steps, and cost limits and monitoring in Agent 365.

**Sources and further reading**

- [Microsoft Ignite 2026 Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/) — Copilot, D365 plugins, Security, Perception

- [AI agents in Dynamics 365 Sales](https://learn.microsoft.com/en-us/dynamics365/sales/ai-agent-overview) (Microsoft Learn, updated Nov 2026)

- [Autonomous agents in D365 Customer Service and Contact Center](https://learn.microsoft.com/dynamics365/contact-center/administer/autonomous-agents-overview)

- [Security Copilot inclusion in Microsoft 365 E5 and E7](https://learn.microsoft.com/en-us/copilot/security/security-copilot-inclusion)

- [Microsoft Copilot harness blog](https://www.microsoft.com/en-us/copilot/blog/copilot-studio/the-github-copilot-harness-in-copilot-studio-is-now-the-microsoft-copilot-harness/) (Oct 2026)
