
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

**Q64.** What is a reasonable mitigation for the context-bloat problem in Q63?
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

---

## Scoring guide

- **65+/76 (~85%):** Ready to schedule the real exam.
- **55–64:** Solid foundation — revisit whichever modules had 2+ misses before scheduling.
- **Below 55:** Spend more time in the actual Anthropic Academy courses for your weakest 2–3 modules, then retake this bank fresh in a week.

Log your results and weak modules in the study plan doc's practice log table.
