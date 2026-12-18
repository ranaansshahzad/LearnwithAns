# Session 23: Generative AI Integrations

![3D sketch · routes for GenAI integration](assets/img/roadmap/image30.png)

3D sketch · routes for GenAI integration

There are five routes for connecting generative AI to Power Platform and Dynamics 365: AI prompts (AI Builder), Copilot Studio agents, Azure OpenAI/Foundry models (bring your own model, a connector or a custom connector), Foundry agents, and RAG knowledge. The right route depends on where the work happens — in an app, a flow, an agent or a plugin.

## 1. What is generative AI?

Generative AI is AI that creates new content — text, summaries, emails, code, images — with the help of large language models (LLMs). In business it does four jobs: **summarize**, **extract** (structured data from unstructured), **classify** and **draft**. Agentic AI adds planning and tools on top of it (Sessions 1 and 6).

## 2. How do you integrate generative AI into Power Apps?

| Method                             | What happens                                                                  | Example                                                       |
|------------------------------------|-------------------------------------------------------------------------------|---------------------------------------------------------------|
| AI prompts (prompt builder)        | Build your own prompt and call it from Power Apps                             | A "Give a 2-line summary and the tone of this complaint" button |
| AI functions (Power Fx)            | Functions such as summarize, classify, extract, reply, sentiment, translate   | A sentiment label for a comment box                           |
| Prompt columns (Dataverse)         | A column that fills its value from a prompt for every record                  | An "AI summary" column on the Case form                       |
| Generative pages                   | Model-driven pages built with AI                                              | The Account Health page (Session 3)                           |
| Microsoft 365 Copilot chat in apps | Copilot chat inside the app                                                   | Questions in the context of a record                          |
| Agent in app + agent feed          | A Copilot Studio agent inside the app                                         | Reviewing the agent's drafts                                  |

**Steps to run a prompt in a canvas app:**

1.  AI hub → Prompts → a new prompt; define the inputs (such as CaseDescription) and choose JSON as the output format.

2.  Test it in the prompt builder (free).

3.  Add the prompt to the canvas app as data/an action and call it from a button's OnSelect.

4.  Show the output in a label or form fields, where the user can edit it.

5.  Remember: using AI Builder makes the app premium, and runs consume Copilot Credits.

## 3. Practical uses of generative AI in Dynamics 365 CRM

**Out of the box (configure them):**

- Lead/opportunity/case summaries, email drafts, meeting prep (Copilot in Dynamics 365).

- The Sales Qualification Agent's research and outreach drafts; the Case Management and Knowledge Management agents (Session 4).

- The Journey Creation Agent and content drafting in Customer Insights.

**Custom (you build them):**

- A **prompt column** on Case: "The customer's problem, what has happened so far, the next step".

- Classification and a reply draft in an email-to-case flow (Session 5, Project 2).

- A "deal risk explanation" prompt on Opportunity that reads activities and notes.

- A Copilot Studio agent that answers questions and makes updates on CRM data.

- **Don't** call AI inside a plugin; use the async pattern (Service Bus + Function, Session 15).

## 4. Azure OpenAI and Power Platform integration

| Option                       | How                                                                          | When                                                                         |
|------------------------------|------------------------------------------------------------------------------|------------------------------------------------------------------------------|
| Bring your own model         | Choose a Foundry-deployed model in the prompt builder / Copilot Studio       | Your own fine-tuned or specialized model; Foundry token cost instead of Copilot Credits |
| Azure OpenAI connector       | Power Automate's built-in connector (premium)                                | A direct completion call in a flow                                           |
| Custom connector             | An OpenAPI definition + Entra/OAuth (often behind API Management)            | A governed, reusable API for several flows/apps/agents                       |
| HTTP with Microsoft Entra ID | A direct REST call from a flow                                               | A quick prototype                                                            |
| Foundry agent                | A Copilot Studio connected agent (Session 15)                                | Complex reasoning, RAG, custom code                                          |
| Azure Function               | Dynamics 365 plugin/service endpoint → Function → Foundry                    | Async, heavy or secure server-side work                                      |

