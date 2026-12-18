# Session 3: Copilot and AI Agents in Power Platform

![3D sketch · Power Platform and Copilot Studio](assets/img/roadmap/image5.png)

3D sketch · Power Platform and Copilot Studio

AI works in two ways in Power Platform: for the maker (help with building) and for the user (help inside the app). Copilot Studio connects the two through agents.

## 1. Where is Copilot used in Power Apps?

| Where                       | Who uses it   | What happens                                                                                                                                              |
|-----------------------------|---------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------|
| Building apps (studio)      | Maker         | Tables and an app from natural language; Plans (plan designer) for planning a whole solution                                                              |
| AI coding tools             | Pro developer | The model-driven **app-builder skill** and the **canvas authoring agent plugin** (both GA, Sept 2026) — build and edit apps from GitHub Copilot CLI or Claude Code |
| Inside a model-driven app   | End user      | Microsoft 365 Copilot chat, row summaries, generative pages                                                                                              |
| Agent supervision           | End user      | **Agent feed** (GA, May 2026): see the agents' work inside the app, then approve or correct it                                                           |
| Data layer                  | Maker         | Dataverse prompt columns, business skills, Dataverse MCP server                                                                                          |

## 2. Copilot's role in canvas apps and model-driven apps

| Aspect               | Canvas apps                                                                                          | Model-driven apps                                                                                                                                                                           |
|----------------------|------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Building             | Describe the app; with the canvas authoring agent plugin, a coding agent builds screens and controls | The app-builder skill makes a plan, you approve it, then it builds tables, forms, views, generative pages, the sitemap, JS validation rules, security roles, BPFs and business rules       |
| AI for users         | Microsoft 365 Copilot chat (preview), calling AI prompts from the app                                | Microsoft 365 Copilot chat, row summaries, generative pages (now also inside a form tab or section)                                                                                        |
| Agents               | Through flows or prompts                                                                             | Agent feed + adding agents to the app; the Power Apps MCP Server gives the app's actions to agents as tools                                                                                |
| Best use             | Field and mobile scenarios, custom UI                                                                | Data-heavy work like Dynamics 365                                                                                                                                                          |

Everything the app-builder skill creates is a standard Dataverse artifact, so you can open it in the normal designers to review and fix it. If you have JavaScript web resource experience, you can QA the generated JavaScript validation rules yourself.

**Example:** an "Account Health" generative page tab on the Dynamics 365 Account form: open cases, the last 5 activities and a risk summary. The form passes the recordId to the page, so the page knows which record is open.

## 3. How is Copilot used in Power Automate?

- **Building flows:** type in the designer: "When an Opportunity is Won in Dynamics 365, post in a Teams channel and email Finance." Copilot creates a draft flow, which you then edit through chat.

- **Expressions and errors:** have Copilot write expressions and explain why a run failed.

- **AI prompts (prompt builder):** an LLM step inside the flow — classifying an email, summarizing, extracting data.

- **Licensing change:** AI Builder credits are being retired and replaced by Copilot Credits; the features stay the same. For flows that run AI prompts (such as Teams meeting → Call Log flows), confirm the capacity with your admin.

- **Calling an agent:** a Power Automate flow can call a Copilot Studio agent — the flow provides the fixed process, the agent provides judgement.

- **Agent tools:** flows built with an agent in Copilot Studio (formerly "agent flows", now workflows) become the agent's tools.

- **Desktop flows and computer use:** Copilot in Power Automate for desktop; Copilot Studio's computer-use tools for legacy apps without APIs.

**Rule of thumb:** fixed steps and rules → a flow. Unstructured input, judgement and multi-step decisions → an agent. Often the two work together.

## 4. How are AI agents implemented in Power Pages?

1.  **Prerequisites:** the tenant admin turns on "Publish Copilots with AI features" in the Power Platform admin center, and the HTTP connector must not be blocked in the environment.

2.  **Site agent:** design studio → Set up workspace → Agents → turn on the site agent. This creates an agent with generative answers in Copilot Studio that answers from the site's content (first on a trial, then on the environment's Copilot Studio capacity).

3.  **Your own agent:** use "Add agent" to add a custom agent built in Copilot Studio; one site can have several agents.

4.  **Access control:** use web roles to decide which agent each user sees (anonymous vs signed in).

