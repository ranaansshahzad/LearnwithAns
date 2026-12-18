# Session 13: Azure OpenAI, AI Services, AI Search, Document Intelligence aur Azure ML

![3D khaaka · Azure AI building blocks](assets/img/roadmap/image18.png)

3D khaaka · Azure AI building blocks

Yeh paanch services Foundry ki "building blocks" hain: Azure OpenAI dimaag (LLM), Foundry Tools aankh-kaan (speech, vision, documents), AI Search yaadasht (knowledge retrieval), Document Intelligence kaghazat parhne wala, aur Azure ML apne models banane ki workshop.

## 1. Azure OpenAI Service kya hai?

Azure OpenAI (ab "Azure OpenAI in Foundry Models") OpenAI ke models — GPT-5.x family, reasoning, realtime voice, embeddings, image — ko Azure ki security, networking, compliance aur SLA ke saath deta hai. Model aap ke Foundry resource mein "deploy" hota hai aur aap us deployment ko API se call karte hain.

**OpenAI ki apni API se farq:**

- Entra ID auth, managed identity, RBAC, private networking.

- Data residency choices (deployment type se).

- Content filters / guardrails built-in.

- Enterprise agreements, quotas aur Azure billing.

- Aap ka data OpenAI ko model training ke liye nahi jata.

**Deployment types (model deploy karte waqt chunte hain):**

| Type                                      | Data kahan process hota hai            | Billing                          | Kab use karein                                       |
|-------------------------------------------|----------------------------------------|----------------------------------|------------------------------------------------------|
| Global Standard                           | Kisi bhi Azure region mein             | Pay-per-token                    | Shuru yahin se; zyada quota, naye models pehle       |
| Data Zone Standard                        | Sirf US, EU ya APAC data zone ke andar | Pay-per-token                    | Data zone compliance                                 |
| Standard (regional)                       | Sirf deployment region mein            | Pay-per-token                    | Sakht single-region requirement                      |
| Global / Data Zone / Regional Provisioned | Upar wale scope ke mutabiq             | Reserved PTU capacity            | Musalsal bhaari, predictable traffic                 |
| Global / Data Zone Batch                  | Global ya data zone                    | ~50% sasta, 24 ghante turnaround | Bari offline jobs (hazaron emails ki classification) |

Data at rest hamesha aap ki Azure geography mein rehta hai; sirf inferencing ki jagah deployment type tay karta hai.

**Pehli API call (Python, v1 route):**

```python
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://<your-resource>.openai.azure.com/openai/v1/",
    api_key=os.environ["AZURE_OPENAI_API_KEY"],
)

resp = client.responses.create(
    model="<your-deployment-name>",
    input="Is customer email ka intent aur priority batao: ...",
)
print(resp.output_text)
```

Production mein API key ki jagah Entra ID (managed identity) use karein; endpoint Foundry portal se copy karein.

## 2. Azure OpenAI ka practical use

| Use case       | D365/business misaal                             | Model type                      |
|----------------|--------------------------------------------------|---------------------------------|
| Summarization  | Case ya opportunity history ka summary           | Chat model (mini)               |
| Classification | Email intent, priority, sentiment                | Chat model (nano/mini) ya batch |
| Extraction     | Email se company, product, budget nikalna (JSON) | Chat model, structured output   |
| Drafting       | Follow-up email, quote cover letter              | Chat model                      |
| Reasoning      | Contract risk, multi-step analysis               | Reasoning model                 |
| Embeddings     | RAG ke liye documents ko vectors mein badalna    | Embedding model                 |
| Voice          | Call center voice agent                          | Realtime model                  |
| Code           | Plugins/JS refactor, tests                       | Codex-type model                |

## 3. Azure AI Services = Foundry Tools

Azure Cognitive Services → Azure AI Services → ab **Foundry Tools**. Yeh prebuilt, fully managed AI capabilities hain.

