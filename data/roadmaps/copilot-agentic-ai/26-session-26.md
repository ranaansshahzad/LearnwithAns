# Session 26: Licensing aur Pricing (Copilot Studio, AI Builder, GenAI)

↗ 3D khaaka · billing ka naqsha

Copilot Studio aur AI Builder dono ab ek hi meter par chalte hain: **Copilot Credits** (\$0.01 per credit PAYG, ya \$200 mein 25,000 ka pack). Power Apps aur Power Automate per-user licenses alag hain, aur Azure OpenAI ka bill Azure par tokens ke hisaab se. Session 7 aur 20 mein buniyadi pricing hai; yahan AI Builder aur GenAI integrations ka hisaab hai.

## 1. Copilot Studio licensing

| Cheez                       | Detail                                                                                                                                                       |
|-----------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Maker access                | Copilot Studio user license free (admin assign karta hai); asal kharcha credits                                                                              |
| Capacity pack               | \$200/month per 25,000 Copilot Credits, tenant-wide, yearly, roll over nahi                                                                                  |
| Pay-as-you-go               | \$0.01 per credit, Azure subscription ke zariye                                                                                                              |
| Pre-Purchase Plan           | 1 saal advance, 20% tak discount                                                                                                                             |
| Standard harness rates      | Classic answer 1, generative answer 2, agent action 5, tenant graph grounding 10, agent flow actions 13 per 100                                              |
| Microsoft Copilot harness   | Usage-based; building, testing aur evaluating bhi credits leta hai (Dev/Trial mein bhi)                                                                      |
| Microsoft 365 Copilot users | Teams/SharePoint/Copilot Chat mein internal agents ka standard usage zero-rated; agent flows mein yeh chhoot sirf "When an agent calls the flow" trigger par |

## 2. AI Builder credits → Copilot Credits

- Naye licenses ke saath AI Builder credits ki seeding Nov 1, 2025 se band hai; Microsoft ab AI Builder credits ko poori tarah Copilot Credits se badal raha hai.

- **Features retire nahi ho rahe**, sirf billing ki currency badal rahi hai.

- Purane entitlement jahan bache hon, Power Apps/Power Automate mein pehle AI Builder credits lagte hain, phir Copilot Credits; agent flows mein sirf Copilot Credits.

- Training aur testing (quick test, prompt builder test) free hai; sirf production runs billed.

- AI Builder actions app ya flow ko **premium** bana dete hain.

**AI Builder capability rate table (Copilot Credits):**

| Capability                                         | Unit          | Copilot Credits | Taqreeban \$ (PAYG) |
|----------------------------------------------------|---------------|-----------------|---------------------|
| Prompt — basic model                               | 1K tokens     | 0.1             | \$0.001             |
| Prompt — standard model                            | 1K tokens     | 1.5             | \$0.015             |
| Prompt — premium (reasoning) model                 | 1K tokens     | 10              | \$0.10              |
| Invoice, receipt, ID document                      | 1 page        | 8               | \$0.08              |
| Custom document processing                         | 1 page        | 8               | \$0.08              |
| Object detection                                   | 1 image       | 8               | \$0.08              |
| Contract, health insurance card, image description | 1 page/image  | 8               | \$0.08              |
| Text recognition (OCR)                             | 1 page        | 0.1             | \$0.001             |
| Sentiment analysis                                 | Basic tier    | 0.1 per unit    | \$0.001             |
| Entity extraction                                  | Standard tier | 1.5 per unit    | \$0.015             |

Bring-your-own Foundry model wale prompts par extra Copilot Credits nahi lagte; un ka token cost Foundry (Azure) bill mein aata hai.

## 3. Power Apps licensing

| Plan               | Price (US, yearly)                      | Note                                                                 |
|--------------------|-----------------------------------------|----------------------------------------------------------------------|
| Developer Plan     | Free                                    | Sirf build/test                                                      |
| Power Apps Premium | \$20/user/month (\$22 from Jan 1, 2027) | Unlimited apps, premium connectors, Dataverse; 2,000+ seats par \$12 |
| Per app            | Zyada tar naye customers ke liye band   | Purane/CSP cases                                                     |
| Pay-as-you-go      | \$10 per active user per app per month  | Azure subscription ke zariye                                         |

D365 users ke licenses aam taur par usi environment ki custom apps ka haq dete hain; licensing guide se confirm karein.

## 4. Power Automate licensing

