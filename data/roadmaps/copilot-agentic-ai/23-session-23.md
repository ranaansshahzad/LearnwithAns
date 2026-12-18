# Session 23: Generative AI Integrations

![3D khaaka · GenAI integration ke raaste](assets/img/roadmap/image30.png)

3D khaaka · GenAI integration ke raaste

Generative AI ko Power Platform aur D365 se jorne ke paanch raaste hain: AI prompts (AI Builder), Copilot Studio agents, Azure OpenAI/Foundry models (bring your own model, connector ya custom connector), Foundry agents, aur RAG knowledge. Sahi raasta is par tay hota hai ke kaam kahan ho raha hai — app, flow, agent, ya plugin.

## 1. Generative AI kya hai?

Generative AI woh AI hai jo naya content banata hai — text, summary, email, code, image — bade language models (LLMs) ki madad se. Business mein is ke chaar kaam: **summarize**, **extract** (unstructured se structured), **classify**, aur **draft**. Agentic AI isi ke upar planning aur tools jorta hai (Session 1 aur 6).

## 2. Generative AI ko Power Apps mein kaise integrate karte hain

| Tareeqa                            | Kya hota hai                                                              | Misaal                                                 |
|------------------------------------|---------------------------------------------------------------------------|--------------------------------------------------------|
| AI prompts (prompt builder)        | Apna prompt banayein, Power Apps se call karein                           | "Is complaint ka 2-line summary aur tone batao" button |
| AI functions (Power Fx)            | Summarize, classify, extract, reply, sentiment, translate jaise functions | Comment box ka sentiment label                         |
| Prompt columns (Dataverse)         | Column jo har record par prompt se value bharta hai                       | Case form par "AI summary" column                      |
| Generative pages                   | AI se bane model-driven pages                                             | Account Health page (Session 3)                        |
| Microsoft 365 Copilot chat in apps | App ke andar Copilot chat                                                 | Record ke context par sawal                            |
| Agent in app + agent feed          | Copilot Studio agent app ke andar                                         | Agent ke drafts review karna                           |

**Canvas app mein prompt chalane ke steps:**

1.  AI hub → Prompts → naya prompt; inputs define karein (jaise CaseDescription), output JSON format chunein.

2.  Prompt builder mein test (free).

3.  Canvas app mein prompt ko data/action ki tarah add karein aur button ke OnSelect mein call karein.

4.  Output label ya form fields mein dikhayein; user edit kar sake.

5.  Yaad rakhein: AI Builder use karne se app premium ho jati hai, aur runs Copilot Credits lete hain.

## 3. Dynamics 365 CRM mein Generative AI ka practical use

**Out-of-the-box (configure karein):**

- Lead/opportunity/case summaries, email drafts, meeting prep (Copilot in D365).

- Sales Qualification Agent ki research aur outreach drafts; Case Management aur Knowledge Management agents (Session 4).

- Customer Insights mein Journey Creation Agent aur content drafting.

**Custom (aap banayein):**

- Case par **prompt column**: "Customer ka masla, ab tak kya hua, agla qadam".

- Email-to-case flow mein classification aur reply draft (Session 5, Project 2).

- Opportunity par "deal risk explanation" prompt jo activities aur notes padhe.

- Copilot Studio agent jo CRM data par sawal-jawab aur updates kare.

- Plugin ke andar AI call **na** karein; async pattern use karein (Service Bus + Function, Session 15).

## 4. Azure OpenAI aur Power Platform integration

| Option                       | Kaise                                                                  | Kab                                                                         |
|------------------------------|------------------------------------------------------------------------|-----------------------------------------------------------------------------|
| Bring your own model         | Prompt builder / Copilot Studio mein Foundry ka deployed model chunein | Apna fine-tuned ya khaas model; Copilot Credits ki jagah Foundry token cost |
| Azure OpenAI connector       | Power Automate ka built-in connector (premium)                         | Flow mein seedhi completion call                                            |
| Custom connector             | OpenAPI definition + Entra/OAuth (aksar API Management ke peeche)      | Governed, reusable API ek se zyada flows/apps/agents ke liye                |
| HTTP with Microsoft Entra ID | Flow se seedha REST call                                               | Jaldi prototype                                                             |
| Foundry agent                | Copilot Studio connected agent (Session 15)                            | Complex reasoning, RAG, custom code                                         |
| Azure Function               | D365 plugin/service endpoint → Function → Foundry                      | Async, bhaari ya secure server-side kaam                                    |

