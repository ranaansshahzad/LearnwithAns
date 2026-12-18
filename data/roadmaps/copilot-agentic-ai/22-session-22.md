# Session 22: AI Builder

![3D sketch · AI Builder model families](assets/img/roadmap/image29.png)

3D sketch · AI Builder model families

AI Builder is Power Platform's low-code AI toolkit: ready-made (prebuilt) models and models trained on your own data (custom), which run without code in Power Apps, Power Automate and Copilot Studio. Remember two big changes in 2026: billing has moved from AI Builder credits to **Copilot Credits**, and **prompts** have replaced text generation.

## 1. What is AI Builder, and what is its role in Power Platform?

- **What:** using models built on Azure AI with point-and-click inside Power Platform.

- **Role:** giving apps and flows "eyes and a brain" — reading documents, understanding text, recognizing images, predicting outcomes.

- **Where it runs:** Power Apps (components and AI functions), Power Automate (actions), Copilot Studio (agent flows and tools).

- **Requirement:** an environment with Dataverse; AI Builder actions are premium (the app or flow becomes premium).

- **Good to know:** the AI prompts that run in flows are part of AI Builder (AI hub / prompt builder).

## 2. AI Builder's models

| Type     | Model                                                         | What it does                                              |
|----------|---------------------------------------------------------------|-----------------------------------------------------------|
| Prebuilt | Invoice processing                                            | Vendor, number, date, totals and line items from invoices |
| Prebuilt | Receipt processing                                            | Merchant, date and total from receipts                    |
| Prebuilt | Identity document reader                                      | Fields from ID cards/passports                            |
| Prebuilt | Business card reader                                          | Contact details from a card                               |
| Prebuilt | Contract processing (preview)                                 | Parties, dates and terms from a contract                  |
| Prebuilt | Text recognition (OCR)                                        | Printed and handwritten text from images/PDFs             |
| Prebuilt | Sentiment analysis, language detection, key phrase extraction | The mood, language and key words of text                  |
| Prebuilt | Category classification, entity extraction                    | Assigning text to categories, extracting names/products   |
| Prebuilt | Text translation                                              | Translation (in Power Automate)                           |
| Custom   | Document processing                                           | Custom fields from your own forms/documents               |
| Custom   | Object detection                                              | Recognizing and counting your own objects in images       |
| Custom   | Prediction                                                    | Predicting an outcome from historical Dataverse data      |
| Custom   | Category classification, entity extraction                    | Trained on your own labels and entities                   |
| GenAI    | Prompts (prompt builder)                                      | Summary, extraction, classification and drafting with an LLM |

The "text generation" model is deprecated; use prompts instead. In a prompt you choose the model (basic, standard, or a premium reasoning model), and the list keeps changing over time.

## 3. Document processing and form processing

"Form processing" has been renamed **document processing**. There are two kinds of documents:

| Kind                                   | Example                                                  | How it's trained                                                |
|----------------------------------------|----------------------------------------------------------|-----------------------------------------------------------------|
| Fixed template (structured)            | Forms with one layout                                    | Tagging fields on a few sample documents for each layout        |
| General (unstructured/semi-structured) | Contracts, letters, forms from different vendors         | Varied samples; the AI understands the layout                   |

**Steps:**

1.  Power Apps/Power Automate → **AI hub / AI models** → Document processing → extract custom information.

2.  Define the fields, tables and checkboxes to extract.

3.  Upload sample documents for each layout (collection) and tag the fields.

4.  Train → quick test (free) → publish.

5.  The "Extract information from documents" action in a flow; every field comes with a **confidence score**.

6.  Below the confidence threshold → human review (an approval or a review screen).

Training and testing don't use credits; production runs are charged per page.

## 4. How invoice processing works

The prebuilt invoice model extracts an invoice's common fields without training: vendor name, invoice number/date, due date, PO number, subtotal, tax, total, and line items (description, quantity, unit price, amount).

**A typical flow:**

1.  An invoice attachment arrives in a shared mailbox (Power Automate trigger).

2.  The "Extract information from invoices" action reads the PDF/image.

3.  You get the fields and confidence scores.

4.  A "Vendor Invoice" row + line items are created in Dataverse.

5.  If the total doesn't match the PO, or the confidence is low → approval by the AP team.

6.  Once approved, send it to the ERP/Dynamics 365 Finance.

