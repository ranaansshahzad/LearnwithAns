# Session 22: AI Builder

![3D khaaka · AI Builder model families](assets/img/roadmap/image29.png)

3D khaaka · AI Builder model families

AI Builder Power Platform ka low-code AI toolkit hai: tayyar (prebuilt) aur apne data par train hone wale (custom) models, jo Power Apps, Power Automate aur Copilot Studio mein bina code chalte hain. 2026 mein do badi tabdeeliyan yaad rakhein: billing AI Builder credits se **Copilot Credits** par aa gayi hai, aur text generation ki jagah ab **prompts** hain.

## 1. AI Builder kya hai aur Power Platform mein iska role

- **Kya:** Azure AI par bane models ko Power Platform ke andar point-and-click use karna.

- **Role:** apps aur flows ko "aankhen aur dimaag" dena — documents padhna, text samajhna, images pehchanna, outcomes predict karna.

- **Kahan chalta hai:** Power Apps (components aur AI functions), Power Automate (actions), Copilot Studio (agent flows aur tools).

- **Zaroorat:** Dataverse wala environment; AI Builder actions premium hain (app ya flow premium ban jata hai).

- **Aap ke liye:** aap ke flows mein jo AI prompt chal raha hai woh AI Builder ka hi hissa hai (AI hub / prompt builder).

## 2. AI Builder ke models

| Type     | Model                                                         | Kya karta hai                                        |
|----------|---------------------------------------------------------------|------------------------------------------------------|
| Prebuilt | Invoice processing                                            | Invoice se vendor, number, date, totals, line items  |
| Prebuilt | Receipt processing                                            | Receipt se merchant, date, total                     |
| Prebuilt | Identity document reader                                      | ID/passport se fields                                |
| Prebuilt | Business card reader                                          | Card se contact details                              |
| Prebuilt | Contract processing (preview)                                 | Contract se parties, dates, terms                    |
| Prebuilt | Text recognition (OCR)                                        | Images/PDF se printed aur handwritten text           |
| Prebuilt | Sentiment analysis, language detection, key phrase extraction | Text ka mood, zubaan, ahem alfaaz                    |
| Prebuilt | Category classification, entity extraction                    | Text ko category dena, names/products nikalna        |
| Prebuilt | Text translation                                              | Translation (Power Automate mein)                    |
| Custom   | Document processing                                           | Apne forms/documents se custom fields                |
| Custom   | Object detection                                              | Images mein apne objects pehchanna aur ginna         |
| Custom   | Prediction                                                    | Historical Dataverse data se outcome predict karna   |
| Custom   | Category classification, entity extraction                    | Apne labels aur entities par train                   |
| GenAI    | Prompts (prompt builder)                                      | LLM se summary, extraction, classification, drafting |

"Text generation" model deprecated hai; uski jagah prompts use karein. Prompts mein model choose hota hai (basic, standard, ya reasoning wala premium), aur list waqt ke saath badalti rehti hai.

## 3. Document Processing aur Form Processing

"Form processing" ka naya naam **document processing** hai. Do qisam ke documents:

| Qisam                                  | Misaal                                         | Kaise train hota hai                                     |
|----------------------------------------|------------------------------------------------|----------------------------------------------------------|
| Fixed template (structured)            | Ek hi layout wale forms                        | Har layout ke kuch sample documents par fields tag karna |
| General (unstructured/semi-structured) | Contracts, letters, mukhtalif vendors ke forms | Mukhtalif samples, AI layout samajhta hai                |

**Steps:**

1.  Power Apps/Power Automate → **AI hub / AI models** → Document processing → extract custom information.

2.  Fields, tables aur checkboxes define karein jo nikalne hain.

3.  Har layout (collection) ke sample documents upload karein aur fields tag karein.

4.  Train → quick test (free) → publish.

5.  Flow mein "Extract information from documents" action; har field ke saath **confidence score**.

6.  Confidence threshold se kam ho to human review (approval ya review screen).

Training aur testing par credits nahi lagte; production run par per page lagte hain.

## 4. Invoice Processing kaise kaam karti hai

Prebuilt invoice model bina training ke invoice ke aam fields nikalta hai: vendor name, invoice number/date, due date, PO number, subtotal, tax, total, aur line items (description, quantity, unit price, amount).

**Typical flow:**

1.  Shared mailbox mein invoice attachment aata hai (Power Automate trigger).

2.  "Extract information from invoices" action PDF/image parhta hai.

3.  Fields aur confidence scores milte hain.

4.  Dataverse mein "Vendor Invoice" row + line items create hote hain.

5.  PO se total match na ho ya confidence kam ho → AP team ko approval.

6.  Approve hone par ERP/D365 Finance ko bhejna.

Agar invoice ka layout khaas ho (custom fields), to prebuilt ke baad custom document processing model banayein.

