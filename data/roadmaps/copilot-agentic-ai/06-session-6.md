# Session 6: Agentic AI aur Advanced Concepts

![3D khaaka · advanced agents ke sutoon](assets/img/roadmap/image10.png)

3D khaaka · advanced agents ke sutoon

Agentic AI ka dil ek loop hai: model plan banata hai, tool chalata hai, result dekhta hai, aur goal poora hone tak dohrata hai. Baqi sab (RAG, MCP, multi-agent) is loop ko behtar data aur behtar tools dene ke tareeqe hain.

## 1. Agentic AI kaise kaam karti hai?

1.  **Input ya trigger:** user ka sawal, ya event (naya Lead, email, schedule).

2.  **Plan:** orchestrator (Copilot Studio mein harness) instructions, history aur available tools dekh kar agla qadam chunta hai.

3.  **Act:** tool call (Dataverse update, API, workflow) ya knowledge search.

4.  **Observe:** tool ka result padhta hai; error ho to retry ya dusra raasta.

5.  **Repeat ya finish:** goal poora? to jawab ya summary; warna phir plan.

6.  **Guardrails har step par:** permissions, approvals, content safety, cost limits.

![Agent loop · plan, act, observe, repeat](assets/img/roadmap/image11.png)

Agent loop · plan, act, observe, repeat

Plan → Act → Observe ka loop tab tak chalta hai jab tak goal poora na ho; jawab citations ke saath aata hai, aur guardrails har qadam par lagte hain.

## 2. Autonomous Agents kya hote hain?

Autonomous agent insaan ke prompt ka intezar nahi karta: event ya schedule par khud shuru hota hai aur guardrails ke andar kaam mukammal karta hai.

| Autonomy level            | Agent kya karta hai                       | Example                                |
|---------------------------|-------------------------------------------|----------------------------------------|
| 1\. Assist                | Sirf suggest                              | Reply draft, rep bhejta hai            |
| 2\. Act with approval     | Karta hai, magar approval ke baad         | Discount quote manager approve kare    |
| 3\. Act within guardrails | Khud karta hai, sirf exceptions insaan ko | Simple password-reset cases khud close |

Zaroori ajza: triggers, apni identity (Entra Agent ID, agent accounts), business process memory, audit logs, aur escalation path. Production mein Level 1 se shuru kar ke data dekh kar autonomy barhayein.

## 3. Multi-Agent Architecture kya hai?

Ek bara "sab kuch karne wala" agent ki jagah kai specialist agents, jinhein ek orchestrator coordinate karta hai.

- **Orchestrator (parent) agent:** user se baat karta hai, kaam todta hai, sahi agent ko deta hai.

- **Child agents:** usi agent ke andar specialist hisse; simple aur fast.

- **Connected agents:** alag se bane aur alag publish hone wale agents jinhein dusre agents bhi reuse kar sakte hain (jaise ek "Pricing agent" jo sales aur service dono use karein).

- **Cross-platform:** Foundry ya dusre platforms ke agents A2A (agent-to-agent) ya MCP ke zariye jorna.

**Kab multi-agent?** jab domains alag hon (pricing vs legal), teams alag hon, ya ek agent ke tools aur instructions itne zyada ho jayein ke orchestration ghalat hone lage.

**Kab nahi?** chhota scope ho to ek agent behtar: kam latency, kam cost, aasaan debugging.

## 4. AI Agent aur Power Automate Flow mein farq

| Pehlu      | Power Automate Flow                           | AI Agent                                             |
|------------|-----------------------------------------------|------------------------------------------------------|
| Logic      | Deterministic: har baar same steps            | Probabilistic: model har baar raasta chunta hai      |
| Input      | Structured (fields, events)                   | Unstructured bhi (email, chat, documents)            |
| Faisla     | If/else rules, aap ne pehle se likhe          | Instructions aur context se judgement                |
| Testing    | Fixed test cases, predictable output          | Evaluation sets, pass rate, edge cases               |
| Best for   | Approvals, sync, notifications, data movement | Triage, research, conversation, multi-step judgement |
| Cost model | Flow runs / Power Automate licensing          | Copilot Credits (har model call aur tool use)        |

Behtareen design dono ko milata hai: agent "kya karna hai" decide kare, flow "kaise karna hai" reliably kare.

## 5. AI Agent tools aur actions kaise execute karta hai?

1.  Har tool ka **naam, description aur input/output schema** hota hai — model inhi ko padh kar tool chunta hai. Is liye acchi description likhna asal "programming" hai.

2.  Model user ki baat se **parameters bharta hai** (jaise opportunity ka naam, nayi stage); kuch missing ho to user se poochta hai.

3.  Platform tool chalata hai (connector, workflow, API, MCP tool) aur result model ko wapas deta hai.

4.  Model result se agla qadam tay karta hai; error par retry ya alternative.

5.  Sensitive tools par **confirmation ya approval** lagayein.

**Common ghaltiyan:** milte julte naam wale do tools, vague descriptions, bohat zyada tools ek agent mein, aur write tools bina confirmation ke.

