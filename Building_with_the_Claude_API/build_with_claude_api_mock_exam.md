
# Building with the Claude API — Mock Exam Question Bank

76 questions, mapped to the course's stated learning objectives. Facts checked against current Claude Platform docs as of July 2026 — API details move fast, so if you hit something that feels off, verify against docs.claude.com before trusting my answer over theirs.

**How to use this:**

- First pass: answer blind, no notes, no Claude. Simulates the real proctored exam.
- Pull a random 60 of these and give yourself 120 minutes for a true mock run.
- Score below 85%? Re-read the docs page for that module before moving on — don't just memorize the right letter.
- Answer key with explanations is in Part 2, after all questions, so you can't accidentally see it while testing yourself.

---

# PART 1: QUESTIONS

## Module 1 — API Fundamentals & Authentication (Q1–4)

**Q1.** Which header is required on every direct Messages API request to specify the API version you're targeting?
A) `anthropic-beta`
B) `anthropic-version`
C) `x-api-version`
D) `content-version`

**Q2.** Your API key was accidentally committed to a public GitHub repo. What is the correct immediate response?
A) Rotate the key in the Console and revoke the old one
B) Rename the environment variable that stores it
C) Add the repo to `.gitignore` going forward
D) Reduce the key's rate limit as a temporary mitigation

**Q3.** A request to the Messages API is rejected with a 401 error. What is the most likely cause?
A) `max_tokens` was set too high
B) The API key is missing, invalid, or expired
C) The model string is misspelled
D) The request body exceeded the context window

**Q4.** Which of the following is NOT a required field in a basic Messages API request?
A) `model`
B) `max_tokens`
C) `messages`
D) `temperature`

---

## Module 2 — Conversations & Message Formatting (Q5–9)

**Q5.** In a multi-turn conversation, how does the Claude API maintain context between turns?
A) The API stores conversation state server-side automatically
B) The client resends the full message history with every request
C) A `session_id` parameter links turns together
D) Claude retains memory of prior calls made with the same API key

**Q6.** What happens if two consecutive messages in the `messages` array have the same `role`?
A) The API automatically merges them
B) The API returns a validation error in most cases — roles should alternate
C) The API silently ignores the second one
D) The API treats it as a system prompt

**Q7.** A developer wants Claude's response to build directly on a partial string they've already written. Which technique fits?
A) Adding a second system prompt
B) Prefilling the assistant turn with the partial text
C) Setting `temperature` to 0
D) Using the `stop_sequences` parameter

**Q8.** Which content type can appear inside a single `user` message's `content` array alongside text?
A) Images and documents
B) Only plain strings — multi-part content isn't supported
C) Another full `messages` array
D) A `system` block

**Q9.** What is the effect of setting `stop_sequences` in a request?
A) It limits the number of output tokens regardless of content
B) Claude stops generating as soon as it produces one of the specified strings
C) It prevents Claude from calling tools
D) It truncates the input if it's too long

---

## Module 3 — System Prompts, Temperature, Streaming, Structured Output (Q10–15)

**Q10.** Where does the system prompt go in a Messages API request?
A) As the first object in the `messages` array with `role: "system"`
B) In a separate top-level `system` parameter
C) Embedded inside the `tools` array
D) It must be prepended to the first user message manually

**Q11.** A production support bot needs consistent, low-variance answers to policy questions. What temperature setting best fits?
A) A value close to 1.0
B) A value close to 0
C) Temperature has no effect on determinism
D) Temperature should be left unset for consistency

**Q12.** What is the primary purpose of enabling streaming on a Messages API request?
A) It reduces total token cost
B) It sends partial output as it's generated instead of waiting for the full response
C) It automatically enables extended thinking
D) It increases the max context window

**Q13.** In streaming mode, which event signals that a content block (e.g., a tool call or text block) has finished?
A) `message_stop`
B) `content_block_stop`
C) `ping`
D) `message_delta`

**Q14.** Which of the following correctly describes `output_config.format` (structured outputs)?
A) It rewrites Claude's response after generation to match a schema
B) It constrains generation itself so the response is guaranteed to match a specified JSON schema
C) It only works with the `system` prompt, not user messages
D) It requires the beta header on every request, with no GA option

**Q15.** Structured outputs (`output_config.format`) cannot currently be combined with which other feature in the same request?
A) Prompt caching
B) Streaming
C) Citations
D) Extended thinking

---

## Module 4 — Prompt Evaluation & Testing Workflows (Q16–20)

**Q16.** What is the primary purpose of building a test dataset before deploying a prompt to production?
A) To reduce API costs during development
B) To measure how consistently the prompt produces correct/acceptable outputs across representative cases before it affects real users
C) To automatically fine-tune the model
D) To satisfy a compliance requirement with no functional benefit

**Q17.** In an automated grading (eval) pipeline, what is a common pattern for scoring free-text model outputs against expected answers?
A) Exact string match only, in all cases
B) A second Claude call acting as an "LLM-as-judge" grader against a rubric
C) Manual review of every single output before any automation is possible
D) Token-length comparison

**Q18.** Why is it risky to evaluate a prompt using only a handful of hand-picked "easy" examples?
A) It isn't risky — small sample sizes are statistically sufficient
B) It can hide failure modes that only show up on edge cases or adversarial inputs
C) Claude performs worse on small datasets
D) Anthropic's API rate-limits small eval runs more aggressively

**Q19.** What's a reasonable strategy for generating a larger, more diverse eval dataset when you only have a handful of real examples?
A) Duplicate the existing examples to increase count
B) Use Claude itself to generate additional realistic variations, then have a human spot-check them
C) Skip dataset expansion — five examples is always enough
D) Only use production traffic, never synthetic data

**Q20.** A prompt scores well on your eval set but underperforms in production. What's the most likely explanation?
A) The eval set doesn't represent the actual distribution of real user inputs
B) The API is non-deterministic and evals are inherently unreliable
C) Structured outputs were not enabled
D) The model was swapped without your knowledge

---

## Module 5 — Prompt Engineering Techniques (Q21–26)

**Q21.** What is the primary benefit of using XML tags (e.g., `<document>`, `<instructions>`) to structure a prompt?
A) They reduce token usage compared to plain text
B) They give Claude clear, unambiguous boundaries between different parts of the input, reducing misinterpretation
C) They are required for tool use to function
D) They enable prompt caching

**Q22.** What is "multishot prompting"?
A) Sending the same prompt multiple times and averaging the results
B) Including multiple input/output examples in the prompt to demonstrate the desired pattern
C) Splitting a prompt across multiple sequential API calls
D) Using multiple system prompts in one request

