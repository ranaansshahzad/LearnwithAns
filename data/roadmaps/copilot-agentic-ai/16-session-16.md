# Session 16: RAG, Vector Search, Knowledge Bases and Multi-Agent Systems in Azure

![3D sketch · the journey of RAG](assets/img/roadmap/image21.png)

3D sketch · the journey of RAG

The 2026 way to do RAG in Azure is **Foundry IQ**: a knowledge base that connects several sources, plus an agentic retrieval engine (on Azure AI Search) that breaks down the question, searches by itself and provides context for the answer, with citations. For multi-agent systems: Microsoft Agent Framework's patterns and A2A.

## 1. The RAG pipeline in Azure

**Ingestion (once, then sync):**

1.  Documents in Blob Storage, SharePoint or OneLake.

2.  Parsing: layout, tables and headers with Content Understanding or Document Intelligence.

3.  Chunking: split documents into meaningful pieces (by section/heading).

4.  Embedding: a vector for every chunk (an embedding model deployment).

5.  Indexing: text + vector + metadata (department, date, permissions) in an Azure AI Search index.

**Query (for every question):**

1.  The user's question (and the conversation history).

2.  Retrieval: hybrid search (keyword + vector) + the semantic ranker.

3.  Augment: the top chunks go into the prompt.

4.  Generate: the model answers with citations.

5.  Evaluate: regular checks of groundedness and relevance.

## 2. Vector search: the essential concepts

| Concept                  | In one line                                                            |
|--------------------------|------------------------------------------------------------------------|
| Embedding                | Turning text into numbers (a vector) so "meaning" can be compared      |
| Vector field             | The index field where the embedding is stored                          |
| Similarity search        | Finding the chunks closest to the question's vector                    |
| Hybrid search            | Keyword (exact words, codes, IDs) + vector (meaning) together          |
| Semantic ranker          | Re-ordering the top results by meaning                                 |
| Integrated vectorization | Chunking + embedding inside AI Search's indexing pipeline              |
| Quantization             | Compressing vectors to reduce storage and cost                         |
| Security trimming        | Users only get the chunks they have permission to see                  |

**CRM tip:** product codes, case numbers and part numbers are found by keyword search, while questions about meaning are found by vector search — so make hybrid search the default for CRM data.

## 3. Knowledge bases: Foundry IQ

| Component                  | What it is                                                                                                                              |
|----------------------------|-----------------------------------------------------------------------------------------------------------------------------------------|
| Knowledge base             | The top-level resource: which sources are queried and how retrieval works; several agents can share one knowledge base                  |
| Knowledge sources          | Indexed (AI Search index, Blob, OneLake, SharePoint) and remote (web; MCP in private preview)                                           |
| Agentic retrieval          | Breaking the question into subqueries, parallel search, semantic reranking, and iterative search when needed                            |
| Retrieval reasoning effort | Minimal (without an LLM), Low, Medium (with LLM query planning)                                                                         |

- Azure AI Search is **required** for Foundry IQ; Foundry Agent Service is not — a knowledge base can be called through the API from Agent Framework or any app.

- On supported sources, user permissions are enforced and answers come with citations.

- The gpt-4o, gpt-4.1 and gpt-5 series models are supported for query planning.

- **Billing:** AI Search's free tier and the free agentic retrieval tokens cover a PoC; after that, AI Search token billing + the Azure OpenAI cost of query planning. Agent Service doesn't charge separately for agent instances.

- Copilot Studio agents can also be grounded on a Foundry IQ knowledge base (preview).

## 4. Step by step: your first Foundry IQ knowledge base

1.  Open the Foundry project → **Build** → the **Knowledge** tab.

2.  Create or connect an Azure AI Search service that supports agentic retrieval (for a PoC: the free tier).

3.  Deploy an embedding model and (for Low/Medium effort) a chat model.

4.  Add a knowledge source: for example, a Blob container with product manuals, or a SharePoint site.

5.  Create the knowledge base and choose the reasoning effort (start with Low).

6.  Give the Foundry project's managed identity the **Search Index Data Reader** role on AI Search, so you can test in the playground.

7.  Attach the knowledge base to an agent; test 20 questions; look at the query plan and citations.

8.  If needed, add the same agent to Copilot Studio as a connected agent (Session 15).

## 5. Data preparation best practices

- **Chunking:** by headings/sections; chunks that are too small lose context, and chunks that are too large bring noise.

- **Metadata:** department, product, date, region — for filtering and freshness.

- **Freshness:** schedule the indexers; retire outdated documents.

- **Complex documents:** Content Understanding enrichment for tables and figures.

- **Permissions:** plan them from day one; adding them later is hard.

## 6. When to use other vector stores?

| Store                           | When                                                                    |
|---------------------------------|-------------------------------------------------------------------------|
| Azure AI Search / Foundry IQ    | Enterprise RAG over documents — the default choice                      |
| Azure Cosmos DB (vector search) | Vectors alongside app data; agent memory and conversation state         |
| PostgreSQL / Azure HorizonDB    | Built-in vector search alongside transactional data                     |
| Azure SQL (vector)              | SQL-based apps where the data is already in SQL                         |

## 7. Multi-agent architecture in Azure

**Options:**

- **Foundry Agent Service:** multi-agent workflows and hosted agents.

- **Microsoft Agent Framework:** orchestration patterns in code, checkpointing and human approvals.

- **A2A protocol:** agents on different platforms (Foundry, Copilot Studio) delegate to each other.

- **Copilot Studio connected agents:** placing a Foundry agent under a Copilot Studio parent agent.

**Agent Framework orchestration patterns (with CRM examples):**

| Pattern    | How it runs                                                              | CRM example                                                         |
|------------|--------------------------------------------------------------------------|---------------------------------------------------------------------|
| Sequential | Agent A's output is Agent B's input                                      | Research → score → email draft                                      |
| Concurrent | Several agents at once, then the results are merged                      | Pricing, legal and credit checks on one opportunity in parallel     |
| Handoff    | An agent hands the work to another specialist                            | Triage agent → billing agent → technical agent                      |
| Group chat | Agents discuss and refine together                                       | Writer and reviewer agents on a proposal                            |
| Magentic   | A manager agent makes a dynamic plan and assigns work to specialists     | An open problem: "reduce this account's churn risk"                 |

**Design rules:** a narrow scope and its own identity for every agent; shared state in Dataverse or Cosmos DB; human approval on high-impact steps; separate evaluations for each agent and for the whole workflow.

## 8. Evaluating RAG and multi-agent systems

- **Retrieval metrics:** did the right chunks come back? (relevance, recall)

- **Answer metrics:** groundedness, relevance, completeness, correct citations.

- **Agent metrics:** task success, correct tool/agent selection, latency, cost per task.

- **Tools:** Foundry evaluations (multi-turn evaluation is GA), tracing, and the agentic retrieval query-plan viewer.

**Sources and official links**

- [What is Foundry IQ?](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/what-is-foundry-iq)

- [Foundry IQ FAQ](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/foundry-iq-faq) — billing, reasoning effort, supported models

- [Agentic retrieval in Azure AI Search](https://learn.microsoft.com/en-us/azure/search/agentic-retrieval-overview)

- [Microsoft Agent Framework 1.0](https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/) — workflows and orchestration patterns

- [Microsoft Learn: Get started with Foundry IQ (training)](https://learn.microsoft.com/en-us/training/modules/get-started-foundry-iq/2-explore-foundry-iq)