Rule: AI Builder prompt sab se aasaan hai; Azure OpenAI/Foundry tab jab model choice, volume, network isolation ya cost control ki zaroorat ho.

## 5. Custom Connectors aur REST APIs ke zariye AI models jorna

**Step-by-step: Foundry/Azure OpenAI ke liye custom connector**

1.  Backend tay karein: Azure API Management (behtar) jo Foundry endpoint ko expose kare, ya Azure Function.

2.  OpenAPI (Swagger) definition likhein: ek operation jaise ClassifyEmail — input text, output intent, priority, summary.

3.  Power Automate/Power Apps → **Custom connectors** → import OpenAPI.

4.  **Security:** OAuth 2.0 (Microsoft Entra ID) behtar; API key ho to environment variable (Key Vault secret) mein.

5.  Test operation, phir connector ko solution mein daal kar connection reference banayein.

6.  Use karein: flows mein action, canvas app mein data source, Copilot Studio mein tool.

7.  DLP policy mein connector ka classification (business/non-business) set karein.

**Copilot Studio REST API tool:** OpenAPI spec se seedha tool; descriptions saaf likhein taa ke orchestrator sahi time par call kare. **MCP server** wahan behtar hai jahan tools bohat hon aur kai platforms (Copilot Studio, Foundry, GitHub Copilot) use karein.

## 6. RAG (Retrieval-Augmented Generation) kya hai?

RAG = jawab likhne se pehle relevant data dhoondo, phir model ko woh data de kar citations ke saath jawab likhwao (detail Session 6 aur 16).

| Power Platform mein RAG                                           | Kab                                                  |
|-------------------------------------------------------------------|------------------------------------------------------|
| Copilot Studio knowledge (SharePoint, Dataverse, websites, files) | Managed RAG, zyada tar internal agents               |
| Azure AI Search (Standard harness)                                | Custom index, bari collections                       |
| Foundry IQ knowledge base                                         | Kai sources, agentic retrieval, permissions ke saath |
| Dataverse knowledge                                               | CRM records par Q&A                                  |

## 7. Dataverse data par AI Agents

1.  Agent banayein (Copilot ya Standard harness) aur **Entra user authentication** on karein.

2.  Knowledge: zaroori tables aur columns (read).

3.  Tools: Dataverse actions ya Dataverse MCP server (write), confirmation ke saath.

4.  Complex logic: Custom API (C# plugin) ko tool ki tarah.

5.  Evaluation set mein security tests (user sirf apna data dekhe).

6.  Channels: Teams, Microsoft 365 Copilot, model-driven app.

Detail aur misalein: Session 4 (patterns), Session 5 (Project 4), Session 15 (Foundry + Dataverse MCP).

## 8. AI ko CRM records, customer information aur documents se jorna

| Data                                     | Kaise jorein                                                                                | Dhyan rakhein                          |
|------------------------------------------|---------------------------------------------------------------------------------------------|----------------------------------------|
| CRM records (Account, Case, Opportunity) | Dataverse knowledge/tools, prompt columns, AI functions, Dataverse MCP                      | Security roles, sirf zaroori columns   |
| Customer profile (360 view)              | Customer Insights – Data ke unified profiles bataur knowledge                               | Consent aur PII                        |
| Emails aur activities                    | Dataverse activities, Microsoft 365 Copilot ki Work IQ grounding                            | Mailbox permissions                    |
| Business documents                       | SharePoint (D365 document locations), Dataverse files/notes, AI Builder document processing | Sensitivity labels, purane versions    |
| Bari document libraries                  | Azure AI Search / Foundry IQ                                                                | Indexing schedule, permission trimming |

**Privacy checklist:** PII detection/masking (Language tool), Purview DLP aur sensitivity labels, data residency, aur model ko sirf zaroori data dena.

**Sources aur official links**

- [AI Builder: prompts, AI functions aur Copilot Credits](https://learn.microsoft.com/en-us/ai-builder/message-management)

- [Prompt model settings (bring your own model)](https://learn.microsoft.com/ai-builder/prompt-modelsettings)

- [Copilot Studio harness feature table (knowledge, tools)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/overview)

- [What is Foundry IQ?](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/what-is-foundry-iq)

- [Add a Foundry agent as a connected agent](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/add-agent-foundry)
