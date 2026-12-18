# Session 1: Copilot Basics

![3D sketch · Copilot, Agent, Copilot Studio](assets/img/roadmap/image3.png)

3D sketch · Copilot, Agent, Copilot Studio

In one line: Copilot is AI that works *with* you, an agent is AI that works *for* you, and Copilot Studio is where you build your own agents.

## 1. What is Microsoft Copilot?

Microsoft Copilot is Microsoft's AI assistant, which has now become a full "AI work platform": you ask questions, delegate work, and even build apps with natural language.

Remember that there are two separate worlds:

- **Personal Copilot** — the consumer app (Windows, web, mobile), used with a personal Microsoft account.

- **Work Copilot** — used with a Microsoft Entra work account; grounded in your organization's emails, meetings, files and business data, within your permissions. The paid licence is still called *Microsoft 365 Copilot*.

Main parts of the Copilot app (as of Sept–Nov 2026):

| Part              | What it does                                                    | Example                                                |
|-------------------|-----------------------------------------------------------------|--------------------------------------------------------|
| Chat              | Instant questions and answers, drafts, summaries                | "Summarize yesterday's Contoso meeting"                |
| Cowork            | Delegate a whole piece of work; get the end-to-end result back  | RFP response, customer briefing pack                   |
| Office in Copilot | Inside Word, Excel and PowerPoint                               | A deck or budget workbook straight from chat           |
| Code              | Apps, dashboards and trackers from natural language             | "Build a tracker of my team's open cases"              |
| Autopilot         | A persistent, proactive personal agent (own identity and memory) | Running supplier-review follow-ups by itself           |

Copilot's context comes from **Microsoft IQ**: Work IQ (emails, chats, meetings, files), Fabric IQ (business data, Power BI models), Foundry IQ (documents) and Web IQ (the web). Grounding on Dynamics 365 and Power Platform data is in public preview, which means that while writing a proposal Copilot can pull in deal history and support tickets by itself.

Note: features such as Autopilot are currently in the Frontier program (early access), so you won't see them in every tenant.

## 2. What is GitHub Copilot?

GitHub Copilot is the AI pair programmer and coding agent for developers: it writes and explains code, creates tests, reviews code, and can go from a GitHub issue all the way to a pull request by itself.

- **Where it runs:** VS Code, Visual Studio, JetBrains, GitHub.com, GitHub Copilot CLI and the GitHub Copilot app.

- **In Dynamics 365 work:** C# plugins, JavaScript web resources, PCF controls, PAC CLI scripts, unit tests and code review.

- **Example prompt:** "In this Lead plugin, add a duplicate email check on PreOperation and write its unit test."

- **Microsoft Copilot SDK** (formerly GitHub Copilot SDK): developers can embed the same agent engine inside their own applications.

## 3. Microsoft Copilot vs GitHub Copilot

| Aspect           | Microsoft Copilot (work)                             | GitHub Copilot                           |
|------------------|------------------------------------------------------|------------------------------------------|
| Who it's for     | Every knowledge worker                               | Software developers                      |
| Where it runs    | Copilot app, Teams, Outlook, Word, Excel, PowerPoint | IDE, GitHub.com, CLI, GitHub Copilot app |
| Context          | Emails, meetings, files, CRM/ERP data (Microsoft IQ) | Code repository, issues, pull requests   |
| Output           | Answers, documents, delegated tasks, apps            | Code, tests, PRs, code reviews           |
| Licence          | Microsoft 365 Copilot + usage-based features         | GitHub Copilot plans (Session 7)         |

The technology behind the two is converging: Copilot's Code feature runs on GitHub Copilot technology, and Copilot Studio's new harness is built on the same foundation.

## 4. What is Copilot Studio?

Copilot Studio is Microsoft's agent-building platform: from a low-code canvas to a pro-code CLI, this is where you build, test, publish and govern custom agents and workflows.

An agent is built from these building blocks:

- **Instructions** — the agent's role, tone and business rules.

- **Knowledge** — SharePoint, Dataverse tables, websites and files; answers are grounded in these.

- **Tools** — connectors, workflows (Power Automate), prompts, REST APIs, MCP servers and computer use.

- **Topics** — fixed conversation paths, where you need a predictable flow.

- **Triggers** — the agent runs by itself on an event (a new record, an email, a schedule).

- **Channels** — Teams, Microsoft 365 Copilot, a website, Power Pages, Dynamics 365 Customer Service.

Copilot Studio runs on Power Platform: environments, Dataverse, solutions, DLP policies and pipelines. Your DEV → UAT → Prod ALM experience applies directly here.

The **harness** is the agent's orchestration engine, which handles reasoning, planning and tool use. Copilot Studio has four harnesses: Standard, Microsoft Copilot (formerly the GitHub Copilot harness), Customer Conversation, and the Copilot Chat harness (details in Session 21). In Microsoft's own evaluation, the new harness passes considerably more tasks than Standard, and when a tool fails it doesn't give up — it tries again.

Important 2026 additions: every new agent automatically gets a Microsoft Entra Agent ID; agent accounts, business process memory and triggers make agents persistent and proactive; and the first version of developing Copilot Studio agents locally and publishing them from the CLI has been announced.

Example: a "Sales Assistant" agent that reads the user's open opportunities from Dataverse, flags stale deals, drafts a follow-up email and creates a Task record through a workflow.

## 5. What is an AI agent?

