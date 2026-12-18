# Session 17: Enterprise AI Agents with Foundry + Copilot Studio

![3D sketch · the layers of the enterprise stack](assets/img/roadmap/image22.png)

3D sketch · the layers of the enterprise stack

The enterprise pattern in one line: **Copilot Studio as the front door, Foundry as the backend**. Copilot Studio handles users, channels, Dataverse and Power Platform governance; Foundry handles heavy reasoning, custom code, large-scale RAG and custom models. The two connect through the A2A/Activity protocol, and Entra + Agent 365 govern both.

## 1. Why both? Dividing the work

| Layer           | Copilot Studio                                             | Microsoft Foundry                                         |
|-----------------|------------------------------------------------------------|-----------------------------------------------------------|
| User experience | Teams, Microsoft 365 Copilot, Power Pages, D365 channels   | Your own app/API when needed                              |
| Orchestration   | Parent agent: intent, topics, approvals, handoff           | Specialist agents: complex reasoning, multi-step code     |
| Business data   | Dataverse knowledge/tools, Power Platform connectors       | Dataverse MCP server, Foundry IQ, Azure data              |
| Automation      | Workflows (Power Automate), D365 actions                   | Azure Functions, Logic Apps, hosted agent code            |
| Knowledge       | SharePoint, Dataverse, Foundry IQ (preview)                | Foundry IQ knowledge bases, AI Search indexes             |
| Models          | Managed models + bring your own Foundry model              | The full catalog, fine-tuning, model router               |
| Governance      | Power Platform admin center, DLP, solutions, Copilot Credits | Azure RBAC, Policy, Foundry Control Plane, Azure billing |
| Common          | Entra Agent ID, Agent 365, Purview, Defender               | Entra Agent ID, Agent 365, Purview, Defender              |

## 2. Reference architecture

![Enterprise architecture · Copilot Studio front door, Foundry backend](assets/img/roadmap/image23.png)

Enterprise architecture · Copilot Studio front door, Foundry backend

Users talk only to Copilot Studio; difficult work is delegated to Foundry agents through the A2A/Activity protocol, and data comes from Dataverse (MCP), Foundry IQ and APIs.

## 3. Step-by-step enterprise build

1.  **Use case and boundaries:** what is user-facing (Copilot Studio) and what is specialist work (Foundry); success KPIs.

2.  **Environments:** Power Platform DEV/UAT/PROD + Azure subscriptions/resource groups for DEV/UAT/PROD, with naming and tags.

3.  **Foundry side:** a Foundry resource + project, model deployments, a Foundry IQ knowledge base, a Dataverse MCP tool, the specialist agent(s).

4.  **Evaluate the Foundry agent:** a golden set, tracing, guardrails; then publish and turn on the Activity protocol.

5.  **Copilot Studio side:** a parent agent (user authentication), Dataverse tools, workflows, approval topics.

6.  **Connect:** make the Foundry agent a connected agent, with a clear description.

7.  **Identity:** On-Behalf-Of/user authentication for user flows; an agent identity with least privilege for autonomous flows.

8.  **End-to-end tests:** delegation, permissions, failures (a fallback message if Foundry is down), prompt injection.

9.  **ALM:** Copilot Studio solution pipelines + Foundry agent definitions in Git, deployed with Bicep/azd.

10. **Go-live:** a pilot group, monitoring dashboards, budgets and spending policies.

11. **Improve:** make every release better with analytics, evaluations and the agent optimizer.

## 4. Identity and security

- **Entra Agent ID:** both Copilot Studio and Foundry agents have their own identities, visible in the Agent Registry.

- **User context:** the user's identity (OBO) for Dataverse, so security roles apply.

- **No service accounts:** managed identities and agent identities, with secrets in Key Vault.

- **Network:** Foundry private networking/VNet; the deployment type and region for data residency.

- **Guardrails:** content filters, cross-prompt injection protection, Content Safety.

- **Data protection:** Purview DLP and sensitivity labels; Power Platform DLP policies.

## 5. Governance and cost

- **Agent 365:** inventory, risk, cost management (including Copilot Studio spend) and policies for all of the organization's agents; standalone at \$15/user/month or included in Microsoft 365 E7.

- **Foundry Control Plane:** policies, quota and cost for models, tools and agents on the Azure side.

- **Power Platform admin center:** environments, DLP, Copilot Credits allocation.

- **Azure Cost Management:** budgets and alerts on Foundry resources.

- **Two bills in one proposal:** Copilot Credits + Azure consumption (tokens, AI Search, compute).

## 6. ALM and DevOps

| Side           | What is versioned                                                                    | How it's deployed                                                          |
|----------------|--------------------------------------------------------------------------------------|----------------------------------------------------------------------------|
| Copilot Studio | Agent, topics, workflows, environment variables, connection references               | Solutions + Power Platform pipelines / PAC CLI; the new Copilot Studio CLI |
| Foundry        | Agent definitions, instructions, toolbox, knowledge base config, hosted agent code   | Git + GitHub Actions/Azure DevOps, Bicep, azd                              |
| Shared config  | Endpoints, Agent IDs, model deployment names                                         | Environment variables and Key Vault                                        |

Rule: a new version of the Foundry agent is evaluated in UAT first, then the PROD Agent ID goes into Copilot Studio's PROD environment variable.

## 7. Monitoring

- Copilot Studio analytics: sessions, escalations, delegation success.

- Foundry tracing and evaluations: every model/tool call, quality trends.

- Application Insights: end-to-end correlation (Functions, hosted agents).

- Agent 365 dashboards: agent usage, risk and cost in one place.

## 8. An enterprise example: Quote & Contract Intelligence

1.  A seller tells the Copilot Studio agent in Teams: "Prepare a quote for the Contoso opportunity and tell me the contract risk."

2.  Copilot Studio reads the opportunity, products and price list from Dataverse.

3.  For contract risk, it delegates to a Foundry "Contract Analyst" agent (Foundry IQ: SharePoint contracts + the legal playbook).

4.  The Foundry agent returns risky clauses and recommendations, with citations.

5.  Copilot Studio drafts the quote; if it's above the discount threshold, it asks for manager approval (Teams).

6.  Once approved, the quote is saved in Dataverse and a summary goes on the Opportunity timeline.

**Sources and official links**

- [Add a Foundry agent as a connected agent](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/add-agent-foundry)

- [Foundry Agent Service: identity, networking, publishing, A2A](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)

- [What is Foundry IQ?](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/what-is-foundry-iq)

- [Microsoft Ignite 2026 Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/) — Agent 365, Entra Agent ID, cost management
