# Session 26: Licensing and Pricing (Copilot Studio, AI Builder, GenAI)

Copilot Studio and AI Builder now both run on the same meter: **Copilot Credits** (\$0.01 per credit PAYG, or a pack of 25,000 for \$200). Power Apps and Power Automate per-user licences are separate, and Azure OpenAI is billed on Azure by tokens. Sessions 7 and 20 cover the basic pricing; this session covers the numbers for AI Builder and GenAI integrations.

## 1. Copilot Studio licensing

| Item                        | Details                                                                                                                                                             |
|-----------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Maker access                | The Copilot Studio user licence is free (an admin assigns it); the real cost is credits                                                                             |
| Capacity pack               | \$200/month per 25,000 Copilot Credits, tenant-wide, yearly, no rollover                                                                                            |
| Pay-as-you-go               | \$0.01 per credit, through an Azure subscription                                                                                                                    |
| Pre-Purchase Plan           | 1 year in advance, up to 20% discount                                                                                                                               |
| Standard harness rates      | Classic answer 1, generative answer 2, agent action 5, tenant graph grounding 10, agent flow actions 13 per 100                                                     |
| Microsoft Copilot harness   | Usage-based; building, testing and evaluating also use credits (even in Dev/Trial)                                                                                  |
| Microsoft 365 Copilot users | Standard usage of internal agents in Teams/SharePoint/Copilot Chat is zero-rated; in agent flows this exemption applies only to the "When an agent calls the flow" trigger |

## 2. AI Builder credits → Copilot Credits

- Seeding of AI Builder credits with new licences stopped on Nov 1, 2025; Microsoft is now fully replacing AI Builder credits with Copilot Credits.

- **The features are not retiring**; only the billing currency is changing.

- Where old entitlements remain, Power Apps/Power Automate use AI Builder credits first, then Copilot Credits; agent flows use only Copilot Credits.

- Training and testing (quick test, prompt builder test) are free; only production runs are billed.

- AI Builder actions make an app or flow **premium**.

**AI Builder capability rate table (Copilot Credits):**

| Capability                                         | Unit          | Copilot Credits | Approx. \$ (PAYG) |
|----------------------------------------------------|---------------|-----------------|-------------------|
| Prompt — basic model                               | 1K tokens     | 0.1             | \$0.001           |
| Prompt — standard model                            | 1K tokens     | 1.5             | \$0.015           |
| Prompt — premium (reasoning) model                 | 1K tokens     | 10              | \$0.10            |
| Invoice, receipt, ID document                      | 1 page        | 8               | \$0.08            |
| Custom document processing                         | 1 page        | 8               | \$0.08            |
| Object detection                                   | 1 image       | 8               | \$0.08            |
| Contract, health insurance card, image description | 1 page/image  | 8               | \$0.08            |
| Text recognition (OCR)                             | 1 page        | 0.1             | \$0.001           |
| Sentiment analysis                                 | Basic tier    | 0.1 per unit    | \$0.001           |
| Entity extraction                                  | Standard tier | 1.5 per unit    | \$0.015           |

Prompts that use a bring-your-own Foundry model don't use extra Copilot Credits; their token cost appears on the Foundry (Azure) bill.

## 3. Power Apps licensing

| Plan               | Price (US, yearly)                      | Note                                                                    |
|--------------------|-----------------------------------------|-------------------------------------------------------------------------|
| Developer Plan     | Free                                    | Build/test only                                                         |
| Power Apps Premium | \$20/user/month (\$22 from Jan 1, 2027) | Unlimited apps, premium connectors, Dataverse; \$12 at 2,000+ seats     |
| Per app            | Closed to most new customers            | Older/CSP cases                                                         |
| Pay-as-you-go      | \$10 per active user per app per month  | Through an Azure subscription                                           |

Dynamics 365 user licences usually include rights to custom apps in the same environment; confirm with the licensing guide.

## 4. Power Automate licensing

