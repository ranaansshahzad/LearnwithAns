# Session 27: Interview Preparation (Copilot Studio, AI Builder, GenAI)

↗ 3D khaaka · interview ki 4 seedhiyan

32 naye sawal, 4 categories (basic, technical, advanced, scenario-based), sirf Copilot Studio, AI Builder aur GenAI integrations par. Session 10 ke 41 sawalon ke saath mila kar parhein; wahan concepts aur architecture zyada hain, yahan mechanics aur scenarios.

## 1. Basic questions

**Q1. Copilot Studio mein harness kya hai aur kitne hain?**

Harness agent ka orchestration engine hai. Chaar hain: Standard (topics, rule-based), Microsoft Copilot (reasoning, skills, memory, files), Customer Conversation (customer-facing) aur Copilot Chat (M365 Copilot Chat ko barhana). Harness agent banate waqt chuna jata hai.

**Q2. Topic aur trigger kya hain?**

Topic conversation ka ek tukra hai jo ek intent sambhalta hai, nodes (message, question, condition, tool) se bana. Generative orchestration mein topic ka description trigger ka kaam karta hai; classic mode mein trigger phrases.

**Q3. Copilot Studio variables ke scopes?**

Standard harness mein chaar: Topic (ek topic tak), Global (poori conversation), System (platform values jaise user ka naam) aur Environment (solution ke environment variables). Copilot harness mein variable model mukhtalif hai.

**Q4. Generative answers aur knowledge sources kya hain?**

Generative answers mein agent knowledge se relevant content dhoond kar citations ke saath jawab likhta hai (managed RAG). Sources: public websites, files, SharePoint, Graph connectors, Dataverse tables; Standard mein Azure AI Search bhi.

**Q5. AI Builder kya hai; prebuilt vs custom model?**

AI Builder Power Platform ka low-code AI hai. Prebuilt models (invoice, receipt, OCR, sentiment) bina training chalte hain; custom models (document processing, object detection, prediction) aap ke data par train hote hain.

**Q6. Document processing aur text recognition mein farq?**

Text recognition (OCR) sirf text lines nikalta hai. Document processing us text ko meaningful fields aur tables mein structure karta hai (invoice number, total), confidence scores ke saath.

**Q7. Prompt (prompt builder) kya hai aur kahan use hota hai?**

Reusable GenAI instruction jis ke inputs, model aur output format (text ya JSON) define hote hain. Power Apps, Power Automate, Copilot Studio agents aur Dataverse prompt columns mein use hota hai.

**Q8. Copilot Credits kya hain; AI Builder credits ka kya hua?**

Copilot Credits Microsoft ki usage currency hain (\$0.01 PAYG). AI Builder credits retire ho kar Copilot Credits mein badal rahe hain; features wahi hain, sirf billing badli.

## 2. Technical questions

**Q9. Microsoft Copilot harness mein topics aur prompts ki jagah kya hai?**

Topics ki jagah **Hooks** (lifecycle points par workflows chalana, jaise session start ya tool se pehle) aur prompt tool ki jagah **Skills** (reusable structured behaviour). Authoring natural-language instructions se hoti hai.

**Q10. Agent flow aur Power Automate cloud flow mein farq; flow ko tool kaise banate hain?**

Agent flow Copilot Studio ke andar banta aur Copilot Credits (13 per 100 actions) leta hai; cloud flow Power Automate licensing par. Cloud flow ko tool banane ke liye trigger "When an agent calls the flow" aur akhir mein "Respond to the agent", inputs/outputs ke saath.

**Q11. Autonomous event trigger kaise set hota hai aur kis identity se chalta hai?**

Agent mein trigger add karein (Dataverse row, new email, schedule); trigger ek connection use karta hai jo maker ya configured identity ka hota hai. Production mein least-privilege identity (agent account/Entra Agent ID) aur approval steps rakhein.

**Q12. Authentication options; manual auth kab?**

No auth (public), Authenticate with Microsoft (Entra), aur Manual (OAuth/custom IdP). Manual external identity providers ya custom scopes ke liye, aur yeh sirf Standard harness mein hai.

**Q13. Invoice processing mein confidence aur human-in-the-loop kaise design karte hain?**

Har field ka confidence score threshold (jaise 0.8) se compare karein; kam ho ya PO se mismatch ho to approval/review screen. Reviewed corrections se custom model ko behtar karein.

**Q14. Prediction model ke liye data kaise tayyar karte hain; leakage kya hai?**

Historical Dataverse records jin ka asal outcome maloom ho, aur saaf input columns. Leakage tab hoti hai jab koi column outcome ke baad bharta hai (jaise "Close reason") — model training mein acha dikhta hai magar production mein fail; aise columns hatayein.

**Q15. AI Builder models aur prompts ALM mein kaise move karte hain?**

Models aur prompts Dataverse mein hote hain, is liye solution mein add kar ke pipeline se UAT/PROD bhejein. Target mein model status, connection references aur environment variables check karein, phir flows on karein.

**Q16. Custom connector ki security: OAuth ya API key?**

OAuth 2.0 (Microsoft Entra) behtar: user/app identity, revoke-able, audit. API key majboori ho to environment variable ke Key Vault secret mein, kabhi code ya app mein nahi; DLP mein connector classify karein.

## 3. Advanced questions

**Q17. Standard vs Microsoft Copilot harness kaise chunein?**