## 5. Object Detection aur Text Recognition

- **Object detection (custom):** images mein khaas objects pehchanta, location aur ginti batata hai. Misaal: shelf par products ginna, field service mein damaged part pehchanna. Steps: objects (tags) define → har object ki kai images upload aur boxes tag → train → publish → Power Apps camera se use.

- **Text recognition (OCR, prebuilt):** image ya scanned PDF se text lines aur words. Misaal: meter reading photo, serial number label, handwritten form ka text.

Farq: OCR sirf **text** padhta hai; object detection **cheezon** ko pehchanta hai; document processing text ko **fields** mein structure karta hai.

## 6. Prediction Models kaise banaye jate hain

Prediction model Dataverse ke historical data se seekh kar kisi record ka outcome predict karta hai.

| Qisam              | Misaal                                                      |
|--------------------|-------------------------------------------------------------|
| Binary (haan/nahi) | Kya yeh opportunity jeetegi? Kya yeh customer churn karega? |
| Multiple outcomes  | Lead ka rating: Hot, Warm, Cold                             |
| Numerical          | Kitne din mein invoice ki payment aayegi?                   |

**Steps:**

1.  Dataverse table chunein jis mein historical records aur asal outcome column ho (misaal: closed Opportunities, Won/Lost).

2.  Outcome column aur input columns (industry, deal size, source, activity count) select karein; leak hone wale columns hata dein (jo outcome ke baad bharte hain).

3.  Train → performance grade aur sab se asar wale columns dekhein.

4.  Publish → predictions Dataverse ke columns mein likhi jati hain (probability + explanation).

5.  Retraining schedule set karein taa ke model naye data se updated rahe.

6.  Model-driven app view mein "Win probability" dikha kar sellers ko prioritization dein.

Minimum data requirements model banate waqt screen par likhi hoti hain; kam data par model ka grade kamzor aata hai.

## 7. Power Apps aur Power Automate mein AI Builder

**Power Apps:**

- Canvas components: document processor, receipt processor, business card reader, object detector, text recognizer.

- Power Fx se models aur prompts call karna; AI functions (jaise summarize, classify, extract, reply, sentiment, translate) apps ke andar.

- Model-driven apps: prediction results aur prompt columns forms/views mein.

**Power Automate:**

- AI Builder actions: extract from documents/invoices/receipts, recognize text, analyze sentiment, extract entities, classify, predict, **Run a prompt**.

- Desktop flows mein bhi AI Builder actions.

- Copilot Studio agent flows mein yahi actions; wahan sirf Copilot Credits lagte hain.

## 8. Dataverse ke saath AI Builder

- AI models, training data aur runs Dataverse mein store hote hain — is liye solutions ke zariye DEV → PROD move hote hain.

- Prediction models Dataverse tables par train hote aur results wapas Dataverse columns mein likhte hain.

- Document processing ke results seedha Dataverse rows mein (flow ke zariye).

- **Prompt columns:** Dataverse column jo har record par prompt chala kar value bharta hai (misaal: case summary).

- Prompts Dataverse data ko input/knowledge ke taur par le sakte hain.

## 9. AI Builder aur Azure AI Services (Foundry Tools) mein farq

| Pehlu           | AI Builder                                                     | Azure AI / Foundry Tools                                      |
|-----------------|----------------------------------------------------------------|---------------------------------------------------------------|
| Kis ke liye     | Makers, Power Platform developers                              | Pro developers, AI engineers                                  |
| Kaam ka tareeqa | Low-code wizard, flow/app actions                              | APIs, SDKs, containers                                        |
| Customization   | Mehdood options                                                | Poora control (custom models, settings, endpoints)            |
| Data            | Dataverse ke saath native                                      | Koi bhi data source                                           |
| Billing         | Copilot Credits (Power Platform)                               | Azure consumption (per page, per call, tokens)                |
| Networking      | Power Platform ki security                                     | VNet, private endpoints, apni subscription                    |
| Kab chunein     | Power Platform ke andar standard document/text/prediction kaam | Bara volume, khaas requirements, Power Platform se bahar apps |

Rule of thumb: Power Automate ke andar invoices aur forms → AI Builder; lakhon pages, custom pipeline ya app integration → Document Intelligence / Content Understanding (Session 13).

**Sources aur official links**

- [AI Builder licensing aur capability rate table](https://learn.microsoft.com/en-us/ai-builder/administer-licensing)

- [AI Builder with Copilot Credits](https://learn.microsoft.com/en-us/ai-builder/message-management)

- [End of AI Builder credits](https://learn.microsoft.com/en-us/ai-builder/endofaibcredits)

- [Prompt model settings](https://learn.microsoft.com/ai-builder/prompt-modelsettings)

- [AI Builder feature availability by region](https://learn.microsoft.com/en-us/ai-builder/availability-region)