| Plan                       | Price                                               | When                                                    |
|----------------------------|-----------------------------------------------------|---------------------------------------------------------|
| Microsoft 365 seeded       | Included with the licence                           | Basic flows with standard connectors                    |
| Power Automate Premium     | \$15/user/month                                     | Premium connectors, AI Builder actions, attended RPA    |
| Power Automate Process     | \$150/bot/month                                     | Unattended RPA or a single process                      |
| Hosted Process             | \$215/bot/month                                     | A Microsoft-hosted machine                              |
| Pay-as-you-go              | \$0.60 per premium flow run; \$3 per unattended run | Flows that run only occasionally                        |
| Copilot Studio agent flows | 13 Copilot Credits per 100 actions                  | Flows inside an agent                                   |

## 5. Azure OpenAI pricing (Foundry)

| Model (Global Standard) | Input / 1M tokens | Output / 1M tokens |
|-------------------------|-------------------|--------------------|
| GPT-5.4                 | \$2.50            | \$15.00            |
| GPT-5.4 mini            | \$0.75            | \$4.50             |
| GPT-5.4 nano            | \$0.20            | \$1.25             |

Batch deployments are about 50% cheaper; use provisioned (PTU) for constant heavy load. Prices change by region and over time (Session 20).

## 6. Free and paid AI agents

| Free (or included)                                                                                         | Paid                                                        |
|------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------|
| Simple Agent Builder agents in Copilot Chat (generative answers without tenant graph grounding)            | Published Copilot Studio agents (Copilot Credits)           |
| Copilot Studio trial + Developer environment (Standard harness, test pane)                                 | The Microsoft Copilot harness (credits from authoring on)   |
| Testing in the prompt builder and AI models                                                                | AI Builder production runs                                  |
| Standard usage of internal agents by Microsoft 365 Copilot users                                           | External/customer agents, Power Pages, website channels     |

## 7. The pay-as-you-go model

1.  Link an Azure subscription to the Power Platform environment (billing plan).

2.  Meters for Copilot Credits, flow runs and app users appear on the Azure bill.

3.  Set Azure budgets and alerts; set environment-level credit limits.

4.  With steady use above 20,000 credits/month, packs are cheaper (\$0.008 per credit).

## 8. Estimated production cost

Below are illustrative estimates (official rates, PAYG). Recalculate with the real numbers from a pilot.

**A) Invoice extraction (Project 2) — 2,000 invoices × 2 pages/month**

- 4,000 pages × 8 credits = 32,000 credits → **about \$320/month** (or 1 pack + 7,000 PAYG = \$270).

- Power Automate Premium (\$15) or a Process licence for the flow owner.

- For high volume, also compare Azure Document Intelligence's direct pricing.

**B) Case classification (Project 7) — 10,000 cases/month, about 1.5K tokens per case**

- Basic model: 15,000 × 0.1 = 1,500 credits → **about \$15/month**.

- Standard model: 15,000 × 1.5 = 22,500 credits → **about \$225/month**.

- The lesson: test accuracy on the basic model first; upgrade only when needed.

**C) AI Email Generator (Project 3) — 50 sellers × 10 drafts/day × 22 days**

- 11,000 drafts × about 2K tokens = 22,000 units.

- Standard model: 33,000 credits → **about \$330/month**; basic model: **about \$22/month**.

- Power Apps licences, if they aren't covered by Dynamics 365 licences.

**D) Customer support agent (Project 5) — 3,000 conversations/month**

- Using the method from Session 7: about 36,000 credits → **about \$310/month** (1 pack + PAYG), plus Contact Center/rep licences.

**Ways to reduce cost:** the right model tier, only the necessary data in prompts, batch processing, deterministic work in flows, and internal channels for Microsoft 365 Copilot users.

**Official links**

- [AI Builder capability rate table and licensing](https://learn.microsoft.com/en-us/ai-builder/administer-licensing)

- [AI Builder with Copilot Credits](https://learn.microsoft.com/en-us/ai-builder/message-management) · [End of AI Builder credits](https://learn.microsoft.com/en-us/ai-builder/endofaibcredits)

- [Copilot Studio billing rates](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management) · [Copilot Studio pricing](https://www.microsoft.com/en-us/microsoft-365/copilot/pricing/copilot-studio)

- [Power Platform licensing FAQ](https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq) · [Power Apps Premium price update](https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update)

- [Azure OpenAI pricing](https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/)