## 6. Knowledge Sources kya hotay hain?

Knowledge woh data hai jis se agent jawab ko ground karta hai, taa ke model andaza na lagaye.

| Source                       | Kis cheez ke liye                         |
|------------------------------|-------------------------------------------|
| SharePoint / OneDrive        | Policies, product docs, SOPs              |
| Dataverse tables             | CRM records: accounts, cases, products    |
| Public websites              | Product pages, public FAQs                |
| Uploaded files               | Chhote, kam badalne wale documents        |
| Azure AI Search / Foundry IQ | Bari document collections, custom indexes |
| Connectors / Fabric          | ServiceNow, Salesforce, analytics data    |

Knowledge = padhna. Tools = karna. Interview mein yeh farq zaroor batayein.

## 7. RAG (Retrieval-Augmented Generation) kya hai?

RAG ka matlab: jawab likhne se pehle relevant data dhoondo, phir model ko woh data de kar jawab likhwao.

1.  **Ingest:** documents ko chunks mein todna.

2.  **Embed aur index:** chunks ke vectors bana kar search index mein rakhna.

3.  **Retrieve:** sawal aaye to keyword + vector (hybrid) search aur semantic ranking se top chunks nikalna.

4.  **Augment:** woh chunks prompt mein dalna.

5.  **Generate:** model sirf unhi par jawab likhe, citations ke saath.

**Agentic retrieval:** mushkil sawal par agent khud kai searches plan karta hai aur results jorta hai (Foundry IQ yahi karta hai; knowledge graphs preview mein).

**RAG kahan fail hota hai:** purane documents, ghalat chunking, permissions ka khayal na rakhna, aur aisa sawal jiska jawab data mein hai hi nahi.

## 8. APIs aur Custom Connectors ke through Agents kaise integrate hote hain?

| Raasta             | Kya hai                                                                             | Kab use karein                                             |
|--------------------|-------------------------------------------------------------------------------------|------------------------------------------------------------|
| Prebuilt connector | Power Platform ka ready connector                                                   | Dataverse, Outlook, SharePoint, ServiceNow                 |
| Custom connector   | Aap ki REST API ki OpenAPI definition + auth                                        | Internal ERP/pricing API, reuse flows aur agents dono mein |
| REST API tool      | Agent mein seedha API tool                                                          | Jaldi integration, ek hi agent ke liye                     |
| MCP server         | Model Context Protocol: tools ka standard "plug" jo koi bhi MCP client use kar sake | Dataverse MCP, Sales MCP, apne MCP servers                 |
| A2A                | Agent-to-agent protocol                                                             | Dusre platform ke agent ko delegate karna                  |

**MCP ek line mein:** jaise USB har device ke liye ek standard port hai, waise MCP tools ke liye standard hai — ek baar server banao, Copilot Studio, Foundry, GitHub Copilot sab use kar sakte hain.

**Security:** OAuth/Entra auth, least privilege, aur bahar se aane wale content mein chhupi instructions (prompt injection) se bachao. Agent 365 aur Entra ab MCP servers ko govern aur firewall kar sakte hain.

## 9. Azure AI Foundry aur Copilot Studio ka role

Azure AI Foundry ka naya naam **Microsoft Foundry** hai. Dono ek dusre ke mukabil nahi, saathi hain.

| Pehlu        | Copilot Studio                              | Microsoft Foundry                                |
|--------------|---------------------------------------------|--------------------------------------------------|
| Kis ke liye  | Makers, D365/Power Platform developers      | Pro-code AI developers, data scientists          |
| Build style  | Low-code canvas + CLI                       | Code, SDKs, Foundry Agent Service                |
| Models       | Microsoft-managed choices                   | 11,000+ models, fine-tuning, model router        |
| Data         | Dataverse, SharePoint, connectors           | Foundry IQ, Azure AI Search, custom data         |
| Quality loop | Evaluations, analytics                      | Evaluations, agent optimizer, training           |
| Hosting      | Microsoft-managed (Copilot Managed Runtime) | Managed ya apne AKS clusters                     |
| Kab chunein  | Business process agents, D365 extensions    | Custom models, heavy RAG, complex pro-code logic |

**Aap ka raasta:** pehle Copilot Studio mein mahir hon, phir Foundry seekhein taa ke advanced cases mein Foundry agent ko Copilot Studio se jor sakein (Session 5, Project 9).

**Sources aur aage padhne ke liye**

- [Microsoft Ignite 2026 Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/) — Foundry, Microsoft IQ, Agent 365, Entra MCP controls

- [Microsoft Copilot harness blog](https://www.microsoft.com/en-us/copilot/blog/copilot-studio/the-github-copilot-harness-in-copilot-studio-is-now-the-microsoft-copilot-harness/)

- [Copilot Studio documentation](https://learn.microsoft.com/en-us/microsoft-copilot-studio/)

- [Agent Academy (hands-on)](https://microsoft.github.io/agent-academy/)
