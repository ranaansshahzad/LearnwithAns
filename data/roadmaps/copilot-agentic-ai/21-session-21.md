# Session 21: Microsoft Copilot aur Copilot Studio — Deep Dive

![3D khaaka · Copilot Studio harnesses](assets/img/roadmap/image28.png)

3D khaaka · Copilot Studio harnesses

2026 mein Copilot Studio ka sab se aham concept **harness** hai: Standard harness mein aap topics, triggers aur branching khud likhte hain; Microsoft Copilot harness mein aap instructions, skills aur tools dete hain aur orchestrator khud raasta chunta hai. Is session ke har jawab mein yahi farq dhyan mein rakhein. Buniyadi taaruf Session 1, 3 aur 6 mein hai; yahan mechanics ki gehrai hai.

## 1. Microsoft Copilot kya hai aur kaise kaam karta hai?

Microsoft Copilot ek AI assistant aur work platform hai jo aap ke organization ke data par, aap ki permissions ke andar, jawab deta aur kaam karta hai.

**Ek request ka safar:**

1.  User Copilot app, Teams ya Outlook mein prompt likhta hai.

2.  **Auto** router tay karta hai kaunsa model aur kitni reasoning effort; complex kaam ho to Chat se Cowork ki taraf mashwara.

3.  **Grounding:** Work IQ user ki emails, meetings, files aur business data se sirf woh context nikalta hai jis ki user ko permission hai.

4.  LLM context ke saath jawab ya kaam ka plan banata hai; zaroorat ho to plugins aur agents ke tools chalata hai.

5.  Responsible AI checks (harmful content, prompt injection) ke baad jawab citations ke saath.

6.  Data Microsoft 365 ki enterprise data protection boundary mein rehta hai.

## 2. Copilot Studio kya hai aur iska main purpose

Copilot Studio Microsoft ka agent platform hai jahan aap custom agents aur workflows banate, test, publish, monitor aur govern karte hain. Purpose: Copilot ko apne business processes, data aur systems tak barhana — woh kaam jo out-of-the-box Copilot nahi jaanta.

**Harness ka intekhab (agent banate waqt):**

| Harness               | Kis ke liye                                                        | Kaise banta hai                                                 |
|-----------------------|--------------------------------------------------------------------|-----------------------------------------------------------------|
| Standard              | Rule-based, predictable conversations aur agent flows              | Topics, trigger phrases, nodes, variables, conditions           |
| Microsoft Copilot     | Reasoning-heavy, multi-step business processes, files              | Natural-language instructions, knowledge, tools, skills, memory |
| Customer Conversation | Customer-facing conversations                                      | Tools, knowledge, MCP, connected agents, skills, memory         |
| Copilot Chat          | Microsoft 365 Copilot Chat ko organization ke knowledge se barhana | Internal teams ke liye                                          |

Microsoft Copilot harness ke agent Standard mein wapas nahi badle ja sakte; Standard agent se naya Copilot harness agent banaya ja sakta hai (upgrade, preview).

## 3. Custom Copilot aur custom AI agents kaise banaye jate hain?

**Standard harness (topic-based):**

1.  New agent → Standard → naam, description, instructions.

2.  Knowledge add karein; generative orchestration on rakhein.

3.  Custom topics: trigger, questions, conditions, tools.

4.  Tools (connectors, agent flows, prompts, REST, MCP) add karein.

5.  Test pane, activity map, evaluation; phir publish.

**Microsoft Copilot harness (instruction-based):**

1.  New agent → Microsoft Copilot harness; agent natural language mein describe karein (preview).

2.  **Build** tab: instructions, knowledge, tools, skills, model, memory, connected agents.

3.  **Preview** tab mein test, **Evaluate** tab mein test sets.

4.  Publish, phir **Monitor** tab mein sessions, outcomes aur credit usage.

## 4. Topics, Triggers, Actions (Tools) aur Variables

**Topics (Standard harness):** conversation ka ek tukra jo ek intent sambhalta hai — jaise "Order status". Topic nodes se banta hai: Message, Question, Condition, Variable management, Tool call, Generative answers, Adaptive card, HTTP request, Topic redirect, End conversation.

| System topic            | Kab chalta hai                     |
|-------------------------|------------------------------------|
| Conversation Start      | Baat-cheet shuru hone par greeting |
| Fallback                | Agent sawal na samjhe              |
| Conversational boosting | Knowledge se generative jawab      |
| Escalate                | User insaan se baat karna chahe    |
| On Error                | Koi step fail ho                   |
| End of Conversation     | Survey ya khatma                   |

**Microsoft Copilot harness mein topics ki jagah Hooks:** hooks workflows ko lifecycle ke khaas points par chalate hain, jaise session start par ya tool chalne se pehle (misaal: har write tool se pehle compliance check).

**Triggers:**

- **Topic trigger:** generative orchestration mein topic ka *description* ("Order ka status batata hai") orchestrator ko batata hai kab chalana hai; classic mode mein trigger phrases.

- **System triggers:** message received, conversation start, inactivity jaise events.

- **Event (autonomous) triggers:** Dataverse row added/modified, new email, SharePoint item, schedule — agent bina user prompt ke chalta hai. Copilot harness mein triggers (preview) ya Workflows ka Agent Node.

**Actions = ab "Tools":** connectors (Dataverse, Outlook, 1,000+), agent flows/workflows, prompts (Standard) ya skills (Copilot harness), REST APIs, MCP servers, computer use (Standard; Copilot harness mein planned), code interpreter.

**Variables (Standard harness ka four-scope model):**

