# Session 14: Building and Deploying AI Agents in Foundry

![3D sketch · Foundry agent types](assets/img/roadmap/image19.png)

3D sketch · Foundry agent types

In Foundry, an agent = model + instructions + tools (+ knowledge and memory), and Foundry Agent Service hosts, scales, secures and publishes it. Start with a prompt agent (no code), and move to a hosted agent (your own code) as your needs grow.

## 1. The three types of agent

| Type                     | What it is                                                                                                                                                  | Code                                | Best for                                                  |
|--------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------|-----------------------------------------------------------|
| Prompt agent             | A configuration of instructions, model and tools; Foundry runs it                                                                                           | No (portal, SDK, REST or azd)       | A quick start; most production agents                     |
| Voice-based prompt agent | Real-time voice; Voice Live handles the speech                                                                                                              | No                                  | Call centers, phone channels (Teams Phone, Twilio)        |
| Hosted agent             | Your code (Agent Framework, LangGraph, OpenAI/Anthropic Agents SDK) in a container or .zip; Foundry provides the endpoint, scaling and identity              | Yes                                 | Custom orchestration, multi-agent, your own business logic |

A fourth route: if the agent runs somewhere else, call the **Responses API** directly (an "ephemeral agent") — you get Foundry's models and tools, but no agent resource is created in Foundry.

## 2. The agent's building blocks

- **Model:** any supported model from the catalog; swap the model without changing code.

- **Instructions:** role, rules, output format; every version is saved.

- **Toolbox:** a reusable set of tools on one managed MCP endpoint — web search, file search, code interpreter, memory, MCP servers, OpenAPI specs, custom functions.

- **Platform tools:** enterprise data tools such as SharePoint, Work IQ and Fabric IQ.

- **Knowledge:** grounding with citations through Foundry IQ (on Azure AI Search).

- **Guardrails:** content filters, prompt injection (XPIA) protection.

- **Identity:** every agent has its own Microsoft Entra identity.

## 3. Setup: before you start

1.  An Azure subscription (a free/trial one works too; Session 20).

2.  In the Foundry portal ([ai.azure.com](https://ai.azure.com)), create a **Foundry resource + project**; choose a region where your model and tools are available.

3.  Deploy one model — a Global Standard deployment to begin with.

4.  Get the right RBAC role on the project for your account.

5.  Optional: add **connections** to AI Search, Storage or an MCP server.

## 4. Step by step: your first prompt agent (portal)

Example: a "Case Triage Agent" that reads a customer email and returns the intent, priority and summary.

1.  Open the project → **Agents** → **Create agent**.

2.  Choose a name and a deployed model.

3.  Instructions: "You are a support triage agent. For every email, return JSON: intent, priority (High/Medium/Low), summary, and whether a human is needed. Don't guess."

4.  Add a tool: **file search** over the KB documents, or a Foundry IQ knowledge base.

5.  Test 15–20 sample emails in the **Agents playground**; look at the trace of every answer.

6.  Improve the instructions and tool descriptions; every change creates a new version.

7.  Run an evaluation (a golden set with the expected intent/priority).

8.  **Publish** → a stable endpoint; share it to Teams/Microsoft 365 Copilot if needed.

## 5. Step by step: a code-first prompt agent

1.  Developer environment: Python or C#, Azure CLI login, the Foundry SDK (azure-ai-projects 2.x) and azure-identity.

2.  Create a client with the project endpoint and DefaultAzureCredential (no API key).

3.  Define the agent in code: model, instructions, tools — and create an agent version.

4.  Call the agent through the Responses API; use a conversation ID for multi-turn conversations.

5.  Keep the agent definition in Git and deploy it through a CI/CD pipeline (or azd).

This approach fits the DEV → UAT → Prod habit: the agent is reviewed and versioned just like code.

## 6. A hosted agent with Microsoft Agent Framework

**Microsoft Agent Framework** (1.0 GA, April 2026, .NET and Python) is the successor to Semantic Kernel and AutoGen: agents, graph-based workflows, checkpointing, human-in-the-loop, and multi-agent patterns (sequential, concurrent, handoff, group chat, Magentic-One).

1.  Write the agent or workflow in Agent Framework (C# is a natural choice for Dynamics 365 developers).

2.  Test and debug locally.

3.  Package the code as a container image or a .zip (with a .zip, Foundry builds the image itself).

4.  Deploy it as a **hosted agent** through azd or the portal.

5.  Foundry provides a managed endpoint, autoscaling, a dedicated Entra identity, session state and tracing.

**When to use a hosted agent?** When the agent must run your custom code (a pricing engine, a legacy API), needs its own orchestration, or is a multi-agent workflow.

## 7. Test, trace, evaluate, optimize

1.  **Test:** in the playground or locally; MCP tools can also be checked in the playground before publishing.

2.  **Trace:** see every model call, tool call and decision.

3.  **Evaluate:** evaluations for quality, safety and regression; multi-turn evaluation is GA.

4.  **Optimize:** the agent optimizer (preview) proposes better instructions, tool descriptions and model choices.

5.  **Monitor:** service metrics, dashboards, Application Insights.

## 8. Publishing and distribution

- **Versioning:** a snapshot of every iteration; rollback and compare.

- **Publish:** promote the agent to a managed resource with a stable endpoint.

- **Microsoft Teams and Microsoft 365 Copilot:** users use the agent where they already work.

- **Entra Agent Registry:** a registry of the organization's agents.

- **A2A protocol:** other agents (such as Copilot Studio) can delegate to this agent; A2A v1.0 is GA.

- **Copilot harness (preview):** an option for multi-step tool/skill workflows on a prompt agent, similar to the Copilot Studio harness.

## 9. Security and production checklist

- An **Entra identity** for every agent, least-privilege RBAC; managed identity or OAuth On-Behalf-Of for MCP servers.

- **Private networking:** prompt agents in a VNet; hosted agents with bring-your-own VNet.

- **Guardrails:** content filters and cross-prompt injection protection turned on.

- **Bring your own resources:** your own Storage, AI Search and Cosmos DB (conversation state) for compliance.

- **Quotas and regions:** model quota is per region/subscription; confirm before production.

- **Cost:** prompt agent = inference + tool usage; a hosted agent adds container compute on top (Session 20).

**Sources and official links**

- [What is Foundry Agent Service?](https://learn.microsoft.com/en-us/azure/foundry/agents/overview) (updated Oct 2026)

- [Quickstart: create a prompt agent](https://learn.microsoft.com/en-us/azure/foundry/agents/quickstarts/prompt-agent)

- [Quickstart: deploy a hosted agent](https://learn.microsoft.com/en-us/azure/foundry/agents/quickstarts/quickstart-hosted-agent)

- [Foundry Toolbox overview](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/toolbox-overview)

- [Publish agents to Microsoft Copilot and Teams](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/publish-copilot)

- [Microsoft Agent Framework 1.0 announcement](https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/)
