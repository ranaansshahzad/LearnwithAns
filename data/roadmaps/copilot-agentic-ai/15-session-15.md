# Session 15: Foundry + Power Apps, Power Automate, Dataverse and Dynamics 365

![3D sketch · the bridge between Power Platform and Azure](assets/img/roadmap/image20.png)

3D sketch · the bridge between Power Platform and Azure

There are 8 tested patterns for connecting Foundry and Power Platform. The three most important: calling a Foundry agent from Copilot Studio (a connected agent), giving a Foundry agent the Dataverse MCP server, and taking Dynamics 365 events to Foundry through Service Bus + an Azure Function.

## 1. Integration patterns at a glance

| \#  | Pattern                                                  | Direction              | When to use it                                                |
|-----|----------------------------------------------------------|------------------------|---------------------------------------------------------------|
| 1   | Copilot Studio → Foundry agent (connected agent)         | Power Platform → Azure | Copilot Studio as the front door, heavy work in Foundry       |
| 2   | Copilot Studio → Foundry IQ knowledge base (preview)     | Power Platform → Azure | Reusing a tuned knowledge base built in Foundry               |
| 3   | Prompt builder → Foundry model (bring your own model)    | Power Platform → Azure | Your own fine-tuned or specialized model in prompts           |
| 4   | Power Automate → Foundry (connector/HTTP)                | Power Platform → Azure | Classification and extraction inside a flow                   |
| 5   | Power Apps → custom connector → Azure Function → Foundry | Power Platform → Azure | An AI feature in an app, with no keys on the client           |
| 6   | D365 event → Service Bus → Azure Function → Foundry      | Dataverse → Azure      | Heavy or async AI processing, with retries                    |
| 7   | Foundry agent → Dataverse MCP server / Web API           | Azure → Dataverse      | Live CRM data and actions for a pro-code agent                |
| 8   | Dataverse → Fabric link / AI Search index → Foundry IQ   | Dataverse → Azure      | RAG/analytics over CRM data and documents                     |

## 2. Step by step: connecting a Foundry agent to Copilot Studio

1.  Build and test the agent in the (new) Foundry portal (Session 14).

2.  Publish the agent and turn on the **Activity protocol** endpoint; copy the **Agent ID**.

3.  Open the parent agent in Copilot Studio:

    - Microsoft Copilot harness: components panel → **Connected agents** → Add → **Add Foundry agent**.

    - Standard harness: **Agents** page → **Add an agent** → Connect to an external agent → **Microsoft Foundry** (preview), and create a connection.

4.  Give the Agent ID and a clear **description** ("Analyzes the risk in contracts") — the orchestrator uses it to decide when to delegate.

5.  Authenticate with Microsoft Entra; ask questions in the test pane and watch the delegation in the activity map.

6.  If needed, the Foundry agent can also be published to Teams/Microsoft 365, but keep Copilot Studio as the user's front door.

## 3. Step by step: giving a Foundry agent the Dataverse MCP server

1.  **Power Platform admin center** → environment → Features → Dataverse Model Context Protocol → turn on "Allow MCP clients to interact with Dataverse MCP server".

2.  Add an entry for your Foundry client to the allowed MCP clients (Copilot Studio is allowed by default; Foundry needs an explicit entry). Advanced connector policies require a Managed Environment.

3.  An app registration in **Microsoft Entra** (with a redirect URI) — the MCP client's trusted identity.

4.  Add an **MCP tool** to the Foundry agent: endpoint https://{org}.crm.dynamics.com/api/mcp, with OAuth/Entra authentication.

5.  Allow only the tools you need (read first, write later).

6.  Test in the playground: "Show Contoso's open cases" — the agent works within the user's Dataverse security roles.

## 4. Step by step: Dynamics 365 Case → Azure → Foundry (async)

1.  In Azure, create a Service Bus queue, a Function App (C#) and a Foundry project.

2.  In the **Plugin Registration Tool**, register Service Bus as a service endpoint, with an async step on Case create.

3.  The Function picks up the message through a Service Bus trigger.

4.  The Function calls the Foundry agent with its **managed identity** (intent, priority, summary as JSON).

5.  The Function updates the Case through the Dataverse Web API — give the **application user** in Dataverse a least-privilege security role.

6.  Retries and a dead-letter queue for errors; an end-to-end trace in Application Insights.

7.  Secrets (if any) in Key Vault; never put connection strings in code.

This pattern avoids the plugin time limit and the risk of synchronous calls, and it is reliable at scale.

## 5. Step by step: calling Foundry from a Power Automate flow

1.  Option A: Power Platform's Foundry agent connector ("Azure AI Foundry Agent Service" — Copilot Studio's Foundry connection runs on it), if it's available to flows in your environment.

2.  Option B: **HTTP with Microsoft Entra ID**, or a custom connector (OpenAPI) that exposes the Foundry endpoint behind Azure API Management.

3.  Send system instructions + the email/record text in the request; turn the response into fields with **Parse JSON**.

4.  Update the Dataverse row, or start an approval.

5.  Check the status of the HTTP/custom connector in your DLP policy; keep the endpoint and IDs in environment variables.

## 6. Foundry from Power Apps

- **Canvas app:** custom connector → Azure Function → Foundry; never put an API key in the app.

- **Code apps:** a React/TypeScript app that calls a Foundry backend through connectors (Foundry agent integration is part of the AB-400 exam).

- **Model-driven app:** a generative page or custom page that shows the result of a Foundry-backed API; or add a Copilot Studio agent (that uses a Foundry agent inside) to the app.

## 7. Security and licensing checklist

- An identity for every integration: a managed identity (Azure) or an app registration + a Dataverse application user.

- Least privilege: give the Foundry agent only the Dataverse tables/tools it needs.

- Secrets in Key Vault; Power Platform environment variables backed by Key Vault secrets.

- DLP: which connectors (HTTP, custom) are allowed in which environment.

- Billing happens in two places: Foundry's Azure consumption + Copilot Credits/premium licences on the Power Platform side. Include both in your proposal.

**Sources and official links**

- [Add a Foundry agent as a connected agent (Microsoft Copilot harness)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/add-agent-foundry)

- [Connect to a Microsoft Foundry agent (Standard harness, preview)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-agent-foundry-agent)

- [What's new in Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/whats-new) — Foundry connected agents (Oct 2026), Foundry IQ (June 2026)

- [Consume Dataverse MCP server in Microsoft Foundry](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/consume-dataverse-mcp-server-in-microsoft-foundry-bringing-business-data-to-ai-a/4548218)

- [Foundry Agent Service: tools, identity, publishing](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
