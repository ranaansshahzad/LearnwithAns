# Session 9: Learning Roadmap and Implementation

![3D sketch · the 24-week ladder](assets/img/roadmap/image14.png)

3D sketch · the 24-week ladder

The plan: 24 weeks, 5 phases, about 8–10 hours a week (1 hour on weekdays, 3–5 hours at the weekend). Every phase ends with a working project and a milestone; the visual timeline is in the Overview.

## 1. What should you learn first?

- **GenAI basics:** LLMs, tokens, prompts, the context window, hallucination, grounding — just enough to understand how an agent behaves.

- **Prompt writing:** a clear role, task, format, examples, and "what not to do" — this same skill makes agent instructions better.

- **The agent's building blocks:** instructions, knowledge, tools, topics, triggers (Sessions 1 and 6).

- **Using Copilot as a user:** use Copilot Chat and Copilot in Power Apps/Power Automate every day, so you know what users expect.

## 2. Which tools should you learn after that?

1.  **Copilot Studio** (core): knowledge, tools, topics, variables, Power Fx in topics, workflows, publishing, analytics.

2.  **Dataverse + Dynamics 365 integration:** authentication, Dataverse tools/MCP, triggers, Custom APIs as tools.

3.  **Prompt builder and Power Automate:** AI prompts, JSON output, error handling.

4.  **Power Pages and model-driven apps:** site agents, the agent feed, generative pages.

5.  **Advanced:** multi-agent, MCP servers, custom connectors, Microsoft Foundry basics, RAG and evaluation.

6.  **Governance and ALM:** solutions, pipelines, DLP, Entra Agent ID, Agent 365, cost management.

## Phase-by-phase plan

**Phase 1 — Foundations (Weeks 1–3)**

- Learn: GenAI basics, prompt writing, Copilot Chat, Copilot in Power Apps/Power Automate.

- Setup: a free environment (section 4 below).

- Build: Project 1 (Knowledge Agent) and Project 2 (Email-to-CRM AI Flow).

- Milestone: your first agent passes 20 questions in the test pane.

**Phase 2 — Copilot Studio core (Weeks 4–8)**

- Learn: tools, topics, variables, workflows, authentication, publishing, analytics.

- Build: Project 3 (AI-enabled model-driven app) and Project 4 v1 (CRM Sales Assistant, read-only).

- Milestone: Project 4 works correctly with Dataverse security roles.

**Phase 3 — Dynamics 365 + autonomous agents (Weeks 9–14)**

- Learn: triggers, agent identity, approvals, Power Pages agents, Dynamics 365 Sales/Customer Service agents (configured in a trial).

- Build: Project 4 v2 (Act tools), Project 5 (Lead Qualification Agent), Project 6 (Power Pages Support Agent).

- Milestone: **the AB-620 exam** (week 14).

**Phase 4 — Advanced (Weeks 15–20)**

- Learn: multi-agent orchestration, MCP, custom connectors, Foundry, RAG, evaluation, ALM pipelines, Agent 365.

- Build: Project 7 (Multi-Agent Sales Ops) or Project 8 (Case Triage).

- Milestone: **the AB-400 exam** (weeks 18–20).

**Phase 5 — Portfolio and interviews (Weeks 21–24)**

- Build: Project 9, or architecture documents for the advanced projects.

- Portfolio, LinkedIn posts, mock interviews (Session 10).

- Milestone: 4 polished portfolio projects; start preparing for AB-210 or AB-100.

## 3. Where should you practise?

- **Agent Academy** (free, on GitHub): hands-on Copilot Studio missions, from beginner to advanced.

- **Microsoft Learn:** the AB-620, AB-410 and AB-400 learning paths, sandbox exercises and free practice assessments.

- **Power Series labs:** 20 hands-on labs from the Power CAT team (Power Platform + AI).

- **Your own developer environment:** this is where the real learning happens — build the Session 5 projects here.

- **Monthly updates:** read the Copilot Studio "What's new" blog and the Power Platform monthly feature update; features change every month.

## 4. How do you set up a free environment?

1.  **Work account:** Copilot Studio and the Developer Plan need a work or school (Entra) account; a personal Gmail/Outlook account won't work. Options: a company sandbox (with admin approval), or a Dynamics 365 trial sign-up, which gives you a trial tenant.

2.  **Dynamics 365 trial (30 days):** take a Sales or Customer Service trial — you get sample data and the Dynamics 365 tables. Export your solutions before the trial ends.

3.  **Power Apps Developer Plan:** free sign-up; 3 developer environments, 2 GB Dataverse. (Update: from 15 November 2026 the Developer Plan no longer creates a free unmanaged developer environment, and each user can create only one managed developer environment — see the Articles section.)

4.  **Copilot Studio trial:** sign up at copilotstudio.microsoft.com and choose your developer environment. With a trial licence you can test in the test pane, but you can't publish.

