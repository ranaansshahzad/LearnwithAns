# Session 13: Azure OpenAI, AI Services, AI Search, Document Intelligence and Azure ML

![3D sketch · Azure AI building blocks](assets/img/roadmap/image18.png)

3D sketch · Azure AI building blocks

These five services are Foundry's building blocks: Azure OpenAI is the brain (LLM), Foundry Tools are the eyes and ears (speech, vision, documents), AI Search is the memory (knowledge retrieval), Document Intelligence reads paperwork, and Azure ML is the workshop for building your own models.

## 1. What is Azure OpenAI Service?

Azure OpenAI (now "Azure OpenAI in Foundry Models") offers OpenAI's models — the GPT-5.x family, reasoning, realtime voice, embeddings, images — with Azure's security, networking, compliance and SLA. A model is "deployed" in your Foundry resource, and you call that deployment through an API.

**How it differs from OpenAI's own API:**

- Entra ID authentication, managed identity, RBAC, private networking.

- Data residency choices (through the deployment type).

- Built-in content filters / guardrails.

- Enterprise agreements, quotas and Azure billing.

- Your data is not sent to OpenAI for model training.

**Deployment types (chosen when you deploy a model):**

| Type                                      | Where data is processed                     | Billing                              | When to use it                                            |
|-------------------------------------------|---------------------------------------------|--------------------------------------|-----------------------------------------------------------|
| Global Standard                           | In any Azure region                         | Pay-per-token                        | Start here; higher quota, new models first                |
| Data Zone Standard                        | Only inside the US, EU or APAC data zone    | Pay-per-token                        | Data zone compliance                                      |
| Standard (regional)                       | Only in the deployment region               | Pay-per-token                        | A strict single-region requirement                        |
| Global / Data Zone / Regional Provisioned | According to the scope above                | Reserved PTU capacity                | Constant heavy, predictable traffic                       |
| Global / Data Zone Batch                  | Global or data zone                         | ~50% cheaper, 24-hour turnaround     | Large offline jobs (classifying thousands of emails)      |

Data at rest always stays in your Azure geography; the deployment type only decides where inferencing happens.

**Your first API call (Python, v1 route):**

```python
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://<your-resource>.openai.azure.com/openai/v1/",
    api_key=os.environ["AZURE_OPENAI_API_KEY"],
)

resp = client.responses.create(
    model="<your-deployment-name>",
    input="Give the intent and priority of this customer email: ...",
)
print(resp.output_text)
```

In production, use Entra ID (managed identity) instead of an API key; copy the endpoint from the Foundry portal.

## 2. Practical uses of Azure OpenAI

| Use case       | Dynamics 365/business example                           | Model type                         |
|----------------|---------------------------------------------------------|------------------------------------|
| Summarization  | A summary of a case or opportunity history              | Chat model (mini)                  |
| Classification | Email intent, priority, sentiment                       | Chat model (nano/mini) or batch    |
| Extraction     | Company, product and budget from an email (JSON)        | Chat model, structured output      |
| Drafting       | A follow-up email, a quote cover letter                 | Chat model                         |
| Reasoning      | Contract risk, multi-step analysis                      | Reasoning model                    |
| Embeddings     | Turning documents into vectors for RAG                  | Embedding model                    |
| Voice          | A call center voice agent                               | Realtime model                     |
| Code           | Refactoring plugins/JS, tests                           | Codex-type model                   |

## 3. Azure AI Services = Foundry Tools

Azure Cognitive Services → Azure AI Services → now **Foundry Tools**. These are prebuilt, fully managed AI capabilities.

| Tool                  | What it does                                               | Example                                       |
|-----------------------|------------------------------------------------------------|-----------------------------------------------|
| Speech                | Speech-to-text, text-to-speech, speech translation         | Transcripts of call recordings, voice agents  |
| Language              | Sentiment, entities, PII detection, summarization, CLU     | Masking PII in case notes                     |
| Translator            | 100+ languages                                             | An Urdu customer email into English           |
| Vision                | Image analysis, OCR                                        | Checking a damaged-product photo              |
| Document Intelligence | Text, tables and key-value pairs from documents            | Line items from an invoice                    |
| Content Understanding | Structured output from documents, images, audio and video  | Case fields from a call recording             |
| Content Safety        | Detects harmful content and prompt attacks                 | Safety for a customer-facing agent            |

Avoid retired services: LUIS, QnA Maker, Content Moderator, Metrics Advisor — older tutorials still use them.

## 4. What is Azure AI Search?

Azure AI Search is an enterprise search and retrieval engine — the backbone of RAG, and Foundry IQ runs on it.

- **Index:** document chunks, fields and vectors.

- **Indexers:** pull data automatically from sources such as Blob Storage, SharePoint, SQL and Cosmos DB.

- **Integrated vectorization:** chunking and embeddings inside the indexing pipeline.

- **Hybrid search + semantic ranker:** keyword + vector, then re-ranking by meaning.

- **Agentic retrieval / knowledge bases:** splits a hard question into several sub-queries to get better context for the answer.

- **Security trimming:** users only get the documents they have permission to see.

Details and steps are in Session 16.

## 5. What is Document Intelligence?

Document Intelligence extracts structured data from scanned or digital documents.

- **Read/Layout:** text, tables, paragraphs, selection marks.

- **Prebuilt models:** invoices, receipts, ID documents, tax forms and more.

- **Custom models:** trained on your own forms (extraction and classification).

- **Output:** JSON that can go straight into Dataverse rows or a flow.

**Dynamics 365 example:** a supplier invoice email attachment → Document Intelligence → a Dataverse "Vendor Invoice" row + line items → approval if there's a mismatch.

Use **Content Understanding** for multimodal content (audio/video/images) and **Document Intelligence** for documents and forms only.

## 6. What is Azure Machine Learning?

Azure ML is the data scientists' platform: training custom models on your own data, experiments, pipelines, MLOps and deployment.

| When to use Azure ML                                      | When to use Foundry Tools or Foundry Models                      |
|-----------------------------------------------------------|------------------------------------------------------------------|
| Tabular prediction: churn, lead score, demand forecast    | Ready-made features for language, documents, speech and vision   |
| Your own data, your own algorithm, full MLOps             | A fast solution with a prompt + LLM                              |
| A data science team is in place                           | App/agent developers                                             |

Azure ML is now part of the Foundry platform, but for the goal of agents + CRM, learn Foundry Models, Agent Service and AI Search first; Azure ML can come later.

## 7. Which service should you choose when?

| Requirement                                  | First choice                  |
|----------------------------------------------|-------------------------------|
| Understanding, writing, deciding about text  | Azure OpenAI (Foundry Models) |
| Fields from an invoice/form                  | Document Intelligence         |
| Structured data from audio/video             | Content Understanding         |
| Q&A over thousands of documents              | Azure AI Search / Foundry IQ  |
| Translation, speech                          | Translator, Speech            |
| PII masking, sentiment                       | Language                      |
| Predictions on numbers                       | Azure Machine Learning        |

**Sources and official links**

- [Deployment types for Foundry Models](https://learn.microsoft.com/azure/foundry/foundry-models/concepts/deployment-types)

- [Foundry Models sold by Azure: region availability](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure-region-availability)

- [Foundry Tools (product page)](https://azure.microsoft.com/products/ai-foundry/tools)

- [Foundry Tools REST API reference](https://learn.microsoft.com/en-us/azure/ai-services/reference/rest-api-resources)

- [What is Microsoft Foundry?](https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry)
