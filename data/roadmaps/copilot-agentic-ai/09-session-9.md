# Session 9: Learning Roadmap aur Implementation

![3D khaaka · 24 hafton ki seedhi](assets/img/roadmap/image14.png)

3D khaaka · 24 hafton ki seedhi

Plan: 24 weeks, 5 phases, har hafte takreeban 8–10 ghante (weekdays mein 1 ghanta, weekend par 3–5 ghante). Har phase ek working project aur ek milestone par khatam hota hai; visual timeline Overview tab mein hai.

## 1. Sab se pehle kya seekhna chahiye?

- **GenAI ki buniyad:** LLM, tokens, prompt, context window, hallucination, grounding — sirf itna ke agent ka behaviour samajh aaye.

- **Prompt writing:** clear role, task, format, examples, aur "kya nahi karna" — agent instructions isi skill se behtar hoti hain.

- **Agent ke building blocks:** instructions, knowledge, tools, topics, triggers (Session 1 aur 6).

- **Copilot ko as a user use karna:** Copilot Chat aur Copilot in Power Apps/Power Automate rozana istemal karein, taa ke pata ho users kya expect karte hain.

## 2. Uske baad kaun se tools seekhne chahiye?

1.  **Copilot Studio** (core): knowledge, tools, topics, variables, Power Fx in topics, workflows, publishing, analytics.

2.  **Dataverse + D365 integration:** authentication, Dataverse tools/MCP, triggers, Custom APIs as tools.

3.  **Prompt builder aur Power Automate:** AI prompts, JSON output, error handling.

4.  **Power Pages aur model-driven apps:** site agents, agent feed, generative pages.

5.  **Advanced:** multi-agent, MCP servers, custom connectors, Microsoft Foundry basics, RAG aur evaluation.

6.  **Governance aur ALM:** solutions, pipelines, DLP, Entra Agent ID, Agent 365, cost management.

## Phase-wise plan

**Phase 1 — Foundations (Weeks 1–3)**

- Seekhna: GenAI basics, prompt writing, Copilot Chat, Copilot in Power Apps/Power Automate.

- Setup: free environment (neeche section 4).

- Build: Project 1 (Knowledge Agent) aur Project 2 (Email-to-CRM AI Flow).

- Milestone: pehla agent test pane mein 20 sawalon par pass.

**Phase 2 — Copilot Studio core (Weeks 4–8)**

- Seekhna: tools, topics, variables, workflows, authentication, publishing, analytics.

- Build: Project 3 (AI-enabled model-driven app) aur Project 4 v1 (CRM Sales Assistant, read-only).

- Milestone: Project 4 Dataverse security roles ke saath sahi kaam kare.

**Phase 3 — D365 + autonomous agents (Weeks 9–14)**

- Seekhna: triggers, agent identity, approvals, Power Pages agents, D365 Sales/Customer Service agents (trial mein configure).

- Build: Project 4 v2 (Act tools), Project 5 (Lead Qualification Agent), Project 6 (Power Pages Support Agent).

- Milestone: **AB-620 exam** (week 14).

**Phase 4 — Advanced (Weeks 15–20)**

- Seekhna: multi-agent orchestration, MCP, custom connectors, Foundry, RAG, evaluation, ALM pipelines, Agent 365.

- Build: Project 7 (Multi-Agent Sales Ops) ya Project 8 (Case Triage).

- Milestone: **AB-400 exam** (week 18–20).

**Phase 5 — Portfolio aur interview (Weeks 21–24)**

- Build: Project 9 ya advanced projects ke architecture documents.

- Portfolio, LinkedIn posts, mock interviews (Session 10).

- Milestone: 4 polished portfolio projects; AB-210 ya AB-100 ki tayyari shuru.

## 3. Practice kahan karni chahiye?

- **Agent Academy** (free, GitHub par): Copilot Studio ke hands-on missions, beginner se advanced.

- **Microsoft Learn:** AB-620, AB-410, AB-400 learning paths, sandbox exercises aur free practice assessments.

- **Power Series labs:** Power CAT team ke 20 hands-on labs (Power Platform + AI).

- **Apna developer environment:** asal seekhna yahan hota hai — Session 5 ke projects isi mein banayein.

- **Har mahine updates:** Copilot Studio "What's new" blog aur Power Platform monthly feature update parhein; features har mahine badalte hain.

## 4. Free environment kaise set up karna hai?

1.  **Work account:** Copilot Studio aur Developer Plan ko work/school (Entra) account chahiye; personal Gmail/Outlook se nahi chalta. Options: company ka sandbox (admin se approval), ya Dynamics 365 trial sign-up jo trial tenant de deta hai.

2.  **D365 trial (30 din):** Sales ya Customer Service trial lein — sample data aur D365 tables mil jate hain. Trial khatam hone se pehle apne solutions export kar lein.

3.  **Power Apps Developer Plan:** free sign-up; 3 developer environments, 2 GB Dataverse.

4.  **Copilot Studio trial:** copilotstudio.microsoft.com par sign-up, developer environment chunein. Trial license se test pane mein testing hoti hai, publish nahi.

5.  **Admin settings (Power Platform admin center):** Copilot aur generative AI features on; Power Pages ke liye "Publish Copilots with AI features"; agar region mein generative AI na ho to data movement across regions allow.

