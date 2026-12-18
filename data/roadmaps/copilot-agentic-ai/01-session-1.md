# Session 1: Copilot ki Basic Understanding

![3D khaaka · Copilot, Agent, Copilot Studio](assets/img/roadmap/image3.png)

3D khaaka · Copilot, Agent, Copilot Studio

Ek line mein: Copilot woh AI hai jo aap ke *saath* kaam karta hai, Agent woh AI hai jo aap ke *liye* kaam karta hai, aur Copilot Studio woh jagah hai jahan aap apne agents banate hain.

## 1. Microsoft Copilot kya hai?

Microsoft Copilot Microsoft ka AI assistant hai jo ab ek poora "AI work platform" ban chuka hai: aap sawal poochte hain, kaam delegate karte hain, aur natural language se apps tak bana lete hain.

Do alag duniya yaad rakhein:

- **Personal Copilot** — consumer app (Windows, web, mobile), personal Microsoft account par.

- **Work Copilot** — Entra work account par; aap ke organization ke emails, meetings, files aur business data par grounded, aap ki permissions ke andar. Paid license ka naam ab bhi *Microsoft 365 Copilot* hai.

Copilot app ke main hisse (Sept–Nov 2026 tak):

| Hissa             | Kya karta hai                                                   | Example                                      |
|-------------------|-----------------------------------------------------------------|----------------------------------------------|
| Chat              | Fori sawal-jawab, drafts, summaries                             | "Kal ki Contoso meeting ka summary do"       |
| Cowork            | Poora kaam delegate; end-to-end result wapas                    | RFP response, customer briefing pack         |
| Office in Copilot | Word, Excel, PowerPoint app ke andar                            | Chat se seedha deck ya budget workbook       |
| Code              | Natural language se apps, dashboards, trackers                  | "Meri team ke open cases ka tracker bana do" |
| Autopilot         | Persistent, proactive personal agent (apni identity aur memory) | Supplier review ke follow-ups khud chalana   |

Copilot ka context **Microsoft IQ** se aata hai: Work IQ (emails, chats, meetings, files), Fabric IQ (business data, Power BI models), Foundry IQ (documents) aur Web IQ (web). Dynamics 365 aur Power Platform data par grounding public preview mein hai, yani proposal likhte waqt Copilot deal history aur support tickets khud utha sakta hai.

Note: Autopilot jaise features abhi Frontier program (early access) mein hain, is liye har tenant mein nazar nahi aayenge.

## 2. GitHub Copilot kya hai?

GitHub Copilot developers ka AI pair programmer aur coding agent hai: code likhta, samjhata, tests banata, review karta, aur GitHub issue se khud pull request tak bana sakta hai.

- **Kahan chalta hai:** VS Code, Visual Studio, JetBrains, GitHub.com, GitHub Copilot CLI aur GitHub Copilot app.

- **Aap ke kaam mein:** C# plugins, JavaScript web resources, PCF controls, PAC CLI scripts, unit tests aur code review.

- **Example prompt:** "Is Lead plugin mein PreOperation par duplicate email check add karo aur us ka unit test likho."

- **Microsoft Copilot SDK** (pehle GitHub Copilot SDK): developers isi agent engine ko apni applications ke andar embed kar sakte hain.

## 3. Microsoft Copilot aur GitHub Copilot mein farq

| Pehlu            | Microsoft Copilot (work)                             | GitHub Copilot                           |
|------------------|------------------------------------------------------|------------------------------------------|
| Kis ke liye      | Har knowledge worker                                 | Software developers                      |
| Kahan chalta hai | Copilot app, Teams, Outlook, Word, Excel, PowerPoint | IDE, GitHub.com, CLI, GitHub Copilot app |
| Context          | Emails, meetings, files, CRM/ERP data (Microsoft IQ) | Code repository, issues, pull requests   |
| Output           | Answers, documents, delegated tasks, apps            | Code, tests, PRs, code reviews           |
| License          | Microsoft 365 Copilot + usage-based features         | GitHub Copilot plans (Session 7)         |

Dono ki technology qareeb aa rahi hai: Copilot ka Code feature GitHub Copilot wali technology par chalta hai, aur Copilot Studio ka naya harness bhi isi buniyad par bana hai.