**Q23.** Which practice best describes giving Claude a "role" via the system prompt?
A) Assigning Claude a persona/expertise framing (e.g., "You are a senior security auditor") to shape tone and focus
B) Granting Claude elevated API permissions
C) Restricting which tools Claude can call
D) Setting the `role` field in the messages array to something other than user/assistant

**Q24.** A prompt asks Claude to "be helpful with the following task" with no further detail, and results are inconsistent. What's the most likely fix?
A) Increase `max_tokens`
B) Replace vague instructions with specific, direct, unambiguous directives
C) Lower the temperature to exactly 0
D) Switch to a smaller model

**Q25.** What is "chain of thought" prompting primarily used to improve?
A) API latency
B) Performance on complex reasoning tasks, by letting Claude work through steps before answering
C) Token caching efficiency
D) Tool call formatting

**Q26.** When chaining multiple complex prompts together (breaking one large task into sequential sub-prompts), what is the main advantage?
A) It always reduces total token cost
B) Each sub-task gets focused attention, and outputs can be validated between steps
C) It removes the need for system prompts
D) It bypasses the context window limit entirely

---

## Module 6 — Tool Use, Batch Operations, Web Search (Q27–34)

**Q27.** What determines whether Claude actually calls a tool during a request?
A) Claude decides based on the user's request and the tool's name/description — it's a model decision, not a forced action
B) Every tool defined in the `tools` array is called automatically
C) Tools are called in the order they're listed
D) `tool_choice` must always be set to force a call

**Q28.** What's the difference between a client tool and a server tool?
A) There is no difference — both are executed identically
B) Client tools are executed by your application; server tools (like web search) are executed on Anthropic's infrastructure
C) Server tools require a paid plan; client tools do not
D) Client tools can only return text; server tools can return images

**Q29.** In parallel tool use, what happens when Claude's response includes multiple `tool_use` blocks in a single turn?
A) Only the first tool call is honored; the rest are ignored
B) Your application should execute all of them and return all results before the next turn
C) The API automatically executes them server-side
D) Parallel tool use is not supported by the Messages API

**Q30.** What is the main benefit of the Message Batches API compared to standard synchronous requests?
A) Lower latency per request
B) A 50% cost discount on usage, suited for large volumes that don't need immediate responses
C) It supports a larger context window than the standard API
D) It is required for any request using tools

**Q31.** Roughly how long is batch request/response data retained after batch creation?
A) 24 hours
B) 7 days
C) Up to 29 days
D) Indefinitely, until manually deleted

**Q32.** A developer wants Claude to answer questions using live, current information from the internet. Which built-in feature fits directly, without building custom infrastructure?
A) Extended thinking
B) The web search tool (a server tool)
C) Prompt caching
D) The Files API

**Q33.** What happens if the web search tool hits a rate limit or similar issue mid-request?
A) The API returns a non-200 error code
B) The API still returns a 200 response, with the error represented inside the tool result content
C) The entire request silently fails with no response
D) Claude automatically retries indefinitely

**Q34.** Why might a developer choose `strict: true` (strict tool use) when defining a tool?
A) To guarantee the tool call's input matches the tool's schema exactly, preventing malformed arguments
B) To force Claude to call that specific tool on every turn
C) To disable parallel tool use
D) To reduce the tool's token footprint

---

## Module 7 — RAG: Chunking, Embeddings, BM25, Contextual Retrieval (Q35–42)

**Q35.** In a RAG pipeline, why is document chunking necessary at all?
A) Claude cannot process documents longer than one page
B) Retrieval systems compare and rank smaller units of text, and overly large chunks reduce retrieval precision
C) It's only necessary for PDF files, not plain text
D) Chunking is required for prompt caching to work

**Q36.** What do embeddings represent in a retrieval system?
A) A compressed version of the original text for storage savings
B) A numerical vector representation of text such that semantically similar text is positioned closer in vector space
C) A hash used purely for deduplication
D) The tokenized form of the text before sending to the API

**Q37.** What is BM25, in the context of a RAG system?
A) A neural embedding model
B) A classic lexical/keyword-based ranking algorithm, often used alongside embeddings in hybrid search
C) A Claude-specific API endpoint for search
D) A chunking strategy based on token count

**Q38.** Why do many production RAG systems combine embeddings-based (semantic) search with BM25 (lexical) search?
A) Semantic search alone is deprecated
B) Hybrid search catches both conceptual matches and exact keyword/term matches, improving overall recall
C) BM25 is required by the Claude API for any retrieval use case
D) It reduces API cost

**Q39.** What problem does "contextual retrieval" (prepending chunk-specific explanatory context before embedding) primarily solve?
A) It reduces embedding storage costs
B) Isolated chunks often lose surrounding context, causing retrieval misses; adding brief context to each chunk before embedding improves retrieval accuracy
C) It removes the need for a vector database entirely
D) It replaces the need for reranking

**Q40.** Which Claude API feature is specifically designed to bring "natural citations" to custom RAG applications without needing a document-based workaround?
A) The `search_result` content block type
B) The Files API alone
C) `stop_sequences`
D) Batch processing

**Q41.** A RAG pipeline retrieves the top 3 chunks for a query and passes them to Claude. What's a key risk if the retrieval step returns irrelevant chunks?
A) Claude will refuse to answer entirely
B) Claude may generate a plausible-sounding but ungrounded or incorrect answer based on the irrelevant context
C) The API will return a 400 error
D) Prompt caching will fail

**Q42.** In a RAG architecture, where does the actual document retrieval step (vector search, BM25, etc.) run?
A) Inside the Claude API itself, automatically
B) In your own application/infrastructure — Claude receives the retrieved content, it doesn't perform the retrieval itself (unless using the web search server tool)
C) It cannot be customized; only Anthropic-hosted retrieval is supported
D) Retrieval always requires the MCP connector

---

## Module 8 — Extended Thinking, Vision, PDF Processing, Citations (Q43–50)

**Q43.** What is extended thinking best suited for?
A) Simple lookups and short factual answers
B) Complex tasks that benefit from step-by-step reasoning, like math, coding, and multi-step analysis
C) Reducing token usage on every request
D) Replacing the need for tool use

**Q44.** How are thinking blocks generally handled with prompt caching on current-generation models (e.g., Sonnet 5)?
A) They are always stripped from context between turns and never cached
B) They cannot be marked directly with `cache_control`, but they get cached automatically as part of the surrounding content when passed back in tool-use turns
C) They must be manually re-sent uncached on every request
D) Caching thinking blocks requires a separate paid add-on

**Q45.** What happens to prompt caching if you toggle extended thinking on/off mid-conversation?
A) Nothing — thinking mode changes never affect the cache
B) It invalidates previously cached prompt prefixes tied to message content
C) It only affects caching for image content
D) It doubles the cache write cost