An AI agent is software that takes a goal, makes its own plan, takes actions with tools, checks the result and changes course when needed — it doesn't just reply with text.

Every agent has five parts:

1.  **Model (brain)** — the LLM that understands and decides.

2.  **Instructions** — role, boundaries and business rules.

3.  **Knowledge** — the data its answers are grounded in.

4.  **Tools/Actions** — creating or updating records, sending email, calling APIs.

5.  **Memory and triggers** — remembering earlier context and running by itself on events.

An analogy: a chatbot is like a receptionist who answers FAQs. An agent is like a junior employee: you give it a task, and it completes the work in your systems with the permissions you gave it, then reports back.

Dynamics 365 example: "When a new lead arrives, research the company, score it using BANT, assign the right owner, and draft an intro email for approval."

## 6. What is agentic AI?

Agentic AI is the approach in which AI systems do multi-step work with autonomy: plan → act → observe → adjust, often with several agents working together.

- **Goal-driven** — not "write a summary" but "resolve this case".

- **Tool use** — actions in real systems.

- **Memory** — earlier steps and business context are remembered.

- **Autonomy levels** — only suggesting, acting with approval, or acting alone within guardrails.

- **Multi-agent** — an orchestrator agent splits the work among specialist agents.

- **Long-running** — work that runs for hours or days (Autopilot, persistent agents).

A real-world signal: in August 2026, Microsoft's own support team's resolution agent was resolving more than 35% of cases without human help.

## 7. Generative AI vs agentic AI

| Aspect           | Generative AI                          | Agentic AI                                                                                       |
|------------------|----------------------------------------|--------------------------------------------------------------------------------------------------|
| Core job         | Creating content (text, images, code)  | Achieving a goal (taking actions)                                                                |
| Who drives it    | A person gives a prompt at every step  | A goal or an event; the agent chooses the next step itself                                       |
| Output           | Drafts, summaries, answers             | Updated records, sent emails, a completed process                                                |
| Tools            | Not required                           | A core part (APIs, connectors, workflows)                                                        |
| Risk             | A wrong answer                         | A wrong action, so governance and approvals are essential                                        |
| D365 example     | "Write a summary of this case"         | "Classify and route every new case, draft a reply, and escalate when the SLA is at risk"         |

Generative AI is the engine of agentic AI: an agent uses an LLM inside, but surrounds it with a structure of planning, tools and memory.

## 8. The main purpose of Copilot and AI agents

Copilot's purpose is to boost people's productivity (assist); an agent's purpose is to handle a whole process, or part of it, by itself (act).

- **Saving time** — emails, summaries, data entry, meeting notes.

- **Better decisions** — insights from CRM data: which deal is at risk, which customer might churn.

- **Automation that needs judgement** — where Power Automate's fixed rules aren't enough (unstructured email, understanding intent).

- **24/7 engagement** — customer self-service and lead responses within minutes.

- **Scale** — the same team handles more volume, while people focus on exceptions and relationships.

## 9. Types of AI agents in use today

| Category              | What they do                                                   | Microsoft example                                                   |
|-----------------------|----------------------------------------------------------------|---------------------------------------------------------------------|
| Customer service      | Case triage, self-service chat, intent, reply drafts           | D365 Customer Service agents, Copilot Studio customer-facing agents |
| Sales                 | Lead qualification, account research, meeting prep, follow-ups | D365 Sales plugin in Copilot, D365 Sales agents (Session 4)         |
| Employee self-service | HR policies, IT helpdesk, onboarding                           | Copilot Studio agents in Teams                                      |
| Personal productivity | Briefs, follow-ups, recurring work                             | Cowork, Autopilot                                                   |
| Coding                | Code, tests, reviews, PRs                                      | GitHub Copilot coding agent                                         |
| Security              | Alert triage, investigation, threat hunting                    | Microsoft Perception agents                                         |
| IT operations         | Incident investigation, database health                        | Azure SRE Agent, database agents                                    |
| Computer use          | Operating legacy apps without APIs                             | Windows 365 for Agents (Copilot Studio tool)                        |
| Finance/ERP           | Requisitions, purchase orders, source-to-pay                   | D365 ERP apps plugin in Copilot                                     |
| Data/analytics        | Natural-language questions over business data                  | Fabric data agents, Fabric IQ                                       |

For a Dynamics 365 developer, the categories in highest demand are customer service and sales agents, because both are built on Dataverse and Dynamics 365.

**Sources and further reading**

- [Microsoft Ignite 2026 Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/) — Copilot, Microsoft IQ, Agent 365, Foundry, Windows 365 for Agents

- [Introducing the new Copilot with Home, Code and Autopilot](https://blogs.microsoft.com/blog/2026/09/25/introducing-the-new-copilot-with-home-code-and-autopilot/) (Sept 25, 2026)

- [The GitHub Copilot harness is now the Microsoft Copilot harness](https://www.microsoft.com/en-us/copilot/blog/copilot-studio/the-github-copilot-harness-in-copilot-studio-is-now-the-microsoft-copilot-harness/) (Oct 28, 2026)

- [Copilot Studio: Entra Agent ID and harness updates](https://www.microsoft.com/microsoft-copilot/blog/copilot-studio/new-and-improved-github-copilot-harness-agent-skills-and-richer-context/) (Sept 2026)

- [Copilot Studio documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/)

- [Agent Academy — free hands-on Copilot Studio training](https://microsoft.github.io/agent-academy/)
