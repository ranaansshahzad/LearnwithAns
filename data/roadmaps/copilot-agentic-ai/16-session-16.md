# Session 16: Azure mein RAG, Vector Search, Knowledge Base aur Multi-Agent

![3D khaaka · RAG ka safar](assets/img/roadmap/image21.png)

3D khaaka · RAG ka safar

Azure mein RAG ka 2026 wala tareeqa **Foundry IQ** hai: ek knowledge base jo kai sources ko jorta hai, aur agentic retrieval engine (Azure AI Search par) khud sawal ko tod kar, search kar ke, citations ke saath jawab ka context deta hai. Multi-agent ke liye Microsoft Agent Framework ke patterns aur A2A.

## 1. Azure mein RAG ka pipeline

**Ingestion (ek dafa, phir sync):**

1.  Documents Blob Storage, SharePoint ya OneLake mein.

2.  Parsing: Content Understanding ya Document Intelligence se layout, tables, headers.

3.  Chunking: documents ko meaningful tukron mein (section/heading ke hisaab se).

4.  Embedding: har chunk ka vector (embedding model deployment).

5.  Indexing: Azure AI Search index mein text + vector + metadata (department, date, permissions).

**Query (har sawal par):**

1.  User ka sawal (aur conversation history).

2.  Retrieval: hybrid search (keyword + vector) + semantic ranker.

3.  Augment: top chunks prompt mein.

4.  Generate: model citations ke saath jawab.

5.  Evaluate: groundedness aur relevance ki regular checking.

## 2. Vector search: zaroori concepts

| Concept                  | Ek line mein                                                      |
|--------------------------|-------------------------------------------------------------------|
| Embedding                | Text ko numbers (vector) mein badalna taa ke "meaning" compare ho |
| Vector field             | Index ka woh field jis mein embedding store hoti hai              |
| Similarity search        | Sawal ke vector ke qareeb tareen chunks dhoondna                  |
| Hybrid search            | Keyword (exact words, codes, IDs) + vector (meaning) ek saath     |
| Semantic ranker          | Top results ko meaning ke hisaab se dobara order karna            |
| Integrated vectorization | Chunking + embedding AI Search ke indexing pipeline mein hi       |
| Quantization             | Vectors ko compress kar ke storage aur cost kam karna             |
| Security trimming        | User ko sirf woh chunks jin ki use permission hai                 |

**CRM tip:** product codes, case numbers aur part numbers keyword search se milte hain, meaning wale sawal vector se — is liye CRM data ke liye hybrid search default rakhein.

## 3. Knowledge base: Foundry IQ

| Component                  | Kya hai                                                                                                                   |
|----------------------------|---------------------------------------------------------------------------------------------------------------------------|
| Knowledge base             | Top-level resource: kaunse sources query hon aur retrieval kaisa ho; kai agents ek hi knowledge base share kar sakte hain |
| Knowledge sources          | Indexed (AI Search index, Blob, OneLake, SharePoint) aur remote (web; MCP private preview)                                |
| Agentic retrieval          | Sawal ko subqueries mein todna, parallel search, semantic rerank, zaroorat par iterative search                           |
| Retrieval reasoning effort | Minimal (LLM ke baghair), Low, Medium (LLM query planning ke saath)                                                       |

- Azure AI Search Foundry IQ ke liye **zaroori** hai; Foundry Agent Service zaroori nahi — knowledge base Agent Framework ya kisi bhi app se API ke zariye call ho sakta hai.

- Supported sources par user permissions enforce hoti hain aur jawab citations ke saath aate hain.

- Query planning ke liye gpt-4o, gpt-4.1 aur gpt-5 series models supported hain.

- **Billing:** AI Search ka free tier aur agentic retrieval ke free tokens PoC ke liye; us ke baad AI Search token billing + query planning ka Azure OpenAI kharcha. Agent Service agent instances ka alag charge nahi karta.

- Copilot Studio agents bhi Foundry IQ knowledge base se ground ho sakte hain (preview).

## 4. Step-by-step: pehla Foundry IQ knowledge base

1.  Foundry project kholein → **Build** → **Knowledge** tab.

