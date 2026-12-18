# Session 17: Foundry + Copilot Studio se Enterprise AI Agents

![3D khaaka · enterprise stack ki layers](assets/img/roadmap/image22.png)

3D khaaka · enterprise stack ki layers

Enterprise pattern ek line mein: **Copilot Studio front door, Foundry backend**. Copilot Studio users, channels, Dataverse aur Power Platform governance sambhalta hai; Foundry heavy reasoning, custom code, bari RAG aur custom models. Dono A2A/Activity protocol se jurte hain aur Entra + Agent 365 dono ko govern karte hain.

## 1. Dono kyun? Kaam ka batwara

| Layer           | Copilot Studio                                           | Microsoft Foundry                                        |
|-----------------|----------------------------------------------------------|----------------------------------------------------------|
| User experience | Teams, Microsoft 365 Copilot, Power Pages, D365 channels | Zaroorat ho to apni app/API                              |
| Orchestration   | Parent agent: intent, topics, approvals, handoff         | Specialist agents: complex reasoning, multi-step code    |
| Business data   | Dataverse knowledge/tools, Power Platform connectors     | Dataverse MCP server, Foundry IQ, Azure data             |
| Automation      | Workflows (Power Automate), D365 actions                 | Azure Functions, Logic Apps, hosted agent code           |
| Knowledge       | SharePoint, Dataverse, Foundry IQ (preview)              | Foundry IQ knowledge bases, AI Search indexes            |
| Models          | Managed models + bring your own Foundry model            | Poora catalog, fine-tuning, model router                 |
| Governance      | PPAC, DLP, solutions, Copilot Credits                    | Azure RBAC, Policy, Foundry Control Plane, Azure billing |
| Common          | Entra Agent ID, Agent 365, Purview, Defender             | Entra Agent ID, Agent 365, Purview, Defender             |

## 2. Reference architecture

![Enterprise architecture · Copilot Studio front door, Foundry backend](assets/img/roadmap/image23.png)

Enterprise architecture · Copilot Studio front door, Foundry backend

Users sirf Copilot Studio se baat karte hain; mushkil kaam Foundry agents ko A2A/Activity protocol se delegate hota hai, aur data Dataverse (MCP), Foundry IQ aur APIs se aata hai.

## 3. Step-by-step enterprise build

1.  **Use case aur boundaries:** user-facing kya hai (Copilot Studio) aur specialist kya hai (Foundry); success KPIs.

2.  **Environments:** Power Platform DEV/UAT/PROD + Azure subscriptions/resource groups DEV/UAT/PROD, naming aur tags.

3.  **Foundry side:** Foundry resource + project, model deployments, Foundry IQ knowledge base, Dataverse MCP tool, specialist agent(s).

4.  **Evaluate Foundry agent:** golden set, tracing, guardrails; phir publish aur Activity protocol on.

5.  **Copilot Studio side:** parent agent (user auth), Dataverse tools, workflows, approval topics.

6.  **Connect:** Foundry agent ko connected agent banayein, saaf description ke saath.

7.  **Identity:** user flows ke liye On-Behalf-Of/user auth; autonomous flows ke liye agent identity least privilege ke saath.

8.  **End-to-end tests:** delegation, permissions, failures (Foundry down ho to fallback message), prompt injection.

9.  **ALM:** Copilot Studio solution pipelines + Foundry agent definitions Git mein, Bicep/azd se deploy.

10. **Go-live:** pilot group, monitoring dashboards, budgets aur spending policies.

11. **Improve:** analytics, evaluations aur agent optimizer se har release behtar.

## 4. Identity aur security

- **Entra Agent ID:** Copilot Studio aur Foundry dono agents ki apni identities; Agent Registry mein visible.

- **User context:** Dataverse ke liye user ki identity (OBO) taa ke security roles apply hon.

- **Service accounts nahi:** managed identities aur agent identities, secrets Key Vault mein.

- **Network:** Foundry private networking/VNet; data residency ke liye deployment type aur region.

- **Guardrails:** content filters, cross-prompt injection protection, Content Safety.

- **Data protection:** Purview DLP aur sensitivity labels; Power Platform DLP policies.

## 5. Governance aur cost

- **Agent 365:** organization ke saare agents ki inventory, risk, cost management (Copilot Studio spend bhi) aur policies; standalone \$15/user/month ya Microsoft 365 E7 mein.

- **Foundry Control Plane:** models, tools aur agents ki policies, quota aur cost Azure side par.

- **Power Platform admin center:** environments, DLP, Copilot Credits allocation.

- **Azure Cost Management:** budgets aur alerts Foundry resources par.

- **Do bills ek proposal mein:** Copilot Credits + Azure consumption (tokens, AI Search, compute).

## 6. ALM aur DevOps

| Side           | Kya version hota hai                                                               | Kaise deploy                                                            |
|----------------|------------------------------------------------------------------------------------|-------------------------------------------------------------------------|
| Copilot Studio | Agent, topics, workflows, env variables, connection references                     | Solutions + Power Platform pipelines / PAC CLI; naya Copilot Studio CLI |
| Foundry        | Agent definitions, instructions, toolbox, knowledge base config, hosted agent code | Git + GitHub Actions/Azure DevOps, Bicep, azd                           |
| Shared config  | Endpoints, Agent IDs, model deployment names                                       | Environment variables aur Key Vault                                     |

Rule: Foundry agent ka naya version pehle UAT mein evaluate ho, phir PROD Agent ID Copilot Studio ke PROD environment variable mein.

## 7. Monitoring

- Copilot Studio analytics: sessions, escalation, delegation success.

- Foundry tracing aur evaluations: har model/tool call, quality trends.

- Application Insights: end-to-end correlation (Functions, hosted agents).

- Agent 365 dashboards: agent usage, risk aur cost ek jagah.

## 8. Enterprise misaal: Quote & Contract Intelligence

1.  Seller Teams mein Copilot Studio agent se kehta hai: "Contoso opportunity ke liye quote tayyar karo aur contract risk batao."

2.  Copilot Studio Dataverse se opportunity, products aur price list padhta hai.

3.  Contract risk ke liye Foundry "Contract Analyst" agent ko delegate karta hai (Foundry IQ: SharePoint contracts + legal playbook).

4.  Foundry agent risky clauses aur recommendations citations ke saath lautata hai.

5.  Copilot Studio quote draft banata hai; discount threshold se upar ho to manager approval (Teams).

6.  Approve hone par quote Dataverse mein aur summary Opportunity timeline par.

**Sources aur official links**

- [Add a Foundry agent as a connected agent](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/add-agent-foundry)

- [Foundry Agent Service: identity, networking, publishing, A2A](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)

- [What is Foundry IQ?](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/what-is-foundry-iq)

- [Microsoft Ignite 2026 Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/) — Agent 365, Entra Agent ID, cost management
