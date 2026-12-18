# Session 2: Microsoft Copilot ki Different Types

![3D khaaka · 8 Copilot types](assets/img/roadmap/image4.png)

3D khaaka · 8 Copilot types

"Copilot" ek product nahi, poori family hai: har member alag user ke liye hai, magar sab ke peeche wahi buniyadi cheezein hain — LLM, aap ka data, aur tools.

## Ek nazar mein: 8 types

| Type                   | Kis ke liye                          | Kahan milta hai                                      | Agent kaise banta hai                           |
|------------------------|--------------------------------------|------------------------------------------------------|-------------------------------------------------|
| Microsoft 365 Copilot  | Har employee                         | Copilot app, Teams, Outlook, Word, Excel, PowerPoint | Agent Builder se simple agents                  |
| GitHub Copilot         | Developers                           | IDE, GitHub.com, CLI, GitHub Copilot app             | Coding agent; Copilot SDK se apps mein embed    |
| Copilot Studio         | Makers aur developers                | Copilot Studio portal + CLI                          | Main agent platform                             |
| Power Platform Copilot | Makers aur app users                 | Power Apps, Power Automate, Power Pages, Power BI    | Banane mein madad; agents Copilot Studio se     |
| Dynamics 365 Copilot   | Sellers, service reps, ERP users     | D365 apps + Copilot mein D365 plugins                | Prebuilt agents; Copilot Studio se extend       |
| Security Copilot       | Security aur IT teams                | Defender, Entra, Intune, Purview, standalone portal  | Built-in security agents + Agent Builder        |
| Custom Copilot         | Jo organization apna assistant chahe | Teams, website, apps, Copilot                        | Declarative, Copilot Studio ya pro-code         |
| Autonomous Agents      | Business processes                   | Background mein, triggers aur schedules par          | Copilot Studio triggers, D365 agents, Autopilot |

## 1. Microsoft 365 Copilot

Office ke rozana kaam (email, meetings, documents, analysis) mein productivity barhane wala Copilot, jo aap ke organization ke data par aap ki permissions ke andar grounded hai.

- **Features:** Chat, Cowork (kaam delegate), Office in Copilot, Teams meeting recap aur @Copilot shared context, Skills (Excel mein financial, Word mein legal), plugin registry, aur simple agents ke liye Agent Builder.

- **Use cases:** meeting recap aur action items, CRM data se proposal draft, Excel analysis, inbox triage.

- **Real example:** Sales manager kehta hai: "Kal ki Contoso QBR ke liye deck banao — last quarter ki deals, open cases aur pichli meeting ke action items." Cowork end-to-end deck tayyar karta hai.

- **License:** Microsoft 365 Copilot user license; Cowork, Code aur Autopilot jaise agentic features usage-based billing par (Session 7).

## 2. GitHub Copilot

Developers ka AI pair programmer aur coding agent, jo code likhne, review aur shipping ko tez karta hai.

- **Features:** code completions, chat, IDE mein agent mode, coding agent (issue → pull request), code review (CLI aur app mein local reviews, secret detection), GitHub Copilot CLI, aur GitHub Copilot app.

- **Aap ke use cases:** plugin code, purane Xrm.Page scripts ko formContext pattern par refactor, FakeXrmEasy se unit tests, PCF control scaffolding, Power Platform build pipelines ki YAML.

- **Real example:** "Is form script ko formContext pattern mein convert karo, ESLint errors theek karo, aur har function ka JSDoc likho."

## 3. Copilot Studio

Custom agents aur workflows banane, test karne, publish aur govern karne ka Microsoft ka main platform.

- **Features:** harness ka intekhab (Standard, Microsoft Copilot, Customer Conversation, Copilot Chat), knowledge sources, tools (connectors, workflows, prompts, REST APIs, MCP servers, computer use), topics, triggers, multi-agent orchestration, channels, analytics aur evaluation.

- **Governance:** har agent ki Microsoft Entra Agent ID, Power Platform solutions se ALM, DLP policies, Agent 365 mein visibility.

- **Use cases:** HR/IT helpdesk, website par customer service agent, Dataverse par sales assistant, invoice processing agent.

- **Real example:** Microsoft ki Customer Service and Support team ka resolution agent (Copilot harness par) August 2026 mein 35% se zyada cases bina insani madad ke resolve kar raha tha.

## 4. Power Platform Copilot

Makers ko natural language se apps, flows, websites aur reports banane mein madad, aur app users ko apps ke andar AI.

- **Power Apps:** app describe karein to tables aur app ban jati hai; model-driven apps mein users ke liye Copilot (record summaries, data par sawal).

- **Power Automate:** flow describe kar ke banwana, expressions mein madad, aur flows ke andar AI prompts.

- **Power Pages:** site generation, site par agents, AI summaries.

- **Power BI:** report banana, data par natural language sawal, Fabric IQ.

