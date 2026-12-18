# Session 5: Practical Projects – Beginner to Advanced

![3D khaaka · 9 projects, 3 levels](assets/img/roadmap/image8.png)

3D khaaka · 9 projects, 3 levels

9 projects hain, har level par 3. Har project pichle wale par banta hai, aur har ek portfolio mein ek alag skill dikhata hai. Project 4 aap ke current CRM assistant kaam ke sab se qareeb hai.

| \#  | Project                                 | Level        | Main skill                                    |
|-----|-----------------------------------------|--------------|-----------------------------------------------|
| 1   | Company Knowledge Agent (Teams)         | Beginner     | Knowledge grounding, publishing               |
| 2   | Email-to-CRM AI Flow                    | Beginner     | AI prompts, JSON output, Dataverse writes     |
| 3   | AI-enabled Model-Driven App             | Beginner     | Copilot chat, row summaries, generative pages |
| 4   | CRM Sales Assistant (Ask + Act)         | Intermediate | Dataverse knowledge + tools, user auth        |
| 5   | Lead Qualification & Follow-up Agent    | Intermediate | Triggers, autonomy, approvals                 |
| 6   | Customer Support Agent on Power Pages   | Intermediate | External channel, case creation, handoff      |
| 7   | Multi-Agent Sales Ops System            | Advanced     | Orchestration, MCP, governance                |
| 8   | Autonomous Case Triage Agent            | Advanced     | Classification, RAG, evaluation               |
| 9   | Foundry + Copilot Studio Contract Agent | Advanced     | Pro-code agent, A2A/MCP, Foundry IQ           |

## Level 1 — Beginner

### Project 1: Company Knowledge Agent (Teams)

- **Purpose:** sales aur support team ke product aur policy sawalon ke fori, cited jawab.

- **Business problem:** seniors ka waqt FAQ par zaya hota hai; naye joiners der se productive hote hain.

- **Tools:** Copilot Studio, SharePoint (knowledge), Teams aur Microsoft 365 Copilot channel.

- **Architecture:** User (Teams) → Copilot Studio agent → SharePoint documents → source ke saath jawab; jawab na mile to escalation topic.

- **Steps:**

  1.  SharePoint library mein 10–20 documents (pricing policy, product sheets, SLAs).

  2.  Copilot Studio → New agent → natural language mein describe karein.

  3.  SharePoint ko knowledge source add karein.

  4.  Instructions: hamesha source batao, andaza mat lagao, na pata ho to escalate karo.

  5.  "Talk to a human" topic: support lead ko Teams message.

  6.  20 sawalon ka golden test set bana kar test karein.

  7.  Teams aur Microsoft 365 Copilot par publish; analytics dekhein.

- **D365 integration:** version 2 mein product catalog wali Dataverse table ko knowledge mein add karein.

### Project 2: Email-to-CRM AI Flow

- **Purpose:** shared mailbox ki emails ko AI se classify kar ke D365 mein sahi record banana.

- **Business problem:** manual triage aur data entry; emails gum ho jati hain.

- **Tools:** Power Automate, prompt builder (AI prompt), Dataverse connector, Outlook shared mailbox, Teams.

- **Architecture:** Shared mailbox → flow trigger → AI prompt (JSON: intent, sentiment, summary, company, product) → Switch on intent → Lead, Case ya Email activity create → Teams notification.

- **Steps:**

  1.  Prompt builder mein prompt banayein jo sirf JSON return kare; 10 sample emails par test.

  2.  Flow: "When a new email arrives in a shared mailbox".

  3.  Prompt run karein, Parse JSON karein.

  4.  Intent ke hisaab se Dataverse rows create karein (regarding set karein).

  5.  Scope blocks se try/catch error handling.

  6.  30 real-style emails se end-to-end test.

- **D365 integration:** Lead, Case aur Email activity; owner assignment rules.

- **Aap ke liye:** yeh aap ke maujooda meeting → Call Log flows ka agla qadam hai. Billing Copilot Credits par hogi.

### Project 3: AI-enabled Model-Driven App

- **Purpose:** maujooda model-driven/D365 app mein AI features on kar ke users ka waqt bachana.

