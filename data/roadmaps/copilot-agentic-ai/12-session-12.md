# Session 12: Microsoft Foundry (Azure AI Foundry)

![3D khaaka · Microsoft Foundry ke hisse](assets/img/roadmap/image17.png)

3D khaaka · Microsoft Foundry ke hisse

Microsoft Foundry (pehle Azure AI Foundry) Azure par AI apps aur agents banane ki "factory" hai: models, agents, tools, knowledge, evaluation aur governance ek hi Azure resource ke neeche. Copilot Studio agar business-process agents ka low-code ghar hai, to Foundry pro-code AI ka.

## 1. Microsoft Foundry kya hai?

Foundry ek unified Azure platform-as-a-service hai jo agents, models aur tools ko ek management grouping mein rakhta hai, tracing, monitoring, evaluations aur enterprise setup ke saath. RBAC, networking aur policies ek hi Azure resource par lagte hain.

**Naam badalne ki history (interview mein zaroor poochte hain):**

| Pehle                                             | Ab                                                       |
|---------------------------------------------------|----------------------------------------------------------|
| Azure AI Studio → Azure AI Foundry                | Microsoft Foundry                                        |
| Azure Cognitive Services → Azure AI Services      | Foundry Tools                                            |
| Hub + Azure OpenAI + AI Services (alag resources) | Ek Foundry resource, andar projects                      |
| Assistants API (threads, runs)                    | Responses API (conversations, responses, agent versions) |
| Har mahine naya api-version                       | Stable v1 routes (/openai/v1/)                           |

Purane hub-based projects "Foundry (classic)" portal mein milte hain; naya kaam Foundry projects par hota hai. Maujooda Azure OpenAI resource ko endpoint aur keys rakhte hue Foundry resource mein upgrade kiya ja sakta hai.

## 2. Foundry ke main components

| Component                        | Kya karta hai                                                                                                           | Misaal                                         |
|----------------------------------|-------------------------------------------------------------------------------------------------------------------------|------------------------------------------------|
| **Foundry Models**               | 10,000+ models ka catalog: Microsoft, OpenAI, Anthropic, Meta, Mistral, DeepSeek aur dusre; model router aur benchmarks | Ek task ke liye GPT, dusre ke liye sasta model |
| **Foundry Agent Service**        | Prompt agents, voice agents aur hosted agents ko chalana, scale aur publish karna                                       | CRM case-triage agent (Session 14)             |
| **Foundry Tools**                | Speech, Language, Translator, Vision, Document Intelligence, Content Safety                                             | Invoice OCR, Urdu-English translation          |
| **Foundry IQ**                   | Enterprise knowledge par agentic retrieval (Azure AI Search par based), citations ke saath                              | SharePoint contracts par RAG                   |
| **Toolboxes aur tool catalog**   | Web search, file search, code interpreter, MCP servers, OpenAPI, functions — ek managed MCP endpoint par                | Dataverse MCP server ko agent ka tool banana   |
| **Observability aur evaluation** | Tracing, evaluations, dashboards, agent optimizer                                                                       | Har release se pehle quality check             |
| **Foundry Control Plane**        | Identity, policy, security, cost aur agents ki fleet ka governance                                                      | Kaunse models aur tools allowed hain           |
| **Foundry Local**                | Models device ya apne server par chalana                                                                                | Offline ya edge scenarios                      |
| **Azure Machine Learning**       | Classic ML aur custom model training (Foundry ka hissa)                                                                 | Churn prediction model                         |

## 3. Foundry ka resource model

1.  Azure subscription mein **Foundry resource** banayein (region chunein).

2.  Us ke andar **projects** — har team ya use case ka alag project.

3.  Project mein **model deployments**, **agents**, **connections** (AI Search, storage, MCP servers) aur **evaluations**.

4.  Access RBAC se: kaun model deploy kare, kaun agent chalaye.

5.  Portal: [ai.azure.com](https://ai.azure.com); code se: project endpoint + SDK.

## 4. Foundry kis kaam aata hai?

- **Custom AI apps:** apni web/mobile app mein chat, summarization, extraction.

- **Pro-code agents:** apni orchestration logic, multi-agent systems, custom protocols.

- **RAG at scale:** lakhon documents par knowledge base, permissions ke saath.

- **Document processing:** invoices, contracts, forms se structured data.

- **Voice agents:** call center ke liye real-time voice agents.

- **Model choice aur tuning:** models compare, fine-tune, evaluate aur route karna.

- **Governance:** organization ke saare agents aur models ka ek control plane.

## 5. Foundry ke developer surfaces

| Surface                             | Kis ke liye                                                                     |
|-------------------------------------|---------------------------------------------------------------------------------|
| Foundry portal                      | Models explore karna, playground, bina code prompt agent                        |
| SDKs (Python, C#, JavaScript, Java) | Applications aur agents code mein                                               |
| Azure Developer CLI (azd)           | Hosted agent projects scaffold, test aur deploy                                 |
| VS Code + Foundry extension         | Editor mein agents build aur debug                                              |
| Coding agents + MCP                 | GitHub Copilot ya Claude Code se Foundry chalana (Foundry Skill aur MCP server) |

Aap ke liye: C# SDK se shuru karein — plugins ki wajah se C# aap ki mazboot zubaan hai.

## 6. Foundry aur Copilot Studio mein farq

| Pehlu         | Copilot Studio                                           | Microsoft Foundry                                        |
|---------------|----------------------------------------------------------|----------------------------------------------------------|
| Asal audience | Makers, Power Platform/D365 developers                   | Pro developers, AI engineers, data scientists            |
| Build style   | Low-code canvas, topics, Power Fx, CLI                   | Code-first (SDKs, containers) + portal                   |
| Hosting       | Power Platform environments                              | Azure subscription, Foundry resource                     |
| Data          | Dataverse, SharePoint, 1,000+ Power Platform connectors  | Foundry IQ, AI Search, Azure data services, MCP, OpenAPI |
| Models        | Microsoft-managed choices + bring your own Foundry model | Poora catalog, fine-tuning, model router                 |
| Channels      | Teams, M365 Copilot, website, Power Pages, D365          | API endpoint, Teams/M365 Copilot publish, A2A, apps      |
| ALM           | Solutions, pipelines                                     | Azure DevOps/GitHub, Bicep, azd                          |
| Billing       | Copilot Credits (Power Platform)                         | Azure consumption: tokens, tools, compute                |
| Governance    | PPAC, DLP, Agent 365                                     | Azure RBAC, Policy, Foundry Control Plane, Agent 365     |

**Kab kya chunein:**

- Business process, CRM data, Teams users, jaldi delivery → **Copilot Studio**.

- Custom code, bari RAG, apni orchestration, fine-tuned model, ya API ke peeche AI → **Foundry**.

- Enterprise scenario jahan dono chahiye → Copilot Studio front door, Foundry agent backend (Session 17).

**Sources aur official links**

- [What is Microsoft Foundry?](https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry) (Microsoft Learn, updated Sept 2026)

- [What is Foundry Agent Service?](https://learn.microsoft.com/en-us/azure/foundry/agents/overview) (updated Oct 2026)

- [Foundry Models overview](https://learn.microsoft.com/en-us/azure/foundry/concepts/foundry-models-overview)

- [Foundry Control Plane](https://learn.microsoft.com/en-us/azure/foundry/control-plane/overview)

- [Microsoft Ignite 2026 Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/) — continuous improvement, new models, Foundry IQ
