# Session 20: Azure + Foundry Practical Roadmap, Pricing and Production

![3D sketch · the phases of the Azure track](assets/img/roadmap/image26.png)

3D sketch · the phases of the Azure track

The Azure track runs in parallel with the Power Platform track: 3–4 extra hours a week, and by week 30 you are production-ready on both the Copilot Studio and the Foundry side. Azure is billed on consumption, so set budget alerts from day one while you learn.

## 1. Combined roadmap: two tracks

![Combined roadmap · 2 tracks, 30 weeks, exam milestones](assets/img/roadmap/image27.png)

Combined roadmap · 2 tracks, 30 weeks, exam milestones

The Power Platform track finishes in week 24; the Azure track reaches Foundry agents from week 13, and after AI-103 in week 24 it continues with production skills until week 30.

**Phases of the Azure + Foundry track:**

**B1 — Azure basics (Weeks 1–6)**

- Learn: subscriptions, resource groups, Entra ID, RBAC, managed identity, Functions, Service Bus, Key Vault, Cost Management (Session 11).

- Practice: the Microsoft Learn sandbox + your own subscription with a budget alert.

- Optional: AZ-900.

**B2 — Foundry core (Weeks 7–12)**

- Learn: Foundry resources/projects, model deployments, Azure OpenAI, Foundry Tools, Document Intelligence (Sessions 12–13).

- Build: F1 (Email Intelligence API), F2 (Invoice-to-Dataverse).

- Milestone: the Applied Skill "Get started developing agents in Microsoft Foundry".

**B3 — Foundry agents + RAG + integration (Weeks 13–20)**

- Learn: Agent Service, toolboxes, Foundry IQ, Dataverse MCP, Copilot Studio connected agents, the async Dynamics 365 pattern (Sessions 14–16).

- Build: F3 (Product Knowledge Agent), F4 (Dynamics 365 Case Triage Service).

**B4 — Multi-agent + production (Weeks 21–30)**

- Learn: Agent Framework hosted agents, evaluations in CI/CD, private networking, monitoring, cost optimization (Sessions 16–17).

- Build: F5 (Multi-Agent Deal Desk), F6 (Voice Agent).

- Milestone: **AI-103** (week 24), then decide on AZ-305/AI-500 or AB-100.

If you're short on time, start the Azure track after the Power Platform track — about 10 months in total.

## 2. Free learning resources

