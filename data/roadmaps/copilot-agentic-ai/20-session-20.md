# Session 20: Azure + Foundry Practical Roadmap, Pricing aur Production

![3D khaaka · Azure track ke phases](assets/img/roadmap/image26.png)

3D khaaka · Azure track ke phases

Azure track Power Platform track ke saath parallel chalta hai: har hafte 3–4 ghante extra, aur week 30 tak aap Copilot Studio + Foundry dono taraf production-ready hote hain. Azure ka bill consumption par hota hai, is liye seekhte waqt budget alerts pehle din se lagayein.

## 1. Combined roadmap: do tracks

![Combined roadmap · 2 tracks, 30 weeks, exam milestones](assets/img/roadmap/image27.png)

Combined roadmap · 2 tracks, 30 weeks, exam milestones

Power Platform track week 24 par mukammal hota hai; Azure track week 13 se Foundry agents par aata hai aur week 24 par AI-103 ke baad week 30 tak production skills.

**Azure + Foundry track ke phases:**

**B1 — Azure basics (Weeks 1–6)**

- Seekhna: subscriptions, resource groups, Entra ID, RBAC, managed identity, Functions, Service Bus, Key Vault, Cost Management (Session 11).

- Practice: Microsoft Learn sandbox + apni subscription mein budget alert ke saath.

- Optional: AZ-900.

**B2 — Foundry core (Weeks 7–12)**

- Seekhna: Foundry resource/projects, model deployments, Azure OpenAI, Foundry Tools, Document Intelligence (Sessions 12–13).

- Build: F1 (Email Intelligence API), F2 (Invoice-to-Dataverse).

- Milestone: Applied Skill "Get started developing agents in Microsoft Foundry".

**B3 — Foundry agents + RAG + integration (Weeks 13–20)**

- Seekhna: Agent Service, toolboxes, Foundry IQ, Dataverse MCP, Copilot Studio connected agents, async D365 pattern (Sessions 14–16).

- Build: F3 (Product Knowledge Agent), F4 (D365 Case Triage Service).

**B4 — Multi-agent + production (Weeks 21–30)**

- Seekhna: Agent Framework hosted agents, evaluations CI/CD, private networking, monitoring, cost optimization (Sessions 16–17).

- Build: F5 (Multi-Agent Deal Desk), F6 (Voice Agent).

- Milestone: **AI-103** (week 24), phir AZ-305/AI-500 ya AB-100 ka faisla.

Waqt kam ho to Azure track ko Power Platform track ke baad shuru karein — tab total takreeban 10 mahine.

## 2. Free learning resources