- **Business problem:** users ko record ka context samajhne mein der lagti hai.

- **Tools:** Power Apps (model-driven), generative pages, Power Platform admin center (Copilot settings).

- **Architecture:** Account form → row summary + Microsoft 365 Copilot chat → "Account Health" generative page tab (recordId se context).

- **Steps:**

  1.  Admin center mein environment ki Copilot settings on karein.

  2.  Account ke liye row summary configure karein.

  3.  Generative page banayein: open cases, last 5 activities, risk summary.

  4.  Page ko Account form ke tab mein embed karein.

  5.  Alag security roles wale users se test karein.

- **D365 integration:** seedha D365 Sales/Service app ke andar.

## Level 2 — Intermediate

### Project 4: CRM Sales Assistant (Ask + Act)

- **Purpose:** seller natural language mein CRM se poochein aur update karein — Teams, Microsoft 365 Copilot ya D365 app se.

- **Business problem:** data dhoondne aur update karne mein waqt; CRM adoption kam.

- **Tools:** Copilot Studio (Microsoft Copilot harness), Dataverse (knowledge + tools), Power Automate workflows, prompt builder, Teams, model-driven app, Entra ID.

- **Architecture:** neeche diagram dekhein.

- **Steps:**

  1.  Use cases likhein: 10 sawal (Ask) aur 5 actions (Act).

  2.  Solution aur DEV environment.

  3.  Agent banayein; **user authentication** on, taa ke Dataverse security roles apply hon.

  4.  Knowledge: Account, Contact, Opportunity, Activity tables (sirf zaroori columns).

  5.  Tools: Create Task, Update Opportunity stage, Log Call (workflow), Draft Email (prompt).

  6.  Har write se pehle confirmation topic.

  7.  30-prompt evaluation set, jis mein security tests bhi hon (user A, user B ke records na dekh sake).

  8.  Teams aur Microsoft 365 Copilot par publish; model-driven app mein agent add.

  9.  Solution, environment variables aur pipeline se UAT/Prod.

  10. Analytics aur Copilot Credits monitor karein.

- **D365 integration:** Dataverse ke zariye native; ek hi agent teen channels par.

![Project 4 architecture · channels, agent, knowledge aur tools](assets/img/roadmap/image9.png)

Project 4 architecture · channels, agent, knowledge aur tools

Seller kisi bhi channel se poochta hai; agent user ki identity se Dataverse padhta (knowledge) aur confirmation ke baad likhta (tools) hai.

### Project 5: Lead Qualification & Follow-up Agent

- **Purpose:** har naye lead ko minutes mein research, score, assign aur follow-up.

- **Business problem:** lead response slow; qualification har seller ki apni marzi se.

- **Tools:** Copilot Studio (trigger), Dataverse, web research tool, BANT scoring prompt, workflows, Outlook, Teams approvals.

- **Architecture:** Lead created (trigger) → agent → research → scoring prompt → lead update (score, rating, reasoning note) → owner assign → email draft → Teams approval → send → X din baad follow-up check.

- **Steps:**

  1.  ICP aur BANT rules likhein (aap ke business ke hisaab se).

  2.  Dataverse "row added" trigger ke saath autonomous agent.

  3.  Tools: research, scoring prompt (JSON output), update lead, assign, draft email.

  4.  Approval workflow: seller Teams mein approve ya edit kare.

  5.  Scheduled workflow: jawab na aaye to reminder draft aur task.

  6.  50 test leads par accuracy aur false positives check karein.

- **Interview angle:** yahi kaam OOB Sales Qualification Agent bhi karta hai — kab configure karein aur kab custom banayein, yeh batana seekhein (Session 4).

### Project 6: Customer Support Agent on Power Pages

- **Purpose:** 24/7 customer self-service portal.

- **Business problem:** support load zyada; simple sawalon par bhi der.

- **Tools:** Power Pages, Copilot Studio, Dataverse (KB articles, Case, Order), D365 Customer Service / Contact Center.

