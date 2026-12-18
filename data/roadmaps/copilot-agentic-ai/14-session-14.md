# Session 14: Foundry mein AI Agents banana aur deploy karna

![3D khaaka · Foundry agent types](assets/img/roadmap/image19.png)

3D khaaka · Foundry agent types

Foundry mein agent = model + instructions + tools (+ knowledge aur memory), aur Foundry Agent Service use host, scale, secure aur publish karta hai. Shuru prompt agent se karein (bina code), zaroorat barhe to hosted agent (apna code) par jayein.

## 1. Agent ke teen types

| Type                     | Kya hai                                                                                                                                       | Code                            | Best for                                               |
|--------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------|--------------------------------------------------------|
| Prompt agent             | Instructions, model aur tools ki configuration; Foundry chalata hai                                                                           | Nahi (portal, SDK, REST ya azd) | Jaldi start, zyada tar production agents               |
| Voice-based prompt agent | Real-time voice; Voice Live speech sambhalta hai                                                                                              | Nahi                            | Call center, phone channels (Teams Phone, Twilio)      |
| Hosted agent             | Aap ka code (Agent Framework, LangGraph, OpenAI/Anthropic Agents SDK) container ya .zip mein; Foundry endpoint, scaling aur identity deta hai | Haan                            | Custom orchestration, multi-agent, apni business logic |

Chautha raasta: agar agent kahin aur chal raha hai to seedha **Responses API** call karein ("ephemeral agent") — Foundry models aur tools milte hain, magar Foundry mein koi agent resource nahi banta.

## 2. Agent ke building blocks

- **Model:** catalog se koi bhi supported model; code badle baghair model swap.

- **Instructions:** role, rules, output format; har version save hota hai.

- **Toolbox:** tools ka reusable set ek managed MCP endpoint par — web search, file search, code interpreter, memory, MCP servers, OpenAPI specs, custom functions.

- **Platform tools:** SharePoint, Work IQ, Fabric IQ jaise enterprise data tools.

- **Knowledge:** Foundry IQ (Azure AI Search par) se citations ke saath grounding.

- **Guardrails:** content filters, prompt injection (XPIA) protection.

- **Identity:** har agent ki apni Microsoft Entra identity.

## 3. Setup: shuru karne se pehle

1.  Azure subscription (free/trial bhi chalega; Session 20).

2.  Foundry portal ([ai.azure.com](https://ai.azure.com)) mein **Foundry resource + project** banayein; aisa region chunein jahan aap ka model aur tools available hon.

3.  Ek model deploy karein — shuru ke liye Global Standard deployment.

4.  Apne account ko project par sahi RBAC role dilwayein.

5.  Optional: AI Search, Storage ya MCP server ki **connections** add karein.

## 4. Step-by-step: pehla prompt agent (portal)

Misaal: "Case Triage Agent" jo customer email padh kar intent, priority aur summary de.

1.  Project kholein → **Agents** → **Create agent**.

2.  Naam aur deployed model chunein.

3.  Instructions: "Tum support triage agent ho. Har email ke liye JSON do: intent, priority (High/Medium/Low), summary, aur kya human ki zaroorat hai. Andaza mat lagao."

4.  Tool add karein: KB documents ke liye **file search** ya Foundry IQ knowledge base.

5.  **Agents playground** mein 15–20 sample emails test karein; har jawab ka trace dekhein.

6.  Instructions aur tool descriptions behtar karein; har change naya version banata hai.

7.  Evaluation chalayein (golden set: expected intent/priority).

8.  **Publish** → stable endpoint; zaroorat ho to Teams/Microsoft 365 Copilot par share.

## 5. Step-by-step: code-first prompt agent

1.  Developer environment: Python ya C#, Azure CLI login, Foundry SDK (azure-ai-projects 2.x) aur azure-identity.

2.  Project endpoint aur DefaultAzureCredential se client banayein (API key nahi).

3.  Agent definition code mein: model, instructions, tools — aur agent version create karein.

4.  Responses API se agent ko call karein; conversation ID se multi-turn baat-cheet.

5.  Agent definition Git mein rakhein aur CI/CD pipeline se deploy karein (ya azd).

Yeh tareeqa aap ki DEV → UAT → Prod aadat ke mutabiq hai: agent bhi code ki tarah review aur version hota hai.

## 6. Hosted agent: Microsoft Agent Framework ke saath

**Microsoft Agent Framework** (1.0 GA, April 2026, .NET aur Python) Semantic Kernel aur AutoGen ka jaanasheen hai: agents, graph-based workflows, checkpointing, human-in-the-loop, aur multi-agent patterns (sequential, concurrent, handoff, group chat, Magentic-One).

1.  Agent ya workflow Agent Framework mein likhein (C# aap ke liye natural).

2.  Local test aur debug karein.

3.  Code container image ya .zip mein package karein (zip par Foundry image khud banata hai).

4.  azd ya portal se **hosted agent** deploy karein.

5.  Foundry managed endpoint, autoscaling, dedicated Entra identity, session state aur tracing deta hai.

**Kab hosted agent?** jab agent ko aap ka custom code chalana ho (pricing engine, legacy API), apni orchestration chahiye, ya multi-agent workflow.

## 7. Test, trace, evaluate, optimize

1.  **Test:** playground ya local; MCP tools bhi publish se pehle playground mein check.

2.  **Trace:** har model call, tool call aur faisla dekhein.

3.  **Evaluate:** quality, safety aur regression ke liye evaluations; multi-turn evaluation GA hai.

4.  **Optimize:** agent optimizer (preview) behtar instructions, tool descriptions aur model choices propose karta hai.

5.  **Monitor:** service metrics, dashboards, Application Insights.

## 8. Publish aur distribute

- **Versioning:** har iteration ka snapshot; rollback aur compare.

- **Publish:** agent ko stable endpoint wale managed resource mein promote karein.

- **Microsoft Teams aur Microsoft 365 Copilot:** users wahin agent use karein jahan woh kaam karte hain.

- **Entra Agent Registry:** organization ke agents ki registry.

- **A2A protocol:** dusre agents (jaise Copilot Studio) is agent ko delegate kar sakte hain; A2A v1.0 GA hai.

- **Copilot harness (preview):** prompt agent ke liye multi-step tool/skill workflows ka option, Copilot Studio wale harness jaisa.

## 9. Security aur production checklist

- Har agent ki **Entra identity**, least-privilege RBAC; MCP servers ke liye managed identity ya OAuth On-Behalf-Of.

- **Private networking:** prompt agents VNet mein; hosted agents bring-your-own VNet ke saath.

- **Guardrails:** content filters aur cross-prompt injection protection on.

- **Bring your own resources:** apna Storage, AI Search aur Cosmos DB (conversation state) compliance ke liye.

- **Quotas aur regions:** model quota per region/subscription; production se pehle confirm.

- **Cost:** prompt agent = inference + tool usage; hosted agent = us ke ilawa container compute (Session 20).

**Sources aur official links**

- [What is Foundry Agent Service?](https://learn.microsoft.com/en-us/azure/foundry/agents/overview) (updated Oct 2026)

- [Quickstart: create a prompt agent](https://learn.microsoft.com/en-us/azure/foundry/agents/quickstarts/prompt-agent)

- [Quickstart: deploy a hosted agent](https://learn.microsoft.com/en-us/azure/foundry/agents/quickstarts/quickstart-hosted-agent)

- [Foundry Toolbox overview](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/toolbox-overview)

- [Publish agents to Microsoft Copilot and Teams](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/publish-copilot)

- [Microsoft Agent Framework 1.0 announcement](https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/)