| Resource                                                                                                                                           | What you get                                                      |
|----------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------|
| [Microsoft Learn: Azure AI training](https://learn.microsoft.com/training/azure-ai/)                                                               | Learning paths for AI-103, AI-901 and Foundry, sandbox exercises  |
| [Foundry documentation](https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry)                                                           | Quickstarts: your first model call, a prompt agent, a hosted agent |
| [Microsoft Agent Framework](https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/)                                 | .NET/Python samples, workflows, migration guides                  |
| [Get started with Foundry IQ (Learn module)](https://learn.microsoft.com/en-us/training/modules/get-started-foundry-iq/2-explore-foundry-iq)       | Knowledge bases and agentic retrieval                             |
| [Applied Skills: Foundry agents](https://learn.microsoft.com/en-us/credentials/applied-skills/get-started-developing-agents-in-microsoft-foundry/) | A free, lab-based credential                                      |
| Microsoft AI Discord and Microsoft Mechanics videos                                                                                                | Community help and product demos                                  |

## 3. Practice environments (free or cheap)

- **Microsoft Learn sandbox:** completely free, no credit card; only for that module's exercises.

- **Azure free account:** credit for 30 days (usually \$200) + monthly amounts of free services; when the credit runs out you aren't charged automatically — it asks first. Once per person.

- **Azure for Students:** \$100 credit (12 months) for eligible students, without a credit card; renews every year.

- **Azure for Startups:** \$1,000 credit immediately for new customers, more after verification — useful if you work as a freelancer or startup.

- **Company dev subscription:** ask your manager for a sandbox subscription with a budget.

- **Free monthly amounts:** for example, 500 pages of Document Intelligence and 0.5 million neural characters of Speech on the free services list.

**Cost guardrails (essential):** a budget + alert (\$10–20), practice in a single resource group only, delete the resource group when you're done, use mini/nano models, and use Global Standard deployments.

## 4. Licensing and pricing

Foundry has no per-user licence in Azure: you pay for how much of each service you use (pay-as-you-go). Agent Service doesn't charge separately for agent instances; the cost is models, tools and (for hosted agents) container compute.

| Item                          | Pricing model                     | Example (Nov 2026, Global Standard, per 1M tokens)   |
|-------------------------------|-----------------------------------|------------------------------------------------------|
| GPT-5.4                       | Tokens                            | Input \$2.50, output \$15                            |
| GPT-5.4 mini                  | Tokens                            | Input \$0.75, output \$4.50 (cached input \$0.075)   |
| GPT-5.4 nano                  | Tokens                            | Input \$0.20, output \$1.25                          |
| Batch deployments             | Tokens, ~50% discount             | Large overnight jobs                                 |
| Provisioned (PTU)             | Reserved capacity                 | Constant heavy traffic                               |
| Azure AI Search / Foundry IQ  | Tier + agentic retrieval tokens   | Free tier and a free token allocation for a PoC      |
| Document Intelligence, Speech | Per page / per character          | Free monthly amounts, then usage                     |
| Hosted agents, Functions      | Compute                           | Consumption or container compute                     |

Token prices come from Azure retail price data and change by region and date — confirm them on the [Azure OpenAI pricing page](https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/) and the [pricing calculator](https://azure.microsoft.com/en-us/pricing/calculator/).

**Worked example: triaging 10,000 emails a month**

- Per email: ~1,000 input tokens + ~200 output tokens → 10M input + 2M output tokens.

- GPT-5.4 mini: 10 × \$0.75 + 2 × \$4.50 = **~\$16.50/month**.

- GPT-5.4: 10 × \$2.50 + 2 × \$15 = **~\$55/month**.

- The lesson: for work like classification, use a small model + evaluation; use a large model only where it's proven to make a quality difference.

**The Power Platform side is billed separately:** Copilot Studio Copilot Credits and premium licences (Session 7). Add both together in a client proposal.

## 5. Deployment: DEV → UAT → PROD

1.  A separate resource group or subscription for each environment; naming and tags.

2.  Infrastructure as code: the Foundry resource, AI Search, Functions and Key Vault through Bicep or azd.

3.  Agent definitions and hosted agent code in Git; a GitHub Actions/Azure DevOps pipeline.

4.  **Evaluation gate:** a new agent version is promoted only when its pass rate on the golden set is above the threshold.

5.  Managed identity and RBAC; secrets only in Key Vault.

6.  Copilot Studio side: the PROD Agent ID and endpoints in environment variables (Session 17).

## 6. Production checklist

- **Security:** Entra authentication, least-privilege RBAC, private endpoints/VNet, guardrails (XPIA), Defender for Cloud, Purview.

- **Reliability:** confirm model quota and region, retries + backoff, a fallback model, PTU when needed.

- **Observability:** Application Insights, Foundry tracing, alerts, dashboards.

- **Cost:** budgets, the right model size, caching, batch jobs, the model router.

- **Governance:** Foundry Control Plane, Azure Policy, Agent 365 inventory and risk.

- **Responsible AI:** content filters, human-in-the-loop, telling users they're talking to AI.

- **Operations:** a runbook, incident response, rollback (the previous agent version), a monthly evaluation review.

**Sources and official links**

- [Foundry Agent Service: cost model and enterprise capabilities](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)

- [Foundry IQ FAQ: billing and free tier](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/foundry-iq-faq)

- [Azure for Students](https://azure.microsoft.com/free/students/) and [Azure free account](https://azure.microsoft.com/free/)

- [GPT-5.4 mini Azure pricing (retail price data)](https://www.azurespeed.com/AzureAiModelPricing/Models/openai-gpt-5-4-mini) · [GPT-5.4](https://www.azurespeed.com/AzureAiModelPricing/Models/openai-gpt-5-4)

- [Deployment types for Foundry Models](https://learn.microsoft.com/azure/foundry/foundry-models/concepts/deployment-types)
