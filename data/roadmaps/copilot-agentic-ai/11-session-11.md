# Session 11: Microsoft Azure Basics

![3D sketch · the Azure hierarchy](assets/img/roadmap/image16.png)

3D sketch · the Azure hierarchy

Azure is Microsoft's public cloud: you rent servers, storage, databases, networking and AI, and pay for what you use. The most important point for a CRM developer: Dynamics 365 and Dataverse themselves run on Azure, so learning Azure is the next step of CRM expertise, not a separate world.

## 1. What is Microsoft Azure?

Azure is a cloud computing platform where you use computing power, storage and managed services over the internet without buying hardware.

**An analogy:** instead of running your own generator, you get an electricity connection — you pay for the electricity you use, and maintenance is the company's responsibility.

| Model                 | What you get                                            | Azure example                                              |
|-----------------------|---------------------------------------------------------|------------------------------------------------------------|
| IaaS (Infrastructure) | Virtual machines and networks; you manage the OS        | Azure Virtual Machines                                     |
| PaaS (Platform)       | Only code and data; Microsoft manages the servers       | App Service, Azure Functions, Azure SQL, Microsoft Foundry |
| SaaS (Software)       | A ready-made application                                | Microsoft 365, Dynamics 365 (they run on Azure)            |

## 2. The main purpose of Azure

- **Infrastructure without hardware:** a server or database in minutes, without the cost of buying and maintaining it.

- **Scale:** add resources when load grows and reduce them when it drops (autoscale).

- **Global reach:** regions around the world; keep a client's data in their own region.

- **Managed services:** patching, backup and high availability are Microsoft's responsibility.

- **Security and compliance:** Entra ID, encryption, network isolation, compliance certifications.

- **AI at scale:** Microsoft Foundry, models and AI tools — the real focus of this track.

## 3. Core concepts: how Azure is structured

Everything in Azure lives in a hierarchy; once you understand it, both the portal and billing become easy.

1.  **Microsoft Entra ID tenant** — the organization's identity (the same one Dynamics 365 and Microsoft 365 use).

2.  **Management groups** — apply policies to many subscriptions at once.

3.  **Subscription** — the boundary for billing and limits; DEV and PROD often use separate subscriptions.

4.  **Resource group** — a logical folder for one project's resources; delete it and everything inside is deleted.

5.  **Resource** — the actual service: a Function App, a Storage account, a Foundry resource, an AI Search service.

| Concept                    | In one line                                                      | What it means for a Dynamics 365 developer                          |
|----------------------------|------------------------------------------------------------------|---------------------------------------------------------------------|
| Region / availability zone | The data center's location, and separate buildings inside it     | A region that meets the client's data residency requirement         |
| Entra ID                   | Users, groups, app registrations, managed identities             | Dataverse application users and S2S auth — already familiar        |
| Managed identity           | A resource's own identity, without a password                    | An Azure Function calls Dataverse or Foundry without a secret       |
| RBAC                       | Role-based access (Owner, Contributor, Reader + service roles)   | Who can create a Foundry project or run an agent                    |
| Azure Policy and tags      | Rules and labels on every resource                               | Cost-center tags, approved regions only                             |
| ARM / Bicep / Terraform    | Infrastructure as code                                           | Every environment identical, deployed from a pipeline               |
| Cost Management            | Budgets, alerts, cost analysis                                   | Controlling credits or PAYG spending                                |

## 4. The most useful Azure services for a Dynamics 365/Power Platform developer

| Service               | What it does                              | Dynamics 365 example                                                                     |
|-----------------------|-------------------------------------------|------------------------------------------------------------------------------------------|
| Azure Functions       | Serverless code (C#, Python, JS)          | Offloading heavy plugin work; a custom connector's backend; hosting a custom MCP server |
| Azure Service Bus     | Queues and topics (reliable messaging)    | Dataverse service endpoint → Service Bus → async integration                             |
| Azure Event Grid      | Event routing                             | Delivering Dataverse events to other systems                                             |
| Logic Apps            | Enterprise low-code integration           | SAP, EDI, B2B workflows                                                                  |
| API Management        | Publishing, securing and throttling APIs  | A gateway for the APIs behind custom connectors                                          |
| Key Vault             | Secrets, keys, certificates               | API keys; secrets for Power Platform environment variables                               |
| Storage (Blob)        | Files and documents                       | Documents for RAG, attachment archives                                                   |
| Azure SQL / Cosmos DB | Databases, with vector search             | A reporting store, agent memory, embeddings                                              |
| Application Insights  | Telemetry, logs, traces                   | Dataverse telemetry, tracing for Functions and agents                                    |
| Microsoft Foundry     | The platform for AI apps and agents       | CRM agents, models, evaluations (Session 12)                                             |
| Azure AI Search       | Search and vector retrieval               | A RAG knowledge base over documents (Session 16)                                         |
| Microsoft Fabric      | Analytics and data platform               | CRM data to analytics and agents through Dataverse "Link to Fabric"                      |

## 5. Tools for working with Azure

- **Azure portal** (portal.azure.com) — everything from the browser; the best place to learn.

- **Cloud Shell, Azure CLI, PowerShell** — create resources with commands.

- **Bicep / Terraform** — infrastructure as code.

- **Azure Developer CLI (azd)** — scaffold and deploy a whole app or agent project.

- **VS Code extensions** — Azure Functions, Foundry, Bicep.

- **Foundry portal** (ai.azure.com) — for models and agents.

## 6. A real-world example: Dynamics 365 + Azure + AI together

The problem: calling AI inside a plugin is risky, because sandboxed plugins have a time limit and an external call can be slow. A better pattern:

1.  A new Case is created in Dynamics 365.

2.  A Dataverse service endpoint sends a message to an Azure Service Bus queue (async).

3.  An Azure Function picks up the message.

4.  The Function calls a Foundry agent with a managed identity to classify the case (intent, priority, summary).

5.  The Function updates the Case through the Dataverse Web API (as an application user).

6.  Every step is traced in Application Insights; if it fails, Service Bus retries.

This pattern is covered in detail in Session 15 — and it's an architect-level answer in an interview.

**Official links**

- [Azure documentation](https://learn.microsoft.com/en-us/azure/)

- [Azure pricing calculator](https://azure.microsoft.com/en-us/pricing/calculator/)

- [Azure portal](https://portal.azure.com)

- [What is Microsoft Foundry?](https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry)