- **Architecture:** Visitor → site agent (web roles) → KB se jawab → signed-in user ke liye tools (order status, case create) → zaroorat par live agent handoff → Case Management Agent aage case sambhalta hai.

- **Steps:**

  1.  Power Pages site aur authentication setup.

  2.  Site agent on karein; phir apna Copilot Studio agent add karein.

  3.  Web roles: anonymous ko sirf FAQ, signed-in ko order aur case tools.

  4.  Tools: order lookup (Dataverse), create case (Dataverse).

  5.  Escalation topic se live agent handoff.

  6.  Test: anonymous vs signed-in, galat order number, gussa customer.

- **D365 integration:** cases seedha D365 Customer Service queues mein.

## Level 3 — Advanced

### Project 7: Multi-Agent Sales Ops System

- **Purpose:** lead se quote aur follow-up tak ka process specialist agents mein baant kar chalana.

- **Business problem:** kaam CRM, ERP aur email mein bikhra hai; har handoff par der.

- **Tools:** Copilot Studio multi-agent orchestration, D365 Sales, pricing/ERP API (custom connector), MCP servers (Dataverse, Sales), Agent 365, Power Platform pipelines.

- **Architecture:** Orchestrator agent → Research agent (web + CRM), Quote agent (pricing API + Dataverse Quote), Follow-up agent (email + tasks), Policy check (rules prompt) → discount aur send par human approval → Dataverse system of record → Agent 365 monitoring.

- **Steps:**

  1.  Har agent ki zimmedari aur boundaries likhein.

  2.  Har child agent alag banayein aur alag test karein.

  3.  Orchestrator mein connect karein; context passing define karein.

  4.  Har agent ko apni identity aur least-privilege role dein.

  5.  Evaluation: per-agent aur end-to-end test sets.

  6.  Copilot Credits ka cost estimate aur Agent 365 spending limits.

### Project 8: Autonomous Case Triage Agent

- **Purpose:** aane wale cases ko classify, prioritize aur route karna; simple cases khud resolve.

- **Business problem:** zyada volume, SLA breaches, reps repetitive kaam mein phanse hue.

- **Tools:** Copilot Studio (case created trigger), Microsoft Foundry (classification model, jaise Microsoft-Decision-1.1, aur evaluations), Foundry IQ ya Azure AI Search (RAG), D365 Customer Service.

- **Architecture:** Case created → agent → classify (intent, priority, confidence) → KB retrieval (RAG) → confidence high aur case simple ho to resolve + reply, warna reply draft + route → quality review.

- **Steps:**

  1.  Pichle 6 mahine ke cases se categories aur golden dataset banayein.

  2.  Classification aur confidence threshold set karein.

  3.  RAG knowledge source (KB articles) jorein.

  4.  Guardrails: kaunse cases kabhi auto-resolve nahi honge.

  5.  Shadow mode: pehle sirf suggest kare, insaan compare kare.

  6.  Accuracy theek ho to dheere dheere autonomy barhayein.

### Project 9: Foundry + Copilot Studio Contract Agent

- **Purpose:** opportunity se jure contracts aur RFPs ka risk analysis.

- **Business problem:** legal/commercial review slow; risky clauses miss ho jati hain.

- **Tools:** Microsoft Foundry (Foundry Agent Service, Foundry IQ with SharePoint knowledge), Copilot Studio (front door), A2A/MCP connection, Dataverse, GitHub + CLI for ALM.

- **Architecture:** Seller (Teams) → Copilot Studio agent → connected Foundry agent → Foundry IQ SharePoint contracts se clauses nikalta hai → risk summary → Copilot Studio summary Opportunity par likhta hai → legal approval.

- **Steps:**

  1.  Foundry project aur SharePoint knowledge source.

  2.  Foundry agent: clause extraction aur risk rubric.

  3.  Foundry evaluations se quality baseline.

  4.  Copilot Studio agent se connected agent ke taur par jorein.

  5.  Dataverse par summary write tool, approval ke saath.

  6.  Code GitHub mein, deployment CLI se.

**Har project ke saath portfolio ke liye:** solution zip, README (problem, architecture, steps), architecture diagram, 2–3 minute demo video, aur evaluation results.