If the invoice layout is special (custom fields), build a custom document processing model after the prebuilt one.

## 5. Object detection and text recognition

- **Object detection (custom):** recognizes specific objects in images and gives their location and count. Example: counting products on a shelf, recognizing a damaged part in field service. Steps: define the objects (tags) → upload several images of each object and tag the boxes → train → publish → use it with the Power Apps camera.

- **Text recognition (OCR, prebuilt):** text lines and words from an image or a scanned PDF. Example: a meter-reading photo, a serial-number label, the text of a handwritten form.

The difference: OCR only reads **text**; object detection recognizes **things**; document processing structures text into **fields**.

## 6. How prediction models are built

A prediction model learns from historical Dataverse data and predicts a record's outcome.

| Kind              | Example                                                            |
|-------------------|--------------------------------------------------------------------|
| Binary (yes/no)   | Will this opportunity be won? Will this customer churn?            |
| Multiple outcomes | A lead's rating: Hot, Warm, Cold                                   |
| Numerical         | In how many days will an invoice be paid?                          |

**Steps:**

1.  Choose a Dataverse table that has historical records and a real outcome column (for example, closed Opportunities, Won/Lost).

2.  Select the outcome column and input columns (industry, deal size, source, activity count); remove leaking columns (ones that are filled after the outcome).

3.  Train → look at the performance grade and the most influential columns.

4.  Publish → predictions are written to Dataverse columns (probability + explanation).

5.  Set a retraining schedule so the model stays up to date with new data.

6.  Show "Win probability" in a model-driven app view to help sellers prioritize.

The minimum data requirements are shown on screen when you build the model; with too little data, the model gets a weak grade.

## 7. AI Builder in Power Apps and Power Automate

**Power Apps:**

- Canvas components: document processor, receipt processor, business card reader, object detector, text recognizer.

- Calling models and prompts from Power Fx; AI functions (such as summarize, classify, extract, reply, sentiment, translate) inside apps.

- Model-driven apps: prediction results and prompt columns in forms and views.

**Power Automate:**

- AI Builder actions: extract from documents/invoices/receipts, recognize text, analyze sentiment, extract entities, classify, predict, **Run a prompt**.

- AI Builder actions in desktop flows too.

- The same actions in Copilot Studio agent flows, where only Copilot Credits are charged.

## 8. AI Builder with Dataverse

- AI models, training data and runs are stored in Dataverse — so they move from DEV → PROD through solutions.

- Prediction models train on Dataverse tables and write their results back to Dataverse columns.

- Document processing results go straight into Dataverse rows (through a flow).

- **Prompt columns:** a Dataverse column that runs a prompt for every record and fills in the value (for example, a case summary).

- Prompts can take Dataverse data as input/knowledge.

## 9. AI Builder vs Azure AI Services (Foundry Tools)

| Aspect        | AI Builder                                                          | Azure AI / Foundry Tools                                          |
|---------------|---------------------------------------------------------------------|-------------------------------------------------------------------|
| Who it's for  | Makers, Power Platform developers                                   | Pro developers, AI engineers                                      |
| How you work  | Low-code wizard, flow/app actions                                   | APIs, SDKs, containers                                            |
| Customization | Limited options                                                     | Full control (custom models, settings, endpoints)                 |
| Data          | Native with Dataverse                                               | Any data source                                                   |
| Billing       | Copilot Credits (Power Platform)                                    | Azure consumption (per page, per call, tokens)                    |
| Networking    | Power Platform's security                                           | VNet, private endpoints, your own subscription                    |
| When to pick  | Standard document/text/prediction work inside Power Platform        | High volume, special requirements, apps outside Power Platform    |

Rule of thumb: invoices and forms inside Power Automate → AI Builder; millions of pages, a custom pipeline or app integration → Document Intelligence / Content Understanding (Session 13).

**Sources and official links**

- [AI Builder licensing and capability rate table](https://learn.microsoft.com/en-us/ai-builder/administer-licensing)

- [AI Builder with Copilot Credits](https://learn.microsoft.com/en-us/ai-builder/message-management)

- [End of AI Builder credits](https://learn.microsoft.com/en-us/ai-builder/endofaibcredits)

- [Prompt model settings](https://learn.microsoft.com/ai-builder/prompt-modelsettings)

- [AI Builder feature availability by region](https://learn.microsoft.com/en-us/ai-builder/availability-region)