| Tool                  | Kya karta hai                                          | Misaal                                      |
|-----------------------|--------------------------------------------------------|---------------------------------------------|
| Speech                | Speech-to-text, text-to-speech, speech translation     | Call recordings ka transcript, voice agents |
| Language              | Sentiment, entities, PII detection, summarization, CLU | Case notes se PII mask karna                |
| Translator            | 100+ languages                                         | Urdu customer email ko English mein         |
| Vision                | Image analysis, OCR                                    | Damaged-product photo check                 |
| Document Intelligence | Documents se text, tables, key-value pairs             | Invoice se line items                       |
| Content Understanding | Documents, images, audio, video se structured output   | Call recording se case fields               |
| Content Safety        | Harmful content aur prompt attacks detect              | Customer-facing agent ki safety             |

Retired services se bachein: LUIS, QnA Maker, Content Moderator, Metrics Advisor — purane tutorials inhein use karte hain.

## 4. Azure AI Search kya hai?

Azure AI Search enterprise search aur retrieval engine hai — RAG ki reedh ki haddi, aur Foundry IQ isi par chalta hai.

- **Index:** documents ke chunks, fields aur vectors.

- **Indexers:** Blob Storage, SharePoint, SQL, Cosmos DB jaise sources se khud data kheenchna.

- **Integrated vectorization:** chunking aur embeddings indexing pipeline mein hi.

- **Hybrid search + semantic ranker:** keyword + vector, phir meaning ke hisaab se re-ranking.

- **Agentic retrieval / knowledge bases:** mushkil sawal ko kai sub-queries mein tod kar jawab ke liye behtar context.

- **Security trimming:** user ko sirf woh documents milen jin ki use permission ho.

Detail aur steps Session 16 mein.

## 5. Document Intelligence kya hai?

Document Intelligence scanned ya digital documents se structured data nikalta hai.

- **Read/Layout:** text, tables, paragraphs, selection marks.

- **Prebuilt models:** invoice, receipt, ID document, tax forms aur dusre.

- **Custom models:** apne forms par train (extraction aur classification).

- **Output:** JSON jo seedha Dataverse rows ya flow mein ja sake.

**D365 misaal:** supplier invoice email attachment → Document Intelligence → Dataverse "Vendor Invoice" row + line items → mismatch ho to approval.

Multimodal (audio/video/images) ke liye **Content Understanding**, sirf documents aur forms ke liye **Document Intelligence**.

## 6. Azure Machine Learning kya hai?

Azure ML data scientists ka platform hai: apne data par custom models train karna, experiments, pipelines, MLOps aur deployment.

| Kab Azure ML                                           | Kab Foundry Tools ya Foundry Models                    |
|--------------------------------------------------------|--------------------------------------------------------|
| Tabular prediction: churn, lead score, demand forecast | Language, documents, speech, vision ke tayyar features |
| Apna data, apna algorithm, full MLOps                  | Prompt + LLM se jaldi solution                         |
| Data science team maujood                              | App/agent developers                                   |

Azure ML ab Foundry platform ka hissa hai, magar aap ke goal (agents + CRM) ke liye pehle Foundry Models, Agent Service aur AI Search seekhein; Azure ML baad mein.

## 7. Kaunsi service kab chunein?

| Requirement                       | Pehli choice                  |
|-----------------------------------|-------------------------------|
| Text samajhna, likhna, faisla     | Azure OpenAI (Foundry Models) |
| Invoice/form se fields            | Document Intelligence         |
| Audio/video se structured data    | Content Understanding         |
| Hazaron documents par sawal-jawab | Azure AI Search / Foundry IQ  |
| Translation, speech               | Translator, Speech            |
| PII masking, sentiment            | Language                      |
| Numbers par prediction            | Azure Machine Learning        |

**Sources aur official links**

- [Deployment types for Foundry Models](https://learn.microsoft.com/azure/foundry/foundry-models/concepts/deployment-types)

- [Foundry Models sold by Azure: region availability](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure-region-availability)

- [Foundry Tools (product page)](https://azure.microsoft.com/products/ai-foundry/tools)

- [Foundry Tools REST API reference](https://learn.microsoft.com/en-us/azure/ai-services/reference/rest-api-resources)

- [What is Microsoft Foundry?](https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry)
