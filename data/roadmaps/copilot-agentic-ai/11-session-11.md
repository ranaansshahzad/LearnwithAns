# Session 11: Microsoft Azure ki Basic Understanding

![3D khaaka · Azure ki hierarchy](assets/img/roadmap/image16.png)

3D khaaka · Azure ki hierarchy

Azure Microsoft ka public cloud hai: servers, storage, databases, networking aur AI ko kiraye par lena, jitna use utna bill. Aap ke liye sab se aham baat: Dynamics 365 aur Dataverse khud Azure par chalte hain, is liye Azure seekhna aap ki CRM expertise ka agla qadam hai, alag duniya nahi.

## 1. Microsoft Azure kya hai?

Azure ek cloud computing platform hai jahan aap hardware khareede baghair computing power, storage aur managed services internet par use karte hain.

**Misaal:** apna generator lagane ki jagah bijli ka connection — jitni bijli use, utna bill, aur maintenance company ki zimmedari.

| Model                 | Kya milta hai                                       | Azure misaal                                               |
|-----------------------|-----------------------------------------------------|------------------------------------------------------------|
| IaaS (Infrastructure) | Virtual machines, networks; OS aap sambhalte hain   | Azure Virtual Machines                                     |
| PaaS (Platform)       | Sirf code aur data; servers Microsoft sambhalta hai | App Service, Azure Functions, Azure SQL, Microsoft Foundry |
| SaaS (Software)       | Tayyar application                                  | Microsoft 365, Dynamics 365 (Azure par chalte hain)        |

## 2. Azure ka main purpose

- **Hardware ke baghair infrastructure:** minutes mein server ya database, khareedne aur rakhne ka kharcha nahi.

- **Scale:** load barhe to resources barhayein, kam ho to ghatayein (autoscale).

- **Global reach:** duniya bhar ke regions; client ke data ko usi ke region mein rakhna.

- **Managed services:** patching, backup, high availability Microsoft ki zimmedari.

- **Security aur compliance:** Entra ID, encryption, network isolation, compliance certifications.

- **AI at scale:** Microsoft Foundry, models aur AI tools — yahi is track ka asal focus hai.

## 3. Core concepts: Azure ka dhaancha

Azure mein har cheez ek hierarchy mein rehti hai; yeh samajh aa jaye to portal aur billing dono aasaan ho jate hain.

1.  **Microsoft Entra ID tenant** — organization ki identity (wahi jo D365 aur M365 use karte hain).

2.  **Management groups** — kai subscriptions par policies ek saath lagana.

3.  **Subscription** — billing aur limits ki boundary; DEV aur PROD ke liye aksar alag subscriptions.

4.  **Resource group** — ek project ke resources ka logical folder; delete karein to andar sab delete.

5.  **Resource** — asal service: Function App, Storage account, Foundry resource, AI Search service.

| Concept                    | Ek line mein                                                   | D365 developer ke liye matlab                                   |
|----------------------------|----------------------------------------------------------------|-----------------------------------------------------------------|
| Region / availability zone | Data center ki location aur us ke andar alag buildings         | Client ki data residency requirement ke mutabiq region          |
| Entra ID                   | Users, groups, app registrations, managed identities           | Dataverse application user, S2S auth — aap pehle se jaante hain |
| Managed identity           | Resource ki apni identity, password ke baghair                 | Azure Function bina secret ke Dataverse ya Foundry ko call kare |
| RBAC                       | Role-based access (Owner, Contributor, Reader + service roles) | Kaun Foundry project bana ya agent chala sakta hai              |
| Azure Policy aur tags      | Rules aur labels har resource par                              | Cost center tags, sirf approved regions                         |
| ARM / Bicep / Terraform    | Infrastructure as code                                         | Har environment ek jaisa, pipeline se deploy                    |
| Cost Management            | Budgets, alerts, cost analysis                                 | Credits ya PAYG kharcha control                                 |

## 4. D365/Power Platform developer ke liye sab se kaam ki Azure services

| Service               | Kya karti hai                          | D365 misaal                                                                        |
|-----------------------|----------------------------------------|------------------------------------------------------------------------------------|
| Azure Functions       | Serverless code (C#, Python, JS)       | Plugin ka bhaari kaam offload; custom connector ka backend; custom MCP server host |
| Azure Service Bus     | Queues aur topics (reliable messaging) | Dataverse service endpoint → Service Bus → async integration                       |
| Azure Event Grid      | Events ka routing                      | Dataverse events ko dusre systems tak pohanchana                                   |
| Logic Apps            | Enterprise low-code integration        | SAP, EDI, B2B workflows                                                            |
| API Management        | APIs publish, secure aur throttle      | Custom connectors ke peeche APIs ka gateway                                        |
| Key Vault             | Secrets, keys, certificates            | API keys; Power Platform environment variables ke secrets                          |
| Storage (Blob)        | Files aur documents                    | RAG ke documents, attachments archive                                              |
| Azure SQL / Cosmos DB | Databases, vector search ke saath      | Reporting store, agent memory, embeddings                                          |
| Application Insights  | Telemetry, logs, traces                | Dataverse telemetry, Functions aur agents ki tracing                               |
| Microsoft Foundry     | AI apps aur agents ka platform         | CRM agents, models, evaluations (Session 12)                                       |
| Azure AI Search       | Search aur vector retrieval            | Documents par RAG knowledge base (Session 16)                                      |
| Microsoft Fabric      | Analytics aur data platform            | Dataverse "Link to Fabric" se CRM data analytics aur agents tak                    |

## 5. Kaam karne ke tools

- **Azure portal** (portal.azure.com) — browser se sab kuch; seekhne ke liye behtareen.

- **Cloud Shell, Azure CLI, PowerShell** — commands se resources banana.

- **Bicep / Terraform** — infrastructure as code.

- **Azure Developer CLI (azd)** — poora app ya agent project scaffold aur deploy.

- **VS Code extensions** — Azure Functions, Foundry, Bicep.

- **Foundry portal** (ai.azure.com) — models aur agents ke liye.

## 6. Real-world example: D365 + Azure + AI ek saath

Masla: plugin ke andar AI call karna risky hai, kyun ke sandbox plugin ki time limit hoti hai aur external call slow ho sakti hai. Behtar pattern:

1.  D365 mein naya Case banta hai.

2.  Dataverse service endpoint message Azure Service Bus queue mein bhejta hai (async).

3.  Azure Function message uthati hai.

4.  Function managed identity se Foundry agent ko call kar ke case classify karwati hai (intent, priority, summary).

5.  Function Dataverse Web API (application user) se Case update karti hai.

6.  Application Insights mein har step ka trace; fail ho to Service Bus retry.

Yahi pattern Session 15 mein detail se hai — aur yeh interview mein architect-level jawab hai.

**Official links**

- [Azure documentation](https://learn.microsoft.com/en-us/azure/)

- [Azure pricing calculator](https://azure.microsoft.com/en-us/pricing/calculator/)

- [Azure portal](https://portal.azure.com)

- [What is Microsoft Foundry?](https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry)