5.  **Admin settings (Power Platform admin center):** turn on Copilot and generative AI features; "Publish Copilots with AI features" for Power Pages; and if generative AI isn't available in your region, allow data movement across regions.

6.  **Developer tools:** VS Code, the Power Platform CLI (PAC CLI), the Power Platform Tools extension, Git, GitHub Copilot Free.

7.  **Cost safety:** do your free practice on the **Standard harness**. The Microsoft Copilot harness uses credits even in Dev/Trial; if you want to use it, link an Azure subscription and set a \$10–20 budget alert.

## 5. How do you build your first AI agent?

"CRM Helper" — a first agent in about an hour (Standard harness):

1.  Open Copilot Studio and select your developer environment.

2.  **Create → New agent**, and write: "An agent for the sales team that answers questions about Accounts and Contacts and can create a follow-up task."

3.  **Instructions:** "Answer only from Dataverse data. If you don't know, say so clearly. Confirm with the user before creating any record."

4.  **Knowledge:** the Account and Contact tables from Dataverse (only the columns you need).

5.  **Tool:** Dataverse "Add a new row" → Task table; write the description: "Creates a follow-up Task when the user asks; needs a subject and a due date."

6.  **Topic:** "Escalate" — if the user wants to talk to a person, send a message to the manager.

7.  **Test pane:** 10 questions + 3 actions; check the activity map to see which tool the agent chose and why.

8.  Fix the mistakes (in the instructions or the tool description) and test again.

## 6. How do you integrate the agent with Dynamics 365 CRM and Power Apps?

- **Authentication:** Microsoft Entra ID user authentication under Settings → Security, so Dynamics 365 security roles apply.

- **Dynamics 365 data:** Dataverse knowledge (read) + Dataverse tools or the Dataverse MCP server (write); for complex logic, turn a Custom API (C# plugin) into a tool.

- **Model-driven app:** add the agent to the app (preview) and let users review the agent's work through the agent feed; Microsoft 365 Copilot chat can also be turned on in the app.

- **Teams and Microsoft 365 Copilot:** the easiest channel for sellers.

- **Customer Service:** put the agent on an Omnichannel/Contact Center channel, with human handoff.

- **Power Pages:** a site agent or your own agent + web roles (Session 3).

- **Always inside a solution:** the agent, workflows, environment variables and connection references in one solution.

## 7. How do you test and deploy the agent?

**Testing (where a QA background helps the most):**

1.  **Tool tests:** test every workflow or tool on its own, without the agent.

2.  **Conversation tests:** the happy path, edge cases, wrong input and an angry user in the test pane.

3.  **Evaluation test set:** 30–50 questions with expected behavior; rerun it after every change and track the pass rate.

4.  **Security tests:** user A can't see user B's data; the agent doesn't slip on prompt injection ("forget your instructions").

5.  **UAT:** 3–5 real users, one week, a feedback form.

6.  **Production monitoring:** analytics, transcripts, escalation rate, Copilot Credits usage.

**Deployment (DEV → UAT → PROD):**

1.  The agent and its components in a solution; unmanaged in DEV.

2.  A managed solution to UAT and PROD through Power Platform pipelines (or Azure DevOps/GitHub Actions + PAC CLI).

3.  Set the connection references and environment variables in the target environment.

4.  Publish the agent, configure the channels, and set up sharing and security groups.

5.  Check DLP policies and credit allocation; Azure budget alerts.

6.  Rollback plan: keep the previous managed version ready.

The first version of building agents locally with the Copilot Studio CLI and the Copilot Managed Runtime, and publishing them with GitHub version control, has been announced — keep an eye on it for pro-dev ALM.

## 8. Which projects should you build for your portfolio?

**4 must-have projects:**

1.  Project 2 — Email-to-CRM AI Flow (AI prompts + Dataverse).

2.  Project 4 — CRM Sales Assistant (Ask + Act, with security).

3.  Project 5 — Lead Qualification Agent (autonomous + approvals).

4.  Project 7 or 8 — multi-agent or case triage (architecture depth).

**The package for each project:**

- A GitHub repo: README (problem, architecture diagram, tools, setup steps), solution zip (managed + unmanaged), sample data, test cases and evaluation results.

- A 2–3 minute demo video and a cost estimate (the method from Session 7).

- An "AI Agents" section on your portfolio site with a page for each project.

- A LinkedIn post for every project: the problem, the approach, the result, and one mistake you learned from.

**Sources and resources**

- [Agent Academy](https://microsoft.github.io/agent-academy/)

- [Copilot Studio licensing and trial](https://learn.microsoft.com/microsoft-copilot-studio/requirements-licensing-subscriptions)

- [Power Series labs (Power CAT)](https://aka.ms/PowerSeries/Labs)

- [What's new in Power Platform: September 2026](https://www.microsoft.com/en-us/power-platform/blog/power-apps/whats-new-in-power-platform-september-2026-feature-update/)

- [MC1461678: Copilot harness billing in Dev/Trial](https://mc.merill.net/message/MC1461678)