## 4. Copilot Studio kya hai?

Copilot Studio Microsoft ka agent-building platform hai: low-code canvas se le kar pro-code CLI tak, yahan aap custom agents aur workflows banate, test, publish aur govern karte hain.

Ek agent in building blocks se banta hai:

- **Instructions** — agent ka role, tone aur business rules.

- **Knowledge** — SharePoint, Dataverse tables, websites, files; jawab inhi par grounded hote hain.

- **Tools** — connectors, workflows (Power Automate), prompts, REST APIs, MCP servers, computer use.

- **Topics** — fixed conversation paths, jahan predictable flow chahiye.

- **Triggers** — event par agent khud chale (naya record, email, schedule).

- **Channels** — Teams, Microsoft 365 Copilot, website, Power Pages, D365 Customer Service.

Copilot Studio Power Platform par chalta hai: environments, Dataverse, solutions, DLP policies aur pipelines. Aap ka DEV → UAT → Prod wala ALM experience seedha yahan kaam aata hai.

**Harness** agent ka orchestration engine hai jo reasoning, planning aur tool use sambhalta hai. Copilot Studio mein chaar harness hain: Standard, Microsoft Copilot (pehle naam GitHub Copilot harness), Customer Conversation, aur Copilot Chat harness (detail Session 21). Microsoft ke apne evaluation mein naya harness Standard ke muqable kaafi zyada tasks pass karta hai, aur tool fail hone par haar nahi maanta balke dobara koshish karta hai.

2026 ki aham additions: har naye agent ko automatically Microsoft Entra Agent ID milti hai; agent accounts, business process memory aur triggers se agents persistent aur proactive bante hain; aur Copilot Studio agents ko locally develop kar ke CLI se publish karne ka pehla version announce hua hai.

Example: "Sales Assistant" agent jo Dataverse se user ki open opportunities padhe, stale deals flag kare, follow-up email draft kare, aur workflow se Task record banaye.

## 5. AI Agent kya hota hai?

AI Agent woh software hai jo goal leta hai, khud plan banata hai, tools se actions leta hai, result check karta hai, aur zaroorat ho to rasta badalta hai — sirf text jawab nahi deta.

Har agent ke paanch hisse:

1.  **Model (brain)** — LLM jo samajhta aur decide karta hai.

2.  **Instructions** — role, boundaries, business rules.

3.  **Knowledge** — woh data jis par jawab grounded hon.

4.  **Tools/Actions** — record create/update, email bhejna, API call.

5.  **Memory aur triggers** — pichla context yaad rakhna, events par khud chalna.

Misaal: chatbot receptionist ki tarah FAQ ka jawab deta hai. Agent junior employee ki tarah hai: aap kaam dete hain, woh aap ki di hui permissions ke saath systems mein kaam mukammal kar ke report karta hai.

D365 example: "Naya lead aaye to company research karo, BANT ke hisaab se score do, sahi owner assign karo, aur intro email draft kar ke approval ke liye rakho."

## 6. Agentic AI kya hai?

Agentic AI woh approach hai jisme AI systems khud-mukhtari (autonomy) ke saath multi-step kaam karte hain: plan → act → observe → adjust, aksar kai agents mil kar.

- **Goal-driven** — "summary likho" nahi, balke "yeh case resolve karo".

- **Tool use** — asal systems mein actions.

- **Memory** — pichle steps aur business context yaad rehta hai.

- **Autonomy levels** — sirf suggest karna, approval ke saath karna, ya guardrails ke andar khud karna.

- **Multi-agent** — ek orchestrator agent kaam ko specialist agents mein baant deta hai.

- **Long-running** — ghanton ya dino tak chalne wale kaam (Autopilot, persistent agents).

Real-world signal: Microsoft ki apni support team ka resolution agent August 2026 mein 35% se zyada cases bina insani madad ke resolve kar raha tha.

## 7. Generative AI vs Agentic AI