**Q46.** When Claude analyzes an uploaded image, what is the underlying mechanism?
A) The image is converted to a text description by a separate service before Claude sees it
B) The image is passed as a content block (base64 or URL) directly to the multimodal model
C) Claude cannot process images through the API, only through Claude.ai
D) Images must first be converted to PDF

**Q47.** For a scanned PDF that is essentially an image with no extractable text layer, what limitation applies to citations?
A) None — citations work identically on scanned and text-based PDFs
B) It is not citable, since image-based citations are not yet supported and there's no extractable text to chunk
C) Scanned PDFs cannot be uploaded at all
D) Citations only work if the PDF is under 10 pages

**Q48.** What is a key cost advantage of the citations feature compared to just prompting Claude to output quoted text manually?
A) Citations are entirely free regardless of length
B) The `cited_text` field doesn't count toward output tokens (and isn't counted as input tokens when passed back in later turns)
C) Citations eliminate the need for `max_tokens`
D) Citations automatically compress the whole document

**Q49.** Which combination is explicitly disallowed by the API and returns a 400 error?
A) Citations enabled together with structured outputs (`output_config.format`) in the same request
B) Streaming together with tool use
C) Extended thinking together with vision
D) Prompt caching together with the web search tool

**Q50.** What are the three ways a document can be supplied for citations?
A) Base64, plain text, or URL/file reference (via Files API `file_id`)
B) Only as base64
C) Only via the Files API
D) Only as a `search_result` block

---

## Module 9 — Prompt Caching (Q51–56)

**Q51.** What is required to enable prompt caching on a request?
A) A separate API endpoint
B) At least one `cache_control` breakpoint marked on cacheable content in the request
C) Setting `temperature` to 0
D) Enabling extended thinking first

**Q52.** According to current published pricing structure, how do cache writes and cache hits compare to standard input token pricing?
A) Cache writes cost less than base input; cache hits cost the same as base input
B) Cache writes cost about 25% more than base input tokens; cache hits cost about 10% of the base input price
C) Both cache writes and cache hits are free
D) Cache writes and reads are priced identically to standard input tokens

**Q53.** Where should cached content be placed within a prompt for best performance?
A) At the very end, after the variable content
B) At the beginning — stable, reusable content should come before the varying suffix
C) Placement doesn't matter as long as `cache_control` is set somewhere
D) In the `tools` array only

**Q54.** Which of the following is most likely to invalidate an existing prompt cache?
A) Sending an identical request twice in a row
B) Changing `tool_choice`, or adding/removing images anywhere in the prompt
C) Using a longer `max_tokens` value than before
D) Enabling streaming

**Q55.** For agentic tool-use loops with many sequential API calls, why is prompt caching particularly valuable?
A) It removes the need for tool definitions
B) Each iterative call reuses a large, unchanged prefix (system prompt, tool definitions, prior history), so caching avoids reprocessing that prefix every time
C) It automatically parallelizes tool calls
D) It increases the context window size

**Q56.** In a Batch API workload with shared context across requests, what's a recommended strategy to improve cache hit rates?
A) Use the 1-hour cache TTL rather than the default 5-minute TTL, since batches can take longer than 5 minutes to process
B) Disable caching for batch requests entirely, since it isn't supported
C) Submit all requests one at a time instead of as a batch
D) Use a different cache breakpoint for every single request in the batch

---

## Module 10 — Model Context Protocol: Servers & Clients (Q57–64)

**Q57.** What problem was MCP designed to solve?
A) Reducing model inference latency
B) Replacing fragmented, one-off custom integrations with a single, open standard for connecting AI systems to external tools and data sources
C) Making prompt caching unnecessary
D) Providing a new billing model for enterprise customers

**Q58.** In MCP's architecture, what is the relationship between an MCP server and an MCP client?
A) They are the same component viewed from two ends of the connection — a server exposes data/tools/capabilities, and a client (e.g., an AI application) connects to consume them
B) A client is always Anthropic-hosted; a server is always customer-hosted
C) Servers only expose data; they cannot expose callable tools
D) A client can only connect to one server at a time

**Q59.** Using the Claude API's built-in MCP connector (the `mcp_servers` parameter), which transport/deployment model is supported?
A) Local stdio processes only
B) Remote servers accessible over HTTP (SSE or Streamable HTTP) via URL
C) Any MCP server type, including local stdio, with no restrictions
D) Only servers hosted directly by Anthropic

**Q60.** Of the full MCP specification's capabilities (tools, resources, prompts), which does the Claude API's built-in MCP connector currently support?
A) All three equally
B) Only tool calls — resources and prompts require using a separate MCP client/SDK setup
C) Only resources
D) Only prompts

**Q61.** How does a developer authenticate to an MCP server that requires OAuth through the MCP connector?
A) It isn't possible — OAuth-protected servers can't be used
B) By obtaining an access token beforehand and passing it via the `authorization_token` parameter in the server definition
C) Anthropic automatically handles the entire OAuth flow with no developer involvement
D) By embedding credentials directly in the tool's JSON schema

**Q62.** What is the purpose of the `tool_configuration` object (with `allowed_tools`) in an MCP server definition?
A) It sets the server's rate limit
B) It lets you allowlist/restrict which specific tools from that MCP server Claude is permitted to use
C) It defines the server's authentication method
D) It controls caching behavior for that server only

**Q63.** Why might a large number of connected MCP servers cause a practical problem for an agent, independent of anything Claude itself does wrong?
A) MCP servers are limited to one per conversation
B) Tool definitions from every connected server consume context window space, which can add up quickly with many servers/tools
C) MCP servers cannot be used with system prompts
D) MCP inherently disables prompt caching

**Q64.** An agent is connected to a large number of MCP servers, and the full tool definitions for all of them are loaded into context up front, consuming a significant share of the context window before any work begins. What is a reasonable mitigation?
A) Disconnect from MCP entirely
B) Use deferred/tool-search-based loading, so only tool names and minimal info load upfront and full definitions are fetched only when needed
C) Reduce `max_tokens` instead
D) Switch to a smaller model

---

## Module 11 — Anthropic Apps: Claude Code & Computer Use (Q65–70)

**Q65.** What best describes Claude Code?
A) A hosted web chatbot with no file access
B) An agentic coding tool that can read, edit, and run code in a developer's actual project environment, including via CLI
C) A no-code website builder
D) A replacement for the Messages API with a different pricing model

**Q66.** How does Claude Code typically connect to external tools like issue trackers or CI systems?
A) Through the Model Context Protocol (MCP)
B) Only through hardcoded, built-in integrations
C) It cannot connect to external tools
D) Through the Batch API exclusively