| Resource                                                                                                                                           | Kya milega                                                      |
|----------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------|
| [Microsoft Learn: Azure AI training](https://learn.microsoft.com/training/azure-ai/)                                                               | AI-103, AI-901 aur Foundry ke learning paths, sandbox exercises |
| [Foundry documentation](https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry)                                                           | Quickstarts: pehli model call, prompt agent, hosted agent       |
| [Microsoft Agent Framework](https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/)                                 | .NET/Python samples, workflows, migration guides                |
| [Get started with Foundry IQ (Learn module)](https://learn.microsoft.com/en-us/training/modules/get-started-foundry-iq/2-explore-foundry-iq)       | Knowledge bases aur agentic retrieval                           |
| [Applied Skills: Foundry agents](https://learn.microsoft.com/en-us/credentials/applied-skills/get-started-developing-agents-in-microsoft-foundry/) | Free, lab-based credential                                      |
| Microsoft AI Discord aur Microsoft Mechanics videos                                                                                                | Community help aur product demos                                |

## 3. Practice environments (free ya sasta)

- **Microsoft Learn sandbox:** bilkul free, credit card nahi; sirf us module ke exercises ke liye.

- **Azure free account:** 30 din ke liye credit (aam taur par \$200) + free services ki mahana miqdaar; credit khatam hone par khud charge nahi hota, pehle poochta hai. Har shakhs ko sirf ek dafa.

- **Azure for Students:** eligible students ke liye \$100 credit (12 mahine), credit card ke baghair; har saal renew.

- **Azure for Startups:** naye customers ke liye \$1,000 credit fori, verification ke baad zyada — agar aap freelancing/startup ke taur par kaam karein.

- **Company dev subscription:** apne manager se sandbox subscription maangein, budget ke saath.

- **Free monthly amounts:** misaal ke taur par Document Intelligence ke 500 pages aur Speech ke 0.5 million neural characters free services list mein.

**Cost guardrails (zaroor):** budget + alert (\$10–20), sirf ek resource group mein practice, kaam ke baad resource group delete, mini/nano models, aur Global Standard deployments.

## 4. Licensing aur pricing

Azure mein Foundry ka per-user license nahi hota: jo service jitni use ho, utna bill (pay-as-you-go). Agent Service agent instances ka alag charge nahi karta; kharcha models, tools aur (hosted agents mein) container compute ka hai.

| Cheez                         | Pricing model                   | Misaal (Nov 2026, Global Standard, per 1M tokens)  |
|-------------------------------|---------------------------------|----------------------------------------------------|
| GPT-5.4                       | Tokens                          | Input \$2.50, output \$15                          |
| GPT-5.4 mini                  | Tokens                          | Input \$0.75, output \$4.50 (cached input \$0.075) |
| GPT-5.4 nano                  | Tokens                          | Input \$0.20, output \$1.25                        |
| Batch deployments             | Tokens, ~50% discount           | Raat bhar ki bari jobs                             |
| Provisioned (PTU)             | Reserved capacity               | Musalsal bhaari traffic                            |
| Azure AI Search / Foundry IQ  | Tier + agentic retrieval tokens | Free tier aur free token allocation PoC ke liye    |
| Document Intelligence, Speech | Per page / per character        | Free monthly amounts, phir usage                   |
| Hosted agents, Functions      | Compute                         | Consumption ya container compute                   |

Token prices Azure retail price data se hain aur region/date ke saath badalte hain — [Azure OpenAI pricing page](https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/) aur [pricing calculator](https://azure.microsoft.com/en-us/pricing/calculator/) se confirm karein.

**Worked example: 10,000 emails/month ki triage**

- Har email: ~1,000 input tokens + ~200 output tokens → 10M input + 2M output tokens.

- GPT-5.4 mini: 10 × \$0.75 + 2 × \$4.50 = **~\$16.50/month**.

- GPT-5.4: 10 × \$2.50 + 2 × \$15 = **~\$55/month**.

- Sabaq: classification jaise kaam ke liye chhota model + evaluation; bara model sirf jahan quality ka farq saabit ho.

**Power Platform side ka bill alag:** Copilot Studio Copilot Credits aur premium licenses (Session 7). Client proposal mein dono jor kar likhein.

## 5. Deployment: DEV → UAT → PROD

1.  Har environment ke liye alag resource group ya subscription; naming aur tags.

2.  Infrastructure as code: Bicep ya azd se Foundry resource, AI Search, Functions, Key Vault.

3.  Agent definitions aur hosted agent code Git mein; GitHub Actions/Azure DevOps pipeline.

4.  **Evaluation gate:** naya agent version tabhi promote ho jab golden set par pass rate threshold se upar ho.

5.  Managed identity aur RBAC; secrets sirf Key Vault mein.

6.  Copilot Studio side: PROD Agent ID aur endpoints environment variables mein (Session 17).

## 6. Production checklist

- **Security:** Entra auth, least-privilege RBAC, private endpoints/VNet, guardrails (XPIA), Defender for Cloud, Purview.

- **Reliability:** model quota aur region confirm, retries + backoff, fallback model, zaroorat par PTU.

- **Observability:** Application Insights, Foundry tracing, alerts, dashboards.

- **Cost:** budgets, sahi model size, caching, batch jobs, model router.

- **Governance:** Foundry Control Plane, Azure Policy, Agent 365 inventory aur risk.

- **Responsible AI:** content filters, human-in-the-loop, users ko batana ke woh AI se baat kar rahe hain.

- **Operations:** runbook, incident response, rollback (pichla agent version), monthly evaluation review.

**Sources aur official links**

- [Foundry Agent Service: cost model aur enterprise capabilities](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)

- [Foundry IQ FAQ: billing aur free tier](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/foundry-iq-faq)

- [Azure for Students](https://azure.microsoft.com/free/students/) aur [Azure free account](https://azure.microsoft.com/free/)

- [GPT-5.4 mini Azure pricing (retail price data)](https://www.azurespeed.com/AzureAiModelPricing/Models/openai-gpt-5-4-mini) · [GPT-5.4](https://www.azurespeed.com/AzureAiModelPricing/Models/openai-gpt-5-4)

- [Deployment types for Foundry Models](https://learn.microsoft.com/azure/foundry/foundry-models/concepts/deployment-types)