- **Real example:** "Ek model-driven app banao jo vendor onboarding track kare: Vendor, Document, Approval tables." Detail Session 3 mein.

## 5. Dynamics 365 Copilot

CRM aur ERP users ke liye built-in Copilot (assist) aur prebuilt autonomous agents (act).

- **D365 Sales agents:** Sales Qualification Agent, Sales Opportunity Agent, Sales Research Agent, Recommended Actions Agent, AI-powered Data Enrichment, aur Sales agent in Microsoft 365 Copilot.

- **D365 Customer Service agents:** Case Management Agent, Customer Intent Agent, Customer Knowledge Management Agent, Quality Evaluation Agent.

- **Copilot mein D365:** Dynamics 365 Sales plugin (Ignite 2026 par GA) se sellers Copilot ke andar account plans, meeting prep aur pipeline review karte hain; Sales MCP tools dusre agents ko bhi milte hain.

- **Sab se aham baat:** D365 Sales ke agents andar se Copilot Studio agents use karte hain (Research, Summary Synthesizer, Competitor). Jo aap Copilot Studio mein seekhenge, Microsoft khud wahi use kar raha hai.

- **Real example:** Sales Qualification Agent har naye lead ko CRM aur public web se research karta hai, fit decide karta hai, outreach email bhejta hai, aur qualified lead seller ko deta hai.

## 6. Security Copilot

Security teams ka AI analyst: alerts triage, incident investigation, threat hunting aur policy review.

- **Features:** standalone portal aur Defender, Entra, Intune, Purview ke andar embedded experiences; built-in aur partner agents; promptbooks; Agent Builder aur MCP/Graph APIs se custom security agents.

- **Billing:** Security Compute Units (SCU). Microsoft 365 E5 aur E7 customers ko har 1,000 paid users par 400 SCU mahana included milte hain (maximum 10,000 SCU).

- **Microsoft Perception** (Ignite 2026 par GA): red, blue aur green team security agents ko playbooks ke zariye ek closed loop mein chalata hai.

- **Real example:** User phishing email report karta hai → triage agent classify aur investigate karta hai → response actions recommend karta hai.

- Aap ka M365 security research background isay ek natural side-specialization banata hai.

## 7. Custom Copilot

Organization ka apna AI assistant, apne data aur processes ke saath. Banane ke teen raaste hain:

| Option                            | Kaun banata hai                        | Kab use karein                                                                                         |
|-----------------------------------|----------------------------------------|--------------------------------------------------------------------------------------------------------|
| Declarative agent (Agent Builder) | Business users                         | Simple: instructions + SharePoint knowledge + chand actions; M365 Copilot ka orchestrator use hota hai |
| Copilot Studio agent              | Makers, D365/Power Platform developers | Zyada tar business scenarios: Dataverse, connectors, workflows, multi-channel                          |
| Pro-code agent                    | Developers                             | Custom models, complex orchestration, apni hosting: Microsoft Foundry ya Microsoft Copilot SDK         |

- **Real example:** Teams mein "Policy Assistant": HR policies SharePoint se, leave balance HR system API se, aur leave request workflow se create.

- Aap ke liye default raasta Copilot Studio hai; pro-code tab jab requirement low-code se bahar nikle.

## 8. Autonomous Agents

Woh agents jo insaan ke prompt ke baghair, event ya schedule par khud kaam shuru aur mukammal karte hain — guardrails aur approvals ke andar.

- **Kaise chalte hain:** triggers (naya Dataverse record, shared mailbox mein email, schedule), apni identity (Entra Agent ID, agent accounts), business process memory, aur high-impact actions par human approval.

- **Examples:** D365 Sales Qualification Agent, Case Management Agent, shared mailbox par chalne wala Copilot Studio agent jo case bana kar reply draft kare, aur Autopilot (personal agent).

- **Governance zaroori:** least privilege, audit logs, approval steps, aur Agent 365 mein cost limits aur monitoring.

**Sources aur aage padhne ke liye**

- [Microsoft Ignite 2026 Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/) — Copilot, D365 plugins, Security, Perception

- [AI agents in Dynamics 365 Sales](https://learn.microsoft.com/en-us/dynamics365/sales/ai-agent-overview) (Microsoft Learn, updated Nov 2026)

- [Autonomous agents in D365 Customer Service aur Contact Center](https://learn.microsoft.com/dynamics365/contact-center/administer/autonomous-agents-overview)

- [Security Copilot inclusion in Microsoft 365 E5 aur E7](https://learn.microsoft.com/en-us/copilot/security/security-copilot-inclusion)

- [Microsoft Copilot harness blog](https://www.microsoft.com/en-us/copilot/blog/copilot-studio/the-github-copilot-harness-in-copilot-studio-is-now-the-microsoft-copilot-harness/) (Oct 2026)