**Q67.** Where is data (screenshots, keystrokes, files) processed and stored when using the computer use tool?
A) Screenshots and actions are captured and stored in Anthropic's infrastructure permanently
B) They're captured and stored in your own environment/application; Anthropic processes the images and action requests in real time as part of the API call
C) Computer use requires no environment at all — it operates purely on text
D) Anthropic stores everything for model training by default with no opt-out

**Q68.** What is the "agent loop" in the context of computer use?
A) A background process inside the Claude API that requires no application code
B) A cycle where your application sends Claude's requested actions to the environment, then returns results (screenshots, outputs) back to Claude, repeating until the task completes
C) A rate-limiting mechanism
D) A caching strategy specific to computer use

**Q69.** Computer use is described as a ______ tool.
A) Server-side
B) Client-side
C) Batch-only
D) Read-only

**Q70.** Why might a developer combine the computer use tool with the bash tool and text editor tool in the same `tools` array?
A) They're mutually exclusive and cannot be combined
B) Each tool covers a different interaction surface (GUI, shell commands, file editing), and combining them gives the agent broader capability for a single task
C) Combining tools disables extended thinking
D) It's required for any computer use request to function at all

---

## Module 12 — Agent Architectures: Parallelization, Chaining, Routing (Q71–76)

**Q71.** In an agentic workflow using the "routing" pattern, what happens first?
A) All possible sub-tasks are run simultaneously regardless of input
B) An initial classification step directs the input to the most appropriate specialized prompt/path based on its type
C) The most expensive model is always used first
D) Routing requires the MCP connector

**Q72.** What distinguishes the "parallelization" workflow pattern from simple sequential prompting?
A) Multiple independent subtasks are run concurrently (e.g., via parallel tool calls or parallel API requests), then results are aggregated
B) It requires the Batch API specifically
C) It only applies to image inputs
D) It disables tool use

**Q73.** In a "prompt chaining" workflow, what is a key benefit of validating output between each link in the chain?
A) It guarantees zero errors
B) Catching errors early prevents them from compounding through later steps, and each step can be programmatically checked before proceeding
C) It removes the need for system prompts
D) It reduces the total number of API calls to one

**Q74.** An orchestrator-workers pattern (a central agent delegating subtasks to specialized sub-agents) is best suited for which kind of task?
A) Simple, single-step lookups
B) Complex tasks whose subtasks can't be predicted in advance and need to be dynamically determined and delegated
C) Tasks that must run with zero tool use
D) Tasks requiring exactly one API call total

**Q75.** What is a common failure mode in multi-agent systems where one agent's flawed output is passed to the next agent unchecked?
A) Cascading/compounding errors, where an early mistake propagates and gets amplified downstream
B) Prompt caching automatically prevents this
C) This cannot happen since each agent has an isolated context window
D) It only affects systems using extended thinking

**Q76.** When deciding between a single-agent-with-tools design versus a multi-agent orchestration design, what's a reasonable guiding principle?
A) Always default to the most complex multi-agent design for any task
B) Start with the simplest architecture that solves the problem, and add orchestration complexity only when a single agent genuinely can't handle the task's scope or need for parallel/specialized work
C) Multi-agent systems are always cheaper
D) Single-agent designs cannot use tools

**Q77.** An engineer is building a dynamic backend router in Python that forwards incoming customer requests to Claude using the official Anthropic SDK. The system prompt is determined dynamically based on the topic. The engineer writes the following helper function:
```python
def call_claude(messages, system_prompt=None):
    response = client.messages.create(
        model="claude-3-5-sonnet",
        max_tokens=1000,
        messages=messages,
        system=system_prompt
    )
    return response.content[0].text
```
During testing, when a request is made without a specialized topic (causing `system_prompt` to resolve to `None`), the application crashes. What is the root cause of this failure and the architecturally sound fix?
A) The SDK requires `system_prompt` to be a dictionary, not a plain string
B) Claude's API does not accept `system=None`; the parameter must be conditionally included in the request payload or unpacking dictionary only when it is provided as a non-null string
C) System prompts must be passed as an `"assistant"` role message inside the `messages` array if they are null or default
D) The API client instance has to be re-instantiated with `Anthropic(system=...)` whenever system prompts are altered

**Q78.** A credit scoring agent is responsible for parsing a credit report PDF, extracting specific variables, and outputting a structured JSON block containing these variables. To minimize financial risk, the extraction must be highly accurate, repeatable, and completely deterministic across multiple runs of the identical document. Which of the following represents the optimal temperature setting for this architecture?
A) `temperature=1.0` to ensure the model creatively reconciles ambiguous context fields
B) `temperature=0.8` to balance structure with semantic problem-solving
C) `temperature=0.0` to ensure the model behaves deterministically and consistently selects the highest-probability tokens
D) Temperature is irrelevant; the deterministic behavior is controlled solely by setting the `max_tokens` limit

**Q79.** You are reviewing a front-end React architecture built by a junior developer for a customer chat portal. You discover that the application imports the Anthropic SDK and initializes the client directly in the browser using `const client = new Anthropic({ apiKey: process.env.REACT_APP_ANTHROPIC_KEY });`. The developer argues this is acceptable because the API key is secured inside an environment variable file (`.env`). As an architect, how should you critique this setup?
A) The design is secure because the `.env` file is compiled on the server and never sent to the browser
B) The design is insecure because environment variables prefixed with `REACT_APP_` are bundled directly into the client-side build, exposing the secret key in plain text to any user inspecting the browser's source files. All API calls must route through an intermediary server
C) The design is insecure because Javascript is single-threaded, which restricts Claude's capability to process multi-turn states client-side
D) The design is secure, but the developer should use HTTP header injection instead of the official SDK to hide the API key

**Q80.** An application is implementing real-time streaming with Claude to eliminate the 10-30 second latency gap during chat interactions. The backend is parsing raw Server-Sent Events (SSE) from the `client.messages.create(stream=True)` stream loop. Which specific event type contains the actual chunks of text that the application must intercept and continuously forward to the user interface?
A) `MessageStart`
B) `ContentBlockStart`
C) `ContentBlockDelta`
D) `MessageDelta`

**Q81.** You are designing an interactive support system. A user initiates a session by asking: "What is quantum computing?" and gets a definition. They immediately follow up in the UI with: "Can you summarize that in one sentence?" Because the Anthropic API is completely stateless, how must your application's middleware handle this follow-up request to ensure Claude correctly interprets "that"?
A) The middleware must pass the second user query with `parent_message_id` headers so Claude's database can link the contexts
B) The middleware must maintain an ordered message list in application memory, append the first user query, append Claude's first response (with the `assistant` role), append the second user query, and send the entire history as the `messages` array in the second API call
C) The middleware must summarize the first exchange and pass it as a `system` prompt parameter in the second API call
D) The middleware only needs to send the second user query, as the SDK client retains a persistent websocket session with the model's memory buffer