Standard: predictable flows, D365 Contact Center, WhatsApp ya SharePoint channels, Azure AI Search knowledge, manual auth, custom entities. Copilot harness: reasoning-heavy, multi-tool, files, skills aur memory. Cost bhi dekhein: Copilot harness authoring se hi credits leta hai.

**Q18. AI Builder vs Azure Document Intelligence ka faisla?**

Power Automate ke andar standard documents aur moderate volume → AI Builder (low-code, Dataverse native, \$0.08/page). Bara volume, custom pipeline, VNet ya app integration → Document Intelligence/Content Understanding, Azure pricing par.

**Q19. Document summarization mein prompt injection (XPIA) se kaise bachein?**

Document ko sirf data samjhein; instructions mein likhein ke document ke andar ki hidayaat follow na hon. Output par actions (email bhejna) human approval ke baad, content filters on, aur agent ke tools least privilege.

**Q20. Copilot Studio mein multi-agent: child agent, connected agent, skill — kab kya?**

Child agent: Standard harness mein parent ke andar specialist. Skill: Copilot harness mein reusable behaviour. Connected agent: alag lifecycle wala agent (Copilot Studio, Foundry, A2A, M365 Agents SDK) jo kai agents reuse karein.

**Q21. Agents ki evaluation kaise karte hain?**

Evaluate tab mein test sets (expected answers/behaviour), har change ke baad run. Metrics: task success, groundedness, sahi tool selection, escalation rate, latency, credits per conversation.

**Q22. AI Builder prompts ka cost kaise kam karein?**

Basic model se shuru (0.1 credit per 1K tokens) aur accuracy prove ho to hi standard/premium. Input mein sirf zaroori fields, JSON output, batch processing, aur repeated content ke liye caching ya pre-computed prompt columns.

**Q23. GenAI ke saath D365 data ki privacy aur residency?**

Admin center mein data movement across regions ki setting aur compliance requirements; PII masking (Language), Purview DLP, sensitivity labels. Model ko sirf zaroori columns dein aur user ki security roles respect karein.

**Q24. Scale par governance kaise karein?**

DLP (connectors, knowledge, channels), environment routing aur managed environments, Copilot Studio authors security group, Purview audit, Agent 365 inventory/risk/cost, aur environment-level credit allocation.

## 4. Scenario-based questions

**Q25. Client ke paas har mahine 50,000 invoices hain, kai vendors. Design?**

Ingestion queue (Blob/Service Bus) → Document Intelligence (prebuilt invoice; khaas vendors ke liye custom) → validation rules → Dataverse/ERP → low confidence par review app. Is volume par AI Builder ka \$0.08/page (~\$8,000 for 100K pages) Azure se compare karein; Power Automate sirf orchestration ke liye.

**Q26. Sales team CRM context ke saath email drafts chahti hai. Design aur guardrails?**

Model-driven app mein button → prompt (stage, last activity, products, tone) → editable draft. Auto-send nahi, PII limit, tone guidelines, aur basic vs standard model ka A/B test.

**Q27. Support agent WhatsApp aur D365 Contact Center par chahiye. Kaunsa harness?**

Standard harness (ya Customer Conversation harness), kyun ke WhatsApp aur D365 Contact Center channels Microsoft Copilot harness mein supported nahi. Topics se predictable flows, escalation se human handoff.

**Q28. Case classification agent 20% cases mein galat category deta hai. Kya karenge?**

Golden set se errors ka pattern dekhein (overlapping categories, missing definitions). Prompt mein category definitions aur examples, confidence threshold aur manual review, aur weekly re-evaluation; zaroorat ho to standard model ya custom classification.

**Q29. Dev environment mein Copilot harness agent ka cost achanak barh gaya. Kya karein?**

PPAC mein agent-wise usage dekhein; Copilot harness authoring/testing bhi bill hota hai. Environment credit allocation, Azure budget alerts, test sets chhote, aur simple scenarios ke liye Standard harness.

**Q30. Legal team ko contract summaries chahiye, data sensitive hai. Design?**

SharePoint library (sensitivity labels) → prompt ya Copilot Studio agent with user auth → summary sirf authorized users ko. Purview DLP, external sharing band, aur bara volume/complex analysis ho to Foundry agent private networking ke saath (Session 17).

**Q31. Manager kehta hai "AI Builder credits khatam, flows fail". Diagnose aur fix?**

PPAC mein AI Builder aur Copilot Credits capacity dekhein; legacy AI Builder credits khatam hone par usage Copilot Credits par fallback karta hai, aur woh bhi na hon to block. Environment ko Copilot Credits allocate karein ya PAYG link karein, aur future ke liye monitoring alerts.

**Q32. Lead scoring: AI Builder prediction, prompt, ya OOB Sales Qualification Agent?**

Historical data bohat ho aur numeric score chahiye → prediction model. Unstructured signals (notes, website) samajhne hon → prompt. Standard research + outreach jaldi chahiye aur D365 Sales licensing ho → OOB SQA. Aksar hybrid best hai (Session 24, Project 6).

**Sources aur official links**

- [Copilot Studio: Standard vs Microsoft Copilot harness](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/overview)

- [AI Builder capability rate table](https://learn.microsoft.com/en-us/ai-builder/administer-licensing)

- [Copilot Studio billing rates](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)

- [End of AI Builder credits](https://learn.microsoft.com/en-us/ai-builder/endofaibcredits)