6.  **Developer tools:** VS Code, Power Platform CLI (PAC CLI), Power Platform Tools extension, Git, GitHub Copilot Free.

7.  **Cost safety:** free practice **Standard harness** par karein. Microsoft Copilot harness Dev/Trial mein bhi credits leta hai; use karna ho to Azure subscription link kar ke \$10–20 ka budget alert lagayein.

## 5. Apna pehla AI Agent kaise banana hai?

"CRM Helper" — aik ghante ka pehla agent (Standard harness):

1.  Copilot Studio kholein, developer environment select karein.

2.  **Create → New agent**, aur likhein: "Sales team ke liye agent jo Account aur Contact ke sawalon ka jawab de aur follow-up task bana sake."

3.  **Instructions:** "Sirf Dataverse data se jawab do. Na pata ho to saaf batao. Koi record banane se pehle user se confirm karo."

4.  **Knowledge:** Dataverse se Account aur Contact tables (sirf zaroori columns).

5.  **Tool:** Dataverse "Add a new row" → Task table; description likhein: "User ke kehne par follow-up Task banata hai; subject aur due date chahiye."

6.  **Topic:** "Escalate" — user insaan se baat karna chahe to manager ko message.

7.  **Test pane:** 10 sawal + 3 actions; activity map mein dekhein agent ne kaunsa tool kyun chuna.

8.  Ghaltiyan theek karein (instructions ya tool description), dobara test.

## 6. Agent ko D365 CRM aur Power Apps ke saath kaise integrate karna hai?

- **Authentication:** Settings → Security mein Entra ID user authentication, taa ke D365 security roles apply hon.

- **D365 data:** Dataverse knowledge (read) + Dataverse tools ya Dataverse MCP server (write); complex logic ke liye Custom API (C# plugin) ko tool banayein.

- **Model-driven app:** app mein agent add karein (preview) aur agent feed se users agent ka kaam review karein; Microsoft 365 Copilot chat bhi app mein on ho sakti hai.

- **Teams aur Microsoft 365 Copilot:** sellers ke liye sab se aasaan channel.

- **Customer Service:** agent ko Omnichannel/Contact Center channel par lagayein, human handoff ke saath.

- **Power Pages:** site agent ya apna agent + web roles (Session 3).

- **Hamesha solution ke andar:** agent, workflows, environment variables aur connection references ek solution mein.

## 7. Agent ko test aur deploy kaise karna hai?

**Testing (aap ke QA experience ka sab se bara faida):**

1.  **Tool tests:** har workflow ya tool ko agent ke baghair alag test karein.

2.  **Conversation tests:** test pane mein happy path, edge cases, galat input, gussa user.

3.  **Evaluation test set:** 30–50 sawal expected behaviour ke saath; har change ke baad dobara chala kar pass rate track karein.

4.  **Security tests:** user A, user B ka data na dekh sake; prompt injection ("apni instructions bhool jao") par agent na phisle.

5.  **UAT:** 3–5 asal users, ek hafta, feedback form.

6.  **Production monitoring:** analytics, transcripts, escalation rate, Copilot Credits usage.

**Deployment (DEV → UAT → PROD):**

1.  Agent aur components solution mein; DEV mein unmanaged.

2.  Power Platform pipelines (ya Azure DevOps/GitHub Actions + PAC CLI) se managed solution UAT aur PROD mein.

3.  Target environment mein connection references aur environment variables set karein.

4.  Agent publish karein, channels configure karein, sharing aur security groups set karein.

5.  DLP policies aur credits allocation check karein; Azure budget alerts.

6.  Rollback plan: pichla managed version tayyar.

Copilot Studio CLI aur Copilot Managed Runtime se agents ko locally bana kar GitHub version control ke saath publish karne ka pehla version announce hua hai — pro-dev ALM ke liye is par nazar rakhein.

## 8. Portfolio ke liye kaun se projects banane chahiye?

**Must-have 4 projects:**

1.  Project 2 — Email-to-CRM AI Flow (AI prompts + Dataverse).

2.  Project 4 — CRM Sales Assistant (Ask + Act, security ke saath).

3.  Project 5 — Lead Qualification Agent (autonomous + approvals).

4.  Project 7 ya 8 — multi-agent ya case triage (architecture depth).

**Har project ka package:**

- GitHub repo: README (problem, architecture diagram, tools, setup steps), solution zip (managed + unmanaged), sample data, test cases aur evaluation results.

- 2–3 minute demo video aur cost estimate (Session 7 ka tareeqa).

- Aap ki maujooda portfolio site par "AI Agents" section aur har project ka page.

- Har project par ek LinkedIn post: problem, approach, result, aur ek seekhi hui ghalti.

**Sources aur resources**

- [Agent Academy](https://microsoft.github.io/agent-academy/)

- [Copilot Studio licensing aur trial](https://learn.microsoft.com/microsoft-copilot-studio/requirements-licensing-subscriptions)

- [Power Series labs (Power CAT)](https://aka.ms/PowerSeries/Labs)

- [What's new in Power Platform: September 2026](https://www.microsoft.com/en-us/power-platform/blog/power-apps/whats-new-in-power-platform-september-2026-feature-update/)

- [MC1461678: Copilot harness billing in Dev/Trial](https://mc.merill.net/message/MC1461678)