**Q82.** (Official Sample Question) Production data shows that in 12% of cases, your agent skips `get_customer` entirely and calls `lookup_order` using only the customer's stated name, occasionally leading to misidentified accounts and incorrect refunds. What change would most effectively address this reliability issue?
A) Add a programmatic prerequisite that blocks `lookup_order` and `process_refund` calls until `get_customer` has returned a verified customer ID.
B) Enhance the system prompt to state that customer verification via `get_customer` is mandatory before any order operations.
C) Add few-shot examples showing the agent always calling `get_customer first, even when customers volunteer order details.
D) Implement a routing classifier that analyzes each request and enables only the subset of tools appropriate for that request type.

**Q83.** (Official Sample Question) Production logs show the agent frequently calls `get_customer` when users ask about orders (e.g., "check my order #12345"), instead of calling `lookup_order`. Both tools have minimal descriptions ("Retrieves customer information" / "Retrieves order details") and accept similar identifier formats. What's the most effective first step to improve tool selection reliability?
A) Add few-shot examples to the system prompt demonstrating correct tool selection patterns, with 5-8 examples showing order-related queries routing to `lookup_order`.
B) Expand each tool's description to include input formats it handles, example queries, edge cases, and boundaries explaining when to use it versus similar tools.
C) Implement a routing layer that parses user input before each turn and pre-selects the appropriate tool based on detected keywords and identifier patterns.
D) Consolidate both tools into a single `lookup_entity` tool that accepts any identifier and internally determines which backend to query.

**Q84.** (Official Sample Question) Your agent achieves 55% first-contact resolution, well below the 80% target. Logs show it escalates straightforward cases (standard damage replacements with photo evidence) while attempting to autonomously handle complex situations requiring policy exceptions. What's the most effective way to improve escalation calibration?
A) Add explicit escalation criteria to your system prompt with few-shot examples demonstrating when to escalate versus resolve autonomously.
B) Have the agent self-report a confidence score (1-10) before each response and automatically route requests to humans when confidence falls below a threshold.
C) Deploy a separate classifier model trained on historical tickets to predict which requests need escalation before the main agent begins processing.
D) Implement sentiment analysis to detect customer frustration levels and automatically escalate when negative sentiment exceeds a threshold.

**Q85.** (Official Sample Question) You want to create a custom `/review` slash command that runs your team's standard code review checklist. This command should be available to every developer when they clone or pull the repository. Where should you create this command file?
A) In the `.claude/commands/` directory in the project repository
B) In `~/.claude/commands/` in each developer's home directory
C) In the `CLAUDE.md` file at the project root
D) In a `.claude/config.json` file with a commands array

**Q86.** (Official Sample Question) You've been assigned to restructure the team's monolithic application into microservices. This will involve changes across dozens of files and requires decisions about service boundaries and module dependencies. Which approach should you take?
A) Enter plan mode to explore the codebase, understand dependencies, and design an implementation approach before making changes.
B) Start with direct execution and make changes incrementally, letting the implementation reveal the natural service boundaries.
C) Use direct execution with comprehensive upfront instructions detailing exactly how each service should be structured.
D) Begin in direct execution mode and only switch to plan mode if you encounter unexpected complexity during implementation.

**Q87.** (Official Sample Question) Your codebase has distinct areas with different coding conventions: React components use functional style with hooks, API handlers use async/await with specific error handling, and database models follow a repository pattern. Test files are spread throughout the codebase alongside the code they test (e.g., `Button.test.tsx` next to `Button.tsx`), and you want all tests to follow the same conventions regardless of location. What's the most maintainable way to ensure Claude automatically applies the correct conventions when generating code?
A) Create rule files in `.claude/rules/` with YAML frontmatter specifying glob patterns to conditionally apply conventions based on file paths
B) Consolidate all conventions in the root `CLAUDE.md` file under headers for each area, relying on Claude to infer which section applies
C) Create skills in `.claude/skills/` for each code type that include the relevant conventions in their `SKILL.md` files
D) Place a separate `CLAUDE.md` file in each subdirectory containing that area's specific conventions

**Q88.** (Official Sample Question) After running the system on the topic "impact of AI on creative industries," you observe that each subagent completes successfully: the web search agent finds relevant articles, the document analysis agent summarizes papers correctly, and the synthesis agent produces coherent output. However, the final reports cover only visual arts, completely missing music, writing, and film production. When you examine the coordinator's logs, you see it decomposed the topic into three subtasks: "AI in digital art creation," "AI in graphic design," and "AI in photography." What is the most likely root cause?
A) The synthesis agent lacks instructions for identifying coverage gaps in the findings it receives from other agents.
B) The coordinator agent's task decomposition is too narrow, resulting in subagent assignments that don't cover all relevant domains of the topic.
C) The web search agent's queries are not comprehensive enough and need to be expanded to cover more creative industry sectors.
D) The document analysis agent is filtering out sources related to non-visual creative industries due to overly restrictive relevance criteria.

**Q89.** (Official Sample Question) The web search subagent times out while researching a complex topic. You need to design how this failure information flows back to the coordinator agent. Which error propagation approach best enables intelligent recovery?
A) Return structured error context to the coordinator including the failure type, the attempted query, any partial results, and potential alternative approaches.
B) Implement automatic retry logic with exponential backoff within the subagent, returning a generic "search unavailable" status only after all retries are exhausted.
C) Catch the timeout within the subagent and return an empty result set marked as successful.
D) Propagate the timeout exception directly to a top-level handler that terminates the entire research workflow.

**Q90.** (Official Sample Question) During testing, you observe that the synthesis agent frequently needs to verify specific claims while combining findings. Currently, when verification is needed, the synthesis agent returns control to the coordinator, which invokes the web search agent, then re-invokes synthesis with results. This adds 2-3 round trips per task and increases latency by 40%. Your evaluation shows that 85% of these verifications are simple fact-checks (dates, names, statistics) while 15% require deeper investigation. What's the most effective approach to reduce overhead while maintaining system reliability?
A) Give the synthesis agent a scoped `verify_fact` tool for simple lookups, while complex verifications continue delegating to the web search agent through the coordinator.
B) Have the synthesis agent accumulate all verification needs and return them as a batch to the coordinator at the end of its pass, which then sends them all to the web search agent at once.
C) Give the synthesis agent access to all web search tools so it can handle any verification need directly without round-trips through the coordinator.
D) Have the web search agent proactively cache extra context around each source during initial research, anticipating what the synthesis agent might need to verify.

**Q91.** (Official Sample Question) Your pipeline script runs claude "Analyze this pull request for security issues" but the job hangs indefinitely. Logs indicate Claude Code is waiting for interactive input. What's the correct approach to run Claude Code in an automated pipeline?
A) Add the `-p` flag: `claude -p "Analyze this pull request for security issues"`
B) Set the environment variable `CLAUDE_HEADLESS=true` before running the command
C) Redirect stdin from `/dev/null`: `claude "Analyze this pull request for security issues" < /dev/null`
D) Add the `--batch` flag: `claude --batch "Analyze this pull request for security issues"`

**Q92.** (Official Sample Question) Your team wants to reduce API costs for automated analysis. Currently, real-time Claude calls power two workflows: (1) a blocking pre-merge check that must complete before developers can merge, and (2) a technical debt report generated overnight for review the next morning. Your manager proposes switching both to the Message Batches API for its 50% cost savings. How should you evaluate this proposal?
A) Use batch processing for the technical debt reports only; keep real-time calls for pre-merge checks.
B) Switch both workflows to batch processing with status polling to check for completion.
C) Keep real-time calls for both workflows to avoid batch result ordering issues.
D) Switch both to batch processing with a timeout fallback to real-time if batches take too long.

**Q93.** (Official Sample Question) A pull request modifies 14 files across the stock tracking module. Your single-pass review analyzing all files together produces inconsistent results: detailed feedback for some files but superficial comments for others, obvious bugs missed, and contradictory feedback—flagging a pattern as problematic in one file while approving identical code elsewhere in the same PR. How should you restructure the review?
A) Split into focused passes: analyze each file individually for local issues, then run a separate integration-focused pass examining cross-file data flow.
B) Require developers to split large PRs into smaller submissions of 3-4 files before the automated review runs.
C) Switch to a higher-tier model with a larger context window to give all 14 files adequate attention in one pass.
D) Run three independent review passes on the full PR and only flag issues that appear in at least two of the three runs.

**Q94.** An enterprise agent designed using the Claude Agent SDK must integrate with heterogeneous backend databases. One backend returns Unix timestamps (as integers), another returns ISO 8601 string datetimes, and a legacy mainframe returns custom Julian date objects. Passing these un-normalized raw tool outputs to Claude causes reasoning degradation and incorrect multi-step calculations. What is the most architecturally robust way to handle this data normalization?
A) Use few-shot prompt instructions telling Claude to perform the conversions manually within its thinking block.
B) Implement a `PostToolUse` Agent SDK hook to programmatically normalize heterogeneous database outputs to a unified ISO 8601 format before the results are appended to the conversation context.
C) Set `temperature=0.0` to force deterministic parsing in the model's outputs.
D) Define a separate coordinator agent whose sole function is to run conversion prompts on every tool output.

**Q95.** A debugging agent is exploring how to refactor a slow SQL database query. It has loaded a detailed codebase map into its context. The agent wants to test two divergent, conflicting architectural paths—one adding a multi-column composite index, and another restructuring the query logic as a Common Table Expression (CTE)—without the verbose exploration of one path polluting or corrupting the context baseline of the other. Which feature of the Claude Agent SDK is designed to support this scenario?
A) `--resume` named session command
B) `fork_session` to create independent, parallel exploration branches from a shared baseline
C) `allowedTools` filtering in the system prompt
D) `/compact` conversation compression command

**Q96.** A researcher agent is compiling a multi-source market report. Two highly credible research sources provide contradictory statistical percentages for the market share of a key competitor (Source A claims 45%, while Source B claims 32%). How should the synthesis agent handle this contradiction to preserve information provenance and represent the inherent uncertainty?
A) Arbitrarily select the statistic with the more recent publication date and suppress the other.
B) Calculate the mathematical average of the two numbers (38.5%) and present it as the single unified statistic.
C) Document both statistics in the report, explicitly annotating each claim with its respective source attribution, publication date, and original context.
D) Reject both sources as untrustworthy and output a warning block indicating insufficient data.

---

# PART 2: ANSWER KEY & EXPLANATIONS

**Q1. B** — `anthropic-version` is required on every direct API request. `anthropic-beta` is only needed for opting into specific beta features.

**Q2. A** — Rotate/revoke immediately in the Console. Anything else leaves the exposed key valid and usable by anyone who saw the commit history.

**Q3. B** — 401 is an authentication error: missing/invalid/expired key. Token or model errors return different codes (400/404-style validation errors).

**Q4. D** — `model`, `max_tokens`, and `messages` are required. `temperature` is optional and defaults if omitted.

**Q5. B** — The API is stateless between calls; the client is responsible for resending the full message history each time. There's no server-side session memory in the standard Messages API.

**Q6. B** — Roles must alternate between `user` and `assistant`; consecutive same-role messages are invalid in most cases.

**Q7. B** — Prefilling the assistant turn lets you seed the start of Claude's response, and it continues from there.

**Q8. A** — A single message's content array can mix text, image, and document blocks.

**Q9. B** — `stop_sequences` halts generation the moment one of the specified strings would be produced.

**Q10. B** — System prompts use a dedicated top-level `system` parameter, separate from the `messages` array.

**Q11. B** — Low temperature (near 0) minimizes variance — appropriate for consistent, policy-driven answers.

**Q12. B** — Streaming delivers partial output incrementally rather than waiting for the full response to complete.

**Q13. B** — `content_block_stop` marks the end of an individual content block; `message_stop` marks the end of the whole message.

**Q14. B** — Structured outputs constrain generation itself (not a post-hoc rewrite), guaranteeing schema-valid output.

**Q15. C** — Citations and structured outputs are explicitly incompatible in the same request — combining them returns a 400 error, since citations need interleaved citation blocks that strict JSON schemas don't accommodate.

**Q16. B** — Eval datasets exist to measure real-world reliability before the prompt affects users, not to reduce cost or fine-tune anything.

**Q17. B** — "LLM-as-judge" — a second Claude call grading output against a rubric — is a standard automated-grading pattern for free-text responses.

**Q18. B** — Small, easy sample sets hide edge-case and adversarial failures that show up in real production traffic.

**Q19. B** — Using Claude to generate diverse synthetic variations, then human-spot-checking, is a practical way to scale a small seed set.

**Q20. A** — A mismatch between what the eval set represents and real usage is the most common cause of this gap.

**Q21. B** — XML tags create clear structural boundaries, reducing ambiguity about what's instruction vs. content vs. example.

**Q22. B** — Multishot = providing multiple example input/output pairs in the prompt itself to demonstrate the desired pattern.

**Q23. A** — System-prompt role assignment shapes tone, framing, and focus — it has no bearing on API permissions or tool access.

**Q24. B** — Vague instructions are the classic cause of inconsistent output; specificity is the fix, not sampling parameters or model size.

**Q25. B** — Chain-of-thought reasoning primarily helps with complex, multi-step reasoning tasks.

**Q26. B** — Chaining lets you validate/checkpoint between steps and gives each sub-prompt focused, undiluted attention — it doesn't inherently reduce cost or calls.

**Q27. A** — Tool calls are a model decision based on the request and the tool's description — not automatic or forced by default.

**Q28. B** — Client tools run in your application's code; server tools (web search, code execution, etc.) run on Anthropic's infrastructure.

**Q29. B** — Your application is responsible for executing every `tool_use` block returned and sending back all corresponding results.

**Q30. B** — The core benefit of the Batch API is the 50% cost discount for asynchronous, non-latency-sensitive workloads.

**Q31. C** — Batch data is retained for up to 29 days after creation.

**Q32. B** — The web search tool is Anthropic's built-in server tool for live, current web information — no custom infra needed.

**Q33. B** — Errors from the web search tool still come back as a 200 response, with the error detail nested in the tool result content block.

**Q34. A** — `strict: true` guarantees the tool call's arguments conform exactly to the declared schema via grammar-constrained sampling.

**Q35. B** — Retrieval systems rank and compare chunks; overly large chunks blur relevance signals and hurt precision.

**Q36. B** — Embeddings are vector representations positioning semantically similar text closer together in vector space.

**Q37. B** — BM25 is a classic lexical/keyword ranking algorithm, commonly paired with embeddings in hybrid search.

**Q38. B** — Hybrid search combines semantic recall (concepts) with lexical precision (exact terms), improving overall retrieval quality.

**Q39. B** — Contextual retrieval solves the "chunk loses surrounding context" problem by prepending explanatory context before embedding, improving retrieval accuracy on ambiguous or context-dependent chunks.

**Q40. A** — The `search_result` content block type is purpose-built to bring natural, automatic citation quality to custom RAG pipelines.

**Q41. B** — Irrelevant retrieved context is a classic cause of confidently-wrong, ungrounded answers ("hallucination via bad context").

**Q42. B** — Retrieval logic lives in your own application/infrastructure; Claude receives the retrieved content as input (the exception being the hosted web search server tool, which runs retrieval on Anthropic's side).

**Q43. B** — Extended thinking is intended for complex, multi-step reasoning tasks like math, coding, and analysis — not simple lookups.

**Q44. B** — Thinking blocks can't be marked with `cache_control` directly but are cached automatically alongside surrounding content when passed back during tool use.

**Q45. B** — Toggling thinking on/off changes the message structure and invalidates previously cached prompt prefixes tied to messages content.

**Q46. B** — Images are passed as native content blocks (base64 or URL) directly to Claude's multimodal capability — no separate captioning step.

**Q47. B** — Since image-based citations aren't supported yet, a scanned PDF with no extractable text layer has nothing to chunk into citable sentences.

**Q48. B** — `cited_text` is free from an output-token standpoint, and also doesn't re-count as input tokens on later turns — a real efficiency win over manually prompting for quotes.

**Q49. A** — Citations + structured outputs together return a 400 error — they're explicitly incompatible.

**Q50. A** — Base64, plain text, or a URL/Files-API reference are the three supported ways to provide a document for citations.

**Q51. B** — At least one `cache_control` breakpoint must be set on cacheable content to enable caching for that request.

**Q52. B** — Cache writes run about 25% above base input pricing; cache hits run about 10% of base input pricing — the source of the large cost savings.

**Q53. B** — Cacheable, stable content belongs at the start of the prompt, with variable content (timestamps, per-request specifics) after it.

**Q54. B** — Changing `tool_choice`, or adding/removing images anywhere in the prompt, are documented cache-invalidating changes.

**Q55. B** — Agentic loops repeatedly reuse a large, unchanged prefix (system prompt + tool defs + history); caching avoids reprocessing that prefix on every iteration.

**Q56. A** — Since batches can run past 5 minutes, using the 1-hour TTL improves the odds of a cache hit surviving until the next related request.

**Q57. B** — MCP's stated purpose is replacing fragmented one-off integrations with a single open standard for connecting AI to tools/data.

**Q58. A** — Server and client are the two ends of the same connection — servers expose capabilities, clients (like an AI app) consume them. Either side can be hosted anywhere.

**Q59. B** — The built-in `mcp_servers` connector parameter supports remote, URL-accessible servers over SSE or Streamable HTTP — not local stdio processes directly.

**Q60. B** — Of the full MCP spec (tools, resources, prompts), the API's built-in connector currently supports tool calls only; resources/prompts need a full MCP client/SDK setup.

**Q61. B** — You obtain the OAuth access token yourself beforehand and pass it via `authorization_token` — the API doesn't run the OAuth flow for you.

**Q62. B** — `tool_configuration`/`allowed_tools` lets you allowlist which specific tools from a connected server Claude may use.

**Q63. B** — Every connected server's tool definitions consume context window space; this adds up fast with many servers/tools.

**Q64. B** — Deferred loading (tool search) keeps only tool names in context upfront, expanding full definitions only when Claude actually needs them.

**Q65. B** — Claude Code is an agentic coding tool operating directly in a developer's real project/environment, including via CLI.

**Q66. A** — Claude Code connects to external systems (issue trackers, CI, databases) through MCP.

**Q67. B** — Computer use is architected so screenshots/actions are captured and stored in your own environment; Anthropic processes them in real time as part of the API call, not as permanent storage on Anthropic's side.

**Q68. B** — The agent loop is the application-side cycle: send action → get result → return result to Claude → repeat.

**Q69. B** — Computer use is a client-side tool — your application executes the actual mouse/keyboard/screenshot operations.

**Q70. B** — Combining tools gives the agent multiple complementary interaction surfaces (GUI + shell + file editing) for a single broader task.

**Q71. B** — Routing starts with a classification step that sends input down the most appropriate specialized path.

**Q72. A** — Parallelization runs independent subtasks concurrently, then aggregates — distinct from strictly sequential prompting.

**Q73. B** — Validating between chain links catches problems before they compound into later steps.

**Q74. B** — Orchestrator-workers architectures shine when subtasks can't be fully predicted upfront and need dynamic delegation.

**Q75. A** — Cascading/compounding errors are the classic multi-agent failure mode when outputs pass downstream unchecked.

**Q76. B** — Start simple; add multi-agent orchestration only when a single agent genuinely can't cover the task's scope — over-engineering with unnecessary orchestration is a common real-world mistake.

**Q77. B** — Claude's API does not accept `system=None`. Passing `None` causes a validation crash; system prompts must be conditionally added or passed only when they contain valid string parameters.

**Q78. C** — For deterministic extraction tasks (like structured credit-report JSON), `temperature=0.0` ensures the model consistently selects the highest-probability token, guaranteeing repeatability and minimizing variance.

**Q79. B** — Front-end environment variables (such as React `REACT_APP_` variables) are bundled in plain text inside the client deployment files. Initialization must occur on a secure backend server to prevent exposing API credentials.

**Q80. C** — The actual generated text payloads are continuously emitted inside the `ContentBlockDelta` stream events.

**Q81. B** — The Claude API is entirely stateless. To enable multi-turn continuity, the application's middleware must manage conversation history as an alternating user/assistant message list and resend the complete history with every API call.

**Q82. A** — When a specific tool sequence is required for critical business logic (like verifying customer identity before processing refunds), programmatic enforcement provides deterministic guarantees that prompt-based approaches cannot. Options B and C rely on probabilistic LLM compliance, which is insufficient when errors have financial consequences. Option D addresses tool availability rather than tool ordering, which is not the actual problem.

**Q83. B** — Tool descriptions are the primary mechanism LLMs use for tool selection. When descriptions are minimal, models lack the context to differentiate between similar tools. Option B directly addresses this root cause with a low-effort, high-leverage fix. Few-shot examples (A) add token overhead without fixing the underlying issue. A routing layer (C) is over-engineered and bypasses the LLM's natural language understanding. Consolidating tools (D) is a valid architectural choice but requires more effort than a "first step" warrants when the immediate problem is inadequate descriptions.

**Q84. A** — Adding explicit escalation criteria with few-shot examples directly addresses the root cause: unclear decision boundaries. This is the proportionate first response before adding infrastructure. Option B fails because LLM self-reported confidence is poorly calibrated—the agent is already incorrectly confident on hard cases. Option C is over-engineered, requiring labeled data and ML infrastructure when prompt optimization hasn't been tried. Option D solves a different problem entirely; sentiment doesn't correlate with case complexity, which is the actual issue.

**Q85. A** — Project-scoped custom slash commands should be stored in the `.claude/commands/` directory within the repository. These commands are version-controlled and automatically available to all developers when they clone or pull the repo. Option B (`~/.claude/commands/`) is for personal commands that aren't shared via version control. Option C (`CLAUDE.md`) is for project instructions and context, not command definitions. Option D describes a configuration mechanism that doesn't exist in Claude Code.

**Q86. A** — Plan mode is designed for complex tasks involving large-scale changes, multiple valid approaches, and architectural decisions—exactly what monolith-to-microservices restructuring requires. It enables safe codebase exploration and design before committing to changes. Option B risks costly rework when dependencies are discovered late. Option C assumes you already know the right structure without exploring the code. Option D ignores that the complexity is already stated in the requirements, not something that might emerge later.

**Q87. A** — Option A is correct because `.claude/rules/` with glob patterns (e.g., `**/*.test.tsx`) allows conventions to be automatically applied based on file paths regardless of directory location, essential for test files spread throughout the codebase. Option B relies on inference rather than explicit matching, making it unreliable. Option C requires manual skill invocation or relies on Claude choosing to load them, contradicting the need for deterministic "automatic" application based on file paths. Option D can't easily handle files spread across many directories since `CLAUDE.md` files are directory-bound.

**Q88. B** — The coordinator's logs reveal the root cause directly: it decomposed "creative industries" into only visual arts subtasks (digital art, graphic design, photography), completely omitting music, writing, and film. The subagents executed their assigned tasks correctly—the problem is what they were assigned. Options A, C, and D incorrectly blame downstream agents that are working correctly within their assigned scope.

**Q89. A** — Structured error context gives the coordinator the information it needs to make intelligent recovery decisions—whether to retry with a modified query, try an alternative approach, or proceed with partial results. Option B's generic status hides valuable context from the coordinator, preventing informed decisions. Option C suppresses the error by marking failure as success, which prevents any recovery and risks incomplete research outputs. Option D terminates the entire workflow unnecessarily when recovery strategies could succeed.

**Q90. A** — Option A applies the principle of least privilege by giving the synthesis agent only what it needs for the 85% common case (simple fact verification) while preserving the existing coordination pattern for complex cases. Option B's batching approach creates blocking dependencies since synthesis steps may depend on earlier verified facts. Option C over-provisions the synthesis agent, violating separation of concerns. Option D relies on speculative caching that cannot reliably predict what the synthesis agent will need to verify.

**Q91. A** — The `-p` (or `--print`) flag is the documented way to run Claude Code in non-interactive mode. It processes the prompt, outputs the result to stdout, and exits without waiting for user input—exactly what CI/CD pipelines require. The other options reference non-existent features (`CLAUDE_HEADLESS` environment variable, `--batch` flag) or use Unix workarounds that don't properly address Claude Code's command syntax.

**Q92. A** — The Message Batches API offers 50% cost savings but has processing times up to 24 hours with no guaranteed latency SLA. This makes it unsuitable for blocking pre-merge checks where developers wait for results, but ideal for overnight batch jobs like technical debt reports. Option B is wrong because relying on "often faster" completion isn't acceptable for blocking workflows. Option C reflects a misconception—batch results can be correlated using `custom_id` fields. Option D adds unnecessary complexity when the simpler solution is matching each API to its appropriate use case.

**Q93. A** — Splitting reviews into focused passes directly addresses the root cause: attention dilution when processing many files at once. File-by-file analysis ensures consistent depth, while a separate integration pass catches cross-file issues. Option B shifts burden to developers without improving the system. Option C misunderstands that larger context windows don't solve attention quality issues. Option D would actually suppress detection of real bugs by requiring consensus on issues that may only be caught intermittently.

**Q94. B** — A `PostToolUse` SDK hook operates programmatically to normalize heterogeneous data styles into a consistent structure prior to being processed by the agent. This reduces cognitive load on the LLM and prevents downstream logic failures. Options A and D rely on expensive and error-prone probabilistic prompt conversions.

**Q95. B** — `fork_session` is designed to create parallel, isolated exploration branches from a single baseline. This prevents divergent, verbose discovery traces from filling and degrading the shared session context window.

**Q96. C** — Preserving information provenance and handling conflicting statistics requires capturing both data points along with full claim-source mapping, dates, and qualifiers, rather than arbitrarily picking one or removing the conflict.

---

## Scoring guide

- **82+/96 (~85%):** Ready to schedule the real exam.
- **55–64:** Solid foundation — revisit whichever modules had 2+ misses before scheduling.
- **Below 55:** Spend more time in the actual Anthropic Academy courses for your weakest 2–3 modules, then retake this bank fresh in a week.

Log your results and weak modules in the study plan doc's practice log table.