5.  **Extend:** in Copilot Studio, add knowledge (KB articles), tools (Dataverse: create a case, check order status) and authentication.

6.  **Custom UI:** use the Agent API for Power Pages to build your own chat or another experience and connect it to the agent.

7.  **Test and publish:** the Copilot Studio test pane, then publishing and analytics.

**Example:** a Support Agent on a customer portal: order status from Dataverse, answers from KB articles, and, when needed, a case is created and handed off to a human agent.

The pro-code route: build sites and server logic through agentic coding with the Power Pages plugin (GitHub Copilot CLI / Claude Code, preview).

## 5. How do you integrate Copilot Studio with Power Platform?

| Integration            | How it works                                                       | Example                                              |
|------------------------|--------------------------------------------------------------------|------------------------------------------------------|
| Dataverse as knowledge | Tables become a knowledge source                                   | "Which of my opportunities close this month?"        |
| Dataverse as tools     | Dataverse connector actions or the Dataverse MCP server            | Create a lead, update a case                         |
| Power Automate         | Workflows are the agent's tools; or a flow calls the agent         | Approvals, ERP integration                           |
| Connectors             | Standard and custom connectors                                     | ServiceNow, SAP, your own REST API                   |
| Prompts                | Reusable AI steps from the prompt builder                          | Email classification                                 |
| Power Apps             | An agent in a model-driven app + the agent feed                    | Reviewing the agent's updates inside the app         |
| Power Pages            | A site agent or an existing agent + web roles                      | Customer self-service portal                         |
| ALM                    | Solutions, environment variables, connection references, pipelines | DEV → UAT → Prod                                     |
| Governance             | DLP, Managed Environments, Entra Agent ID, Agent 365               | Which connectors are allowed                         |

![Integration map · channels, agent, data and actions](assets/img/roadmap/image6.png)

Integration map · channels, agent, data and actions

Users arrive through the channels on the left, the agent makes decisions in the middle, data and actions are on the right, and governance applies to every layer at the bottom.

## 6. How are custom AI agents built?

1.  **Define the problem:** one job to be done and a success metric, such as "lead response time from 4 hours to 15 minutes".

2.  **Environment and solution:** create a solution with your own publisher prefix in a DEV environment.

3.  **Create the agent:** Copilot Studio → New agent → describe it in natural language; choose the harness.

4.  **Instructions:** role, tone, boundaries, and what it must *not* do.

5.  **Knowledge:** SharePoint, Dataverse tables, websites, files.

6.  **Tools:** Dataverse actions, connectors, workflows, prompts, MCP servers.

7.  **Topics:** wherever you need a fixed path (escalation, sensitive actions, confirmation).

8.  **Triggers:** if the agent is autonomous, trigger it on a Dataverse record, an email or a schedule.

9.  **Security:** Entra authentication, least privilege, and human approval for high-impact actions.

10. **Testing:** the test pane, evaluation test sets, edge cases and negative tests. A QA background is a big plus here.

11. **Publish:** Teams, Microsoft 365 Copilot, Power Pages or a website channel.

12. **ALM:** solution export, pipelines to UAT/Prod, environment variables, connection references.

13. **Monitor:** analytics, transcripts, Agent 365, and Copilot Credits spending.

**Sources and further reading**

- [What's new in Power Platform: September 2026](https://www.microsoft.com/en-us/power-platform/blog/power-apps/whats-new-in-power-platform-september-2026-feature-update/) — app-builder skill, canvas authoring agent, generative pages

- [Making business apps smarter with AI, Copilot and agents in Power Apps](https://microsoft.com/en-us/power-platform/blog/2026/04/15/making-business-apps-smarter-with-ai-copilot-and-agents-in-power-apps) — agent feed and the Power Apps MCP Server

- [Add an agent to a Power Pages site](https://learn.microsoft.com/en-us/power-pages/getting-started/enable-agent) (Microsoft Learn)

- [End of AI Builder credits](https://learn.microsoft.com/en-us/ai-builder/endofaibcredits) (Microsoft Learn)

- [Seamlessly embed Copilot Studio agents into Power Pages](https://www.microsoft.com/en-us/power-platform/blog/power-pages/seamlessly-embed-copilot-studio-agents-into-power-pages/) (Mar 2026)