Rule: an AI Builder prompt is the easiest; use Azure OpenAI/Foundry when you need model choice, volume, network isolation or cost control.

## 5. Connecting AI models through custom connectors and REST APIs

**Step by step: a custom connector for Foundry/Azure OpenAI**

1.  Decide on the backend: Azure API Management (better), which exposes the Foundry endpoint, or an Azure Function.

2.  Write the OpenAPI (Swagger) definition: one operation such as ClassifyEmail — input text, output intent, priority, summary.

3.  Power Automate/Power Apps → **Custom connectors** → import the OpenAPI.

4.  **Security:** OAuth 2.0 (Microsoft Entra ID) is better; if you use an API key, keep it in an environment variable (a Key Vault secret).

5.  Test the operation, then add the connector to a solution and create a connection reference.

6.  Use it: as an action in flows, a data source in a canvas app, and a tool in Copilot Studio.

7.  Set the connector's classification (business/non-business) in the DLP policy.

**The Copilot Studio REST API tool:** a tool straight from an OpenAPI spec; write clear descriptions so the orchestrator calls it at the right time. An **MCP server** is better where there are many tools used across several platforms (Copilot Studio, Foundry, GitHub Copilot).

## 6. What is RAG (retrieval-augmented generation)?

RAG = before writing the answer, find the relevant data, then give it to the model to write the answer with citations (details in Sessions 6 and 16).

| RAG in Power Platform                                             | When                                                    |
|-------------------------------------------------------------------|---------------------------------------------------------|
| Copilot Studio knowledge (SharePoint, Dataverse, websites, files) | Managed RAG, for most internal agents                   |
| Azure AI Search (Standard harness)                                | Custom indexes, large collections                       |
| Foundry IQ knowledge base                                         | Several sources, agentic retrieval, with permissions    |
| Dataverse knowledge                                               | Q&A over CRM records                                    |

## 7. AI agents on Dataverse data

1.  Build the agent (Copilot or Standard harness) and turn on **Entra user authentication**.

2.  Knowledge: the tables and columns you need (read).

3.  Tools: Dataverse actions or the Dataverse MCP server (write), with confirmation.

4.  Complex logic: a Custom API (C# plugin) as a tool.

5.  Security tests in the evaluation set (users see only their own data).

6.  Channels: Teams, Microsoft 365 Copilot, a model-driven app.

Details and examples: Session 4 (patterns), Session 5 (Project 4), Session 15 (Foundry + Dataverse MCP).

## 8. Connecting AI to CRM records, customer information and documents

| Data                                     | How to connect it                                                                              | Watch out for                                |
|------------------------------------------|------------------------------------------------------------------------------------------------|----------------------------------------------|
| CRM records (Account, Case, Opportunity) | Dataverse knowledge/tools, prompt columns, AI functions, Dataverse MCP                         | Security roles, only the columns you need    |
| Customer profile (360 view)              | Unified profiles from Customer Insights – Data as knowledge                                    | Consent and PII                              |
| Emails and activities                    | Dataverse activities, Microsoft 365 Copilot's Work IQ grounding                                | Mailbox permissions                          |
| Business documents                       | SharePoint (Dynamics 365 document locations), Dataverse files/notes, AI Builder document processing | Sensitivity labels, outdated versions    |
| Large document libraries                 | Azure AI Search / Foundry IQ                                                                   | Indexing schedule, permission trimming       |

**Privacy checklist:** PII detection/masking (the Language tool), Purview DLP and sensitivity labels, data residency, and giving the model only the data it needs.

**Sources and official links**

- [AI Builder: prompts, AI functions and Copilot Credits](https://learn.microsoft.com/en-us/ai-builder/message-management)

- [Prompt model settings (bring your own model)](https://learn.microsoft.com/ai-builder/prompt-modelsettings)

- [Copilot Studio harness feature table (knowledge, tools)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/overview)

- [What is Foundry IQ?](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/what-is-foundry-iq)

- [Add a Foundry agent as a connected agent](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/add-agent-foundry)
