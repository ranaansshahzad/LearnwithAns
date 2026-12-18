# Session 12: Microsoft Foundry (Azure AI Foundry)

![3D sketch · the parts of Microsoft Foundry](assets/img/roadmap/image17.png)

3D sketch · the parts of Microsoft Foundry

Microsoft Foundry (formerly Azure AI Foundry) is the "factory" for building AI apps and agents on Azure: models, agents, tools, knowledge, evaluation and governance under one Azure resource. If Copilot Studio is the low-code home of business-process agents, Foundry is the home of pro-code AI.

## 1. What is Microsoft Foundry?

Foundry is a unified Azure platform-as-a-service that keeps agents, models and tools in one management grouping, with tracing, monitoring, evaluations and enterprise setup. RBAC, networking and policies apply to a single Azure resource.

**The history of name changes (often asked in interviews):**

| Before                                                | Now                                                      |
|-------------------------------------------------------|----------------------------------------------------------|
| Azure AI Studio → Azure AI Foundry                    | Microsoft Foundry                                        |
| Azure Cognitive Services → Azure AI Services          | Foundry Tools                                            |
| Hub + Azure OpenAI + AI Services (separate resources) | One Foundry resource, with projects inside               |
| Assistants API (threads, runs)                        | Responses API (conversations, responses, agent versions) |
| A new api-version every month                         | Stable v1 routes (/openai/v1/)                           |

Older hub-based projects are in the "Foundry (classic)" portal; new work happens in Foundry projects. An existing Azure OpenAI resource can be upgraded to a Foundry resource while keeping its endpoint and keys.

## 2. The main components of Foundry

| Component                        | What it does                                                                                                                   | Example                                             |
|----------------------------------|--------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------|
| **Foundry Models**               | A catalog of 10,000+ models: Microsoft, OpenAI, Anthropic, Meta, Mistral, DeepSeek and others; a model router and benchmarks   | GPT for one task, a cheaper model for another       |
| **Foundry Agent Service**        | Runs, scales and publishes prompt agents, voice agents and hosted agents                                                       | A CRM case-triage agent (Session 14)                |
| **Foundry Tools**                | Speech, Language, Translator, Vision, Document Intelligence, Content Safety                                                    | Invoice OCR, Urdu-English translation               |
| **Foundry IQ**                   | Agentic retrieval over enterprise knowledge (based on Azure AI Search), with citations                                         | RAG over SharePoint contracts                       |
| **Toolboxes and tool catalog**   | Web search, file search, code interpreter, MCP servers, OpenAPI, functions — on one managed MCP endpoint                        | Making the Dataverse MCP server an agent's tool     |
| **Observability and evaluation** | Tracing, evaluations, dashboards, agent optimizer                                                                              | A quality check before every release                |
| **Foundry Control Plane**        | Governance of identity, policy, security, cost and the fleet of agents                                                         | Which models and tools are allowed                  |
| **Foundry Local**                | Running models on a device or your own server                                                                                  | Offline or edge scenarios                           |
| **Azure Machine Learning**       | Classic ML and custom model training (part of Foundry)                                                                         | A churn prediction model                            |

## 3. Foundry's resource model

1.  Create a **Foundry resource** in your Azure subscription (choose a region).

2.  Inside it, **projects** — a separate project for each team or use case.

3.  A project holds **model deployments**, **agents**, **connections** (AI Search, storage, MCP servers) and **evaluations**.

4.  Access through RBAC: who can deploy models and who can run agents.

5.  Portal: [ai.azure.com](https://ai.azure.com); from code: the project endpoint + SDK.

## 4. What is Foundry used for?

- **Custom AI apps:** chat, summarization and extraction inside your own web or mobile app.

- **Pro-code agents:** your own orchestration logic, multi-agent systems, custom protocols.

- **RAG at scale:** a knowledge base over millions of documents, with permissions.

- **Document processing:** structured data from invoices, contracts and forms.

- **Voice agents:** real-time voice agents for call centers.

- **Model choice and tuning:** comparing, fine-tuning, evaluating and routing models.

- **Governance:** one control plane for all of an organization's agents and models.

## 5. Foundry's developer surfaces

| Surface                             | What it's for                                                                       |
|-------------------------------------|-------------------------------------------------------------------------------------|
| Foundry portal                      | Exploring models, the playground, a prompt agent without code                       |
| SDKs (Python, C#, JavaScript, Java) | Applications and agents in code                                                     |
| Azure Developer CLI (azd)           | Scaffolding, testing and deploying hosted agent projects                            |
| VS Code + Foundry extension         | Building and debugging agents in the editor                                         |
| Coding agents + MCP                 | Driving Foundry from GitHub Copilot or Claude Code (Foundry Skill and MCP server)   |

Tip: Dynamics 365 developers usually know C# well from writing plugins, so the C# SDK is a good place to start.

## 6. Foundry vs Copilot Studio

| Aspect        | Copilot Studio                                             | Microsoft Foundry                                         |
|---------------|------------------------------------------------------------|-----------------------------------------------------------|
| Core audience | Makers, Power Platform/Dynamics 365 developers             | Pro developers, AI engineers, data scientists             |
| Build style   | Low-code canvas, topics, Power Fx, CLI                     | Code-first (SDKs, containers) + portal                    |
| Hosting       | Power Platform environments                                | Azure subscription, Foundry resource                      |
| Data          | Dataverse, SharePoint, 1,000+ Power Platform connectors    | Foundry IQ, AI Search, Azure data services, MCP, OpenAPI  |
| Models        | Microsoft-managed choices + bring your own Foundry model   | The full catalog, fine-tuning, model router               |
| Channels      | Teams, Microsoft 365 Copilot, website, Power Pages, D365   | API endpoint, Teams/M365 Copilot publishing, A2A, apps    |
| ALM           | Solutions, pipelines                                       | Azure DevOps/GitHub, Bicep, azd                           |
| Billing       | Copilot Credits (Power Platform)                           | Azure consumption: tokens, tools, compute                 |
| Governance    | Power Platform admin center, DLP, Agent 365                | Azure RBAC, Policy, Foundry Control Plane, Agent 365      |

**When to choose which:**

- Business processes, CRM data, Teams users, fast delivery → **Copilot Studio**.

- Custom code, large-scale RAG, your own orchestration, a fine-tuned model, or AI behind an API → **Foundry**.

- An enterprise scenario that needs both → Copilot Studio as the front door, a Foundry agent as the backend (Session 17).

**Sources and official links**

- [What is Microsoft Foundry?](https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry) (Microsoft Learn, updated Sept 2026)

- [What is Foundry Agent Service?](https://learn.microsoft.com/en-us/azure/foundry/agents/overview) (updated Oct 2026)

- [Foundry Models overview](https://learn.microsoft.com/en-us/azure/foundry/concepts/foundry-models-overview)

- [Foundry Control Plane](https://learn.microsoft.com/en-us/azure/foundry/control-plane/overview)

- [Microsoft Ignite 2026 Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/) — continuous improvement, new models, Foundry IQ