| Plan                       | Price                                               | Kab                                                  |
|----------------------------|-----------------------------------------------------|------------------------------------------------------|
| Microsoft 365 seeded       | License ke saath                                    | Standard connectors wale basic flows                 |
| Power Automate Premium     | \$15/user/month                                     | Premium connectors, AI Builder actions, attended RPA |
| Power Automate Process     | \$150/bot/month                                     | Unattended RPA ya ek process ke liye                 |
| Hosted Process             | \$215/bot/month                                     | Microsoft-hosted machine                             |
| Pay-as-you-go              | \$0.60 per premium flow run; \$3 per unattended run | Kabhi kabhi chalne wale flows                        |
| Copilot Studio agent flows | 13 Copilot Credits per 100 actions                  | Agent ke andar ke flows                              |

## 5. Azure OpenAI pricing (Foundry)

| Model (Global Standard) | Input / 1M tokens | Output / 1M tokens |
|-------------------------|-------------------|--------------------|
| GPT-5.4                 | \$2.50            | \$15.00            |
| GPT-5.4 mini            | \$0.75            | \$4.50             |
| GPT-5.4 nano            | \$0.20            | \$1.25             |

Batch deployments takreeban 50% sastay; musalsal bhaari load ke liye provisioned (PTU). Prices region aur waqt ke saath badalte hain (Session 20).

## 6. Free aur paid AI agents

| Free (ya included)                                                                                      | Paid                                                    |
|---------------------------------------------------------------------------------------------------------|---------------------------------------------------------|
| Copilot Chat mein Agent Builder ke simple agents (tenant graph grounding ke baghair generative answers) | Published Copilot Studio agents (Copilot Credits)       |
| Copilot Studio trial + Developer environment (Standard harness, test pane)                              | Microsoft Copilot harness (authoring se hi credits)     |
| Prompt builder aur AI model ki testing                                                                  | AI Builder production runs                              |
| Microsoft 365 Copilot users ke liye internal agents ka standard usage                                   | External/customer agents, Power Pages, website channels |

## 7. Pay-as-you-go model

17. Azure subscription Power Platform environment se link karein (billing plan).

18. Copilot Credits, flow runs aur app users ke meters Azure bill mein aate hain.

19. Azure budgets aur alerts lagayein; environment-level credit limits rakhein.

20. 20,000 credits/month se zyada musalsal use ho to packs sastay (\$0.008 per credit).

## 8. Production deployment ka estimated cost

Neeche illustrative estimates hain (official rates, PAYG). Pilot ke asal numbers se dobara hisaab lagayein.

**A) Invoice extraction (Project 2) — 2,000 invoices × 2 pages/month**

- 4,000 pages × 8 credits = 32,000 credits → **~\$320/month** (ya 1 pack + 7,000 PAYG = \$270).

- Flow owner ka Power Automate Premium (\$15) ya Process license.

- Bara volume ho to Azure Document Intelligence ka direct pricing bhi compare karein.

**B) Case classification (Project 7) — 10,000 cases/month, ~1.5K tokens har case**

- Basic model: 15,000 × 0.1 = 1,500 credits → **~\$15/month**.

- Standard model: 15,000 × 1.5 = 22,500 credits → **~\$225/month**.

- Sabaq: pehle basic model par accuracy test karein; zaroorat ho tab upgrade.

**C) AI Email Generator (Project 3) — 50 sellers × 10 drafts/day × 22 din**

- 11,000 drafts × ~2K tokens = 22,000 units.

- Standard model: 33,000 credits → **~\$330/month**; basic model: **~\$22/month**.

- Power Apps license agar D365 license se cover na ho.

**D) Customer support agent (Project 5) — 3,000 conversations/month**

- Session 7 ka hisaab: ~~36,000 credits → \*\*~~\$310/month\*\* (1 pack + PAYG), plus Contact Center/rep licenses.

**Cost kam karne ke tareeqe:** sahi model tier, prompts mein sirf zaroori data, batch processing, deterministic kaam flows mein, aur M365 Copilot users ke liye internal channels.

**Official links**

- [AI Builder capability rate table aur licensing](https://learn.microsoft.com/en-us/ai-builder/administer-licensing)

- [AI Builder with Copilot Credits](https://learn.microsoft.com/en-us/ai-builder/message-management) · [End of AI Builder credits](https://learn.microsoft.com/en-us/ai-builder/endofaibcredits)

- [Copilot Studio billing rates](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management) · [Copilot Studio pricing](https://www.microsoft.com/en-us/microsoft-365/copilot/pricing/copilot-studio)

- [Power Platform licensing FAQ](https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq) · [Power Apps Premium price update](https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update)

- [Azure OpenAI pricing](https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/)