2.  Agentic retrieval support karne wali Azure AI Search service banayein ya connect karein (PoC: free tier).

3.  Embedding model aur (Low/Medium effort ke liye) ek chat model deploy karein.

4.  Knowledge source add karein: misaal ke taur par product manuals wala Blob container ya SharePoint site.

5.  Knowledge base banayein, reasoning effort chunein (shuru Low se).

6.  Foundry project ki managed identity ko AI Search par **Search Index Data Reader** role dein, taa ke playground mein test ho sake.

7.  Agent mein knowledge base attach karein; 20 sawal test karein; query plan aur citations dekhein.

8.  Zaroorat ho to isi agent ko Copilot Studio mein connected agent ke taur par lagayein (Session 15).

## 5. Data prep ke best practices

- **Chunking:** headings/sections ke hisaab se; bohat chhote chunks context kho dete hain, bohat bare noise laate hain.

- **Metadata:** department, product, date, region — filtering aur freshness ke liye.

- **Freshness:** indexers ka schedule; purane documents retire karein.

- **Complex documents:** tables aur figures ke liye Content Understanding enrichment.

- **Permissions:** pehle din se plan karein; baad mein lagana mushkil hai.

## 6. Dusre vector stores kab?

| Store                           | Kab                                                            |
|---------------------------------|----------------------------------------------------------------|
| Azure AI Search / Foundry IQ    | Documents par enterprise RAG — default choice                  |
| Azure Cosmos DB (vector search) | App data ke saath vectors; agent memory aur conversation state |
| PostgreSQL / Azure HorizonDB    | Transactional data ke saath built-in vector search             |
| Azure SQL (vector)              | SQL-based apps jahan data pehle se SQL mein hai                |

## 7. Multi-agent architecture Azure mein

**Options:**

- **Foundry Agent Service:** multi-agent workflows aur hosted agents.

- **Microsoft Agent Framework:** code mein orchestration patterns, checkpointing aur human approvals.

- **A2A protocol:** alag platforms ke agents (Foundry, Copilot Studio) ek dusre ko delegate karein.

- **Copilot Studio connected agents:** Foundry agent ko Copilot Studio ke parent agent ke neeche lagana.

**Agent Framework ke orchestration patterns (CRM misaalon ke saath):**

| Pattern    | Kaise chalta hai                                                 | CRM misaal                                                  |
|------------|------------------------------------------------------------------|-------------------------------------------------------------|
| Sequential | Agent A ka output Agent B ka input                               | Research → score → email draft                              |
| Concurrent | Kai agents ek saath, phir results merge                          | Ek opportunity par pricing, legal aur credit check parallel |
| Handoff    | Agent kaam doosre specialist ko de deta hai                      | Triage agent → billing agent → technical agent              |
| Group chat | Agents mil kar discuss aur refine karte hain                     | Proposal par writer aur reviewer agents                     |
| Magentic   | Manager agent dynamic plan bana kar specialists ko kaam deta hai | Khula masla: "is account ka churn risk kam karo"            |

**Design rules:** har agent ka narrow scope aur apni identity; shared state Dataverse ya Cosmos DB mein; high-impact steps par human approval; har agent aur poore workflow ke alag evaluations.

## 8. RAG aur multi-agent ki evaluation

- **Retrieval metrics:** sahi chunks aaye? (relevance, recall)

- **Answer metrics:** groundedness, relevance, completeness, citations sahi.

- **Agent metrics:** task success, sahi tool/agent selection, latency, cost per task.

- **Tools:** Foundry evaluations (multi-turn evaluation GA), tracing, aur agentic retrieval ka query-plan viewer.

**Sources aur official links**

- [What is Foundry IQ?](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/what-is-foundry-iq)

- [Foundry IQ FAQ](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/foundry-iq-faq) — billing, reasoning effort, supported models

- [Agentic retrieval in Azure AI Search](https://learn.microsoft.com/en-us/azure/search/agentic-retrieval-overview)

- [Microsoft Agent Framework 1.0](https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/) — workflows aur orchestration patterns

- [Microsoft Learn: Get started with Foundry IQ (training)](https://learn.microsoft.com/en-us/training/modules/get-started-foundry-iq/2-explore-foundry-iq)
