# Session 15: Foundry + Power Apps, Power Automate, Dataverse aur D365

![3D khaaka · Power Platform aur Azure ka pul](assets/img/roadmap/image20.png)

3D khaaka · Power Platform aur Azure ka pul

Foundry aur Power Platform ko jorne ke 8 tested patterns hain. Sab se aham teen: Copilot Studio se Foundry agent call karna (connected agent), Foundry agent ko Dataverse MCP server dena, aur D365 events ko Service Bus + Azure Function ke zariye Foundry tak le jana.

## 1. Integration patterns ek nazar mein

| \#  | Pattern                                                  | Direction              | Kab use karein                                     |
|-----|----------------------------------------------------------|------------------------|----------------------------------------------------|
| 1   | Copilot Studio → Foundry agent (connected agent)         | Power Platform → Azure | Copilot Studio front door, heavy kaam Foundry mein |
| 2   | Copilot Studio → Foundry IQ knowledge base (preview)     | Power Platform → Azure | Foundry mein bani tuned knowledge base reuse       |
| 3   | Prompt builder → Foundry model (bring your own model)    | Power Platform → Azure | Apna fine-tuned ya khaas model prompts mein        |
| 4   | Power Automate → Foundry (connector/HTTP)                | Power Platform → Azure | Flow ke andar classification, extraction           |
| 5   | Power Apps → custom connector → Azure Function → Foundry | Power Platform → Azure | App mein AI feature, keys client par nahi          |
| 6   | D365 event → Service Bus → Azure Function → Foundry      | Dataverse → Azure      | Bhaari ya async AI processing, retries ke saath    |
| 7   | Foundry agent → Dataverse MCP server / Web API           | Azure → Dataverse      | Pro-code agent ko live CRM data aur actions        |
| 8   | Dataverse → Fabric link / AI Search index → Foundry IQ   | Dataverse → Azure      | CRM data aur documents par RAG/analytics           |

## 2. Step-by-step: Foundry agent ko Copilot Studio se jorna

1.  Foundry portal (naya portal) mein agent banayein aur test karein (Session 14).

2.  Agent publish karein aur **Activity protocol** endpoint on karein; **Agent ID** copy karein.

3.  Copilot Studio mein parent agent kholein:

    - Microsoft Copilot harness: components panel → **Connected agents** → Add → **Add Foundry agent**.

    - Standard harness: **Agents** page → **Add an agent** → Connect to an external agent → **Microsoft Foundry** (preview), connection banayein.

4.  Agent ID aur saaf **description** dein ("Contracts ka risk analysis karta hai") — isi se orchestrator tay karta hai kab delegate kare.

5.  Microsoft Entra se authenticate karein; test pane mein sawal poochein aur activity map mein delegation dekhein.

6.  Zaroorat ho to Foundry agent Teams/Microsoft 365 par bhi publish ho sakta hai, magar user ka front door Copilot Studio rakhein.

## 3. Step-by-step: Foundry agent ko Dataverse MCP server dena

1.  **Power Platform admin center** → environment → Features → Dataverse Model Context Protocol → "Allow MCP clients to interact with Dataverse MCP server" on.

2.  Allowed MCP clients mein apne Foundry client ki entry add karein (Copilot Studio default allowed hai, Foundry ko explicit entry chahiye). Advanced connector policies ke liye managed environment chahiye.

3.  **Microsoft Entra** mein app registration (redirect URI ke saath) — MCP client ki trusted identity.

4.  Foundry agent mein **MCP tool** add karein: endpoint https://{org}.crm.dynamics.com/api/mcp, OAuth/Entra auth.

5.  Sirf zaroori tools allow karein (read pehle, write baad mein).

6.  Playground mein test: "Contoso ke open cases dikhao" — agent user ke Dataverse security roles ke andar kaam kare.

## 4. Step-by-step: D365 Case → Azure → Foundry (async)

1.  Azure mein Service Bus queue, Function App (C#) aur Foundry project banayein.

2.  **Plugin Registration Tool** mein Service Bus ko service endpoint register karein; Case create par async step.

3.  Function Service Bus trigger se message uthaye.

4.  Function **managed identity** se Foundry agent ko call kare (intent, priority, summary JSON).

5.  Function Dataverse Web API se Case update kare — Dataverse mein **application user** ko least-privilege security role.

6.  Errors par retry aur dead-letter queue; Application Insights mein end-to-end trace.

7.  Secrets (agar koi hon) Key Vault mein; connection strings code mein kabhi nahi.

Yeh pattern plugin ki time limit aur synchronous risk se bachata hai, aur scale par reliable hai.

## 5. Step-by-step: Power Automate flow se Foundry call

1.  Option A: Power Platform ka Foundry agent connector ("Azure AI Foundry Agent Service" — Copilot Studio ki Foundry connection isi par chalti hai) agar aap ke environment ke flows mein available ho.

2.  Option B: **HTTP with Microsoft Entra ID** ya custom connector (OpenAPI) jo Azure API Management ke peeche Foundry endpoint expose kare.

3.  Request mein system instructions + email/record text; response ko **Parse JSON** se fields mein badlein.

4.  Dataverse row update ya approval.

5.  DLP policy mein HTTP/custom connector ka status check karein; endpoint aur IDs environment variables mein.

## 6. Power Apps se Foundry

- **Canvas app:** custom connector → Azure Function → Foundry; API key kabhi app mein nahi.

- **Code apps:** React/TypeScript app jo connectors ke zariye Foundry backend call kare (AB-400 exam mein Foundry agent integration shamil hai).

- **Model-driven app:** generative page ya custom page jo Foundry-backed API ka result dikhaye; ya Copilot Studio agent (jo andar Foundry agent use kare) app mein add karein.

## 7. Security aur licensing checklist

- Har integration ke liye identity: managed identity (Azure) ya app registration + Dataverse application user.

- Least privilege: Foundry agent ko sirf zaroori Dataverse tables/tools.

- Secrets Key Vault mein; Power Platform environment variables Key Vault secrets ke saath.

- DLP: kaunse connectors (HTTP, custom) kis environment mein allowed hain.

- Billing do jagah: Foundry ka Azure consumption + Power Platform side Copilot Credits/premium licenses. Proposal mein dono likhein.

**Sources aur official links**

- [Add a Foundry agent as a connected agent (Microsoft Copilot harness)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/add-agent-foundry)

- [Connect to a Microsoft Foundry agent (Standard harness, preview)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-agent-foundry-agent)

- [What's new in Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/whats-new) — Foundry connected agents (Oct 2026), Foundry IQ (June 2026)

- [Consume Dataverse MCP server in Microsoft Foundry](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/consume-dataverse-mcp-server-in-microsoft-foundry-bringing-business-data-to-ai-a/4548218)

- [Foundry Agent Service: tools, identity, publishing](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