| Scope       | Kahan tak zinda                   | Misaal                                        |
|-------------|-----------------------------------|-----------------------------------------------|
| Topic       | Sirf us topic mein                | Topic.OrderNumber                             |
| Global      | Poori conversation                | Global.CustomerId login ke baad               |
| System      | Platform ki di hui values         | System.User.DisplayName, System.Activity.Text |
| Environment | Solution ke environment variables | API URL jo DEV/UAT/PROD mein badle            |

Power Fx se variables par formulas: If(Topic.Amount \> 5000, "Manager approval", "Auto"). Copilot harness mein variable model mukhtalif hai; Workflows ka apna Variable block hota hai.

## 5. Generative Answers aur Knowledge Sources

**Generative answers:** agent knowledge sources se relevant content dhoond kar LLM se jawab likhwata hai, citations ke saath. Standard harness mein yeh Conversational boosting topic ya kisi topic ke andar Generative answers node se hota hai; Copilot harness mein orchestrator khud knowledge use karta hai.

| Knowledge source           | Standard | Copilot harness | Note                                 |
|----------------------------|----------|-----------------|--------------------------------------|
| Public websites            | Haan     | Haan            | Sirf trusted domains                 |
| File upload                | Haan     | Haan            | Chhote, kam badalne wale docs        |
| SharePoint                 | Haan     | Haan            | User ki permissions ke saath         |
| Graph (Copilot) connectors | Haan     | Haan            | ServiceNow, Confluence jaise systems |
| Dataverse tables           | Haan     | Haan            | CRM data par Q&A                     |
| Azure AI Search            | Haan     | Nahi            | Custom indexes                       |
| Foundry IQ knowledge base  | —        | Preview         | Foundry mein bani knowledge base     |
| Memory                     | Nahi     | Haan            | Pichli interactions ka context       |

**Best practices:** instructions mein "sirf knowledge se jawab do", har source ka saaf description, aur purane documents hatayein.

## 6. Agent Flows aur Power Automate integration

- **Agent flows (Standard harness):** Copilot Studio ke andar bane deterministic flows; agent inhein tool ki tarah call karta hai ya yeh khud event par chalte hain; billing Copilot Credits (har 100 actions par 13 credits).

- **Workflows (Copilot harness):** naya design, Agent Node ke saath — workflow ke beech agent ko reasoning ke liye bulana.

- **Power Automate cloud flow ko tool banana:** flow mein trigger "When an agent calls the flow" aur akhir mein "Respond to the agent"; inputs/outputs define; flow agent ke solution aur environment mein ho.

- **Ulta raasta:** Power Automate flow se Copilot Studio agent call karna (Session 3).

- **Rule:** fixed steps, approvals, data writes → flow; judgement → agent.

## 7. Multi-Agent Architecture (Copilot Studio mein)

| Option                         | Kya hai                                  | Harness         |
|--------------------------------|------------------------------------------|-----------------|
| Child agent                    | Parent ke andar specialist hissa         | Standard        |
| Skill                          | Reusable structured behaviour            | Copilot harness |
| Connected Copilot Studio agent | Alag publish hua agent, same environment | Dono            |
| Foundry agent                  | Pro-code agent (Session 15)              | Dono            |
| A2A agent                      | Kisi bhi platform ka A2A-compliant agent | Dono            |
| Microsoft 365 Agents SDK agent | Developer ka banaya agent                | Dono            |

## 8. Agents ko publish aur deploy kaise karte hain?

| Channel                       | Standard | Copilot harness |
|-------------------------------|----------|-----------------|
| Microsoft 365 Copilot + Teams | Haan     | Haan            |
| Website (embed)               | Haan     | Haan            |
| SharePoint                    | Haan     | Nahi            |
| WhatsApp                      | Haan     | Nahi            |
| Dynamics 365 Contact Center   | Haan     | Nahi            |

**Deploy steps:** agent solution mein → DEV mein test aur evaluate → pipeline se UAT/PROD (managed) → connection references aur environment variables → Publish → channel configure → security groups ko share → Monitor/analytics.

Customer-facing D365 Contact Center ya WhatsApp agent chahiye to Standard harness (ya Customer Conversation harness) chunein.

## 9. Authentication, Security aur Governance

**Authentication options:**

| Option                                 | Kab                                        | Harness       |
|----------------------------------------|--------------------------------------------|---------------|
| No authentication                      | Public website FAQ                         | Dono          |
| Authenticate with Microsoft (Entra ID) | Internal users, Teams/M365                 | Dono          |
| Manual (OAuth, custom IdP)             | External identity providers, custom scopes | Sirf Standard |

**Security:**

- Tools ke connections: end-user credentials (security trimming) vs maker credentials (risky).

- Har agent ki Entra Agent ID; autonomous agents ke liye agent accounts least privilege ke saath.

- Sensitive actions par confirmation/approval; prompt injection ke khilaaf instructions aur content filters.

**Governance:**

- **DLP policies:** kaunse connectors, knowledge sources, channels aur HTTP calls allowed.

- **Environments:** DEV/UAT/PROD, environment routing (makers apne dev environment mein), managed environments ki sharing limits.

- **Maker access:** Copilot Studio authors security group; tenant settings.

- **Audit aur monitoring:** Purview audit logs, analytics, Agent 365 inventory, risk aur cost.

- **Cost control:** environment-level Copilot Credits allocation aur spending policies.

**Sources aur official links**

- [About agents powered by the Microsoft Copilot harness](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/overview) (updated Nov 2026) — Standard vs Copilot harness feature table

- [Harnesses in Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview)

- [What's new in Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/whats-new)

- [Copilot Studio billing rates](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)

- [Introducing the new Copilot with Home, Code and Autopilot](https://blogs.microsoft.com/blog/2026/09/25/introducing-the-new-copilot-with-home-code-and-autopilot/)