| Pehlu            | Generative AI                       | Agentic AI                                                                               |
|------------------|-------------------------------------|------------------------------------------------------------------------------------------|
| Asal kaam        | Content banana (text, image, code)  | Goal poora karna (actions lena)                                                          |
| Kaun chalata hai | Har step par insaan prompt deta hai | Goal ya event; agent khud agla step chunta hai                                           |
| Output           | Draft, summary, jawab               | Updated records, bheji hui emails, mukammal process                                      |
| Tools            | Zaroori nahi                        | Bunyadi hissa (APIs, connectors, workflows)                                              |
| Risk             | Galat jawab                         | Galat action, is liye governance aur approvals zaroori                                   |
| D365 example     | "Is case ka summary likho"          | "Har naye case ko classify aur route karo, reply draft karo, SLA risk par escalate karo" |

Generative AI agentic AI ka engine hai: agent andar LLM hi use karta hai, magar us ke gird planning, tools aur memory ka dhaancha hota hai.

## 8. Copilot aur AI Agents ka main purpose

Copilot ka maqsad insaan ki productivity barhana hai (assist); agent ka maqsad poora process ya us ka hissa khud sambhalna hai (act).

- **Waqt bachana** — emails, summaries, data entry, meeting notes.

- **Behtar faisle** — CRM data se insights: kaunsi deal risk par hai, kaunsa customer churn kar sakta hai.

- **Judgement wali automation** — jahan Power Automate ke fixed rules kaafi nahi (unstructured email, intent samajhna).

- **24/7 engagement** — customer self-service aur minutes mein lead response.

- **Scale** — wahi team zyada volume sambhale; insaan exceptions aur relationships par focus kare.

## 9. Market mein aaj kal kis type ke AI Agents use ho rahe hain

| Category              | Kya karte hain                                                 | Microsoft misaal                                                    |
|-----------------------|----------------------------------------------------------------|---------------------------------------------------------------------|
| Customer service      | Case triage, self-service chat, intent, reply drafts           | D365 Customer Service agents, Copilot Studio customer-facing agents |
| Sales                 | Lead qualification, account research, meeting prep, follow-ups | D365 Sales plugin in Copilot, D365 Sales agents (Session 4)         |
| Employee self-service | HR policies, IT helpdesk, onboarding                           | Copilot Studio agents in Teams                                      |
| Personal productivity | Briefs, follow-ups, recurring kaam                             | Cowork, Autopilot                                                   |
| Coding                | Code, tests, reviews, PRs                                      | GitHub Copilot coding agent                                         |
| Security              | Alert triage, investigation, threat hunting                    | Microsoft Perception agents                                         |
| IT operations         | Incident investigation, database health                        | Azure SRE Agent, database agents                                    |
| Computer use          | APIs ke baghair legacy apps chalana                            | Windows 365 for Agents (Copilot Studio tool)                        |
| Finance/ERP           | Requisitions, purchase orders, source-to-pay                   | D365 ERP apps plugin in Copilot                                     |
| Data/analytics        | Business data par natural language sawal                       | Fabric data agents, Fabric IQ                                       |

Aap ke liye sab se zyada demand wali categories customer service aur sales agents hain, kyun ke dono Dataverse aur D365 par bante hain.

**Sources aur aage padhne ke liye**

- [Microsoft Ignite 2026 Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/) — Copilot, Microsoft IQ, Agent 365, Foundry, Windows 365 for Agents

- [Introducing the new Copilot with Home, Code and Autopilot](https://blogs.microsoft.com/blog/2026/09/25/introducing-the-new-copilot-with-home-code-and-autopilot/) (Sept 25, 2026)

- [GitHub Copilot harness ab Microsoft Copilot harness hai](https://www.microsoft.com/en-us/copilot/blog/copilot-studio/the-github-copilot-harness-in-copilot-studio-is-now-the-microsoft-copilot-harness/) (Oct 28, 2026)

- [Copilot Studio: Entra Agent ID aur harness updates](https://www.microsoft.com/microsoft-copilot/blog/copilot-studio/new-and-improved-github-copilot-harness-agent-skills-and-richer-context/) (Sept 2026)

- [Copilot Studio documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/)

- [Agent Academy — free hands-on Copilot Studio training](https://microsoft.github.io/agent-academy/)
