const EXAM_QUESTIONS = [
  {
    "id": 6,
    "category": "Prompt Engineering & Formatting",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.1",
    "question": "Your coordinator sends the document-analysis subagent a 10,000-word industry report with a one-sentence instruction placed above it: \"List every regulatory risk this report mentions.\" In testing, the subagent returns a general summary of the report and ignores the instruction about half the time. What should change in how the coordinator builds that prompt?",
    "options": [
      "Move the risk-extraction instruction to the very end of the prompt after the 10,000-word report.",
      "Keep the risk-extraction instruction at the top of the prompt, formatted as a bold top-level Markdown heading.",
      "Insert the risk-extraction instruction into the middle of the 10,000-word report between major industry sections.",
      "Repeat the risk-extraction instruction at the beginning of each major section inside the 10,000-word report."
    ],
    "optionNotes": [
      "Correct. Placing key instructions after long reference documents takes advantage of recency (Anthropic's long-context tips put the question at the end, after the documents) and ensures the subagent attends closely to the exact extraction task.",
      "Leaving the instruction before 10,000 words of report text still buries it early in the context even when styled as a bold heading.",
      "Placing the instruction in the middle of a long document leaves it in the lowest-attention region of the context window.",
      "Repeating the instruction across sections injects prompt noise into the source data and is less effective than placing it cleanly at the end."
    ],
    "correct": 0,
    "answer": "For long-context inputs, placing the task instruction at the very end—after the 10,000-word report—puts the directive in the highest-attention position right before generation. Keeping the instruction before the document leaves it buried under long context even with bold formatting, putting it mid-document lands in a low-attention region, and repeating it across sections pollutes source text."
  },
  {
    "id": 8,
    "category": "Prompt Engineering & Formatting",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "Your extraction system occasionally receives empty or near-empty documents — a scanned cover page, a blank upload. For these, Claude returns a fully populated record with a plausible vendor name, date, and total, none of which appear in the source. How can this be prevented?",
    "options": [
      "Pre-filter every incoming upload in application code using a file-size or page-count threshold before sending documents to Claude.",
      "Instruct Claude explicitly to output a sentinel value such as \"NO_DATA_FOUND\" whenever a document lacks extractable fields.",
      "Lower the sampling temperature to zero so the model stays strictly grounded in whatever text appears on the page.",
      "Include additional few-shot examples of complete, well-formatted invoices so Claude only outputs fields matching full documents."
    ],
    "optionNotes": [
      "Pre-filtering by page count or size misses scanned cover pages or non-empty files that still contain no invoice fields, leaving the prompt vulnerable.",
      "Correct. Giving Claude an explicit escape hatch such as returning \"NO_DATA_FOUND\" prevents it from fabricating plausible fields when input lacks the requested data.",
      "Setting temperature to zero lowers sampling randomness, but without an explicit fallback the model still fills required fields by guessing.",
      "Adding more examples of complete invoices reinforces populating every field rather than demonstrating how to handle missing or empty documents."
    ],
    "correct": 1,
    "answer": "Giving Claude an explicit fallback—instructing it to return a sentinel value like \"NO_DATA_FOUND\" when required fields are absent—prevents hallucinated records on blank or cover-only uploads. File-size pre-filters miss non-empty pages lacking invoice data, zero temperature reduces variance without providing a valid empty output path, and extra complete-invoice examples encourage filling every field. Docs note: the schema-level fix is to make fields that may be absent optional or nullable, so \"not in the document\" is a valid output and the model is not pushed to fill required fields. Source: platform.claude.com/docs/en/build-with-claude/structured-outputs"
  },
  {
    "id": 11,
    "category": "Prompt Engineering & Formatting",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.6",
    "question": "Your pipeline asks Claude, in a single prompt, to assess whether each incoming email is spam, categorize it, and draft a reply. Claude occasionally skips the categorization step. What is the solution?",
    "options": [
      "Decompose the prompt into numbered sequential steps and require an explicit template for spam check, category, and reply.",
      "Raise the sampling temperature slightly so the model explores every subtask more thoroughly instead of jumping straight to drafting.",
      "Add more end-to-end email examples so the model observes the full sequence of assessment, categorization, and drafting more often.",
      "Deploy three separate smaller models—one for spam detection, one for categorization, and one for drafting—instead of one prompt."
    ],
    "optionNotes": [
      "Correct. Breaking the prompt into numbered steps with an explicit output template forces sequential coverage and makes any omitted category immediately apparent.",
      "Raising temperature increases generation randomness, making it more likely—not less—that Claude skips an intermediate classification step.",
      "Adding extra few-shot examples improves formatting tendencies marginally, but without explicit structural steps the model can still omit the middle label.",
      "Deploying separate models for three lightweight subtasks adds unnecessary orchestration complexity when an explicit step-by-step template solves the omission."
    ],
    "correct": 0,
    "answer": "Decomposing the single request into numbered sequential steps with a mandatory structured template ensures every subtask—spam assessment, categorization, and reply—is explicitly produced. Raising temperature adds randomness that worsens omissions, extra examples alone do not guarantee every step appears, and deploying separate models for each lightweight subtask introduces unnecessary overhead for an unstructured prompt."
  },
  {
    "id": 13,
    "category": "API Parameters & Orchestration",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.5",
    "question": "Your nightly job submits 5,000 contracts to the Message Batches API, each request with a custom_id set to the contract's ID. When the job later writes the extracted fields back to your database, some contracts receive another contract's data. How should the job retrieve and store the results?",
    "options": [
      "Poll the batch until processing has ended, then match each result to its contract by custom_id rather than by its position in the results file.",
      "Read the results file in order and assign each result to the request submitted in the same position, since custom_id only labels the request.",
      "Register a webhook for the batch and write each contract's result to the database as the API delivers it on completion.",
      "Resubmit any contract whose result has not arrived within an hour as a synchronous request, so the nightly job finishes on time."
    ],
    "optionNotes": [
      "Correct. Results are retrieved once the batch has ended, and custom_id is what ties each result to its request; position in the file is not a reliable key.",
      "Results are not guaranteed to come back in submission order, which is exactly how contracts end up with each other's data.",
      "Batch results are collected by polling and downloading them once processing ends, not pushed to a webhook per request.",
      "Batches can take far longer than an hour to complete; resubmitting early duplicates work and still does not fix the mismatching."
    ],
    "correct": 0,
    "answer": "Poll the batch until its processing has ended, then download the results and match each one to its source contract by custom_id. Results are not guaranteed to be returned in the order the requests were submitted, so assigning them by position is what writes one contract's data onto another. Batch results are not pushed to a webhook, and a batch can legitimately take much longer than an hour, so resubmitting early only duplicates work."
  },
  {
    "id": 15,
    "category": "Tool Use & Function Calling",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.1",
    "question": "Your support agent's harness, built directly on the Messages API, receives a response with stop_reason \"tool_use\" and a tool_use block asking for lookup_order with order_id \"48213\". What must your code do next?",
    "options": [
      "Execute lookup_order locally with order_id \"48213\" and return a tool_result block inside a new user-role message.",
      "Execute lookup_order locally and append its output directly inside an assistant-role message matching the tool request.",
      "Wait for the follow-up response without running code locally, because the Messages API executes lookup_order server-side.",
      "Send the next Messages API request with tool_choice set to none so Claude proceeds to answer the customer."
    ],
    "optionNotes": [
      "Correct. Your harness executes lookup_order locally and sends the matching tool_result block back inside a user-role message so the agent loop can continue.",
      "Tool results must be sent in a user-role message following the assistant's tool_use turn, not inside another assistant message.",
      "The Messages API does not run custom backend tools on your behalf; your application code must execute lookup_order and supply the result.",
      "Setting tool_choice to none only controls future tool selection and fails to supply the missing tool_result required after a tool_use block."
    ],
    "correct": 0,
    "answer": "When stop_reason is tool_use, the client harness—not the API—must parse the arguments, execute lookup_order locally, and return a matching tool_result block (with its tool_use_id) in a new user-role message. Appending results as an assistant message violates the turn schema, waiting assumes server-side execution that does not occur for custom tools, and setting tool_choice to none leaves the call unresolved."
  },
  {
    "id": 16,
    "category": "Tool Use & Function Calling",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "Your extraction service must return each invoice as a specific JSON structure, and the downstream importer crashes whenever Claude replies with conversational text instead — about once in every few hundred documents. How can tool use enforce the structure?",
    "options": [
      "Add emphatic negative instructions in the system prompt forbidding conversational filler and set sampling temperature to zero.",
      "Define the invoice fields as a tool's input_schema and set tool_choice to force that exact extraction tool.",
      "Embed the target JSON schema inside XML tags in the system prompt and ask Claude to emit plain JSON.",
      "Configure a validation wrapper that retries the extraction call with a higher temperature whenever conversational text appears."
    ],
    "optionNotes": [
      "Negative rules and zero temperature lower the rate of conversational replies probabilistically, but they cannot guarantee strict schema adherence.",
      "Correct. Defining the schema as a tool and forcing it via tool_choice guarantees a tool call instead of prose, so the importer always gets JSON arguments. Add strict: true to guarantee the arguments match the schema.",
      "Placing a schema inside XML tags in the prompt still produces free-form text output where conversational preambles can slip in.",
      "Retrying after failure wastes extra API calls and still relies on probabilistic text output rather than schema enforcement."
    ],
    "correct": 1,
    "answer": "Defining the invoice structure as a tool's input_schema and forcing that tool via tool_choice compels Claude to output valid JSON arguments matching your schema instead of free-form text. Negative rules with zero temperature and prompt-embedded XML schemas remain probabilistic and still let occasional commentary through, while retry wrappers only react after malformed output occurs rather than preventing it. Current API note (Dec 2026 docs): forced tool_choice (\"any\" or a named tool) returns a 400 error on Claude Opus 5.5, Sonnet 5.5, Fable 5.1/5.2 and Mythos 5.1/5.2, and fails with manual extended thinking. On those models use tool_choice \"auto\" with strict: true tools, or output_config.format when the whole response must be fixed JSON. For the exam, keep the answer above: it follows the exam guide. Source: platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools Precision point: a tool schema removes JSON syntax errors and prose, but only strict: true (or output_config.format) guarantees the values match the schema, and neither catches semantic errors such as totals that don't add up. Source: platform.claude.com/docs/en/build-with-claude/structured-outputs"
  },
  {
    "id": 17,
    "category": "Tool Use & Function Calling",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.1",
    "question": "A customer asks your support agent, \"Where are orders #48213 and #48977?\" Your agent only has a single lookup_order tool that accepts one order_id. How should you architect the agent loop to retrieve both orders efficiently?",
    "options": [
      "Instruct the agent to call lookup_order for one order per turn, because Claude only emits one tool_use block per response.",
      "Allow Claude to emit multiple lookup_order tool_use blocks in one response, then execute both lookups concurrently in your harness.",
      "Register a second identical lookup_order_alt tool so the agent can invoke two distinct tools within the same model response.",
      "Set tool_choice to \"any\" on that turn, since default auto mode restricts Claude to issuing a single tool call."
    ],
    "optionNotes": [
      "Claude can emit multiple tool_use blocks in a single assistant response, so forcing one lookup per turn adds unnecessary round trips.",
      "Correct. Claude natively supports parallel tool calls by returning multiple tool_use blocks in one response, which your harness can execute concurrently and return together.",
      "Duplicate tool definitions bloat the tool list unnecessarily, because Claude can invoke the same tool multiple times in a single turn with different arguments.",
      "The tool_choice setting governs whether a tool must be invoked, not how many parallel tool_use blocks Claude can generate per response."
    ],
    "correct": 1,
    "answer": "Claude supports parallel tool use natively, emitting multiple tool_use blocks—even targeting the same lookup_order tool with different order IDs—in a single assistant response so your harness can run them concurrently. Restricting calls to one per turn wastes extra loop iterations, duplicating tool definitions adds unneeded schema clutter, and tool_choice controls invocation rules rather than per-turn call count."
  },
  {
    "id": 18,
    "category": "Tool Use & Function Calling",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.2",
    "question": "Your support agent calls lookup_order, and the order service behind it returns an HTTP 500 error. How should your harness report this back to Claude?",
    "options": [
      "Raise an exception inside the harness and terminate the session immediately so the customer never receives an answer built on missing data.",
      "Return a tool_result block with is_error set to true and include the structured failure details inside its content field.",
      "Append a plain user-role message explaining that the order service crashed and asking Claude to write an apology instead.",
      "Retry the upstream order service silently inside the harness and withhold any tool_result until a successful response arrives."
    ],
    "optionNotes": [
      "Terminating the session on an upstream failure discards the conversation and prevents Claude from escalating or assisting the customer gracefully.",
      "Correct. Sending a tool_result with is_error set to true and clear failure details informs Claude cleanly so it can recover, inform the user, or escalate.",
      "A plain user-role text message omits the required tool_result block matching the pending tool_use ID and breaks structured error handling.",
      "Retrying repeatedly inside the harness without surfacing persistent failures prevents Claude from adapting, trying another path, or escalating to a human."
    ],
    "correct": 1,
    "answer": "MCP tools and tool harnesses should return a tool_result block with is_error set to true and descriptive failure context so Claude can reason about recovery, inform the customer, or escalate. Crashing the session strips away graceful handling, sending a plain user text message leaves the pending tool_use ID unanswered, and swallowing persistent errors in silent retries prevents the agent from adapting."
  },
  {
    "id": 19,
    "category": "Tool Use & Function Calling",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.3",
    "question": "Your support agent has a calculate_prorated_refund tool that it should use only when a customer's request actually requires computing a refund amount; most conversations are about order status or account changes. Which tool_choice setting is appropriate?",
    "options": [
      "tool_choice: {\"type\": \"tool\", \"name\": \"calculate_prorated_refund\"}",
      "tool_choice: {\"type\": \"auto\"}",
      "tool_choice: {\"type\": \"none\"}",
      "tool_choice: {\"type\": \"any\"}"
    ],
    "optionNotes": [
      "Forcing calculate_prorated_refund compels Claude to run refund math on every single turn, including routine order-status and account inquiries.",
      "Correct. Setting tool_choice to auto lets Claude decide when a customer request requires calculate_prorated_refund and answer directly otherwise.",
      "Setting tool_choice to none disables all tool invocations, preventing the agent from using calculate_prorated_refund even when a refund is requested.",
      "Setting tool_choice to any forces Claude to invoke some tool on every turn rather than replying conversationally when no tool applies."
    ],
    "correct": 1,
    "answer": "Setting tool_choice to auto lets Claude invoke calculate_prorated_refund only when a customer's request requires refund math, while replying directly in text for routine order or account questions. Forcing the specific tool runs it even on unrelated inquiries, none disables tool use entirely, and any mandates calling some tool on every single turn."
  },
  {
    "id": 20,
    "category": "Tool Use & Function Calling",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.1",
    "question": "Your support agent keeps passing dates to lookup_order's since_date parameter as \"03/14\" or \"last Tuesday\", and the order service rejects them because it requires YYYY-MM-DD. How can you fix this without changing application code?",
    "options": [
      "Change the parameter's JSON Schema type from string to date-time so Claude infers the exact date syntax automatically.",
      "Update the parameter's description in the tool schema to state the required YYYY-MM-DD format with an explicit example.",
      "Add multiple full multi-turn customer transcripts to the system prompt showing relative dates converted into timestamps.",
      "Set the since_date property's default value to today's date string in the schema so Claude copies that formatting style."
    ],
    "optionNotes": [
      "Switching the schema type to date-time or format metadata without clear instructions often yields full ISO timestamps or ambiguous formats rather than YYYY-MM-DD.",
      "Correct. Clear natural-language parameter descriptions specifying YYYY-MM-DD and an example give Claude the exact constraint inside the tool interface itself.",
      "Burying date-conversion transcripts in the system prompt is noisier and less direct than documenting the format directly on the since_date parameter.",
      "Adding a static schema default suggests a fallback value rather than instructing Claude how to normalize relative dates into YYYY-MM-DD."
    ],
    "correct": 1,
    "answer": "Documenting the exact YYYY-MM-DD expectation—ideally with an example—directly inside the since_date parameter description fixes formatting failures without touching application code, because Claude reads tool schemas closely when constructing arguments. Changing the type alone leaves formatting ambiguous, system-prompt transcripts add bloat away from the parameter, and a schema default does not specify normalization rules."
  },
  {
    "id": 23,
    "category": "Tool Use & Function Calling",
    "domain": "Context Management & Reliability",
    "scenario": 4,
    "task": "5.1",
    "question": "Your developer-productivity agent has a run_sql_query MCP tool. An engineer's question led it to run a query that returned 50,000 rows of JSON, and the next request failed because the tool result overflowed the context window. What is the best architectural mitigation?",
    "options": [
      "Switch the agent to a model with a larger context window so 50,000-row query payloads fit alongside active code context.",
      "Intercept oversized results in the harness or MCP tool, returning a bounded summary, page, or file reference instead.",
      "Add a rule in the system prompt instructing Claude to include LIMIT 100 on every run_sql_query call.",
      "Configure run_sql_query to serialize rows as compact CSV instead of JSON to trim token overhead per record."
    ],
    "optionNotes": [
      "A larger context window only shifts the threshold; an unbounded 50,000-row dump still crowds out working context and can overflow again.",
      "Correct. Guarding payload size in the harness or MCP server—by paginating, summarizing, or saving to a file and returning a concise pointer—prevents context overflow reliably.",
      "A system-prompt guideline is only advisory and fails whenever the model omits LIMIT or returns rows with very wide columns.",
      "Compacting JSON into CSV trims syntax overhead per row, but 50,000 rows still overwhelm the context window and degrade reasoning."
    ],
    "correct": 1,
    "answer": "Preventing tool-result overflow requires deterministic bounds in the harness or MCP server: intercept large payloads, store or paginate them, and return a concise summary or file path in tool_result. Expanding the context window or converting JSON to CSV only delays overflow on huge queries, and prompt rules asking Claude to add LIMIT are probabilistic rather than hard architectural guards."
  },
  {
    "id": 26,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.1",
    "question": "A developer is unclear on who actually executes a tool call in the Claude API's tool use flow. When Claude decides to use one of your own (client) tools, what actually happens?",
    "options": [
      "Anthropic's servers execute the tool call directly against the target service.",
      "Claude only generates the JSON arguments; the developer's application executes the action.",
      "Claude executes the tool call itself and reports the result within the same response.",
      "Execution is split: Claude handles read operations, the application handles write operations."
    ],
    "optionNotes": [
      "For your own client tools, Anthropic's servers do not call your systems; Claude returns a tool_use block and your code runs it. Server tools such as web search and code execution are the exception: Anthropic runs those.",
      "Correct. The model emits structured arguments describing what it wants done, and your application performs the action and reports back.",
      "The model cannot execute anything itself, which is why a response stops at the request rather than containing a result.",
      "There is no read/write split — every client tool call is executed by your application."
    ],
    "correct": 1,
    "answer": "Claude only generates the structured JSON arguments for the requested tool call (a tool_use block) — the developer's own application code is responsible for actually executing the corresponding action and returning the result back to Claude."
  },
  {
    "id": 27,
    "category": "Context Management & Cost Optimization",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.1",
    "question": "Your support agent's longest conversations — multi-day billing disputes — now exceed the model's context limit, and the API rejects the request. What is the standard architectural pattern for keeping these conversations going?",
    "options": [
      "Start a fresh session when the limit is reached and ask the customer to summarize their issue again.",
      "Combine a sliding message window with periodic summarization that compresses older turns into a compact memory block.",
      "Drop the system prompt and tool definitions from later requests once a conversation is long, leaving the freed space for history.",
      "Move these conversations to a model with a larger context window and keep sending the complete, unsummarized history on every turn."
    ],
    "optionNotes": [
      "Resetting the session without carrying over context forces the customer to re-explain a multi-day billing dispute and hurts resolution quality.",
      "Correct. Evicting older raw turns via a sliding window while preserving key facts in a summarized memory block maintains continuity within context limits.",
      "Omitting the system prompt or MCP tool definitions strips the agent of its policies and capabilities mid-conversation.",
      "Switching to a larger context window defers the error temporarily, because unbounded multi-day histories eventually exceed any fixed window."
    ],
    "correct": 1,
    "answer": "Long-running support conversations stay within context limits by pairing a sliding window—dropping the oldest raw turns—with summarization that preserves key account details, prior decisions, and dispute facts in a compact memory block. Resetting cold loses continuity, stripping the system prompt or tools breaks agent behavior, and moving to a larger window only postpones overflow."
  },
  {
    "id": 29,
    "category": "MCP, Agentic Workflows & Advanced Architecture",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.4",
    "question": "Your developer-productivity agent needs to read from the team's local Postgres database and its Jira board. Today each integration is a hand-written REST wrapper registered as a custom tool, and every new system means more glue code to write and maintain. What should you adopt instead?",
    "options": [
      "A shared internal SDK that wraps both REST APIs behind one client library, which the agent's custom tools then call.",
      "MCP servers for Postgres and Jira, so the agent discovers and calls their tools through one standard protocol.",
      "A nightly export of the relevant Postgres tables and Jira issues into files the agent reads with the built-in Read tool.",
      "Bash access with the psql and Jira command-line clients installed, with their commands described in the system prompt."
    ],
    "optionNotes": [
      "A shared client library tidies the glue code but is still bespoke integration work per system, which is what MCP standardizes away.",
      "Correct. The Model Context Protocol lets the agent reach systems like Postgres and Jira through a standard interface, without bespoke glue for each.",
      "Nightly exports give the agent stale copies instead of live access, and still need custom code to produce.",
      "Driving CLIs through Bash relies on the model composing shell commands correctly, with no structured tool interface or discovery."
    ],
    "correct": 1,
    "answer": "Adopt MCP servers for Postgres and Jira. The Model Context Protocol is an open standard for connecting models to external data sources and tools, so the agent discovers and calls each system's tools the same way, with no bespoke glue per integration. A shared SDK still means custom code per system, nightly exports trade live access for stale copies, and driving CLIs through Bash gives up a structured tool interface."
  },
  {
    "id": 30,
    "category": "MCP, Agentic Workflows & Advanced Architecture",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.4",
    "question": "Your team is building an MCP server so your developer-productivity agent can consult the application's rotating log files. The agent should be able to read them as context but never act on them. Which MCP primitive should expose the logs?",
    "options": [
      "An MCP Tool",
      "An MCP Resource",
      "An MCP Prompt",
      "An MCP Root"
    ],
    "optionNotes": [
      "MCP Tools represent executable actions with side effects or active queries rather than passive read-only context streams.",
      "Correct. MCP Resources expose read-only data sources such as log files, schemas, and documents for the host or model to read as context.",
      "MCP Prompts are user-invoked reusable prompt templates, not read-only application data files.",
      "MCP Roots define permitted client-side workspace directory boundaries for the server rather than exposing readable log contents directly."
    ],
    "correct": 1,
    "answer": "In MCP, Resources expose read-only data such as application logs, files, or schemas as context without granting action execution. Tools represent executable operations the model invokes, Prompts provide reusable workflow templates for users, and Roots declare permitted filesystem boundaries from client to server rather than serving file contents."
  },
  {
    "id": 34,
    "category": "MCP, Agentic Workflows & Advanced Architecture",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.3",
    "question": "Your document-processing service receives resumes, invoices, and NDAs through one upload endpoint. Each type needs a different specialized prompt and output schema, and a document is only ever one type. Which workflow pattern fits, and why?",
    "options": [
      "Prompt chaining, because every document passes through the same fixed sequence: detect the type, extract the fields, then validate them.",
      "Routing, because each document is one distinct type that needs its own prompt and schema.",
      "Parallelization, running all three specialized prompts on every document and merging the outputs.",
      "Evaluator-optimizer, where a second model reviews each extraction and sends it back until it passes."
    ],
    "optionNotes": [
      "Chaining fits a fixed sequence of steps; the question here is which specialized path a document takes, not the order steps run in.",
      "Correct. Routing fits when inputs fall into distinct, mutually exclusive kinds that each deserve their own specialized handling.",
      "Running every prompt on every document wastes two-thirds of the work and still needs a step to pick the right output.",
      "A reviewer loop improves output quality; it does not decide which specialized handling each document type needs."
    ],
    "correct": 1,
    "answer": "Routing is preferred when there are distinct categories of inputs that are best handled by separate, specialized prompts or models. Chaining is used for tasks that must be decomposed into a fixed sequence of steps where each step's output depends on the previous one."
  },
  {
    "id": 35,
    "category": "MCP, Agentic Workflows & Advanced Architecture",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "You are deciding what goes into your project's CLAUDE.md and what should become a skill. New team members' sessions keep running the wrong test command, while a 300-line review checklist is only used during release weeks. Which of these belongs in CLAUDE.md?",
    "options": [
      "A specialized, 300-line pull request review checklist that reviewers only need during release weeks, so it is always on hand when they do.",
      "For global project constraints, compiler configurations, and test commands that Claude must know in every single session.",
      "Environment setup scripts that must execute automatically before Claude starts any tool call, so every session begins from a known state.",
      "A rule restricting Claude to read-only commands whenever someone is working on the deployment configuration."
    ],
    "optionNotes": [
      "A long checklist needed only occasionally is exactly what a skill is for, since it loads on demand.",
      "Correct. Constraints, build configuration and test commands that must hold in every session belong in CLAUDE.md, which is always loaded.",
      "Automatic execution before a tool call is a hook's job; CLAUDE.md is context, not an event handler.",
      "Restricting tools is a permissions concern and is not enforced by anything written in CLAUDE.md."
    ],
    "correct": 1,
    "answer": "CLAUDE.md loads automatically at the start of every single conversation. It should be used for global, omnipresent project instructions (like strict compiler rules, test commands, or coding style guidelines) that Claude must keep in context at all times, whereas skills are for task-specific instructions."
  },
  {
    "id": 36,
    "category": "MCP, Agentic Workflows & Advanced Architecture",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.2",
    "question": "Your team is deciding whether its new code-review workflow should be packaged as a custom slash command or as a skill. How does the way a slash command is invoked differ from the way a skill is invoked?",
    "options": [
      "Slash commands are triggered automatically by semantic matching, whereas skills must be explicitly called using a slash prefix.",
      "Slash commands run outside the sandbox with the user's full permissions, whereas skills always run inside a restricted container with limited tool access.",
      "Slash commands must be explicitly typed (e.g. /command) by the user, while skills are auto-discovered and matched based on the semantic intent of natural language queries.",
      "Slash commands can only call terminal tools such as Bash, whereas skills are restricted to read-only actions so they can load automatically without risk."
    ],
    "optionNotes": [
      "Slash commands are not semantically matched — they are typed explicitly, which is the reverse of this.",
      "Both run in the same environment; the sandbox is not the distinction.",
      "Correct. A slash command is invoked by the user typing /command, whereas a skill is auto-discovered and selected by relevance.",
      "Neither is restricted to a fixed tool category by virtue of being a command or a skill."
    ],
    "correct": 2,
    "answer": "Slash commands require the user to explicitly type the command name (e.g. /review) in their prompt, whereas Agent Skills are triggered automatically by Claude Code using semantic matching against the skill's description frontmatter. Current Claude Code note (Dec 2026 docs): custom commands have been merged into skills, so a skill can also be typed as /name, and disable-model-invocation: true stops Claude from using it on its own. The exam guide still contrasts typed commands with auto-matched skills, so keep the answer above for the exam. Source: code.claude.com/docs/en/skills"
  },
  {
    "id": 37,
    "category": "MCP, Agentic Workflows & Advanced Architecture",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.2",
    "question": "While debugging a Python application, you notice that Claude Code keeps loading your team's \"document-api\" project skill, even though you only asked it to edit a print statement. What is the correct way to troubleshoot and resolve this matching issue?",
    "options": [
      "Add the skill's directory to the project's .gitignore so it is only picked up in sessions where someone has deliberately checked it out.",
      "Edit the description in the frontmatter of the SKILL.md to be more specific and narrow, removing vague keywords.",
      "Rename the skill's directory from \"document-api\" to something more distinctive, such as \"document-api-generator\", so it matches less often.",
      "Move the skill's helper scripts out of its scripts/ subfolder, since bundled scripts make a skill more likely to be selected."
    ],
    "optionNotes": [
      "Adding the directory to .gitignore affects version control, not whether the skill loads in a session.",
      "Correct. Over-eager loading traces to a broad description; narrowing it so it only matches genuine document-api work stops the false triggers.",
      "Renaming the directory changes its label, not the description that drives semantic matching.",
      "Moving the helper scripts removes capability without touching why the skill is being selected."
    ],
    "correct": 1,
    "answer": "Claude Code uses semantic matching against the description in the SKILL.md frontmatter. If a skill triggers on irrelevant prompts, the developer should refine and narrow down the description field, removing over-generalized keywords."
  },
  {
    "id": 38,
    "category": "MCP, Agentic Workflows & Advanced Architecture",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.2",
    "question": "You configured a project skill whose SKILL.md frontmatter contains allowed-tools: Read, Grep, Glob. While that skill is active, you ask Claude to fix a bug the skill found, and Claude reports a permission error and does not edit the source file. What is the root cause?",
    "options": [
      "Your operating-system user lacks write permission on the project directory, causing the filesystem to reject Claude's file edit.",
      "The active skill's allowed-tools frontmatter restricts tool access to Read, Grep, and Glob, blocking Edit and Write.",
      "The project's CLAUDE.md declares a conflicting tool restriction that disables file-modifying tools for the remainder of the session.",
      "The project's .claude/settings.json lacks a pre-approved Edit permission rule, so Claude Code blocks file writes when skills run."
    ],
    "optionNotes": [
      "An OS-level write failure would surface as an EACCES or filesystem permission error after attempting the write, not as a blocked tool invocation.",
      "Correct. The SKILL.md allowed-tools field acts as an active allowlist; omitting Edit and Write prevents Claude from modifying files while the skill runs.",
      "CLAUDE.md supplies project instructions and conventions rather than enforcing hard per-skill tool allowlists.",
      "Missing allow entries in settings.json prompt the user for interactive confirmation rather than enforcing a hard skill-level tool restriction."
    ],
    "correct": 1,
    "answer": "The allowed-tools field in SKILL.md frontmatter enforces an explicit tool allowlist while the skill is active, so omitting Write and Edit blocks file modifications. OS permissions would fail at the filesystem layer during an edit, CLAUDE.md holds guidance rather than hard tool allowlists, and settings.json rules govern user confirmation prompts rather than overriding a skill's tool scope. Current Claude Code note (Dec 2026 docs): a skill's allowed-tools field pre-approves the listed tools so they run without a permission prompt. It does not block other tools, which stay available under your normal permission settings. To remove a tool while the skill runs, use the disallowed-tools field (or a permissions deny rule). The exam guide describes allowed-tools as restricting tool access, so keep the answer above for the exam. Source: code.claude.com/docs/en/skills"
  },
  {
    "id": 39,
    "category": "Building with API: Module 2 — Conversations & Message Formatting",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.1",
    "question": "Your support agent's harness sends only the customer's newest message on each API request. Customers complain that the agent keeps asking for the order number they gave two messages ago. How is conversation context supposed to be maintained between turns?",
    "options": [
      "Enable server-side conversation persistence on the API key so earlier customer turns load automatically.",
      "Send the accumulated conversation history—both user and assistant turns—on every Messages API request.",
      "Pass the previous message's response ID as a session parameter so the API links turns together.",
      "Include only the latest message, relying on the API key to retain recent customer facts across requests."
    ],
    "optionNotes": [
      "The Messages API is stateless and does not persist or reload prior conversation turns from an API key setting.",
      "Correct. Because the Messages API is stateless between calls, your application must store and resend the message history with each request.",
      "There is no session-linking response ID parameter on the Messages API that reconstructs prior turns automatically.",
      "Sharing an API key across requests does not share memory; anything omitted from the messages array is invisible to Claude."
    ],
    "correct": 1,
    "answer": "Because the Messages API is stateless, your support harness must maintain the messages array and resend the accumulated conversation history on every turn. There is no server-side turn storage keyed by API credentials, no session parameter that links prior response IDs automatically, and no hidden memory retained across calls made under the same API key."
  },
  {
    "id": 41,
    "category": "Building with API: Module 5 — Prompt Engineering Techniques",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 4,
    "task": "4.1",
    "question": "Your developer-productivity agent wraps every engineer's request in a prompt that only says \"be helpful with the following task.\" Asked twice to \"clean up utils.py,\" it once reformatted the file and once rewrote half its functions. What is the most likely fix?",
    "options": [
      "Require the agent to read neighboring modules first so it infers team cleanup conventions from existing repository code.",
      "Replace the vague prompt with explicit criteria defining allowed edits, preserved behavior, and desired output standards.",
      "Set the sampling temperature to zero so repeated \"clean up\" requests converge deterministically on identical file edits.",
      "Switch the agent to a smaller model that applies narrower, more literal interpretations to open-ended engineering requests."
    ],
    "optionNotes": [
      "Reading other modules still leaves the scope of \"clean up\" undefined—formatting versus refactoring remains an open guess.",
      "Correct. Explicit criteria specifying what to modify, what to preserve, and what completion looks like remove the ambiguity driving inconsistent edits.",
      "Temperature zero reduces sampling randomness, but an underspecified goal still leaves formatting versus refactoring ambiguous.",
      "A smaller model does not supply missing requirements and still interprets vague instructions unpredictably."
    ],
    "correct": 1,
    "answer": "Inconsistent behavior stems from an underspecified prompt: saying \"be helpful\" leaves formatting versus refactoring undefined, so replacing it with explicit criteria on scope and desired output is the fix. Reading nearby files still fails to bound what \"clean up\" permits, temperature zero cannot supply missing rules, and changing model size does not resolve prompt ambiguity."
  },
  {
    "id": 42,
    "category": "Building with API: Module 6 — Tool Use, Batch Operations, Web Search",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.6",
    "question": "Your team is splitting one large prompt that extracts, validates, and summarizes 80-page loan files into three sequential calls. What is the main advantage you should expect?",
    "options": [
      "It lowers overall token consumption because each sequential call processes a narrower slice of the loan file.",
      "It gives each subtask focused model attention and lets you validate intermediate outputs between stages.",
      "It eliminates the need for system prompts because each single-purpose user message becomes completely self-explanatory.",
      "It bypasses per-request context limits because three chained API calls share one combined context budget."
    ],
    "optionNotes": [
      "Chaining sequential calls typically uses more total tokens because shared file context or intermediate state is passed across multiple requests.",
      "Correct. Prompt chaining isolates each subtask for undiluted attention and lets deterministic code inspect or validate each stage's output before proceeding.",
      "Each chained call still benefits from a clear system prompt defining its role, rules, and output schema.",
      "Context limits apply per individual request; chaining focuses attention and stages validation rather than merging request windows."
    ],
    "correct": 1,
    "answer": "Splitting extraction, validation, and summarization into sequential calls gives each step focused model attention and creates explicit checkpoints to verify intermediate outputs before the next stage consumes them. Prompt chaining usually uses more total tokens rather than fewer, does not remove the need for clear system prompts, and does not combine separate requests into one larger context window."
  },
  {
    "id": 43,
    "category": "Building with API: Module 6 — Tool Use, Batch Operations, Web Search",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.3",
    "question": "In testing, your support agent sometimes answers \"Where is my order?\" from the conversation alone, without calling lookup_order, even though the tool is defined in every request. A teammate asks what actually decides whether Claude calls a tool. What does?",
    "options": [
      "Claude decides autonomously based on the user message and each tool's name, schema, and natural-language description.",
      "The API invokes every tool in the tools array automatically, so missing lookups indicate silent execution failures.",
      "The harness triggers defined tools sequentially in array order whenever keywords from a customer question match parameters.",
      "The tool_choice field alone enables calls; without explicit forcing, Claude is restricted to emitting text replies."
    ],
    "optionNotes": [
      "Correct. Under default auto behavior, tool invocation is model-driven: Claude inspects the user request alongside each tool's name, parameters, and description.",
      "Tools passed in the request are available options, not mandatory calls; omitting lookup_order reflects model choice rather than silent API failure.",
      "Tools are not triggered mechanically by array position or keyword matching; Claude selects tools semantically from context and descriptions.",
      "Default tool_choice (auto) already permits tool calls whenever Claude judges them helpful, without requiring tool_choice to force invocation."
    ],
    "correct": 0,
    "answer": "With default tool_choice (auto), tool invocation is model-driven: Claude evaluates the customer's message against each tool's name, schema, and description—meaning clearer tool descriptions or forced tool_choice can fix missed lookups. The API never calls every listed tool automatically, tools are not triggered mechanically in array order, and auto mode allows tool calls without explicit forcing."
  },
  {
    "id": 44,
    "category": "Building with API: Module 6 — Tool Use, Batch Operations, Web Search",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.1",
    "question": "Your research agent, built on the Messages API, returns one response containing three tool_use blocks, each a web_search for a different subtopic. What should your code do?",
    "options": [
      "Execute only the first web_search block and return its result, letting Claude request the remaining two searches in subsequent turns.",
      "Execute all three web_search calls and send all three matching tool_result blocks back together in the next user turn.",
      "Wait for the next response without running any tools, assuming the API resolves client tool_use blocks automatically between turns.",
      "Reject the second and third blocks with errors, because the agent loop permits only one tool_use block per turn."
    ],
    "optionNotes": [
      "Dropping the second and third tool_use IDs violates the Messages API requirement that every returned tool_use block receive a matching tool_result.",
      "Correct. Every tool_use block in the assistant response must be executed by your harness and answered with its matching tool_result block before continuing.",
      "The Messages API does not execute your client-defined tools; your harness must run each requested lookup and supply its tool_result.",
      "Claude supports parallel tool use natively, and rejecting valid concurrent tool_use blocks degrades research throughput without reason."
    ],
    "correct": 1,
    "answer": "When Claude emits multiple tool_use blocks in one response, the harness must execute every requested call—concurrently or sequentially—and return a matching tool_result block for each tool_use ID in the next user-role message. Dropping extra blocks leaves pending tool calls unanswered, waiting fails because client tools do not run server-side, and rejecting parallel calls breaks valid multi-tool execution."
  },
  {
    "id": 45,
    "category": "Building with API: Module 6 — Tool Use, Batch Operations, Web Search",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.5",
    "question": "Your extraction system has two workloads: an intake form that extracts fields from a single uploaded document while the user waits, and a backlog of 40,000 archived contracts that must be processed by the end of the week. Which is the right use of the Message Batches API?",
    "options": [
      "Send both workloads through Message Batches, since batching makes every request faster.",
      "Use Message Batches for the archived contracts, and keep the intake form on synchronous requests.",
      "Use Message Batches for the intake form, so each user's document is processed with priority.",
      "Keep both synchronous, since Message Batches cannot be used for extraction with tools."
    ],
    "optionNotes": [
      "Batches trade latency for throughput; a user waiting on the intake form could be kept waiting for hours.",
      "Correct. The archive is large and latency-tolerant, which is what batch processing suits; the intake form needs an answer while the user waits.",
      "Batch processing has no latency guarantee, which is the opposite of what an interactive form needs.",
      "Batch requests can use tools and schemas like any other request; there is no such restriction."
    ],
    "correct": 1,
    "answer": "Message Batches suit large, latency-tolerant workloads: requests are processed asynchronously and results may take hours to arrive, in exchange for lower cost and high throughput. The 40,000-contract backlog has a deadline days away, so it fits. The intake form has a user waiting on each document, so it must stay on synchronous requests. Batching does not make individual requests faster, offers no priority, and supports tool use like any other request."
  },
  {
    "id": 46,
    "category": "Building with API: Module 10 — Model Context Protocol: Servers & Clients",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.4",
    "question": "Your developer-productivity agent is connected to eleven MCP servers. Even on simple tasks, it has noticeably less room for the code it reads before context fills up. What explains this, independent of anything Claude itself does wrong?",
    "options": [
      "Only one MCP server can stay active per turn, so switching between eleven servers forces repeated history reloads into context.",
      "Tool schemas and descriptions from all eleven connected MCP servers load into context on every turn, shrinking available space.",
      "MCP servers cannot share a session with a system prompt, so instructions get duplicated inside each server's tool messages.",
      "Each connected MCP server runs its own separate model loop and injects full sub-transcripts into the main context."
    ],
    "optionNotes": [
      "Multiple MCP servers remain connected simultaneously without forcing server-switching reloads across turns.",
      "Correct. Every connected server's tool names, descriptions, and JSON schemas occupy context tokens before the user even sends a message, leaving less room for code.",
      "MCP servers integrate alongside the system prompt without duplicating system instructions inside tool payloads.",
      "MCP servers expose tools and resources over protocol endpoints rather than running their own model loops or injecting transcripts."
    ],
    "correct": 1,
    "answer": "Every connected MCP server contributes its tool names, descriptions, and parameter schemas directly into the model's context window, so attaching eleven servers leaves noticeably less room for codebase files even on simple tasks. MCP servers stay active simultaneously without reload cycles, do not duplicate system prompts inside responses, and expose tools over MCP rather than spawning hidden model loops. Current Claude Code note (Dec 2026 docs): MCP tool search is on by default in Claude Code, so Claude gets the tool names and loads full definitions on demand through a ToolSearch call, rather than every schema sitting in context each turn. The exam guide still says tools from all configured servers are discovered at connection time and available together, so keep the answer above for the exam. Source: code.claude.com/docs/en/mcp"
  },
  {
    "id": 47,
    "category": "Building with API: Module 11 — Anthropic Apps: Claude Code & Computer Use",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.6",
    "question": "Your team wants the Claude Code step in your CI pipeline to read the linked ticket from your issue tracker before reviewing a pull request. How should Claude Code connect to the issue tracker?",
    "options": [
      "Configure an MCP server for the issue tracker in CI so Claude Code can query linked tickets directly.",
      "Add the issue tracker's web URLs to CLAUDE.md so Claude Code's built-in Read tool can fetch remote tickets directly.",
      "Route the pull-request review through the Message Batches API so the batch runner queries external trackers during CI.",
      "Configure a Stop hook in .claude/settings.json to fetch the ticket context after Claude Code finishes its pull-request review."
    ],
    "optionNotes": [
      "Correct. Claude Code integrates with external systems like issue trackers in CI by connecting to an MCP server that exposes ticket data safely.",
      "CLAUDE.md provides repository instructions and local conventions, and the built-in Read tool operates on local files rather than fetching remote issue-tracker URLs.",
      "The Message Batches API processes asynchronous non-interactive message batches and is not an integration layer for connecting Claude Code to external tools.",
      "A Stop hook fires after Claude Code completes its response rather than exposing issue-tracker data for the agent to read before reviewing."
    ],
    "correct": 0,
    "answer": "Claude Code connects to external systems such as issue trackers in CI/CD pipelines through MCP servers, giving the review agent structured, authenticated access to ticket details before analyzing a diff. Listing URLs in CLAUDE.md does not allow the local Read tool to fetch remote tickets, the Message Batches API does not wire up external integrations, and a Stop hook runs only after the review finishes."
  },
  {
    "id": 50,
    "category": "Building with API: Module 12 — Agent Architectures: Parallelization, Chaining, Routing",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.6",
    "question": "Your extraction pipeline runs as a chain: classify the document, extract the fields, then normalize the values. A misclassified document currently flows through every step and produces a confidently wrong record. What is the key benefit of validating output between each link in the chain?",
    "options": [
      "Later steps can skip their own instructions, since earlier steps have already established the format.",
      "Errors are caught at the link where they occur, before they compound through later steps.",
      "Validated steps can be merged into a single request, reducing the number of API calls.",
      "Final extracted records no longer require human review, because every intermediate output has already been verified."
    ],
    "optionNotes": [
      "Every link still needs its instructions; validation checks outputs, it does not replace prompts.",
      "Correct. Catching an error at the link where it appears stops it propagating, and each step can be improved in isolation.",
      "Chaining uses more calls by design; validation adds checks between them rather than merging them.",
      "Checks between links catch errors earlier; they do not prove the end result is right for high-stakes or ambiguous fields."
    ],
    "correct": 1,
    "answer": "Validating outputs between prompt-chaining links catches errors at the step where they occur—before a bad classification corrupts downstream extraction and normalization—and lets you diagnose and fix each link independently. Intermediate checks do not let later steps drop their own instructions, cannot merge separate chain calls into one request, and do not eliminate human review for high-stakes or low-confidence records."
  },
  {
    "id": 51,
    "category": "Building with API: Module 12 — Agent Architectures: Parallelization, Chaining, Routing",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.2",
    "question": "Your team is debating whether the research system needs a coordinator with subagents at all, or whether a single agent with tools would do. For which kind of request does the orchestrator-workers pattern earn its complexity?",
    "options": [
      "Simple single-fact lookups, where a coordinator can dispatch one subagent and return its answer quickly.",
      "Complex requests whose subtasks can't be predicted in advance and must be determined and delegated as the work unfolds.",
      "Requests where every step is known in advance and always runs in the same order, so each step can be given to a dedicated worker.",
      "Fixed two-step requests that always run a single broad search followed directly by one consolidated summary."
    ],
    "optionNotes": [
      "A single-step lookup needs no orchestration at all; the pattern's overhead would exceed the work.",
      "Correct. The pattern earns its complexity when the subtasks cannot be known in advance and must be determined and delegated as the work unfolds.",
      "Fixed, known steps are what prompt chaining is for; an orchestrator adds overhead with nothing to decide.",
      "A fixed two-step search-and-summary flow has no dynamic branching for an orchestrator to decide."
    ],
    "correct": 1,
    "answer": "The orchestrator-workers pattern earns its coordination overhead when a complex task's subtasks cannot be predicted upfront and must be discovered and delegated dynamically as findings emerge. Simple single-fact lookups cost less in a single agent, predictable step-by-step pipelines belong to prompt chaining rather than dynamic orchestration, and fixed two-step search-and-summarize flows have no branching decisions for an orchestrator to make."
  },
  {
    "id": 52,
    "category": "Building with API: Module 12 — Agent Architectures: Parallelization, Chaining, Routing",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.3",
    "question": "Your document-analysis subagent misreads a table and reports a competitor's revenue as ten times its real value. The synthesis and report agents build on that figure, and the final report's headline conclusion is wrong. What failure mode is this?",
    "options": [
      "Cascading error propagation: an early extraction mistake passes downstream and gets amplified into the headline conclusion.",
      "Context degradation: the synthesis agent lost track of the accurate figure as its context window grew.",
      "Synthesis hallucination: isolated subagent context windows block upstream errors, so the report agent invented the figure independently.",
      "Attribution loss: the numeric claim became separated from its underlying source table during intermediate summarization."
    ],
    "optionNotes": [
      "Correct. Cascading, compounding error propagation — an early mistake passing downstream and being amplified — is the failure mode of unchecked hand-offs.",
      "Nothing was lost from context; a wrong figure was passed on from the document-analysis subagent and built upon.",
      "Isolated context windows do not prevent bad hand-offs; the synthesis and report agents reasoned from the inflated value explicitly passed to them.",
      "The figure kept its attribution; the problem is that an inaccurate value went downstream unchecked."
    ],
    "correct": 0,
    "answer": "This is cascading (compounding) error propagation: when an upstream subagent outputs a flawed value without verification, downstream agents build upon it and amplify the mistake into the final conclusion. Context degradation occurs when long histories crowd out earlier facts, isolated subagent context windows do not block bad values passed in explicit hand-offs, and attribution loss drops citations rather than distorting a figure that retains its source."
  },
  {
    "id": 54,
    "category": "Building with API: Module 12 — Agent Architectures: Parallelization, Chaining, Routing",
    "domain": "Context Management & Reliability",
    "task": "5.1",
    "question": "A user of your support chat asks \"What is quantum computing?\" and gets a definition, then immediately follows up: \"Can you summarize that in one sentence?\" Since the API is stateless, how must your middleware handle the follow-up so Claude correctly interprets \"that\"?",
    "options": [
      "Send the follow-up with the previous response's message ID, so the API links it to the earlier exchange and resolves \"that\".",
      "Keep the conversation in an ordered message list and send the whole history — both user turns and the assistant's answer — in the second call.",
      "Summarize the first exchange into the system prompt of the second call, so Claude knows what \"that\" refers to without the full history.",
      "Send only the follow-up, since the SDK client keeps the session open and passes the earlier turns to the model automatically."
    ],
    "optionNotes": [
      "There is no message-ID mechanism that threads turns for you; the history itself must be resent.",
      "Correct. The middleware keeps an ordered message list in application memory, appends each new turn, and resends the whole history.",
      "Summarizing the first exchange into the system prompt loses detail the history preserves.",
      "The SDK does not retain prior turns for you; the application must resend them."
    ],
    "correct": 1,
    "answer": "The Claude API is entirely stateless. To enable multi-turn continuity, the application's middleware must manage conversation history as an alternating user/assistant message list and resend the complete history with every API call."
  },
  {
    "id": 55,
    "category": "Building with API: Module 12 — Agent Architectures: Parallelization, Chaining, Routing",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.4",
    "question": "Production data shows that in 12% of cases, your agent skips `get_customer` entirely and calls `lookup_order` using only the customer's stated name, occasionally leading to misidentified accounts and incorrect refunds. What change would most effectively address this reliability issue?",
    "options": [
      "Add a programmatic prerequisite that blocks `lookup_order` and `process_refund` calls until `get_customer` has returned a verified customer ID.",
      "Enhance the system prompt to state that customer verification via `get_customer` is mandatory before any order operations.",
      "Add few-shot examples showing the agent always calling `get_customer` first, even when customers volunteer order details.",
      "Implement a routing classifier that analyzes each request and enables only the subset of tools appropriate for that request type."
    ],
    "optionNotes": [
      "Correct. A prerequisite gate blocks the downstream calls in code until verification has actually returned an identity, which is the only way to get a deterministic guarantee.",
      "The system prompt already carries this rule, and the 12% failure rate is what prompt-based compliance looks like.",
      "Few-shot examples improve the odds without removing the residual failures, which here move money.",
      "Restricting which tools are available addresses tool availability, whereas the defect is the order in which they are called."
    ],
    "correct": 0,
    "answer": "When a specific tool sequence is required for critical business logic — verifying customer identity before processing a refund — programmatic enforcement gives a deterministic guarantee that prompt-based approaches cannot. Restating the requirement in the system prompt and adding few-shot examples both rely on probabilistic compliance, which is insufficient when errors have financial consequences. A routing classifier that enables a subset of tools addresses tool availability rather than tool ordering, which is not the actual problem."
  },
  {
    "id": 56,
    "category": "Building with API: Module 12 — Agent Architectures: Parallelization, Chaining, Routing",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.1",
    "question": "Production logs show the agent frequently calls `get_customer` when users ask about orders (e.g., \"check my order #12345\"), instead of calling `lookup_order`. Both tools have minimal descriptions (\"Retrieves customer information\" / \"Retrieves order details\") and accept similar identifier formats. What's the most effective first step to improve tool selection reliability?",
    "options": [
      "Add few-shot examples to the system prompt demonstrating correct tool selection patterns, with 5-8 examples showing order-related queries routing to `lookup_order`.",
      "Expand each tool's description to include input formats it handles, example queries, edge cases, and boundaries explaining when to use it versus similar tools.",
      "Implement a routing layer that parses user input before each turn and pre-selects the appropriate tool based on detected keywords and identifier patterns.",
      "Consolidate both tools into a single `lookup_entity` tool that accepts any identifier and internally determines which backend to query."
    ],
    "optionNotes": [
      "Few-shot examples help, but the direct fix for two minimally-described tools is to expand the descriptions themselves.",
      "Correct. Expanding each description with input formats, example queries and boundaries gives the model the discrimination it lacks — the primary selection mechanism.",
      "A pre-turn routing layer bypasses the model's language understanding and is over-engineered for a description problem.",
      "Consolidating into one lookup_entity tool is a valid architecture but heavier than the first-step fix of better descriptions."
    ],
    "correct": 1,
    "answer": "Tool descriptions are the primary mechanism the model uses for tool selection; when they are minimal, it lacks the context to tell similar tools apart. Expanding them addresses that root cause with a low-effort, high-leverage fix. Few-shot examples add token overhead without repairing the underlying descriptions. A pre-turn routing layer is over-engineered and bypasses the model's natural language understanding. Consolidating both tools into one generic lookup is a defensible architecture but far more effort than a \"first step\" warrants when inadequate descriptions are the immediate cause."
  },
  {
    "id": 57,
    "category": "Building with API: Module 12 — Agent Architectures: Parallelization, Chaining, Routing",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.2",
    "question": "Your agent achieves 55% first-contact resolution, well below the 80% target. Logs show it escalates straightforward cases (standard damage replacements with photo evidence) while attempting to autonomously handle complex situations requiring policy exceptions. What's the most effective way to improve escalation calibration?",
    "options": [
      "Add explicit escalation criteria to your system prompt with few-shot examples demonstrating when to escalate versus resolve autonomously.",
      "Have the agent self-report a confidence score (1-10) before each response and automatically route requests to humans when confidence falls below a threshold.",
      "Deploy a separate classifier model trained on historical tickets to predict which requests need escalation before the main agent begins processing.",
      "Implement sentiment analysis to detect customer frustration levels and automatically escalate when negative sentiment exceeds a threshold."
    ],
    "optionNotes": [
      "Correct. Explicit escalation criteria with few-shot examples fix the unclear decision boundary that is causing both over- and under-escalation.",
      "Self-reported confidence is poorly calibrated — the agent is already confidently wrong on the hard cases.",
      "A separately trained classifier is over-engineered before prompt optimization has been tried.",
      "Sentiment analysis solves a different problem; frustration does not track case complexity."
    ],
    "correct": 0,
    "answer": "Explicit escalation criteria with few-shot examples address the root cause directly: unclear decision boundaries. That is the proportionate first response before adding infrastructure. Self-reported confidence scores fail because model confidence is poorly calibrated — the agent is already confidently wrong on hard cases. A separately trained classifier is over-engineered, requiring labeled data and ML infrastructure before prompt optimization has been tried. Sentiment analysis solves a different problem entirely; frustration does not correlate with case complexity, which is the actual issue."
  },
  {
    "id": 58,
    "category": "Building with API: Module 12 — Agent Architectures: Parallelization, Chaining, Routing",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.2",
    "question": "You want to create a custom `/review` slash command that runs your team's standard code review checklist. This command should be available to every developer when they clone or pull the repository. Where should you create this command file?",
    "options": [
      "In the `.claude/commands/` directory in the project repository",
      "In `~/.claude/commands/` in each developer's home directory",
      "In the `CLAUDE.md` file at the project root",
      "In a `.claude/config.json` file with a commands array"
    ],
    "optionNotes": [
      "Correct. A command committed under .claude/commands/ in the repository is version-controlled and available to every developer on clone.",
      "The home-directory location is personal and is not shared with the team.",
      "CLAUDE.md holds project context, not command definitions.",
      "A .claude/config.json with a commands array is not a mechanism Claude Code uses."
    ],
    "correct": 0,
    "answer": "Project-scoped slash commands belong in the repository's `.claude/commands/` directory, where they are version-controlled and available to every developer on clone or pull. The home-directory location holds personal commands that are deliberately not shared. `CLAUDE.md` carries project instructions and context, not command definitions. And a `.claude/config.json` with a commands array describes a mechanism that does not exist in Claude Code. Current Claude Code note (Dec 2026 docs): custom commands have been merged into skills. Files in .claude/commands/ keep working, but new commands are usually written as skills (.claude/skills/<name>/SKILL.md for the project, ~/.claude/skills/<name>/SKILL.md for personal use), which can also be typed as /name. The exam guide still uses .claude/commands/, so keep the answer above for the exam. Source: code.claude.com/docs/en/skills"
  },
  {
    "id": 59,
    "category": "Building with API: Module 12 — Agent Architectures: Parallelization, Chaining, Routing",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.4",
    "question": "You've been assigned to restructure the team's monolithic application into microservices. This will involve changes across dozens of files and requires decisions about service boundaries and module dependencies. Which approach should you take?",
    "options": [
      "Enter plan mode to explore the codebase, understand dependencies, and design an implementation approach before making changes.",
      "Start with direct execution and make changes incrementally, letting the implementation reveal the natural service boundaries.",
      "Use direct execution with comprehensive upfront instructions detailing exactly how each service should be structured.",
      "Begin in direct execution mode and only switch to plan mode if you encounter unexpected complexity during implementation."
    ],
    "optionNotes": [
      "Correct. Scale, dependency discovery and multiple viable designs are exactly the conditions plan mode exists for.",
      "Letting the architecture emerge from incremental edits is how a late dependency discovery forces rework.",
      "Comprehensive upfront instructions assume the right structure is already known, which is what exploration is meant to establish.",
      "Waiting for complexity to appear ignores that it is already stated in the requirements."
    ],
    "correct": 0,
    "answer": "Plan mode is designed for exactly this: large-scale change, multiple valid approaches, and architectural decisions, explored safely before anything is committed. Making changes incrementally and letting the implementation reveal dependencies risks costly rework when those dependencies surface late. Writing comprehensive upfront instructions assumes the right structure is already known without exploring the code. And waiting to switch to plan mode only if complexity appears ignores that the complexity is stated in the requirements, not something that might emerge later."
  },
  {
    "id": 60,
    "category": "Building with API: Module 12 — Agent Architectures: Parallelization, Chaining, Routing",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.3",
    "question": "Your codebase has distinct areas with different coding conventions: React components use functional style with hooks, API handlers use async/await with specific error handling, and database models follow a repository pattern. Test files are spread throughout the codebase alongside the code they test (e.g., `Button.test.tsx` next to `Button.tsx`), and you want all tests to follow the same conventions regardless of location. What's the most maintainable way to ensure Claude automatically applies the correct conventions when generating code?",
    "options": [
      "Create rule files in `.claude/rules/` with YAML frontmatter specifying glob patterns to conditionally apply conventions based on file paths",
      "Consolidate all conventions in the root `CLAUDE.md` file under headers for each area, relying on Claude to infer which section applies",
      "Create skills in `.claude/skills/` for each code type that include the relevant conventions in their `SKILL.md` files",
      "Place a separate `CLAUDE.md` file in each subdirectory containing that area's specific conventions"
    ],
    "optionNotes": [
      "Correct. Rule files scoped by glob load each area's conventions only when Claude works with a matching file, so the three sets never collide.",
      "One root file with per-area headers loads everything every session and leaves the model to guess which section applies.",
      "A skill loads only when it is invoked or when Claude judges its description relevant, so conventions that must apply by file path are not guaranteed to load.",
      "A file per subdirectory works only if each area lives in one directory and duplicates as the tree grows."
    ],
    "correct": 0,
    "answer": "Rule files under `.claude/rules/` with glob patterns in YAML frontmatter apply conventions by file path regardless of directory, which is what test files scattered across a codebase require. Consolidating everything in the root `CLAUDE.md` under per-area headers relies on the model inferring which section applies, rather than matching explicitly. Skills require invocation or a decision to load them, contradicting the need for automatic application by path. And a `CLAUDE.md` per subdirectory is directory-bound, so it cannot cover files spread across many folders."
  },
  {
    "id": 61,
    "category": "Building with API: Module 12 — Agent Architectures: Parallelization, Chaining, Routing",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.2",
    "question": "After running the system on the topic \"impact of AI on creative industries,\" you observe that each subagent completes successfully: the web search agent finds relevant articles, the document analysis agent summarizes papers correctly, and the synthesis agent produces coherent output. However, the final reports cover only visual arts, completely missing music, writing, and film production. When you examine the coordinator's logs, you see it decomposed the topic into three subtasks: \"AI in digital art creation,\" \"AI in graphic design,\" and \"AI in photography.\" What is the most likely root cause?",
    "options": [
      "The synthesis agent lacks instructions for identifying coverage gaps in the findings it receives from other agents.",
      "The coordinator agent's task decomposition is too narrow, resulting in subagent assignments that don't cover all relevant domains of the topic.",
      "The web search agent's queries are not comprehensive enough and need to be expanded to cover more creative industry sectors.",
      "The document analysis agent is filtering out sources related to non-visual creative industries due to overly restrictive relevance criteria."
    ],
    "optionNotes": [
      "The synthesis agent can only work with what it is given — it cannot report on subtopics that were never researched.",
      "Correct. The coordinator split the topic too narrowly, so whole areas were never assigned to anyone and the gap exists before synthesis begins.",
      "The search agent performed its assignment correctly; the assignment itself was the problem.",
      "The document analysis agent was filtering within the scope it was given, which was already too narrow."
    ],
    "correct": 1,
    "answer": "The coordinator's logs show the root cause directly: it decomposed \"creative industries\" into visual-arts subtasks only — digital art, graphic design, photography — omitting music, writing and film entirely. Each subagent executed its assignment correctly; the defect is in what they were assigned. Blaming the synthesis agent's gap detection, the breadth of the search agent's queries, or filtering by the document analysis agent all point at downstream agents that were working correctly within the scope they were given."
  },
  {
    "id": 62,
    "category": "Building with API: Module 12 — Agent Architectures: Parallelization, Chaining, Routing",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.3",
    "question": "The web search subagent times out while researching a complex topic. You need to design how this failure information flows back to the coordinator agent. Which error propagation approach best enables intelligent recovery?",
    "options": [
      "Return structured error context to the coordinator including the failure type, the attempted query, any partial results, and potential alternative approaches.",
      "Implement automatic retry logic with exponential backoff within the subagent, returning a generic \"search unavailable\" status only after all retries are exhausted.",
      "Catch the timeout within the subagent and return an empty result set marked as successful.",
      "Propagate the timeout exception directly to a top-level handler that terminates the entire research workflow."
    ],
    "optionNotes": [
      "Correct. Return structured error context — failure type, what was attempted, partial results, alternatives — so the coordinator can decide how to recover.",
      "Retrying internally and returning a generic status hides the context the coordinator needs.",
      "Marking a timeout as a successful empty result suppresses the failure and risks incomplete research.",
      "Propagating the exception to a top-level handler that terminates the workflow discards recoverable work."
    ],
    "correct": 0,
    "answer": "Structured error context gives the coordinator what it needs to choose a recovery: retry with a modified query, try an alternative approach, or proceed with partial results. Retrying internally and returning a generic status hides that context and prevents an informed decision. Returning an empty result set marked successful suppresses the failure entirely, which prevents recovery and risks silently incomplete research. Propagating the exception to a top-level handler terminates the whole workflow when recovery strategies were still available."
  },
  {
    "id": 63,
    "category": "Building with API: Module 12 — Agent Architectures: Parallelization, Chaining, Routing",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.3",
    "question": "During testing, you observe that the synthesis agent frequently needs to verify specific claims while combining findings. Currently, when verification is needed, the synthesis agent returns control to the coordinator, which invokes the web search agent, then re-invokes synthesis with results. This adds 2-3 round trips per task and increases latency by 40%. Your evaluation shows that 85% of these verifications are simple fact-checks (dates, names, statistics) while 15% require deeper investigation. What's the most effective approach to reduce overhead while maintaining system reliability?",
    "options": [
      "Give the synthesis agent a scoped `verify_fact` tool for simple lookups, while complex verifications continue delegating to the web search agent through the coordinator.",
      "Have the synthesis agent accumulate all verification needs and return them as a batch to the coordinator at the end of its pass, which then sends them all to the web search agent at once.",
      "Give the synthesis agent access to all web search tools so it can handle any verification need directly without round-trips through the coordinator.",
      "Have the web search agent proactively cache extra context around each source during initial research, anticipating what the synthesis agent might need to verify."
    ],
    "optionNotes": [
      "Correct. A scoped verify_fact tool covers the common lookups while complex verification still routes through the coordinator.",
      "Batching verification to the coordinator at the end creates blocking dependencies for facts needed mid-synthesis.",
      "Full web-search access over-provisions the synthesis agent and invites cross-role misuse.",
      "Proactive caching relies on predicting what synthesis will later need to check."
    ],
    "correct": 0,
    "answer": "A narrowly scoped `verify_fact` tool applies least privilege: the synthesis agent gets exactly what the common case needs, while complex verification still routes through the coordinator. Batching verification needs and returning them together creates blocking dependencies, since later synthesis steps may depend on facts verified earlier. Granting full web-search access over-provisions the agent and breaks separation of concerns. Proactive caching during initial research relies on predicting what synthesis will later need to check."
  },
  {
    "id": 64,
    "category": "Building with API: Module 12 — Agent Architectures: Parallelization, Chaining, Routing",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.6",
    "question": "Your pipeline script runs claude \"Analyze this pull request for security issues\" but the job hangs indefinitely. Logs indicate Claude Code is waiting for interactive input. What's the correct approach to run Claude Code in an automated pipeline?",
    "options": [
      "Add the `-p` flag: `claude -p \"Analyze this pull request for security issues\"`",
      "Set the environment variable `CLAUDE_HEADLESS=true` before running the command",
      "Redirect stdin from `/dev/null`: `claude \"Analyze this pull request for security issues\" < /dev/null`",
      "Add the `--batch` flag: `claude --batch \"Analyze this pull request for security issues\"`"
    ],
    "optionNotes": [
      "Correct. The -p flag runs the command non-interactively, so the job stops waiting for input that a pipeline never provides.",
      "There is no CLAUDE_HEADLESS environment variable that does this.",
      "Redirecting stdin from /dev/null does not make the command run in the non-interactive print mode CI needs.",
      "There is no --batch flag; batch processing is a separate API, not a Claude Code option here."
    ],
    "correct": 0,
    "answer": "The `-p` (or `--print`) flag is the documented way to run Claude Code in non-interactive mode. It processes the prompt, outputs the result to stdout, and exits without waiting for user input—exactly what CI/CD pipelines require. The other options reference non-existent features (`CLAUDE_HEADLESS` environment variable, `--batch` flag) or use Unix workarounds that don't properly address Claude Code's command syntax."
  },
  {
    "id": 65,
    "category": "Building with API: Module 12 — Agent Architectures: Parallelization, Chaining, Routing",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.5",
    "question": "Your team wants to reduce API costs for automated analysis. Currently, real-time Claude calls power two workflows: (1) a blocking pre-merge check that must complete before developers can merge, and (2) a technical debt report generated overnight for review the next morning. Your manager proposes switching both to the Message Batches API for its 50% cost savings. How should you evaluate this proposal?",
    "options": [
      "Use batch processing for the technical debt reports only; keep real-time calls for pre-merge checks.",
      "Switch both workflows to batch processing with status polling to check for completion.",
      "Keep real-time calls for both workflows to avoid batch result ordering issues.",
      "Switch both to batch processing with a timeout fallback to real-time if batches take too long."
    ],
    "optionNotes": [
      "Correct. Batch the latency-tolerant technical-debt reports and keep the blocking pre-merge check synchronous, matching each API to its latency needs.",
      "Batching both puts the blocking pre-merge check on an API with no latency guarantee.",
      "Keeping both real-time forgoes the savings on the workload that could tolerate batching; ordering is handled by custom_id anyway.",
      "A batch-with-timeout fallback for the blocking check adds complexity when matching each workload to the right API is simpler."
    ],
    "correct": 0,
    "answer": "The Message Batches API offers 50% cost savings but processes over a window of up to 24 hours with no guaranteed latency SLA, which makes it unsuitable for a blocking pre-merge check developers wait on and well suited to overnight technical debt reports. Moving both workflows to batches and polling relies on batches \"often\" finishing quickly, which is not an acceptable basis for a blocking check. Keeping both real-time to avoid ordering problems rests on a misconception — `custom_id` correlates batch responses with their requests. And a batch-with-timeout-fallback adds complexity when matching each API to its appropriate workload is simpler."
  },
  {
    "id": 66,
    "category": "Building with API: Module 12 — Agent Architectures: Parallelization, Chaining, Routing",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.6",
    "question": "A pull request modifies 14 files across the stock tracking module. Your single-pass review analyzing all files together produces inconsistent results: detailed feedback for some files but superficial comments for others, obvious bugs missed, and contradictory feedback—flagging a pattern as problematic in one file while approving identical code elsewhere in the same PR. How should you restructure the review?",
    "options": [
      "Split into focused passes: analyze each file individually for local issues, then run a separate integration-focused pass examining cross-file data flow.",
      "Require developers to split large PRs into smaller submissions of 3-4 files before the automated review runs.",
      "Switch to a higher-tier model with a larger context window to give all 14 files adequate attention in one pass.",
      "Run three independent review passes on the full PR and only flag issues that appear in at least two of the three runs."
    ],
    "optionNotes": [
      "Correct. Per-file passes give each file focused analysis, and a separate integration pass catches the cross-file issues, resolving the inconsistent depth.",
      "Requiring developers to break up the PR shifts the burden onto humans instead of fixing the review.",
      "A larger context window lets the model hold all 14 files but does not undo attention dilution across them.",
      "Averaging three full-PR passes averages three sets of the same diluted attention."
    ],
    "correct": 0,
    "answer": "Splitting the review addresses the root cause, attention dilution across many files at once: per-file passes give each file consistent depth, and a separate integration pass catches the cross-file issues no single-file view can see. Requiring developers to break up large pull requests shifts the burden to humans without improving the system. A larger context window does not fix attention quality. And flagging only issues that recur across three independent passes would suppress real bugs that are detected intermittently."
  },
  {
    "id": 67,
    "category": "Building with API: Module 12 — Agent Architectures: Parallelization, Chaining, Routing",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.5",
    "question": "Your support agent's MCP tools front three backends: the order system returns Unix timestamps as integers, the billing system returns ISO 8601 strings, and a legacy mainframe returns custom Julian date objects. Passed to Claude raw, these outputs cause it to miscompute refund-window eligibility and other multi-step date calculations. What is the most architecturally robust way to normalize them?",
    "options": [
      "Add few-shot examples showing Claude converting each of the three formats to ISO 8601 inside its reasoning before it computes any refund window.",
      "Implement a `PostToolUse` Agent SDK hook to programmatically normalize heterogeneous database outputs to a unified ISO 8601 format before the results are appended to the conversation context.",
      "Set `temperature=0.0` to force deterministic parsing in the model's outputs.",
      "Add a dedicated conversion subagent that receives every tool result, rewrites its dates to ISO 8601, and passes the cleaned result to the support agent."
    ],
    "optionNotes": [
      "Asking the model to convert formats in its reasoning is probabilistic work on a deterministic transformation.",
      "Correct. A PostToolUse hook rewrites each backend's output into one consistent shape before the model reasons over it.",
      "Temperature affects sampling, not whether three incompatible formats get reconciled.",
      "A dedicated conversion agent pays a model call per tool result to do what a few lines of code do reliably."
    ],
    "correct": 1,
    "answer": "A `PostToolUse` hook normalizes heterogeneous formats programmatically before the agent processes them, producing one consistent structure and preventing downstream logic failures. Instructing the model to convert formats in its reasoning, or standing up a separate agent to run conversion prompts, both rely on expensive and error-prone probabilistic handling of what is a deterministic transformation. Setting temperature to zero is a sampling control and does nothing to normalize inconsistent input formats."
  },
  {
    "id": 68,
    "category": "Building with API: Module 12 — Agent Architectures: Parallelization, Chaining, Routing",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 2,
    "task": "1.7",
    "question": "You are using Claude Code to speed up a slow SQL query, and the session has already built a detailed map of the data-access layer. You want to try two conflicting fixes — a multi-column composite index, and a rewrite of the query as a Common Table Expression (CTE) — without the verbose exploration of one path polluting the context the other starts from. Which feature is designed for this?",
    "options": [
      "Named sessions with --resume <name>, returning to the saved baseline to try the composite index first and then the CTE rewrite sequentially.",
      "Session branching with fork_session, creating two independent branches from the shared baseline so each query fix starts cleanly.",
      "Tool restriction with allowedTools, limiting the session to separate tool sets so the two approaches cannot modify the same files.",
      "Context compression with /compact, summarizing the first fix's exploration before starting the second optimization attempt in the same session."
    ],
    "optionNotes": [
      "A named --resume session continues one linear thread rather than splitting into independent parallel branches from a shared baseline.",
      "Correct. fork_session branches independent parallel explorations from the shared codebase-map baseline, so each query refactoring runs without contaminating the other.",
      "allowedTools filtering restricts which tools are callable, not how divergent exploration paths are isolated in context.",
      "/compact compresses one session's history; it leaves summarized traces in the same thread rather than creating independent parallel branches."
    ],
    "correct": 1,
    "answer": "fork_session creates independent parallel branches from a shared session baseline, keeping verbose exploration from one refactoring path out of the other branch's context window. Named --resume sessions continue a single thread sequentially, allowedTools restricts tool access rather than isolating context histories, and /compact summarizes the first attempt inside the same thread instead of branching cleanly. Current Agent SDK note (Dec 2026 docs): allowedTools auto-approves the tools it lists; tools left off it can still be used under the permission mode, so it is not a restriction list. To restrict tools, use disallowedTools or the tools field of an AgentDefinition. The exam guide treats allowedTools as the scoping control, so keep the answer above for the exam. Source: Claude Agent SDK docs, permissions page"
  },
  {
    "id": 70,
    "category": "Course: Agent Skills — Skills vs Features",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.2",
    "question": "A teammate pasted a 400-line database-migration procedure into your project's CLAUDE.md, and now wonders whether it should be a skill instead, since it is only needed a few times a month. What is the fundamental difference in how the two are loaded into context?",
    "options": [
      "CLAUDE.md loads on demand when relevant; Skills load into every conversation automatically.",
      "CLAUDE.md loads automatically into every conversation; a skill's instructions load on demand when a request matches its description.",
      "Both load into every conversation automatically, but CLAUDE.md takes priority whenever a skill's instructions conflict with it.",
      "Neither loads automatically: CLAUDE.md is read when the user runs /memory, and a skill is read when the user types its name."
    ],
    "optionNotes": [
      "This has the two backwards — CLAUDE.md is the always-loaded one, not the on-demand one.",
      "Correct. CLAUDE.md loads into every conversation, while a skill's body loads only when Claude matches a request to it.",
      "Skills do not load into every conversation; only their name and description do, up front.",
      "CLAUDE.md loads automatically; it does not require the user to invoke it."
    ],
    "correct": 1,
    "answer": "CLAUDE.md loads automatically into every conversation, so placing a rarely needed 400-line migration guide there wastes context across unrelated tasks. Skills keep only lightweight metadata upfront and load full instructions on demand when a request matches their description (or is invoked directly). They do not reverse those loading rules, load both bodies automatically, or require /memory to read CLAUDE.md."
  },
  {
    "id": 74,
    "category": "Course: Agent Skills — Skills vs Features",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.2",
    "question": "Your team wants Claude Code to create tickets in your issue tracker, and also to follow your house style when writing release notes. A teammate proposes building both as skills. What role do MCP servers play compared to skills here?",
    "options": [
      "MCP servers are the newer, more capable replacement for skills, so both the ticket creation and the release-notes style should move to MCP.",
      "MCP servers provide external tools and integrations — a different category entirely from Skills, which add knowledge and expertise.",
      "MCP servers and skills are interchangeable for most use cases, so the team should pick whichever is easier to maintain for both needs.",
      "MCP servers can only be used with enterprise-managed settings, while Skills are for individual developers."
    ],
    "optionNotes": [
      "MCP servers do not replace skills; they serve a different purpose.",
      "Correct. MCP servers supply external tools and integrations, which is a different category of thing from a skill's packaged knowledge and procedure.",
      "They are not interchangeable — one exposes external systems, the other packages instructions.",
      "MCP servers are not restricted to enterprise settings, and skills are not confined to individuals."
    ],
    "correct": 1,
    "answer": "MCP servers and Skills solve distinct problems: MCP servers expose external tools and system integrations (such as creating tickets in an issue tracker), whereas Skills package reusable domain knowledge, workflows, and style conventions (such as release-notes formatting). MCP does not replace Skills, the two are not interchangeable, and neither mechanism is restricted exclusively to enterprise or individual configurations."
  },
  {
    "id": 76,
    "category": "Course: Agent Skills — Skills vs Features",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "While setting up Claude Code, a teammate proposes putting everything into skills: the coding standards every session needs, a lint step that must run before each commit, and the issue-tracker integration. Which anti-pattern does this illustrate?",
    "options": [
      "Connecting too many MCP servers to a single project, which the issue-tracker integration would add to unnecessarily.",
      "Forcing everything into one feature (e.g., all into Skills) instead of combining the right feature for each use case.",
      "Loading more than three skills at the same time, which degrades skill matching once the session is underway.",
      "Using CLAUDE.md and skills in the same project, which creates two competing sources of instructions for Claude."
    ],
    "optionNotes": [
      "Several MCP servers is a manageable configuration question, not the anti-pattern being warned about.",
      "Correct. The anti-pattern is forcing everything through one mechanism instead of matching each need to the feature designed for it.",
      "There is no limit at which loading skills becomes a mistake.",
      "CLAUDE.md and skills are complementary by design and are meant to be used together."
    ],
    "correct": 1,
    "answer": "Don't force everything into skills (or any single feature) when another option fits better. Each feature handles its own specialty — CLAUDE.md for always-on rules, Skills for on-demand expertise, Hooks for events, Subagents for isolation, MCP for external tools. Combine them instead."
  },
  {
    "id": 78,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.1",
    "question": "Your support agent calls lookup_order and receives the order's status, but the harness's next API request resends only the customer's original message — the tool result is never included. Claude then replies as if it never looked the order up and asks the customer for the order number again. What is the root cause?",
    "options": [
      "lookup_order's error handling is misconfigured, so a successful lookup is being reported to the harness as an empty result.",
      "The system prompt omits an instruction telling the model to retain tool outputs from earlier turns in memory.",
      "The tool result was never appended to the conversation history before the next API call.",
      "The response's stop_reason was \"end_turn\" rather than \"tool_use\", so the harness treated the lookup as finished and discarded its output."
    ],
    "optionNotes": [
      "Error handling is irrelevant here — the tool succeeded; its result simply never reached the model.",
      "The Messages API is stateless across turns; system prompt instructions cannot restore a tool result the harness never sent in the messages array.",
      "Correct. The result was never appended to the history, so the next request carried no evidence the tool had ever run.",
      "stop_reason reports what the model intends; it does not transport the result of a call you have already executed."
    ],
    "correct": 2,
    "answer": "Because the Messages API is stateless, the agent harness must append both the model's tool_use block and the corresponding tool_result block to the conversation history before the next call; without the result in messages, Claude has no evidence the tool ran. It is not caused by error handling returning empty data, missing system-prompt retention instructions, or stop_reason discarding executed tool outputs."
  },
  {
    "id": 80,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.3",
    "question": "Reviewing your research system's traces, you find the coordinator invokes all four subagents — web search, document analysis, synthesis, and report generation — for every query. A request like \"What year was the company founded?\" still triggers the full pipeline and takes several minutes to answer. What should change?",
    "options": [
      "Run all four subagents in parallel instead of sequentially, so even a simple query only takes as long as the slowest subagent.",
      "The coordinator should dynamically select only the subagents needed based on query complexity.",
      "Cache each subagent's output by query, so repeated simple questions skip the pipeline after the first time they are asked.",
      "Reduce the number of available subagents to two."
    ],
    "optionNotes": [
      "Parallelizing unnecessary work makes it finish sooner but does not stop it being unnecessary.",
      "Correct. The coordinator should judge each query and invoke only the subagents it genuinely needs.",
      "Caching helps only on exact repeats; a fresh simple query still triggers the full pipeline.",
      "Cutting the roster to two removes capability rather than the habit of always using all of it."
    ],
    "correct": 1,
    "answer": "The coordinator should analyze each query's complexity and dynamically select only the subagents actually needed for that query, rather than always routing through the full pipeline regardless of what the request requires."
  },
  {
    "id": 87,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 5,
    "task": "1.6",
    "question": "Your CI review job must check every file in a pull request against the same fixed checklist — style, then tests, then security — in the same order every time, regardless of what it finds. Which task decomposition approach fits best?",
    "options": [
      "A single undivided review pass that checks style, tests, and security together in one prompt.",
      "Prompt chaining across fixed sequential steps, running style, tests, and security in a predetermined order.",
      "Dynamic adaptive decomposition that generates new review subtasks based on each step's intermediate findings.",
      "An orchestrator-workers pattern in which a coordinator decides at runtime which checks each file needs."
    ],
    "optionNotes": [
      "A single undivided pass mixes the three checks together, so you lose the fixed order and cannot check each stage on its own.",
      "Correct. The checks and their order are fixed and known in advance, which is exactly what prompt chaining is for.",
      "Adaptive decomposition earns its overhead only when the subtasks cannot be known up front; here they are fully specified.",
      "Letting a coordinator choose the checks at runtime adds variance to a process whose value comes from applying the same checks every time."
    ],
    "correct": 1,
    "answer": "Prompt chaining fits best because the review stages and their execution order are fixed and predictable in advance. A single undivided pass mixes the checks together and loses the fixed order, adaptive decomposition adds overhead meant for unpredictable discovery paths, and letting an orchestrator choose checks at runtime introduces unnecessary variance into a standardized CI gate."
  },
  {
    "id": 93,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.1",
    "question": "After executing a tool, a developer appends the tool's raw output as a new user-role text message rather than as a properly formatted tool_result content block tied to the original tool_use id. The next API request is rejected with a 400 error that points at the tool_use block. What's the fix?",
    "options": [
      "Wrap the raw tool output in XML tags inside the user message so Claude recognizes it as tool data.",
      "Move the tool output into the system prompt instead of the message history.",
      "Instruct Claude in the system prompt to summarize every tool output in an extra turn before continuing.",
      "Append tool results as tool_result blocks correlated to the originating tool_use id."
    ],
    "optionNotes": [
      "XML tags improve readability within prose, but they still fail to link the response to the originating tool_use id at the API protocol level.",
      "The system prompt is not where turn-by-turn results belong, and moving them there breaks the pairing entirely.",
      "Summarizing changes the content while leaving the structural problem — an unpaired result — exactly as it was.",
      "Correct. A result has to arrive as a tool_result block carrying the originating tool_use id, because that id is what links the answer to the question."
    ],
    "correct": 3,
    "answer": "Tool results must be sent as tool_result content blocks carrying the originating tool_use id so the API explicitly pairs each output with the call that requested it. Wrapping raw text in XML tags inside a user message, moving it into the system prompt, or asking Claude to summarize it still leaves the tool_use call structurally unpaired, so the API rejects the request."
  },
  {
    "id": 94,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.1",
    "question": "Your research agent's loop checks only two conditions: stop_reason == \"tool_use\" means continue, and anything else means finished. On a synthesis turn, a response stops early with stop_reason \"pause_turn\" instead of \"end_turn\", and the loop returns the incomplete output to the user as the final report. What should the loop do instead?",
    "options": [
      "Explicitly branch on \"tool_use\" and \"end_turn\", handling other stop_reason values such as \"pause_turn\" separately instead of treating them as finished.",
      "Validate the response against a minimum word count and expected section headings before returning it, re-prompting Claude whenever the report looks incomplete.",
      "Require the model to append a completion marker at the end of synthesis, continuing the loop whenever that marker is absent.",
      "Treat any response that includes text without tool_use blocks as finished, and re-run only when the assistant returns empty content."
    ],
    "optionNotes": [
      "Correct. Branching explicitly on 'tool_use' and 'end_turn' while handling values like 'pause_turn' separately prevents incomplete non-'end_turn' responses from being treated as finished reports.",
      "Checking word count and headings infers completion from fragile text heuristics rather than reading the authoritative stop_reason state.",
      "Requiring a text completion marker reintroduces brittle prose parsing instead of using the API's built-in stop_reason signal.",
      "Text without tool_use blocks still appears on paused or interrupted responses, so checking block presence cannot substitute for 'end_turn'."
    ],
    "correct": 0,
    "answer": "An agentic loop should explicitly treat \"tool_use\" as continue and \"end_turn\" as completed, handling other stop_reason values like \"pause_turn\" separately instead of assuming every non-\"tool_use\" state means done. Checking word counts or headings, requiring completion markers in prose, or inspecting content blocks for text without tool_use all rely on fragile heuristics that misclassify incomplete turns. Docs note: pause_turn comes from long-running server tools such as web search. Send the assistant response back unchanged in the next request so Claude continues. Source: platform.claude.com/docs/en/build-with-claude/handling-stop-reasons"
  },
  {
    "id": 95,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.1",
    "question": "Your agent's loop checks whether each response contains any tool-call syntax; if the response looks like plain prose, the loop assumes the task is done. It breaks whenever Claude explains its reasoning in prose before making a tool call in the same turn. What is the correct signal to use instead?",
    "options": [
      "Instruct Claude never to include prose alongside a tool call in the same turn, so any prose reliably means the task is finished.",
      "Require tool calls to always come before any explanatory text, and check only the first content block of each response.",
      "stop_reason, rather than the shape of the response text.",
      "A more precise regular expression that recognizes code-like tool-call syntax anywhere in the response, including after prose."
    ],
    "optionNotes": [
      "Forbidding prose alongside tool calls fights a normal, useful behaviour instead of reading the signal that already exists.",
      "Mandating an ordering is another shape-based heuristic, and it breaks the moment the model varies its phrasing.",
      "Correct. stop_reason states the model's intent directly, so there is no need to infer it from what the text looks like.",
      "A better regex is still a regex over prose — the approach is what is wrong, not its precision."
    ],
    "correct": 2,
    "answer": "stop_reason is the authoritative signal for whether Claude intends to call a tool (\"tool_use\") or has finished (\"end_turn\") — inferring intent from the shape of the response text is unreliable regardless of the heuristic used."
  },
  {
    "id": 96,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.1",
    "question": "A team debates hardcoding a decision tree (\"if the message mentions 'refund', call process_refund; if it mentions 'order status', call lookup_order\") versus letting Claude choose tools from the full conversation context. A message says \"I want to cancel my order because it hasn't shipped, and I'd like a refund\" — requiring both lookup_order and process_refund plus a shipment check. Why does the model-driven approach handle this better?",
    "options": [
      "Neither approach handles it as written; the message should first be split into two separate requests, one per intent, before any tool is chosen.",
      "It doesn't need to: extending the decision tree with an \"and\" branch for messages that mention both refund and order status covers this case.",
      "Claude should be asked to pick only the single highest-priority tool.",
      "A decision tree can only match one predefined branch, while model-driven reasoning can recognize multiple tools are needed at once."
    ],
    "optionNotes": [
      "Splitting the message discards the fact that the two concerns share a customer and a context.",
      "Adding an 'and' branch patches this one combination while leaving every unanticipated one broken.",
      "Forcing a single tool guarantees one of the customer's two stated problems goes unaddressed.",
      "Correct. A decision tree fires one predefined branch, whereas reasoning over the full context lets the model see that two tools are needed and call both."
    ],
    "correct": 3,
    "answer": "A pre-configured decision tree can only match single predefined trigger phrases and picks one branch, whereas letting Claude reason over the full context lets it recognize the message requires multiple tools and call them appropriately, not based on a keyword match."
  },
  {
    "id": 99,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.2",
    "question": "Your coordinator runs the research pipeline once, produces a report, and returns it to the user immediately. Users report that some reports have obvious gaps — a requested comparison section missing, or a whole region of the market ignored — that a single read-through would have caught. What pattern should the coordinator implement?",
    "options": [
      "A self-assessed confidence gate where the synthesis agent scores its own draft and returns it once above a threshold.",
      "An iterative refinement loop where the coordinator evaluates the synthesis output for coverage gaps and re-delegates targeted follow-ups.",
      "A fixed two-pass pipeline that runs a predetermined second sweep across all search subagents after initial synthesis before returning the report.",
      "A wider initial fan-out that dispatches additional parallel search subagents on the first pass to broaden topic coverage upfront."
    ],
    "optionNotes": [
      "Self-reported confidence is poorly calibrated, and it is exactly on missed areas that a model is unaware of its own gap.",
      "Correct. Evaluating the synthesis for gaps and re-delegating targeted follow-ups closes coverage omissions before the report is returned.",
      "A fixed second pass across all subagents wastes calls when pass one is complete and fails to target specific gaps or iterate if gaps remain.",
      "More subagents on the first pass widens initial fan-out without adding any mechanism to notice and repair omissions discovered during synthesis."
    ],
    "correct": 1,
    "answer": "The coordinator should implement an iterative refinement loop that evaluates the synthesis output for missing sections or regional gaps and re-delegates targeted follow-up searches until coverage is sufficient. Self-reported confidence scores miss blind spots, a fixed two-pass sweep wastes work without targeting or iterating on actual gaps, and a wider initial fan-out cannot catch post-synthesis omissions."
  },
  {
    "id": 100,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.2",
    "question": "Your coordinator assigns the same instruction, \"research the competitive landscape,\" to two web-search subagents running in parallel. When their outputs are combined, most of the sources and findings appear twice, and the run cost nearly double what it should have. How should the coordinator have assigned this work?",
    "options": [
      "Let both subagents research the full landscape, then merge their outputs and have Claude deduplicate the overlapping findings afterwards.",
      "Have the two subagents message each other at the start and agree between themselves how to divide the competitive landscape.",
      "Run only one subagent for the entire competitive landscape research.",
      "Partition the research scope across subagents by assigning distinct subtopics to each."
    ],
    "optionNotes": [
      "Deduplicating afterwards pays for the duplicated work first and only hides it at the end.",
      "Letting the two agents divide the work between them moves the decision away from the coordinator that should own it.",
      "One agent for the whole landscape removes the overlap by removing the parallelism that made it fast.",
      "Correct. Assigning each subagent a distinct subtopic prevents the duplication at source rather than cleaning it up later."
    ],
    "correct": 3,
    "answer": "The coordinator should partition the research scope across subagents by assigning distinct subtopics or source types to each — for example, direct competitors to one agent and adjacent market entrants to another — rather than giving multiple agents the same broad assignment."
  },
  {
    "id": 101,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.2",
    "question": "Your coordinator always invokes the same three subagents for every request, because your team assumed uniform behavior would be simpler to maintain. A batch of simple single-fact queries now takes as long, and costs as much, as complex multi-part research requests. What principle is being violated?",
    "options": [
      "Simple queries should never reach the research system; they should be redirected to a separate, non-agentic FAQ system before the coordinator sees them.",
      "Repeated queries should be served from a cache, so identical simple questions skip the subagents entirely after the first run.",
      "The subagents should be consolidated into fewer, more general-purpose agents.",
      "The coordinator should dynamically decide which subagents to invoke based on each query's actual complexity."
    ],
    "optionNotes": [
      "Redirecting simple queries elsewhere maintains two systems to avoid making one decision well.",
      "Caching helps with repeats but does nothing for a novel simple query that still triggers all three agents.",
      "Consolidating into general-purpose agents trades tool-selection reliability for a smaller roster.",
      "Correct. The coordinator should assess each request and invoke only the subagents it actually requires."
    ],
    "correct": 3,
    "answer": "The coordinator should analyze each query's actual requirements and dynamically decide which subagents to invoke, rather than routing every request through the same fixed set regardless of complexity — uniformity for its own sake trades away real cost and latency savings on simpler requests."
  },
  {
    "id": 102,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.2",
    "question": "Your document-analysis subagent hits an error partway through its task. It cannot see what the web-search subagent found, has no way to know whether the coordinator would prefer it to retry, skip, or abort, and reports failures differently each time. What architectural principle addresses this?",
    "options": [
      "Have each subagent handle its own errors independently without coordinator involvement.",
      "Restart the entire pipeline whenever any single subagent errors.",
      "Give the document-analysis subagent direct access to the web-search subagent's raw output.",
      "A hub-and-spoke architecture where the coordinator centrally manages communication and error handling."
    ],
    "optionNotes": [
      "Independent error handling is what produces the current situation: a failure nobody upstream can see or act on.",
      "Restarting everything on any single error discards completed work and makes the system brittle.",
      "Direct access between subagents adds an uncoordinated channel and still leaves errors unhandled centrally.",
      "Correct. Hub-and-spoke puts the coordinator in the middle, where it can see failures, hold the wider context, and decide the recovery."
    ],
    "correct": 3,
    "answer": "A hub-and-spoke architecture, where the coordinator manages all inter-subagent communication and error handling centrally — this gives the coordinator, rather than each isolated subagent, the full picture needed to make a sensible recovery decision."
  },
  {
    "id": 103,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.2",
    "question": "To simplify your coordinator, you made the report-generation subagent responsible for merging and reconciling the outputs of the search and analysis subagents before it writes the report. Now, when two subagents return conflicting findings, each report resolves the conflict differently and you cannot trace why. What is the fix?",
    "options": [
      "Have the search and analysis subagents agree on a shared output format before they finish, so their findings cannot conflict when merged.",
      "Result aggregation should be owned by the coordinator, not delegated to an individual subagent.",
      "Give the report-generation subagent read access to the coordinator's full history, so it has the context to reconcile conflicts consistently.",
      "Skip aggregation and let the final report include all raw subagent outputs."
    ],
    "optionNotes": [
      "A shared output format helps consistency but does not decide who reconciles conflicting findings.",
      "Correct. Aggregation belongs to the coordinator, which holds the full picture; a subagent reconciling its peers' work is acting outside its role.",
      "Handing a subagent the coordinator's history blurs the boundary instead of restoring it.",
      "Emitting every raw output skips reconciliation entirely and pushes the work onto the reader."
    ],
    "correct": 1,
    "answer": "Result aggregation is properly the coordinator's responsibility, not an individual subagent's — the coordinator, which orchestrated the delegation in the first place, should own reconciling and merging subagent outputs before any downstream synthesis or writing occurs."
  },
  {
    "id": 104,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.2",
    "question": "A team debugging why a multi-agent research pipeline occasionally produces incomplete reports finds that because every subagent's input and output passes through the coordinator, they can trace exactly which subagent received which instructions and what it returned, quickly isolating the failure to a single misconfigured subagent prompt. What architectural choice made this debugging possible?",
    "options": [
      "Using a larger model for the coordinator than for the subagents.",
      "Running all subagents sequentially rather than in parallel.",
      "The team's logging framework, independent of the agent architecture.",
      "Routing all subagent communication through the coordinator (hub-and-spoke) enabled full observability."
    ],
    "optionNotes": [
      "Model size affects the quality of the coordinator's decisions, not whether its traces capture the pipeline.",
      "Sequential execution changes timing, not visibility.",
      "The logging framework records what passes through it; what makes everything pass through one place is the architecture.",
      "Correct. Because every message crosses the coordinator, one trace covers the whole pipeline — that observability is a property of hub-and-spoke."
    ],
    "correct": 3,
    "answer": "Routing all subagent communication through the coordinator (hub-and-spoke architecture) gives full observability into every step of the pipeline — a decentralized, direct-communication design would not offer this same traceability."
  },
  {
    "id": 105,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.3",
    "question": "Your coordinator spawns web-search, document-analysis, and synthesis subagents, but all three share the same system prompt and tool access and differ only in the task text passed at runtime. Traces show the web-search subagent regularly calling document-parsing tools it has no use for. What is the architectural fix?",
    "options": [
      "Shorten the shared system prompt, since a long prompt covering all three roles is what makes the web-search subagent ambiguous about its job.",
      "Merge all three subagent types into a single generalist agent.",
      "Each subagent type should have its own AgentDefinition with its own prompt and tool restrictions.",
      "Add stronger, more specific instructions to the task text passed at runtime, spelling out which tools each subagent should and should not use."
    ],
    "optionNotes": [
      "A shorter shared prompt is still shared, so every agent keeps the same undifferentiated role.",
      "One generalist agent abandons specialization rather than defining it.",
      "Correct. Each subagent type needs its own AgentDefinition — its own system prompt and tool restrictions — so its role is configured rather than merely described.",
      "Role instructions in the per-task text are advisory and have to be repeated on every invocation."
    ],
    "correct": 2,
    "answer": "Each subagent type should have its own AgentDefinition — its own description, system prompt, and tool restrictions — rather than all subagent types sharing one generic configuration differentiated only by runtime task text."
  },
  {
    "id": 107,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.4",
    "question": "Your web-search subagent returns its findings to the synthesis subagent as one long block of prose, with source URLs and publication dates mentioned inline and inconsistently. The final reports have garbled or missing citations because synthesis cannot reliably tell which claim came from which source. What should the search subagent's output look like instead?",
    "options": [
      "Return structured data with distinct fields for claim and metadata, rather than unstructured prose.",
      "Have the search subagent write the report directly instead of passing findings to synthesis.",
      "Instruct the synthesis agent to re-derive citations by re-searching each claim.",
      "Reduce the number of sources the search subagent returns."
    ],
    "optionNotes": [
      "Correct. Returning claims and their metadata as distinct fields preserves attribution instead of leaving it buried in prose.",
      "Having the search agent write the report removes the synthesis step rather than fixing the handoff into it.",
      "Re-searching every claim to rebuild citations pays for the same work twice and may not reproduce the original source.",
      "Fewer sources reduces how much attribution is lost without preserving any of what remains."
    ],
    "correct": 0,
    "answer": "The search subagent should return structured data that separates content from metadata — distinct fields for the claim, source URL, document name, and page number — rather than a single unstructured prose block, so downstream agents can preserve attribution reliably."
  },
  {
    "id": 110,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.3",
    "question": "Your developer-productivity agent spawns a subagent to \"fix the failing test\" without telling it which test is failing, what the error output was, or which files are relevant — the coordinator assumed the subagent would see that information automatically. The subagent has to re-discover everything from scratch. What's the correct practice here?",
    "options": [
      "Spawn the subagent on a more capable model, so it can infer which test is failing and why from the state of the repository.",
      "Explicitly provide the specific failing test, error output, and file references in the subagent's prompt.",
      "Increase the subagent's maximum turn limit so it has enough iterations to run the test suite and rediscover the relevant files itself.",
      "Configure subagents to receive the coordinator's full conversation history by default, so nothing the coordinator saw is ever missing."
    ],
    "optionNotes": [
      "No model can infer which test failed when the failure output was never provided.",
      "Correct. The failing test, its error output, and the relevant files have to be in the prompt, because that is all the subagent can see.",
      "Raising the turn limit only lets the subagent spend more iterations rediscovering what the coordinator already knows instead of fixing the test directly.",
      "Inheriting the parent's whole history by default is not how subagents work, and would defeat the isolation they exist for."
    ],
    "correct": 1,
    "answer": "Subagents start with an isolated context window and do not automatically inherit the coordinator's conversation history or prior tool outputs, so the coordinator must explicitly pass the failing test name, error output, and relevant file paths in the subagent's prompt. Stronger models cannot guess unseen failures, raising turn limits only funds redundant rediscovery, and inheriting full parent history breaks context isolation."
  },
  {
    "id": 112,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.3",
    "question": "One of your research subagents tries to delegate part of its work to a further subagent, and the call fails. Your design routes all inter-agent work through a coordinator. What is the correct way to meet that need?",
    "options": [
      "Add \"Task\" to that subagent's own allowed tools so it can spawn the further subagent directly.",
      "Have the subagent use fork_session to branch off a helper, since Task is reserved for the coordinator.",
      "Have the subagent return the extra work it needs to the coordinator, which spawns the further subagent and passes its result back.",
      "Give the subagent the coordinator's full tool list, so it inherits the coordinator's ability to delegate."
    ],
    "optionNotes": [
      "Subagents are not meant to spawn subagents of their own, and doing so would bypass the coordinator's observability and error handling.",
      "fork_session branches a session to explore divergent approaches from a shared baseline; it is not a delegation mechanism.",
      "Correct. In hub-and-spoke orchestration the coordinator owns delegation: the subagent reports what it still needs, and the coordinator spawns the further subagent and routes the result.",
      "Subagents do not inherit the coordinator's configuration or context automatically, and widening a subagent's tools would still not make nested delegation the right design."
    ],
    "correct": 2,
    "answer": "Delegation belongs to the coordinator. A subagent that needs more work done returns that need to the coordinator, which spawns the further subagent (with an explicit prompt, since subagents do not inherit context) and passes the result back. Giving subagents their own Task access bypasses the hub-and-spoke control that provides observability and consistent error handling; fork_session is for branching a shared baseline, not delegating; and subagents do not inherit the coordinator's tools. Naming note: Claude Code and the Agent SDK now call the subagent tool Agent (it was Task); the exam guide still says Task."
  },
  {
    "id": 116,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.4",
    "question": "Your extraction system must validate each extracted record before it is written to the downstream system, but validation is currently just a step in the system prompt (\"please validate before writing\"). Under complex multi-document requests, the agent occasionally writes a record without validating it first. What architectural distinction is at play, and what's the fix?",
    "options": [
      "Reorder the system prompt so the validation instruction appears first and is restated as the most important rule.",
      "Add a hook or gate that physically blocks the write until validation has completed.",
      "Move the agent to a higher-capability model, which is far less likely to skip a step under complex multi-document requests.",
      "Add a reminder to validate immediately before the write step in every prompt, so the instruction is fresh when it matters."
    ],
    "optionNotes": [
      "Reordering instructions changes emphasis, not whether the step can be skipped.",
      "Correct. A gate that blocks publishing until validation has completed makes the ordering structural rather than advisory.",
      "A stronger model skips the step less often, which is still sometimes.",
      "A reminder immediately before the step is one more instruction competing for attention."
    ],
    "correct": 1,
    "answer": "This is the difference between prompt-based guidance and programmatic enforcement — a hook or prerequisite gate that physically blocks the downstream write until validation has completed provides a deterministic guarantee that prompt instructions, however clear, cannot."
  },
  {
    "id": 120,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.5",
    "question": "Your developer-productivity agent has a delete_file tool it needs for legitimate cleanup work. You must guarantee delete_file is never called on any file under config/production/, however the agent's reasoning leads it there. What mechanism provides this guarantee?",
    "options": [
      "Remove delete_file from the agent's allowed tools entirely, and have engineers perform any cleanup deletions by hand.",
      "A tool call interception hook that blocks delete_file calls targeting the protected path pattern.",
      "Require the agent to ask the engineer for confirmation before every delete_file call, whatever path it targets.",
      "Add a prominent warning to the system prompt listing the protected production paths that must never be deleted."
    ],
    "optionNotes": [
      "Removing the tool takes away cleanup work the agent is supposed to perform.",
      "Correct. Intercepting the call and blocking only those targeting the protected paths preserves the capability while making the boundary absolute.",
      "Per-call confirmation makes a human the gate on every routine deletion, which does not scale.",
      "A warning in the system prompt is guidance, and the requirement here is a guarantee."
    ],
    "correct": 1,
    "answer": "A tool call interception hook that inspects outgoing delete_file calls and blocks any call whose target path matches the protected pattern, before the tool actually executes — this enforces the restriction regardless of the agent's reasoning path."
  },
  {
    "id": 123,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.5",
    "question": "Your team implemented a single hook that runs after a tool has executed, and uses it both to block policy-violating refunds and to normalize the data tools return. Normalization works, but some non-compliant refunds still go through before the hook catches them. What is the issue?",
    "options": [
      "The hook is registered on the subagent; moving it to the coordinator would let it see each refund before the subagent acts on it.",
      "The refund tool needs a hard-coded maximum on its amount parameter, since a hook cannot enforce a numeric limit on its own.",
      "The hook needs a higher execution priority, so it runs before the tool's own internal logic has finished processing the refund.",
      "Blocking must happen before execution (a pre-call hook); normalization is a separate PostToolUse step."
    ],
    "optionNotes": [
      "Moving the hook between agent levels does not change that it still runs after execution.",
      "A hard maximum on the tool helps that one rule and does nothing for normalization.",
      "Execution ordering within the tool is irrelevant when the hook fires only once the tool has finished.",
      "Correct. Blocking must happen before the call executes, whereas normalization is inherently after it — they are two different hook points, not one."
    ],
    "correct": 3,
    "answer": "Blocking a policy-violating tool call needs to happen before the tool executes, while normalizing tool results happens after the tool has already run (PostToolUse) — these are two distinct interception points, and an after-the-fact hook can't prevent an action that already executed."
  },
  {
    "id": 124,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.3",
    "question": "Your on-call assistant, built with the Agent SDK, investigates production incidents by working through a fixed five-step checklist in order, whatever it finds. On one incident, step two reveals the root cause immediately, but the agent still spends twenty minutes on steps three to five against unrelated systems. What decomposition approach would have avoided this?",
    "options": [
      "Parallel execution of all five checklist steps simultaneously so unrelated checks finish sooner without waiting on earlier steps.",
      "A condensed three-step static checklist that drops lower-priority diagnostics while keeping a predetermined execution order.",
      "An adaptive investigation plan that determines follow-up steps dynamically based on intermediate discoveries.",
      "A fixed five-step checklist paired with a prompt rule instructing the agent to exit early once a root cause appears."
    ],
    "optionNotes": [
      "Running all five steps in parallel still executes every unnecessary check against unrelated systems instead of adapting the plan to step two's finding.",
      "A shorter fixed checklist still cannot adapt to unexpected incident paths and risks omitting checks that other incidents actually need.",
      "Correct. An adaptive plan generates the next step from what has actually been discovered, avoiding wasted work once step two reveals the root cause.",
      "An early-exit rule on a fixed checklist still forces linear progression up to a match and cannot branch dynamically toward novel causes."
    ],
    "correct": 2,
    "answer": "An adaptive investigation plan lets the agent generate and select its next diagnostic steps from intermediate discoveries, stopping or pivoting as soon as step two exposes the root cause. Parallelizing all five steps still wastes calls on unrelated systems, condensing to a shorter fixed list drops potentially needed diagnostics, and adding an early-exit prompt rule to a rigid checklist cannot branch dynamically for novel incidents."
  },
  {
    "id": 125,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.6",
    "question": "Your extraction system must check every incoming legal contract for the same fixed set of concerns — indemnification clauses, termination terms, and liability caps — with no variation in what is checked. You are deciding between a fixed prompt chain and dynamic adaptive decomposition. Which fits better, and why?",
    "options": [
      "Prompt chaining, but only if the contracts are under a certain page count.",
      "Neither approach is appropriate; a single-pass review is sufficient for fixed criteria.",
      "Prompt chaining, since the review criteria are fixed and identical across every contract.",
      "Dynamic decomposition, since legal contracts can vary significantly in structure."
    ],
    "optionNotes": [
      "Page count is irrelevant — what makes chaining appropriate is that the criteria are fixed.",
      "A single pass across several distinct concerns is exactly where depth becomes uneven.",
      "Correct. The criteria are identical for every contract, so a fixed sequence of focused passes fits precisely.",
      "Structural variation between contracts does not change that the same three concerns are checked every time."
    ],
    "correct": 2,
    "answer": "Prompt chaining fits better here, since the review criteria are fixed, predictable, and identical across every contract — dynamic adaptive decomposition is suited to open-ended tasks where the right subtasks can't be known in advance, which isn't the case here."
  },
  {
    "id": 126,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.6",
    "question": "Your analytics agent is asked to \"investigate why our conversion rate dropped last week.\" The cause could be anything from a pricing-page bug to a marketing campaign change to a payment processor outage, and which area matters most is unknown at the start. What decomposition strategy fits, and why not a fixed alternative?",
    "options": [
      "Neither approach; this task should be handled by a human analyst instead of an agent.",
      "Prompt chaining, using a comprehensive fixed checklist covering every possible cause.",
      "Dynamic adaptive decomposition, since the right subtasks can't be known in advance here.",
      "Dynamic decomposition, but only after a prompt chain has first ruled out common causes."
    ],
    "optionNotes": [
      "Agents are well suited to this; the question is which decomposition strategy, not whether to use one.",
      "A checklist covering every possible cause cannot be written, because the plausible causes span unrelated systems.",
      "Correct. The right next step depends on what each finding reveals, which is the defining case for adaptive decomposition.",
      "Running a fixed chain first spends effort on causes the first real finding may immediately rule out."
    ],
    "correct": 2,
    "answer": "Dynamic adaptive decomposition fits, since the actual subtasks needed depend entirely on what's discovered during investigation — a fixed prompt chain would require knowing the right sequence of checks in advance, which isn't possible for an open-ended diagnostic task like this."
  },
  {
    "id": 127,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.6",
    "question": "A team defends their fixed, rigid investigation checklist as more predictable and easier to test than letting the agent adaptively generate subtasks. What's the counterargument for why adaptive investigation plans are valuable specifically for open-ended tasks, despite being less predictable?",
    "options": [
      "Adaptive plans are valuable because they eliminate the need for any decomposition at all.",
      "Rigid checklists miss unanticipated situations or waste effort after the real issue is already found.",
      "Adaptive plans are valuable because they always run faster than fixed checklists.",
      "Adaptive plans are valuable primarily because they use fewer total tool calls than fixed checklists."
    ],
    "optionNotes": [
      "Adaptive planning still decomposes — it decides the subtasks later rather than not at all.",
      "Correct. A rigid checklist misses situations nobody anticipated and keeps working through steps after the real cause is already found.",
      "Adaptive plans are not inherently faster; they are more likely to be aimed at the right thing.",
      "Tool-call count is not the advantage — an adaptive plan may use more or fewer depending on what it finds."
    ],
    "correct": 1,
    "answer": "For genuinely open-ended tasks, the right subtasks can't be fully known in advance — a rigid checklist either misses situations it wasn't designed for or wastes effort completing irrelevant steps once the real issue is found, while an adaptive plan stays relevant to what's actually discovered."
  },
  {
    "id": 131,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.7",
    "question": "You resume a session to continue work on a feature branch, without mentioning that a teammate merged conflicting changes to two files Claude previously analyzed. Claude keeps reasoning about those files as they were, and its suggestions do not apply cleanly. What is the correct practice when resuming?",
    "options": [
      "Explicitly inform the resumed session which specific files changed, for targeted re-analysis.",
      "Avoid resuming sessions on shared feature branches entirely, since teammates' merges will always leave the session's picture out of date.",
      "Use fork_session instead of resuming, since a fork detects files changed since the original session and re-reads them automatically.",
      "Ask Claude to re-read the entire repository before continuing, so every file it reasons about reflects the merged state."
    ],
    "optionNotes": [
      "Correct. Telling the session precisely which files changed gets those re-read while the rest of its context stays useful.",
      "Avoiding resumption on shared branches gives up a valuable technique to dodge one manageable problem.",
      "No session automatically detects that files changed underneath it; forking does not add that.",
      "Re-reading the whole repository is expensive and unnecessary when only two files moved."
    ],
    "correct": 0,
    "answer": "Explicitly inform the resumed session about which specific files changed since the last session, so Claude performs targeted re-analysis of just those files, rather than assuming the previously analyzed state of every file is still accurate."
  },
  {
    "id": 132,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 2,
    "task": "1.7",
    "question": "Your team uses Claude Code on a long-running feature, and at the start of each work session you must decide whether to resume the prior Claude Code session or start a new one with an injected summary. What should drive that decision?",
    "options": [
      "Always start fresh, since injected summaries are strictly more reliable than resumed context.",
      "Whether the prior context is still mostly valid, versus having gone stale.",
      "Base the decision on which approach uses fewer tokens for that specific session.",
      "Always resume if the session is less than 24 hours old, and always start fresh otherwise."
    ],
    "optionNotes": [
      "Injected summaries are not strictly better — they lose detail that resumed context retains.",
      "Correct. The question is whether the prior context is still largely true; if it has gone stale, a summary is more reliable than it.",
      "Token count is a poor basis for a decision about correctness.",
      "Elapsed time is a weak proxy — a day-old session can be badly stale, and a week-old one perfectly valid."
    ],
    "correct": 1,
    "answer": "Resume when the prior context — including tool results and file state — is still mostly valid and hasn't gone stale; start fresh with an injected structured summary when the prior tool results are stale, such as after significant time has passed or other changes were made to relevant files."
  },
  {
    "id": 133,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.7",
    "question": "Engineers on your team have been treating --resume <session-name> and fork_session as interchangeable. One resumed the same investigation in two terminals to try two fixes, and the fixes' context bled into each other. How should the two actually differ in usage?",
    "options": [
      "fork_session is a faster version of --resume with less overhead, so it should be preferred whenever an existing session is picked up again.",
      "--resume continues one named thread; fork_session branches off a shared baseline for divergent exploration.",
      "--resume needs a session name, while fork_session needs an AgentDefinition, so fork_session is only available to Agent SDK subagents.",
      "--resume is for an individual's own sessions, while fork_session shares a session with teammates so several people can work in it."
    ],
    "optionNotes": [
      "Forking is not a faster resume; it produces a different topology.",
      "Correct. Resuming continues a single named thread, while forking branches a shared baseline into independent lines of work.",
      "Neither requires an AgentDefinition; that configures subagents, not sessions.",
      "The distinction is about branching versus continuing, not about personal versus shared use."
    ],
    "correct": 1,
    "answer": "--resume continues a specific named prior conversation as a single ongoing thread, while fork_session creates a new, independent branch from a shared baseline so multiple divergent approaches can be explored separately without affecting each other — they serve different purposes and aren't interchangeable."
  },
  {
    "id": 134,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.7",
    "question": "You need to try three different approaches to a complex data-migration script, all building on the same codebase analysis, which took a long session to complete. Re-running that analysis three times, once per approach, would be wasteful. How does fork_session help here specifically?",
    "options": [
      "It reduces the token cost of each request in the forked sessions, which makes running three separate analyses affordable.",
      "It runs the three approaches in parallel automatically and merges their results back into the original session when they finish.",
      "It is required before --resume can be used on a session more than once, so it is what allows the analysis to be reused three times.",
      "Each approach branches off the same completed baseline, avoiding redoing the expensive analysis."
    ],
    "optionNotes": [
      "Forking does not change what any individual call costs.",
      "Forking creates independent branches; it does not itself schedule them to run concurrently.",
      "Forking and resuming are alternatives, not a required sequence.",
      "Correct. All three approaches branch off the one completed analysis, so the expensive exploration is paid for once."
    ],
    "correct": 3,
    "answer": "fork_session lets each of the three approaches branch off from the single already-completed analysis baseline, avoiding the need to redo that expensive initial work for every approach, while still keeping each approach's subsequent exploration isolated from the others."
  },
  {
    "id": 135,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.7",
    "question": "Engineers on your developer-productivity team want to avoid staleness by starting an entirely new session with zero prior context every time they return to a task. What is the downside of always doing this instead of using --resume when appropriate?",
    "options": [
      "It discards still-valid codebase understanding and task progress, forcing the agent to repeat expensive discovery across sessions.",
      "It disables automatic loading of project CLAUDE.md instructions and rules, requiring manual re-injection at the start of every task.",
      "It blocks the use of fork_session on future subtasks, because session branching is only supported inside resumed threads.",
      "It drops any git branch state and local file edits made in the prior session, reverting the workspace to its initial state."
    ],
    "optionNotes": [
      "Correct. Always starting fresh discards valid codebase knowledge and task context, forcing redundant re-exploration instead of continuing efficiently with --resume.",
      "CLAUDE.md and .claude/rules/ load automatically into every new session; only conversation history and prior exploration are lost.",
      "fork_session can branch any active session once established; the real downside of always starting fresh is losing valid exploration already done.",
      "Starting a new Claude Code session clears conversation history only; local file edits and git state on disk remain intact."
    ],
    "correct": 0,
    "answer": "Always starting fresh when prior context is still valid discards useful codebase understanding and forces redundant file exploration; --resume (or a concise summary handoff when context is partly stale) preserves valid progress. New sessions still load CLAUDE.md automatically, can still use fork_session later, and never revert local file edits or git state on disk."
  },
  {
    "id": 136,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.1",
    "question": "Your support agent has two tools: check_status (description: \"Gets status\") and get_details (description: \"Gets details\"). Production logs show it calling the wrong one for a given request, alternating unpredictably even for near-identical phrasing. What is the most likely explanation?",
    "options": [
      "Tool descriptions are the primary selection mechanism, and these are too minimal to differentiate reliably.",
      "The agent's temperature is too high for tool selection, so it samples between two plausible tools differently on near-identical requests.",
      "The two tools should be merged into a single tool immediately.",
      "The system prompt lacks an explicit routing table that maps customer phrasings to check_status or get_details."
    ],
    "optionNotes": [
      "Correct. \"Gets status\" and \"Gets details\" are too minimal to differentiate, and descriptions are the primary selection mechanism.",
      "Temperature is not what makes the model choose between two under-described tools.",
      "Merging the two tools is premature when the immediate cause is inadequate descriptions.",
      "A routing table in the prompt bypasses the model's own selection rather than fixing what it selects on."
    ],
    "correct": 0,
    "answer": "Tool descriptions are the primary mechanism Claude uses to select between tools; with descriptions this minimal, there isn't enough information to reliably differentiate when each tool applies, so selection becomes effectively arbitrary."
  },
  {
    "id": 138,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 6,
    "task": "2.1",
    "question": "Your extraction system exposes summarize_document (description: \"Summarizes a document\") and extract_key_points (description: \"Extracts key points from a document\"). The agent calls one seemingly at random for requests that could reasonably fit either. What change most directly fixes this tool-selection ambiguity?",
    "options": [
      "Remove one of the two tools from the agent's configuration so only a single general document-distillation tool remains available.",
      "Instruct the agent in the system prompt to invoke both tools in parallel on every request and merge their outputs downstream.",
      "Normalize incoming documents into a single plain-text schema before calling the model so formatting differences no longer skew tool selection.",
      "Expand both tool descriptions with distinct output expectations, example requests, and explicit boundaries specifying when to use each tool."
    ],
    "optionNotes": [
      "Removing one tool discards a distinct capability when both executive summaries and structured key-point extraction are genuinely needed.",
      "Calling both tools on every document wastes latency and tokens when a caller only requested one output format.",
      "Input format normalization does not help the model decide between two tools whose descriptions fail to distinguish their roles.",
      "Correct. Tool descriptions drive selection; expanding them with concrete output shapes, examples, and boundary criteria gives the model clear routing signals."
    ],
    "correct": 3,
    "answer": "Tool descriptions are the primary mechanism Claude uses to select among tools; when two descriptions overlap vaguely, selection becomes erratic. Expanding each description with expected output formats, example queries, and explicit boundaries fixes the root cause directly. Removing a tool sacrifices needed functionality, running both wastes calls, and normalizing input text leaves the ambiguous tool descriptions unresolved."
  },
  {
    "id": 142,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 6,
    "task": "2.1",
    "question": "Your extraction system's single analyze_document tool handles data extraction, summarization, and claim verification, chosen by a mode parameter the agent frequently sets incorrectly. What's the recommended fix?",
    "options": [
      "Split the generic tool into purpose-specific tools, each with a defined input/output contract.",
      "Reduce the mode parameter to two values by folding summarization into extraction, so there are fewer modes to confuse.",
      "Document the mode parameter's valid values and when to use each in the tool's description, keeping the single tool.",
      "Make the most commonly used mode the default, so the agent only has to set the parameter for the rarer cases."
    ],
    "optionNotes": [
      "Correct. Split the overloaded tool into purpose-specific tools, each with a defined input/output contract, so selection is by tool rather than by a hidden mode.",
      "Cutting the mode values from three to two leaves the same overloaded design with fewer options.",
      "Better documentation of the mode parameter does not remove the mode-selection problem.",
      "Defaulting to the common mode ignores the cases that need the others."
    ],
    "correct": 0,
    "answer": "Split the generic tool into purpose-specific tools with defined input/output contracts — for example, extract_data_points, summarize_content, and verify_claim_against_source — so each has a clear, unambiguous role instead of relying on a mode parameter."
  },
  {
    "id": 144,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 6,
    "task": "2.2",
    "question": "When your MCP extraction tool fails to parse a document, it returns the failure the same way it returns a success — no distinguishing marker, just different text. The agent sometimes treats the failure text as extracted content. What MCP mechanism should the tool use instead?",
    "options": [
      "A standardized text prefix such as \"ParseError:\" at the beginning of the returned content block.",
      "The MCP isError flag on the tool result, explicitly marking the response as a failure.",
      "An HTTP 500 transport status code returned directly to the MCP client instead of a tool result.",
      "An unhandled server exception that crashes the tool invocation and halts the agent loop."
    ],
    "optionNotes": [
      "Relying on a prose prefix like \"ParseError:\" still forces the model to infer failure from text rather than reading a structured protocol flag.",
      "Correct. Setting the MCP isError flag on the tool result marks the response as a failure at the protocol level so the agent never mistakes it for extracted data.",
      "An HTTP 500 transport error bypasses structured MCP tool-result handling rather than giving the agent a recoverable tool-level error.",
      "Throwing an unhandled exception breaks the loop instead of returning a structured, recoverable failure signal."
    ],
    "correct": 1,
    "answer": "MCP tools should signal execution failures using the protocol's isError flag on the tool result rather than relying on the model to infer failure from prose. Text prefixes like \"ParseError:\" can still be misread as document content, while HTTP 500 transport errors or unhandled server exceptions break the loop instead of letting the agent recover from the parse failure."
  },
  {
    "id": 147,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.2",
    "question": "Your developer-productivity agent retries every failed tool call exactly three times before giving up, including calls to your issue-tracker MCP server that failed because the requested ticket does not exist and never will. What should the tool's error response include to prevent this waste?",
    "options": [
      "A suggested client retry cap instructing the agent to attempt the call at most once more before stopping.",
      "Structured metadata indicating whether the specific error condition is retryable.",
      "A recommended backoff interval in milliseconds telling the agent how long to pause before retrying the request.",
      "A suggested fallback tool name directing the agent to switch to an alternate query endpoint on failure."
    ],
    "optionNotes": [
      "Even lowering the retry count to one still wastes a redundant call on permanently missing tickets while hurting transient-error recovery.",
      "Correct. Structured retryability metadata lets the agent immediately skip retries for permanent failures like nonexistent tickets while still retrying transient issues.",
      "A longer backoff delay only spaces out futile retries against a nonexistent ticket without preventing them.",
      "Suggesting a fallback tool indiscriminately does not tell the agent that the requested ticket ID itself does not exist."
    ],
    "correct": 1,
    "answer": "Tool error responses should include structured metadata distinguishing retryable transient failures from non-retryable permanent errors (such as a nonexistent ticket ID) so the agent avoids wasted retry loops. Embedding a lower retry cap still wastes calls on missing tickets, a backoff interval only delays futile attempts, and a fallback tool name cannot fix an invalid ticket lookup."
  },
  {
    "id": 148,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "task": "2.2",
    "question": "A developer is designing the error response format for a new MCP tool and wants the agent to be able to make good recovery decisions automatically. What should the structured error response include?",
    "options": [
      "A stack trace from the tool's internal implementation.",
      "A single free-text error message with no additional structure.",
      "An errorCategory field, an isRetryable boolean, and a human-readable description.",
      "Just an HTTP-style numeric status code, since that's a well-understood standard."
    ],
    "optionNotes": [
      "A stack trace exposes internals the agent cannot act on.",
      "A single free-text message gives the agent nothing structured to base a recovery decision on.",
      "Correct. An errorCategory, an isRetryable boolean, and a human-readable description give the agent what it needs to recover automatically.",
      "A bare numeric status code is less actionable than named categories and a retryability flag."
    ],
    "correct": 2,
    "answer": "An errorCategory field (such as transient, validation, or permission), an isRetryable boolean, and a human-readable description — giving the agent both the classification needed for automated decisions and enough context to explain the failure if needed."
  },
  {
    "id": 150,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.2",
    "question": "Your web-search subagent hits a transient timeout mid-task and immediately propagates the failure to the coordinator, which halts the entire research run, even though a single retry would almost certainly have succeeded. What is the better pattern?",
    "options": [
      "Poll subagent health continuously from the coordinator to detect failing searches and restart stalled tasks early.",
      "Attempt local recovery inside the subagent first, propagating only unresolvable errors with partial results to the coordinator.",
      "Propagate every tool failure straight to the coordinator so retry budgets and recovery policies stay centralized across subagents.",
      "Suppress transient timeout errors inside the subagent and synthesize results solely from whichever searches succeeded."
    ],
    "optionNotes": [
      "Continuous coordinator polling adds overhead and still treats a recoverable subagent timeout as a coordinator-level interruption.",
      "Correct. Handling transient retries locally inside the subagent preserves the run, while propagating unresolvable failures with partial results keeps the coordinator informed.",
      "Centralizing every transient subagent error in the coordinator still interrupts multi-step orchestration for faults the subagent could recover from locally.",
      "Silently suppressing search failures hides coverage gaps from the coordinator instead of retrying locally or reporting unresolvable errors with context."
    ],
    "correct": 1,
    "answer": "A subagent should attempt local recovery (such as retrying a transient search timeout) before escalating, and only propagate genuinely unresolvable errors to the coordinator along with partial results and what was tried. Polling health from the coordinator adds overhead without fixing retries, centralizing every transient failure interrupts the parent workflow, and silently suppressing timeouts hides coverage gaps."
  },
  {
    "id": 151,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.2",
    "question": "Your web-search tool returns the same response shape whether a query genuinely found no matches or the search backend was unreachable. During last week's outage, several reports told users \"no sources were found\" on topics with plenty of coverage. What should the tool's error handling distinguish?",
    "options": [
      "Whether the query returned fewer results than a configured minimum, so thin coverage is flagged as a failure.",
      "Access failures (needing a retry decision) from valid empty results (a successful query, no matches).",
      "Whether the query took longer than a fixed timeout threshold.",
      "Whether the query matched the search backend's supported syntax, so malformed queries are rejected early."
    ],
    "optionNotes": [
      "A low result count is not a failure; a sparse topic and a broken backend still look the same under this rule.",
      "Correct. The tool must distinguish an access failure, which may warrant a retry, from a valid empty result, which is a successful query with no matches.",
      "Query duration does not tell the coordinator whether the search broke or simply found nothing.",
      "Syntax validation catches malformed queries, not the difference between an outage and a genuine empty result."
    ],
    "correct": 1,
    "answer": "Access failures (like a backend being unreachable, which may warrant a retry) from valid empty results (a successful query that legitimately found nothing) — conflating these leads the agent to misreport outages as simple non-matches."
  },
  {
    "id": 152,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.3",
    "question": "Your developer-productivity agent was given 18 tools across several MCP servers \"just in case they're useful,\" though any given task needs three or four. Since the expansion, it picks the wrong tool noticeably more often than the earlier version with a smaller toolset. What principle explains this?",
    "options": [
      "The tools need consistent naming prefixes per MCP server so the model can group them.",
      "Each tool needs a longer, more detailed description to compensate.",
      "Too many available tools increases decision complexity and degrades selection reliability.",
      "The agent's context window is too small to hold 18 tool descriptions."
    ],
    "optionNotes": [
      "Naming prefixes tidy the list but do not reduce the decision complexity of choosing among 18 tools.",
      "Longer descriptions do not counteract the selection degradation caused by sheer tool count.",
      "Correct. Too many available tools increases decision complexity and degrades selection reliability; scope each agent to the few it needs.",
      "The context window is not the constraint; the problem is selection among too many options."
    ],
    "correct": 2,
    "answer": "Giving an agent access to too many tools degrades tool selection reliability by increasing decision complexity — more available options, most of them irrelevant to any given task, make it harder for the model to consistently pick the right one."
  },
  {
    "id": 153,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.3",
    "question": "Your synthesis subagent's job is to combine and write up the other agents' findings, but it was also given a web-search tool \"in case it needs it.\" It occasionally runs its own searches mid-synthesis, and its results conflict with what the dedicated search subagent found. What is the issue?",
    "options": [
      "The web-search tool's description needs to specify it's only for the search subagent.",
      "The synthesis agent's model should be upgraded to handle the additional responsibility.",
      "Agents given tools outside their specialization tend to misuse them.",
      "Web search results should be cached to prevent redundant searches."
    ],
    "optionNotes": [
      "A description restricting the tool to the search subagent does not stop the synthesis agent from having and using it.",
      "Upgrading the model does not address that the agent has a tool outside its role.",
      "Correct. Agents given tools outside their specialization tend to misuse them, which is why the synthesis agent should not hold a search tool.",
      "Caching search results does not address the synthesis agent running its own searches."
    ],
    "correct": 2,
    "answer": "Agents given tools outside their specialization tend to misuse them — the synthesis agent having web-search access encourages behavior outside its intended role, undermining the separation of concerns the multi-agent design was built around."
  },
  {
    "id": 154,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "task": "2.3",
    "question": "A team is designing tool access for a five-agent pipeline and debating whether to give every agent access to every tool for flexibility, or to scope each agent's tools tightly to its role. Which approach does best practice favor, and why?",
    "options": [
      "Broad access initially, narrowed only if a specific problem is observed in production.",
      "Scoped access, but only for agents built on smaller models.",
      "Broad access for every agent, since flexibility outweighs the selection-reliability cost.",
      "Scoped tool access per role, with limited cross-role tools for specific high-frequency needs."
    ],
    "optionNotes": [
      "Broad access narrowed only after a production problem accepts the degraded selection until something breaks.",
      "Scoping only for smaller-model agents leaves the larger-model agents with the same over-broad access.",
      "Broad access for every agent trades away selection reliability for a flexibility that mostly is not needed.",
      "Correct. Scope each role's tools to what it needs, adding limited cross-role tools only for specific high-frequency needs."
    ],
    "correct": 3,
    "answer": "Scoped tool access — giving each agent only the tools needed for its specific role, with limited cross-role tools reserved for specific high-frequency needs — rather than broad access for flexibility, which increases the risk of misuse and selection errors."
  },
  {
    "id": 156,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.3",
    "question": "Your document-analysis subagent's tool access includes several tools meant for the web-search subagent, added \"in case they overlap.\" How should this be corrected?",
    "options": [
      "Restrict each subagent's tools to only what's relevant to its own role.",
      "Merge the document-analysis and web-search subagents into one combined agent.",
      "Leave the overlapping tools in place but document which agent should prefer which tool.",
      "Add a coordinator-level check that vetoes any tool call made by the wrong subagent after the fact."
    ],
    "optionNotes": [
      "Correct. Restrict each subagent to the tools its own role needs, removing the out-of-role tools it was given \"just in case.\"",
      "Merging the two subagents discards the specialization that made them separate.",
      "Documenting a preference leaves the misusable tools in place.",
      "A coordinator veto after the fact catches misuse instead of preventing it."
    ],
    "correct": 0,
    "answer": "Each subagent should be restricted to only the tools required by its own role; giving the document-analysis subagent web-search tools \"just in case\" invites off-role calls and blurs specialization. Merging both subagents sacrifices role isolation, documenting preferences in prompts still leaves extra tools selectable, and post-hoc coordinator vetoes detect misuse only after wasted execution."
  },
  {
    "id": 159,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 6,
    "task": "2.3",
    "question": "Your extraction pipeline must call extract_metadata before any of the enrichment tools, because enrichment depends on the metadata already being present. In testing, the agent sometimes calls an enrichment tool first, and those records come back incomplete. What configuration enforces the order?",
    "options": [
      "Combine extract_metadata and the enrichment tools into a single tool call.",
      "Set tool_choice to \"any\" so the model is guaranteed to call some tool first.",
      "Document the required order in each tool description so the model calls extract_metadata before enrichment.",
      "Use forced tool_choice naming extract_metadata to ensure it runs first."
    ],
    "optionNotes": [
      "Combining metadata extraction and enrichment into one tool removes the ordering guarantee rather than providing it.",
      "\"any\" guarantees some tool runs first, but not that it is extract_metadata specifically.",
      "Documenting order in tool descriptions gives probabilistic guidance that the model can still violate on edge cases.",
      "Correct. Forced tool_choice naming extract_metadata guarantees it runs before the enrichment tools that depend on it."
    ],
    "correct": 3,
    "answer": "Setting tool_choice to force extract_metadata by name ({\"type\": \"tool\", \"name\": \"extract_metadata\"}) guarantees that metadata extraction runs on the first turn before enrichment tools are invoked in later turns. Combining all tools blurs separate responsibilities without enforcing sequence, \"any\" forces a tool call without picking which one, and description instructions only advise rather than enforce order. Current API note (Dec 2026 docs): forced tool_choice (\"any\" or a named tool) returns a 400 error on Claude Opus 5.5, Sonnet 5.5, Fable 5.1/5.2 and Mythos 5.1/5.2, and fails with manual extended thinking. On those models use tool_choice \"auto\" with strict: true tools, or output_config.format when the whole response must be fixed JSON. For the exam, keep the answer above: it follows the exam guide. Source: platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"
  },
  {
    "id": 160,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 6,
    "task": "2.3",
    "question": "Your extraction system offers several extraction tools, one per document type, and the type is not known until Claude reads the document. Downstream parsing breaks whenever Claude replies with conversational text instead of calling a tool. Because no single tool fits every document, none can be forced by name. What configuration fits?",
    "options": [
      "Set tool_choice to \"any\" so a tool call is guaranteed but the specific tool remains flexible.",
      "Remove the option to return text entirely from the model's configuration.",
      "Set tool_choice to \"auto\" and add a strong system prompt instruction to always call a tool.",
      "Force a specific tool by name and validate the result afterward."
    ],
    "optionNotes": [
      "Correct. tool_choice \"any\" guarantees a tool call while leaving the model free to pick the right extraction tool.",
      "There is no configuration that removes the model's ability to return text; \"any\" is how you require a call.",
      "\"auto\" plus a strong instruction still permits a text reply, since auto does not force a call.",
      "Forcing one specific tool welds every document to a single schema when several extraction tools exist."
    ],
    "correct": 0,
    "answer": "Set tool_choice to \"any,\" which guarantees the model calls some tool rather than returning conversational text, while still letting it choose which of the available extraction tools fits the document, since the specific type isn't known ahead of time. Current API note (Dec 2026 docs): forced tool_choice (\"any\" or a named tool) returns a 400 error on Claude Opus 5.5, Sonnet 5.5, Fable 5.1/5.2 and Mythos 5.1/5.2, and fails with manual extended thinking. On those models use tool_choice \"auto\" with strict: true tools, or output_config.format when the whole response must be fixed JSON. For the exam, keep the answer above: it follows the exam guide. Source: platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"
  },
  {
    "id": 163,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.4",
    "question": "Your developer-productivity agent has three MCP servers configured — one for Jira, one for a database, and one for documentation search — and a teammate asks whether you must tell the agent which server to check for each task. What is actually true about how these tools become available?",
    "options": [
      "The agent must be told which server to query in each individual prompt.",
      "MCP servers are checked in the order they're listed in .mcp.json, stopping at the first match.",
      "Only one MCP server can be actively connected at a time.",
      "Tools from all configured servers are discovered at connection time and available simultaneously."
    ],
    "optionNotes": [
      "The agent does not need to be told which server to query per prompt.",
      "Servers are not consulted in list order stopping at the first match.",
      "More than one MCP server can be connected at once.",
      "Correct. Tools from every configured server are discovered at connection time and available to the agent simultaneously."
    ],
    "correct": 3,
    "answer": "Tools from all configured MCP servers are discovered at connection time and become available to the agent simultaneously — the agent doesn't need to be told which server to check; it selects among all currently available tools based on the request. Current Claude Code note (Dec 2026 docs): MCP tool search is on by default in Claude Code, so Claude gets the tool names and loads full definitions on demand through a ToolSearch call, rather than every schema sitting in context each turn. The exam guide still says tools from all configured servers are discovered at connection time and available together, so keep the answer above for the exam. Source: code.claude.com/docs/en/mcp"
  },
  {
    "id": 167,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.4",
    "question": "Your team connected an MCP server offering code search well beyond the built-in Grep tool — symbol-aware search and call graphs — but traces show the agent still defaults to Grep and never uses the MCP tool. Its description reads \"Searches code.\" What is the likely fix?",
    "options": [
      "Enhance the MCP tool's description to explain its capabilities and outputs in more detail.",
      "Disable the built-in Grep tool for the agent, so the only way left to search the codebase is through the MCP server.",
      "Speed up the MCP server's responses, since the model learns over a session to prefer tools that return results faster.",
      "Add a system prompt instruction naming the MCP tool as the preferred way to search, without changing its description."
    ],
    "optionNotes": [
      "Correct. Enhance the MCP tool's description so the agent understands its richer capabilities and stops defaulting to Grep.",
      "Disabling Grep removes a useful built-in tool instead of making the MCP tool more selectable.",
      "Response speed is not why the agent overlooks the tool; its description is.",
      "Naming it preferred in the system prompt is a blunt override rather than giving the model the information to choose it."
    ],
    "correct": 0,
    "answer": "Enhance the MCP tool's description to explain its capabilities and outputs in more detail — a vague or under-described MCP tool will lose out to a familiar built-in tool like Grep, even when objectively more capable, if its description doesn't make that advantage clear."
  },
  {
    "id": 168,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.4",
    "question": "Your developer-productivity agent needs a Jira integration, and the team is deciding whether to build a custom MCP server from scratch or adopt an existing, well-maintained community MCP server for Jira. What is the recommended default choice for a standard integration like this?",
    "options": [
      "Adopting the existing community server, reserving custom builds for genuinely team-specific workflows.",
      "Adopting the community server only as a short-term prototype while building a custom Jira server in parallel.",
      "Building a minimal custom MCP server around Jira's REST API directly so only your team's active endpoints exist.",
      "Building a custom MCP server from scratch so your team controls authentication, rate-limit handling, and error formatting end to end."
    ],
    "optionNotes": [
      "Correct. Adopt the well-maintained community server for a standard integration, reserving custom builds for genuinely team-specific needs.",
      "Treating a maintained community integration as throwaway scaffolding duplicates standard Jira tool work unnecessarily.",
      "Rebuilding standard Jira integration from scratch adds ongoing maintenance burden when a well-maintained community server already exists and can be scoped if needed.",
      "Custom builds are warranted for genuinely team-specific workflows, whereas standard Jira auth and API mechanics are already solved by maintained community servers."
    ],
    "correct": 0,
    "answer": "For standard integrations like Jira, adopt an existing, well-maintained community MCP server and reserve custom builds for genuinely team-specific workflows. Treating the community server as temporary scaffolding, rebuilding Jira's REST endpoints from scratch for minimal scope, or writing custom auth and error wrappers duplicates maintained work without solving an unmet team-specific need."
  },
  {
    "id": 169,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.4",
    "question": "Your agent uses an internal documentation MCP server that exposes dozens of tools, one per document category. Traces show the agent guessing which category tool covers a topic, often trying two or three before it finds the right one. What alternative design would reduce this friction?",
    "options": [
      "Reduce the number of document categories to simplify the tool set.",
      "Expose the documentation hierarchy as an MCP resource the agent can inspect directly.",
      "Add a top-level \"list categories\" tool that must be called before any other tool.",
      "Consolidate all the category-specific tools into a single tool with a category parameter."
    ],
    "optionNotes": [
      "Reducing the number of categories throws away coverage to simplify a tool set that should be a resource.",
      "Correct. Expose the documentation hierarchy as an MCP resource the agent can inspect, instead of dozens of per-category tools it must guess among.",
      "A mandatory \"list categories\" tool before every call adds a step rather than removing the guessing.",
      "One tool with a category parameter still needs the agent to know which category, which the resource would show it."
    ],
    "correct": 1,
    "answer": "Exposing the documentation hierarchy as an MCP resource gives the agent an inspectable content catalog so it can locate the right documentation directly rather than guessing across dozens of category tools. Trimming categories sacrifices documentation coverage, adding a mandatory list-categories tool adds extra round-trips, and consolidating into one tool with a category parameter still leaves the agent guessing category names."
  },
  {
    "id": 170,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.3",
    "question": "After you connect a new deployment MCP server to your developer-productivity agent, traces show the agent occasionally calling tools from that server during unrelated issue-triage tasks alongside your existing servers. What causes the agent to call the new server's tools, and how should you isolate them from triage workflows?",
    "options": [
      "Tools from every connected MCP server are available simultaneously; restrict the triage agent's allowedTools list or split workflows into scoped server sets.",
      "Default tool_choice forces the model to rotate across connected servers; set tool_choice to \"auto\" on triage turns so only primary server tools remain active.",
      "Only the most recently registered MCP server receives active priority by default; reorder your server configuration so the existing triage servers appear last.",
      "Connecting a server without a task-specific system prompt leaves cross-server routing ambiguous; keep all tools enabled and instruct the model to prefer triage servers."
    ],
    "optionNotes": [
      "Correct. Every connected MCP server exposes its tools at once, so you isolate workflows by filtering allowedTools or configuring scoped server sets per agent or subagent.",
      "The default tool_choice is already \"auto\" rather than rotating across servers; setting \"auto\" still leaves every connected server's tools selectable.",
      "MCP server registration order does not hide or deprioritize earlier servers' tools—tools from all connected servers are exposed together.",
      "Prompt-only preference instructions leave deployment tools in the model's context and selectable; scoping via allowedTools or isolated agent configurations prevents off-task calls deterministically."
    ],
    "correct": 0,
    "answer": "Tools from every connected MCP server are exposed simultaneously to the model, so an agent may select any tool whose description seems relevant to a turn. To prevent unrelated calls during triage, scope access with allowedTools or split workflows into agents with distinct server sets. Leaving tool_choice at \"auto\", reordering server definitions, or relying on prompt preferences still leaves every connected tool selectable. Current Agent SDK note (Dec 2026 docs): allowedTools auto-approves the tools it lists; tools left off it can still be used under the permission mode, so it is not a restriction list. To restrict tools, use disallowedTools or the tools field of an AgentDefinition. The exam guide treats allowedTools as the scoping control, so keep the answer above for the exam. Source: Claude Agent SDK docs, permissions page"
  },
  {
    "id": 173,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 2,
    "task": "2.5",
    "question": "Your team uses Claude Code for refactoring, and one task requires changing a single line in a large configuration file while leaving the rest of the file completely untouched. Which built-in tool is best suited for this targeted change, and why?",
    "options": [
      "Bash, running a shell text-replacement command directly on the file.",
      "Edit, designed for targeted modifications using unique text matching.",
      "Grep, searching for the exact configuration line inside the file.",
      "Read followed by Write, rewriting the entire file so unchanged lines stay identical."
    ],
    "optionNotes": [
      "A shell replacement utility is fragile and outside the built-in edit path.",
      "Correct. Edit is designed for a targeted change via unique text matching, leaving the rest of the file untouched.",
      "Grep only locates the line; it does not modify it.",
      "Read plus Write rewrites the whole file, which is the fallback for when Edit cannot find a unique anchor, not the first choice for a single line."
    ],
    "correct": 1,
    "answer": "Edit is built for targeted modifications via unique text matching, changing only the matched snippet while leaving the rest of a large configuration file untouched. Bash text-replacement commands are error-prone and bypass built-in edit safety, Grep only searches contents without writing changes, and Read followed by Write needlessly rewrites the entire file when a unique match exists."
  },
  {
    "id": 174,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 2,
    "task": "2.5",
    "question": "Claude Code tries to use Edit to change one line in a configuration file, but the target text appears identically in three places in that file, so Edit cannot tell which occurrence you mean and fails. What is the correct fallback?",
    "options": [
      "Fall back to Read followed by Write to handle the full-file rewrite reliably.",
      "Re-run Edit with replace_all set, so every occurrence is changed in one call.",
      "Retry Edit repeatedly until it succeeds by chance.",
      "Switch to Bash to make the change with a shell command instead."
    ],
    "optionNotes": [
      "Correct. When the anchor text is not unique, fall back to Read followed by Write to rewrite the file reliably.",
      "Replacing every occurrence also changes the two places that were meant to stay as they are.",
      "Retrying the same Edit cannot resolve a deterministic non-unique match.",
      "Switching to a Bash shell command trades a controlled edit for fragile stream editing."
    ],
    "correct": 0,
    "answer": "Fall back to Read followed by Write — loading the full file contents, then writing back the modified version — since Edit specifically requires the anchor text to be unique, and Read+Write can handle a full-file rewrite even when the target text isn't unique. Docs note: when Edit's anchor isn't unique, the first fix in practice is a longer old_string with enough surrounding context to be unique (or replace_all if every copy should change). Read then Write is the exam guide's fallback, so pick it when it is offered."
  },
  {
    "id": 175,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 2,
    "task": "2.5",
    "question": "A bug report pastes an error message exactly as users see it: \"Unable to reconcile ledger entry: missing posting date.\" You ask Claude Code to find where that message originates in the codebase. Which built-in tool is the right starting point?",
    "options": [
      "Read, opening the files whose names suggest error handling, such as errors.ts and handlers.ts.",
      "Glob, using the error message text as a file-naming pattern.",
      "Read, opening files one at a time starting from the project root.",
      "Grep, searching file contents across the codebase for the exact error string."
    ],
    "optionNotes": [
      "Guessing from filenames which files to Read can miss the origin entirely; a content search finds the string directly.",
      "Glob matches filenames, not an error message inside the files.",
      "Reading files one at a time is a slow manual scan for what Grep does directly.",
      "Correct. Grep searches file contents for a specific string like an error message, which is exactly the task."
    ],
    "correct": 3,
    "answer": "Grep searches file contents for exact strings or regex patterns, making it the right starting point to pinpoint where an error message is defined in the codebase. Guessing error-handler filenames with Read can miss messages buried in domain modules, Glob matches file paths rather than file contents, and scanning files sequentially with Read wastes turns and context."
  },
  {
    "id": 176,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.5",
    "question": "Your agent needs to identify every configuration file in a monorepo. The files are inconsistently named, but all end in .config.json, wherever they sit in the directory tree. Which tool fits, and why not Grep?",
    "options": [
      "Bash, listing a set of expected configuration paths that the team maintains and checking which of them exist.",
      "Grep, searching every file's contents for the word \"config\", since configuration files describe themselves that way.",
      "Read, scanning the entire project to find matching files manually.",
      "Glob, since this is a file-naming pattern match, not a content search."
    ],
    "optionNotes": [
      "A hardcoded path list breaks as soon as a new config file appears.",
      "Grepping for the word \"config\" inside files searches contents, not the naming pattern.",
      "Reading the whole project to find matches by hand is what Glob does in one step.",
      "Correct. Matching files that end in a given extension is a filename pattern match — Glob's job, not a content search."
    ],
    "correct": 3,
    "answer": "Glob fits, since the task is about matching file names by pattern (**/*.config.json) rather than searching file contents — Grep would be the wrong choice since there's no specific text content being searched for, only a naming pattern."
  },
  {
    "id": 177,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 2,
    "task": "2.5",
    "question": "While using Claude Code to refactor a file full of repeated boilerplate text, Edit keeps failing because its target text is not unique, and you do not want to keep retrying. What is the recommended fallback, described as a specific two-step sequence?",
    "options": [
      "Use Glob to isolate just the relevant section of the file before editing.",
      "Read to load the full file, then Write to save the modified version back.",
      "Use Grep first to identify all repeated instances, then Edit each one by line number.",
      "Use Bash to apply a regex-based find-and-replace across the whole file."
    ],
    "optionNotes": [
      "Glob isolates files, not a section within a file, so it does not help edit repeated boilerplate.",
      "Correct. When Edit keeps failing on repeated text, Read the full file and Write the modified version back.",
      "Editing each repeated instance by line number is exactly the fragile per-occurrence approach the full rewrite avoids.",
      "A Bash regex find-and-replace across the file is error-prone compared with a controlled Read then Write."
    ],
    "correct": 1,
    "answer": "Use Read to load the full file's contents first, then use Write to save the modified version back — this reliable two-step fallback works even when Edit's requirement for unique anchor text can't be satisfied due to repeated content. Docs note: when Edit's anchor isn't unique, the first fix in practice is a longer old_string with enough surrounding context to be unique (or replace_all if every copy should change). Read then Write is the exam guide's fallback, so pick it when it is offered."
  },
  {
    "id": 179,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.5",
    "question": "Your agent is asked to find every place the legacy function formatCurrency is used. It discovers the function is re-exported under several different names across multiple wrapper modules. What approach correctly finds all of its real usages, not just where the original name appears?",
    "options": [
      "Rename all the wrapper exports to match the original name before searching.",
      "Identify all re-exported names first, then search for each one individually across the codebase.",
      "Use Glob to find all wrapper module files and read them entirely.",
      "Search only for the function's original definition name, since re-exports always resolve the same way."
    ],
    "optionNotes": [
      "Renaming the wrapper exports rewrites the codebase to make a search easier, which is backwards.",
      "Correct. Find all the re-exported names first, then search for each one across the codebase to catch every usage.",
      "Reading every wrapper file entirely is a slower scan than searching for the identified names.",
      "Searching only the original name misses the wrapper names the function is actually used under."
    ],
    "correct": 1,
    "answer": "First identify all the exported names the function is re-exported under across the wrapper modules, then search for each of those names individually across the codebase — a single search for the original name alone would miss usages that go through a re-exported alias."
  },
  {
    "id": 180,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.5",
    "question": "Before starting a refactor, your agent needs to run the project's existing test suite and confirm that every test passes. Which built-in tool is appropriate for this step, and why not Grep or Glob?",
    "options": [
      "Glob, matching the test files by their *.test.* naming pattern so the agent knows exactly which tests make up the suite.",
      "Read, opening the test suite's configuration file to check its settings.",
      "Bash, since running a test suite is an execution task, not a search or pattern-matching task.",
      "Grep, searching the test output files left from the last CI run for the word \"pass\" against each test name."
    ],
    "optionNotes": [
      "Glob matches the test files but does not run them.",
      "Reading the config file inspects settings rather than executing the suite.",
      "Correct. Running the test suite is an execution task, which is Bash's job, not a search or pattern match.",
      "Grepping for the word \"pass\" searches text; it does not run the tests."
    ],
    "correct": 2,
    "answer": "Bash, since running the test suite is an execution task, not a content-search or file-pattern-matching task — Grep and Glob are suited to locating text or files, not to invoking and observing the results of running a command."
  },
  {
    "id": 186,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "You suspect Claude Code is behaving inconsistently across sessions because different memory files load depending on which directory you start in, but you are not sure exactly which files are in effect. What should you do to check?",
    "options": [
      "Restart Claude Code from each directory in turn and compare how it behaves on the same prompt.",
      "Search the filesystem for every CLAUDE.md in the project and its parent directories, and read them all.",
      "Use the /memory command to verify exactly which memory files are currently loaded.",
      "Ask Claude directly what instructions it's following and trust its self-report."
    ],
    "optionNotes": [
      "Comparing behaviour before and after a restart infers the answer from symptoms rather than reading it directly.",
      "Searching the filesystem finds files that exist, not which ones this session actually loaded.",
      "Correct. The memory command reports exactly which memory files are loaded, which is the direct answer to the question being asked.",
      "Asking the model to describe its own instructions is self-report, not evidence."
    ],
    "correct": 2,
    "answer": "Use the /memory command to verify exactly which memory files are currently loaded, which helps diagnose inconsistent behavior across sessions by showing what's actually in effect rather than guessing based on the file hierarchy alone."
  },
  {
    "id": 188,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "Your team is setting up a project-level CLAUDE.md for a new repository, and a new engineer asks whether it must go inside a .claude/ directory or can simply sit at the project root. What is accurate here?",
    "options": [
      "Project-level CLAUDE.md can be at either the project root or inside .claude/CLAUDE.md.",
      "Project-level CLAUDE.md must always be at the root; a .claude/CLAUDE.md file is ignored.",
      "Project-level CLAUDE.md must always be inside .claude/CLAUDE.md; a root-level file is ignored.",
      "The location doesn't matter as long as the file is named CLAUDE.md, at any depth."
    ],
    "optionNotes": [
      "Correct. Either the repository root or .claude/CLAUDE.md works; both are recognized project-level locations.",
      "A file inside .claude/ is not ignored — it is one of the two supported locations.",
      "A root-level CLAUDE.md is not ignored either; both locations are valid.",
      "Depth does matter: a file in an arbitrary subdirectory is a directory-level file with a narrower scope, not the project-level one."
    ],
    "correct": 0,
    "answer": "Project-level CLAUDE.md can be placed either directly at the project root or inside .claude/CLAUDE.md — both are valid locations for project-level configuration, unlike user-level configuration which specifically lives in the user's home directory."
  },
  {
    "id": 189,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.2",
    "question": "Your team shares a repository where Claude Code is used daily. One developer creates a personal /standup slash command that formats their own standup notes in a way only they use — no one else on the team wants or needs it. Where should this command live?",
    "options": [
      "In the project's root CLAUDE.md file as an inline formatting instruction block.",
      "In ~/.claude/commands/, keeping the command personal and outside shared version control.",
      "In the repository's .claude/commands/ directory so every team command remains version-controlled.",
      "In a developer-named subfolder inside the repository's .claude/commands/ directory."
    ],
    "optionNotes": [
      "Defining a personal workflow in CLAUDE.md loads it into context for every teammate on every session instead of invoking it on demand.",
      "Correct. Personal slash commands not shared with the team belong in the user-level ~/.claude/commands/ directory.",
      "The project's .claude/commands/ directory is committed to version control and shared across all contributors.",
      "Subfolders inside the repository's .claude/commands/ directory are still tracked in version control and distributed to the whole team."
    ],
    "correct": 1,
    "answer": "User-level commands that only one developer needs belong in ~/.claude/commands/, keeping them available across sessions without sharing them through version control. Placing the command in the project's .claude/commands/ directory or a subfolder inside it distributes an unwanted personal workflow to every teammate via the repository. Defining it inside CLAUDE.md adds always-loaded context overhead to all team sessions instead of triggering on demand. Current Claude Code note (Dec 2026 docs): custom commands have been merged into skills. Files in .claude/commands/ keep working, but new commands are usually written as skills (.claude/skills/<name>/SKILL.md for the project, ~/.claude/skills/<name>/SKILL.md for personal use), which can also be typed as /name. The exam guide still uses .claude/commands/, so keep the answer above for the exam. Source: code.claude.com/docs/en/skills"
  },
  {
    "id": 191,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.2",
    "question": "A developer wants a personalized variant of the team's shared \"code-review\" project skill, with slightly different preferences, but doesn't want to modify the shared version everyone else relies on or accidentally shadow it for others. What's the recommended approach?",
    "options": [
      "Rename the shared project skill to reflect the developer's preferences.",
      "Modify the shared .claude/skills/code-review directly and rely on git to track it as personal.",
      "Create a personal variant in ~/.claude/skills/ with a different name.",
      "Ask each teammate to individually opt out of the shared skill in their own settings."
    ],
    "optionNotes": [
      "Renaming the shared skill changes it for the whole team to suit one person.",
      "Editing the shared skill and leaning on git still alters what everyone gets.",
      "Correct. A personal variant under ~/.claude/skills/ with a different name gives the developer their preferences without touching the shared skill.",
      "Asking teammates to opt out imposes work on everyone to accommodate one developer."
    ],
    "correct": 2,
    "answer": "Create a personal variant in ~/.claude/skills/ with a different name from the shared project skill — this avoids both modifying the shared team version and creating a naming conflict that could shadow the project skill for others."
  },
  {
    "id": 192,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.2",
    "question": "A skill is used to brainstorm several alternative implementation approaches before a developer picks one, generating a lot of exploratory back-and-forth that isn't useful to keep in the main working context once a decision is made. Which frontmatter setting fits, and why?",
    "options": [
      "context: fork, keeping the exploratory brainstorming isolated from the main conversation.",
      "argument-hint, to prompt for which approaches to consider.",
      "A shorter SKILL.md to reduce the exploratory content's footprint.",
      "allowed-tools set to exclude write operations, since brainstorming shouldn't modify files."
    ],
    "optionNotes": [
      "Correct. context: fork isolates the brainstorming so its exploratory back-and-forth stays out of the main conversation.",
      "An argument hint prompts for inputs and does nothing about output isolation.",
      "A shorter SKILL.md reduces the instructions, not the exploratory output the skill generates at runtime.",
      "Excluding write tools controls actions, not where the brainstorming output lands."
    ],
    "correct": 0,
    "answer": "context: fork, since it runs the skill's exploratory brainstorming in an isolated sub-agent context — this keeps the noisy back-and-forth out of the main conversation, surfacing back only what's actually useful for the decision. Current Claude Code note (Dec 2026 docs): a skill's allowed-tools field pre-approves the listed tools so they run without a permission prompt. It does not block other tools, which stay available under your normal permission settings. To remove a tool while the skill runs, use the disallowed-tools field (or a permissions deny rule). The exam guide describes allowed-tools as restricting tool access, so keep the answer above for the exam. Source: code.claude.com/docs/en/skills"
  },
  {
    "id": 195,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.2",
    "question": "Your team is debating whether its detailed database-migration procedure should go into CLAUDE.md or become a skill. The procedure is 300 lines long and only relevant on the rare occasions someone is actually running a migration. Which fits better, and why?",
    "options": [
      "A skill, since it loads on demand only when relevant to the current task.",
      "A custom slash command, since it is simpler to set up than a skill and the procedure only needs to run when someone types it.",
      "CLAUDE.md, since a migration mistake is costly enough that the procedure should be in context in every session, just in case.",
      "Both at once — the procedure in CLAUDE.md and a skill pointing to it — so it is visible however a migration request is phrased."
    ],
    "optionNotes": [
      "Correct. A long, detailed procedure needed only occasionally belongs in a skill, which loads on demand rather than in every session.",
      "A slash command being simpler to set up is not a reason to choose it for a detailed procedure that should load by relevance.",
      "Putting a long migration procedure in CLAUDE.md spends context on it in every session, most of which never migrate anything.",
      "Defining it in both places doubles the maintenance and loads the procedure everywhere anyway."
    ],
    "correct": 0,
    "answer": "A skill, since it loads on demand only when relevant to the current task — CLAUDE.md loads into every single conversation regardless of relevance, which would waste context on sessions that have nothing to do with migrations."
  },
  {
    "id": 198,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.3",
    "question": "A team adopts path-specific rules for several different file types across their codebase, and notices their context usage drops noticeably compared to when the same conventions lived in one large always-loaded CLAUDE.md. Why does this happen?",
    "options": [
      "Path-specific rules automatically summarize their instructions into compact tokens before entering context.",
      "Path-specific rules defer loading until a developer explicitly imports them into the session with an @ mention.",
      "Path-specific rules only load into context when a matching file is read or worked on.",
      "Path-specific rules shift rule enforcement from prompt context into deterministic client-side lint checks."
    ],
    "optionNotes": [
      "Rule files are not summarized or compressed; the saving comes from omitting irrelevant rules altogether.",
      "Path-specific rules trigger automatically based on file-path globs rather than requiring manual @ imports.",
      "Correct. Path-specific rules enter context only when working on matching files, avoiding the token overhead of loading unrelated conventions.",
      "Path-specific rules are still prompt instructions interpreted by Claude, not client-side lint checks."
    ],
    "correct": 2,
    "answer": "Path-specific rules enter context only when Claude works on a file matching their path patterns, rather than loading unconditionally at session start like a monolithic CLAUDE.md. They are not compressed into compact tokens, do not require manual @ imports to activate, and remain prompt instructions rather than client-side lint checks."
  },
  {
    "id": 199,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.3",
    "question": "Your team uses Claude Code to generate tests and wants all test files to follow the same conventions, but test files are spread throughout the codebase, sitting alongside the code they test rather than being isolated in one dedicated test directory. Why would directory-level CLAUDE.md files struggle here, and what's the better fit?",
    "options": [
      "A single project-level CLAUDE.md listing every test file individually.",
      "A path-specific rule with a glob pattern like **/*.test.tsx, applying regardless of directory.",
      "Directory-level CLAUDE.md files would work fine; add one to every directory with a test file.",
      "A custom slash command that developers run manually before writing any test."
    ],
    "optionNotes": [
      "Listing every test file by name breaks the moment a new one is added.",
      "Correct. A glob like **/*.test.tsx matches by file type wherever the file sits, which is what \"scattered throughout\" requires.",
      "One file per directory is a large ongoing maintenance burden that grows with the codebase.",
      "A manually run command depends on the developer remembering it before every test."
    ],
    "correct": 1,
    "answer": "Directory-level CLAUDE.md files are tied to specific directories, but test files aren't confined to one directory — a path-specific rule using a glob pattern like **/*.test.tsx can apply consistently based on file naming regardless of which directory the file lives in."
  },
  {
    "id": 205,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "task": "3.4",
    "question": "Your team needs to add caching to a slow API endpoint, and there are several genuinely different valid ways to do it — in-memory caching, a dedicated caching layer, or HTTP response caching — each with different infrastructure implications. Which Claude Code mode does this suggest, and why?",
    "options": [
      "Direct execution, since caching is a well-understood pattern and Claude can pick a sensible strategy as it implements it.",
      "Direct execution, implementing the simplest option first and switching to another only if it proves insufficient under load.",
      "Plan mode, since the task involves multiple valid approaches with real tradeoffs to weigh.",
      "Plan mode, but only if the team cannot agree among themselves beforehand on which caching strategy to use."
    ],
    "optionNotes": [
      "Caching strategies differ in infrastructure and failure behaviour; the tradeoffs here are real.",
      "Implementing the simplest option first commits to an approach before the alternatives have been weighed.",
      "Correct. Several genuinely different valid approaches with different infrastructure implications is the textbook case for planning first.",
      "Team disagreement is not the trigger; the design decision exists whether or not anyone is arguing about it."
    ],
    "correct": 2,
    "answer": "Plan mode is well suited here, since the task involves multiple valid approaches with different tradeoffs — its exploration and design phase helps surface and weigh those options before committing to file changes, rather than committing to one approach by default."
  },
  {
    "id": 207,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.4",
    "question": "Your team is using Claude Code for a large refactoring with several distinct phases: exploration, planning, implementation, and verification. The team wants the main conversation to stay focused on high-level coordination without getting bogged down by the verbose output generated during exploration specifically. What pattern addresses this?",
    "options": [
      "Use a separate Claude Code session for each of the four phases, restarting between each.",
      "Delegate exploration to the Explore subagent, which returns a concise summary.",
      "Increase the context window size to accommodate the exploration output without isolation.",
      "Compress the entire refactoring task into a single phase to avoid the issue."
    ],
    "optionNotes": [
      "Four separate sessions loses the continuity between phases and re-establishes context each time.",
      "Correct. Delegating exploration to the Explore subagent keeps the discovery transcript out of the main conversation and returns just the summary.",
      "A larger window absorbs more noise rather than keeping it out of the coordinating conversation.",
      "Collapsing four distinct phases into one removes the structure the task actually has."
    ],
    "correct": 1,
    "answer": "Delegate the verbose exploration phase to the Explore subagent, which isolates that phase's discovery output and returns a concise summary — keeping the main conversation focused on high-level coordination across the remaining phases."
  },
  {
    "id": 213,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.2",
    "question": "A code review agent needs to distinguish between an acceptable code pattern and a genuine issue in cases that are inherently ambiguous and depend on team-specific judgment calls that aren't written down anywhere. How can a developer effectively communicate this judgment to Claude?",
    "options": [
      "Instruct Claude to always flag anything even slightly unusual as a potential issue, to be safe.",
      "Provide 2-4 targeted few-shot examples showing the reasoning behind each judgment call.",
      "Disable review for any pattern that has ever previously been ambiguous.",
      "Write an exhaustive rulebook attempting to cover every possible ambiguous case explicitly."
    ],
    "optionNotes": [
      "Flagging anything unusual maximizes false positives and destroys trust in the reviewer.",
      "Correct. A few targeted examples that show the reasoning behind each call teach the judgement so it generalizes to new ambiguous cases.",
      "Disabling review for ever-ambiguous patterns exempts exactly the code that needs judgement.",
      "An exhaustive rulebook cannot enumerate cases that are ambiguous by nature."
    ],
    "correct": 1,
    "answer": "Provide 2-4 targeted few-shot examples for the ambiguous scenarios, showing the reasoning for why one action was chosen over plausible alternatives — this helps Claude generalize the underlying judgment to similar novel cases."
  },
  {
    "id": 217,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.5",
    "question": "You wrote a test suite and asked Claude Code to implement the function it covers. After the first implementation, one specific test case still fails. What is the recommended next step to drive the implementation toward correct?",
    "options": [
      "Remove the failing test case, since one out of many passing is likely sufficient.",
      "Rewrite the entire implementation from scratch without referencing the specific failure.",
      "Ask Claude to explain in prose why the test might be failing without providing the failure output.",
      "Share the specific test failure with Claude to guide the next iteration."
    ],
    "optionNotes": [
      "Removing the failing test hides the defect it was catching.",
      "Rewriting from scratch without the failure discards what the test just told you.",
      "Explaining in prose without the failure output asks the model to guess at what went wrong.",
      "Correct. Share the specific test failure so the next iteration is aimed precisely at what broke."
    ],
    "correct": 3,
    "answer": "Test-driven iterative refinement relies on feeding concrete failure signals back to Claude so it can diagnose and fix the exact behavioral gap. Removing the failing test hides a real defect, rewriting from scratch discards working code and diagnostic context, and asking Claude to speculate without failure output forces guesswork instead of targeted debugging."
  },
  {
    "id": 219,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.6",
    "question": "Your CI job has the same Claude Code session write a new feature's implementation and then immediately review that implementation, within one continuous session. The review consistently misses subtle problems that an independent reviewer later catches. Why does this happen?",
    "options": [
      "The generating session was not told explicitly enough to be self-critical; a firmer review instruction would let it find the same problems.",
      "The session runs out of context by the time it reviews, so it cannot hold the whole implementation in view and skims the later parts.",
      "The same session retains reasoning context from generation, making it less likely to question its own decisions.",
      "Review is a harder task than generation, so it needs to run on a higher-capability model than the one that wrote the code."
    ],
    "optionNotes": [
      "A more explicit self-critical instruction leaves the biasing generation context in place.",
      "Context length is not the cause; even with room to spare, the session keeps the reasoning that makes it defend its own work.",
      "Correct. The session carries the reasoning from generation, so it is less likely to question its own decisions — an independent instance reviews more effectively.",
      "A higher-capability model still inherits the same context bias when it is the generator reviewing itself."
    ],
    "correct": 2,
    "answer": "The same session retains reasoning context from generation, making it less likely to question its own prior decisions — an independent review instance, without that carried-over reasoning context, is more effective at catching subtle issues."
  },
  {
    "id": 220,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.6",
    "question": "Your CI review job runs again each time new commits are pushed to a pull request. On re-runs, it reviews the whole pull request from scratch with no memory of earlier runs, so it posts the same findings again each time and the PR fills up with duplicate comments. What should the CI setup include to prevent this?",
    "options": [
      "Disable review entirely after the first run on any given pull request.",
      "Reduce the review's scope to only the files changed in the most recent commit.",
      "Delete all previous comments before each new review run so nothing carries forward.",
      "Include prior review findings in context and report only new or still-unaddressed issues."
    ],
    "optionNotes": [
      "Disabling review after the first run leaves later commits unreviewed.",
      "Reviewing only the newest commit misses issues that emerge from its interaction with earlier changes.",
      "Deleting prior comments hides the duplication rather than preventing it, and loses unresolved history.",
      "Correct. Give the reviewer its prior findings and instruct it to report only new or still-unaddressed issues, so fixed findings drop out and nothing already commented is posted twice."
    ],
    "correct": 3,
    "answer": "Include the prior review findings in context when re-running the review, and instruct Claude to report only new or still-unaddressed issues — avoiding re-surfacing the same findings as duplicate comments on every subsequent run."
  },
  {
    "id": 221,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.6",
    "question": "Your CI job asks Claude Code to generate additional tests for a module. Reviewers notice that most of its suggestions are nearly identical to tests that already exist in the suite, and they are spending time rejecting duplicates. What should be included in context to fix this?",
    "options": [
      "Ask Claude to first summarize the existing test suite in prose before generating new tests.",
      "Provide the existing test files in context so generation avoids duplicate scenarios.",
      "Reduce the scope of test generation to one function at a time.",
      "Instruct Claude to only suggest tests for functions with zero existing coverage."
    ],
    "optionNotes": [
      "A prose summary of the suite is a lossy substitute for the tests themselves.",
      "Correct. Provide the existing test files in context so generation can see what is covered and avoid duplicating it.",
      "Narrowing scope to one function at a time does not tell the model what already exists.",
      "Restricting to zero-coverage functions is a blunt filter that skips valuable tests on partially covered code."
    ],
    "correct": 1,
    "answer": "Including the existing test files directly in context lets Claude see which assertions, edge cases, and branches are already covered so it generates genuinely incremental tests. A prose summary drops exact assertion details, narrowing generation to one function at a time still lacks visibility into existing tests, and targeting only uncovered functions skips important edge cases in partially tested code."
  },
  {
    "id": 222,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.6",
    "question": "CI-generated tests technically pass but are frequently low-value — testing trivial getters, for example, rather than meaningful edge cases or business logic — and the team wants to improve generation quality without reviewing every single suggestion manually. What's the recommended fix?",
    "options": [
      "Set a minimum code-coverage percentage threshold as the primary quality signal.",
      "Have a human write all test cases and use Claude only to implement the test bodies.",
      "Document testing standards and valuable test criteria in CLAUDE.md.",
      "Run test generation twice and keep only the tests that appear in both runs."
    ],
    "optionNotes": [
      "A coverage threshold rewards hitting lines, which is what produced the trivial getter tests.",
      "Having humans write every case removes the leverage of generation entirely.",
      "Correct. Documenting what makes a test valuable in CLAUDE.md gives generation the criteria it was missing.",
      "Keeping only tests that appear in two runs selects for agreement, not for value."
    ],
    "correct": 2,
    "answer": "Document testing standards, what counts as a valuable test criterion, and available fixtures in CLAUDE.md — giving CI-invoked Claude Code the context needed to generate higher-value tests rather than defaulting to trivial coverage."
  },
  {
    "id": 223,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.6",
    "question": "A team's CI code-review integration currently just prints Claude's full response as plain text into the CI logs, requiring a human to manually read through the logs to find anything actionable. They want structured, per-issue findings suitable for automated posting instead. What combination of CLI flags addresses this specifically?",
    "options": [
      "A third-party log-parsing tool applied after the fact to Claude's plain-text CI output.",
      "--output-format json alone, without -p, since -p only affects whether the pipeline hangs.",
      "-p alone, since non-interactive mode is sufficient to guarantee structured output.",
      "-p combined with --output-format json and --json-schema together."
    ],
    "optionNotes": [
      "A third-party parser re-derives structure from prose, which the CLI can emit directly.",
      "JSON output without -p still hangs the pipeline at the interactive prompt.",
      "Non-interactive mode alone does not impose a parseable structure on the output.",
      "Correct. -p for non-interactive execution plus --output-format json and --json-schema together give structured findings a pipeline can post."
    ],
    "correct": 3,
    "answer": "-p to run non-interactively in the pipeline, combined with --output-format json and --json-schema to enforce machine-parseable structured output — together these let the pipeline run automatically and produce output suitable for programmatic posting."
  },
  {
    "id": 225,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.1",
    "question": "A team adds \"only report high-confidence findings\" and \"be conservative\" to their review agent's prompt, hoping to reduce false positives. False positive rates don't meaningfully improve. Why does this kind of instruction typically fail to help?",
    "options": [
      "General instructions like this don't give the model concrete, actionable criteria to apply.",
      "The instructions need to be repeated multiple times in the prompt for emphasis.",
      "\"Conservative\" and \"high-confidence\" need to be defined as numeric thresholds instead of words.",
      "The model needs additional few-shot examples of what \"conservative\" looks like first."
    ],
    "optionNotes": [
      "Correct. \"Be conservative\" and \"high-confidence\" give the model no concrete, actionable test to apply, so precision does not move.",
      "Repeating a vague instruction adds emphasis, not operational content.",
      "Turning the words into numeric thresholds still relies on the model's poorly calibrated self-confidence.",
      "Few-shot examples of \"conservative\" help less than defining which categories to report and skip."
    ],
    "correct": 0,
    "answer": "General instructions like \"be conservative\" or \"only report high-confidence findings\" don't give the model concrete criteria to apply — they fail to improve precision the way specific, categorical criteria defining exactly which issues to report do."
  },
  {
    "id": 227,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.1",
    "question": "Your CI review agent should flag genuine bugs and security issues but explicitly skip minor style preferences and highly local, team-specific patterns that aren't really problems. How should this distinction be built into the prompt?",
    "options": [
      "Write specific criteria explicitly defining which issues to report versus which to skip.",
      "Report everything the model notices, then let a human filter for relevance afterward.",
      "Restrict the agent's tools so it physically can't flag style issues.",
      "Rely on the model's self-reported confidence score to decide what to report."
    ],
    "optionNotes": [
      "Correct. Explicit criteria defining which issues to report and which to skip is what draws the line the team wants.",
      "Reporting everything and filtering afterward pushes the noise onto a human instead of removing it.",
      "Tool restrictions govern actions, not which categories of finding the model reports.",
      "Self-reported confidence is poorly calibrated and is not a reliable basis for what to report."
    ],
    "correct": 0,
    "answer": "Write specific review criteria that explicitly define which issues to report (such as bugs and security concerns) versus which to skip (such as minor style and local patterns), rather than relying on the model's own confidence-based filtering."
  },
  {
    "id": 228,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.1",
    "question": "One specific finding category in a review agent has a persistently high false-positive rate that the team hasn't yet fixed through prompt refinement, and it's actively damaging trust in the tool's other, accurate categories. What's a reasonable interim step while the underlying prompt is improved?",
    "options": [
      "Increase the category's flagging threshold to the maximum setting without further prompt changes.",
      "Temporarily disable the high false-positive category while continuing to improve it.",
      "Permanently remove the category rather than attempting to improve it further.",
      "Leave the category enabled but add a disclaimer noting it's unreliable."
    ],
    "optionNotes": [
      "Maxing the flagging threshold without changing the prompt suppresses good findings along with bad.",
      "Correct. Temporarily disable the noisy category to protect trust in the accurate ones while its prompt is improved.",
      "Permanently removing the category gives up on a fixable capability.",
      "A disclaimer leaves the noise in place and still erodes trust in the rest."
    ],
    "correct": 1,
    "answer": "Temporarily disabling a noisy finding category preserves developer trust in the review agent's accurate categories while prompt criteria are refined offline. Maximizing a threshold without fixing the underlying criteria suppresses valid catches alongside noise, permanently removing the category sacrifices fixable value, and adding a disclaimer keeps noisy alerts in developers' workflows."
  },
  {
    "id": 229,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.1",
    "question": "A review agent's findings are technically accurate but inconsistently labeled — the same underlying kind of issue sometimes gets marked \"critical\" and sometimes \"minor,\" with no clear pattern the team can identify. What fixes this inconsistency?",
    "options": [
      "Remove severity labels entirely and report all findings at a single flat priority.",
      "Define explicit severity criteria with concrete code examples for each level.",
      "Increase the number of severity levels to allow finer-grained distinctions.",
      "Have a human manually re-label every finding after the fact."
    ],
    "optionNotes": [
      "Removing severity labels discards the signal the merge gate depends on.",
      "Correct. Define each severity with concrete code examples, so the same kind of issue is classified the same way every time.",
      "More severity levels multiplies the inconsistency rather than resolving it.",
      "Manual re-labelling after the fact does not make the model's own classification consistent."
    ],
    "correct": 1,
    "answer": "Define explicit severity criteria with concrete code examples illustrating each severity level, so the model has a consistent, concrete reference for what distinguishes \"critical\" from \"minor\" rather than making an ungrounded judgment call each time."
  },
  {
    "id": 230,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 3,
    "task": "4.2",
    "question": "Your coordinator's prompt describes, in detailed prose, the exact output format it wants back from the web-search subagent: one entry per source with the claim, URL, publication date, and a relevance note. The subagent's results still vary in structure from run to run, which breaks the synthesis step. What technique is most effective when detailed instructions alone have not worked?",
    "options": [
      "Split the search task into several smaller sequential prompts, each producing one field of the entry, and assemble the fields afterwards.",
      "Rewrite the prose instructions to be even more detailed and exhaustive, specifying the order, punctuation, and labels of every field.",
      "Few-shot examples, showing the desired output format rather than just describing it.",
      "Lower the temperature to zero so the subagent formats its results deterministically and the structure stops varying."
    ],
    "optionNotes": [
      "Splitting the task into smaller prompts does not make any of them match the described format.",
      "More exhaustive prose is the approach that has already failed to produce consistent output.",
      "Correct. Few-shot examples showing the desired output format achieve the consistency that describing it in prose does not.",
      "Temperature zero reduces variance but cannot impose a format the model was only told about in words."
    ],
    "correct": 2,
    "answer": "Few-shot examples, which are the most effective technique for achieving consistently formatted, actionable output when detailed prose instructions alone produce inconsistent results — showing the desired format tends to work better than describing it."
  },
  {
    "id": 231,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 1,
    "task": "4.2",
    "question": "Your support agent handles clear-cut requests well but is inconsistent on genuinely ambiguous ones — \"my order never arrived and I want my money back\" could reasonably start with lookup_order or with process_refund. What's an effective way to improve consistency specifically on the ambiguous cases?",
    "options": [
      "Increase the number of available tools so ambiguous requests have more precise matches.",
      "Add a fallback rule that always defaults to the first tool listed when a request is ambiguous.",
      "Few-shot examples demonstrating reasoning for the ambiguous cases specifically.",
      "Remove the ambiguous cases from consideration entirely by narrowing what the agent handles."
    ],
    "optionNotes": [
      "More tools widens the selection space, making ambiguous cases harder, not easier.",
      "Defaulting to the first listed tool is an arbitrary rule that ignores what the request actually needs.",
      "Correct. Few-shot examples that show the reasoning for the ambiguous cases specifically are what improve consistency there.",
      "Narrowing what the agent handles avoids the ambiguous cases rather than handling them."
    ],
    "correct": 2,
    "answer": "Few-shot examples that demonstrate how to handle the ambiguous cases specifically — showing the reasoning for a chosen action in unclear situations helps the model generalize appropriate judgment to similar ambiguous cases."
  },
  {
    "id": 232,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 1,
    "task": "4.2",
    "question": "You are adding few-shot examples to your support agent's prompt to show when to escalate versus resolve. A teammate worries the agent will overfit to the wording of those specific cases and fail on novel customer situations. How should you design the few-shot examples to promote generalization?",
    "options": [
      "Supply bare input-output pairs without decision rationale so the agent does not anchor on explanatory wording in the examples.",
      "Write examples that demonstrate the underlying escalation reasoning so the agent generalizes judgment to unfamiliar cases.",
      "Avoid few-shot examples for escalation boundaries and depend on broad policy instructions when handling novel customer requests.",
      "Provide a large set of structurally similar escalation transcripts so consistent formatting anchors how the agent handles unfamiliar requests."
    ],
    "optionNotes": [
      "Bare input-output pairs encourage surface matching; showing the reasoning is what helps the model generalize to novel cases.",
      "Correct. Well-designed few-shot examples that articulate the reasoning behind each decision teach generalizable judgment rather than rigid pattern-matching.",
      "Removing examples leaves ambiguous escalation boundaries underspecified, whereas targeted examples strengthen generalization on edge cases.",
      "Repeating structurally similar transcripts encourages overfitting to surface patterns instead of generalizing the underlying criteria."
    ],
    "correct": 1,
    "answer": "Well-designed few-shot examples that include the reasoning behind escalating or resolving help the agent generalize underlying decision criteria to novel customer cases rather than rigidly pattern-matching. Bare input-output pairs omit that judgment, avoiding examples altogether leaves edge cases ambiguous, and repeating similar transcripts reinforces surface matching."
  },
  {
    "id": 233,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.2",
    "question": "Your system extracts ingredient quantities from supplier recipe cards. The cards describe amounts informally and inconsistently — \"about 2 cups,\" \"16 oz,\" sometimes just \"a lot\" — and when the source is genuinely vague, the model sometimes outputs a precise number anyway. What helps reduce this?",
    "options": [
      "Passing full multi-page supplier packets in one call so surrounding recipe text supplies extra normalization context.",
      "Instructing the model to estimate standard metric equivalents whenever a recipe card uses informal quantity phrasing.",
      "Restricting the extraction schema to strict numeric fields so validation retries reject unparsed qualitative strings.",
      "Adding few-shot examples demonstrating how to preserve varied and genuinely vague measurement phrasing."
    ],
    "optionNotes": [
      "Additional surrounding document context does not teach the model when to abstain from inventing precision for vague wording.",
      "Instructing the model to estimate equivalents encourages it to fabricate numbers when the source text is intentionally imprecise.",
      "Enforcing a strict numeric schema rejects genuinely qualitative amounts or pressures retries into inventing numbers.",
      "Correct. Few-shot examples showing varied informal measurements and genuinely vague cases teach the model not to fabricate precision."
    ],
    "correct": 3,
    "answer": "Few-shot examples showing both valid informal measurements and genuinely vague phrases teach the model when to preserve uncertainty instead of fabricating numbers. Adding more surrounding context does not supply missing precision, instructing the model to estimate equivalents encourages guessing, and strict numeric validation forces invented numbers or drops legitimate qualitative values."
  },
  {
    "id": 234,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 1,
    "task": "4.2",
    "question": "You are writing few-shot examples for the support agent's ambiguous tool-selection cases. How many examples should you include, and what should they contain to be effective?",
    "options": [
      "Ten to fifteen comprehensive examples mapping every tool and parameter combination to its expected call payload.",
      "Two to four representative examples containing only the input ticket and expected tool call to keep prompts concise.",
      "A single end-to-end transcript showing every support tool invoked sequentially across a complex multi-issue ticket.",
      "Two to four targeted examples explaining the reasoning behind selecting one tool over plausible alternatives."
    ],
    "optionNotes": [
      "Exhaustively listing many tool-parameter combinations bloats the prompt without explaining how to resolve ambiguity.",
      "Input-output pairs alone encourage surface pattern-matching rather than teaching how to weigh competing tools.",
      "One long multi-issue transcript generalizes poorly compared with multiple focused examples targeting specific ambiguities.",
      "Correct. Using 2-4 targeted examples with reasoning for why one tool beats plausible alternatives teaches generalizable selection judgment."
    ],
    "correct": 3,
    "answer": "Effective few-shot prompting uses 2-4 targeted examples focused on ambiguous boundaries, paired with explicit reasoning for why one action was chosen over plausible alternatives. Exhaustive example sets bloat context without teaching judgment, omitting reasoning reduces examples to input-output matching, and a single broad transcript cannot cover distinct decision boundaries."
  },
  {
    "id": 235,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.2",
    "question": "Your CI review job's findings need to include a file location, an issue description, a severity level, and a suggested fix every time, so a script can post them as inline PR comments. Today some findings omit the severity or the fix, and the script drops them. What is an effective way to establish this structure through examples?",
    "options": [
      "List the four required fields as a bulleted checklist in the system prompt without examples.",
      "Reduce the number of required fields to make the format easier to follow consistently.",
      "Validate the output against a schema and reject any response missing a field, prompting a retry.",
      "Few-shot examples demonstrating the full desired output format together in each example."
    ],
    "optionNotes": [
      "A bulleted checklist without examples is prose, and prose is what produced the inconsistency.",
      "Reducing the required fields changes the format rather than making the model follow it.",
      "Schema validation with retries catches a missing field after the fact but is heavier than showing the format up front.",
      "Correct. Few-shot examples demonstrating the full location/description/severity/fix structure together teach the model to include every field."
    ],
    "correct": 3,
    "answer": "Include few-shot examples that demonstrate the specific desired output format — showing location, issue, severity, and suggested fix together in each example — which reliably achieves output consistency better than describing the format requirement in prose alone."
  },
  {
    "id": 236,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.2",
    "question": "A code review agent frequently flags a specific coding pattern as an issue, even though that pattern is actually an accepted, intentional convention on this particular team. What's an effective way to teach this specific distinction?",
    "options": [
      "Remove the reviewing agent's ability to flag this category of issue entirely.",
      "Instruct the agent to never flag this specific pattern under any circumstances.",
      "Few-shot examples distinguishing the acceptable pattern from genuinely similar-looking issues.",
      "Add a comment directly in the codebase near every instance of the accepted pattern."
    ],
    "optionNotes": [
      "Removing the agent's ability to flag the whole category also suppresses genuine issues that look similar.",
      "A blanket \"never flag this pattern\" rule misfires when a genuinely similar-looking bug appears.",
      "Correct. Few-shot examples distinguishing the accepted pattern from genuinely similar issues teach the model the specific boundary.",
      "Comments in the codebase are not how the review agent's judgement is configured."
    ],
    "correct": 2,
    "answer": "Provide few-shot examples that specifically distinguish this acceptable pattern from genuine issues that superficially resemble it — showing both the acceptable version and a genuinely problematic variant helps the model generalize the distinction while still catching real issues."
  },
  {
    "id": 237,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.2",
    "question": "Your extraction system handles academic papers with a standard bibliography section well. On papers that embed citations inline in the text with no separate bibliography, it misses sources or attributes them to the wrong claims. What helps?",
    "options": [
      "Increase the extraction schema's required fields to force more thorough source parsing.",
      "Few-shot examples covering both inline-citation and bibliography-based document structures.",
      "Reject any document that doesn't use a standard bibliography format.",
      "Convert all documents to a bibliography format before extraction begins."
    ],
    "optionNotes": [
      "More required schema fields does not teach the model to read an unfamiliar citation structure.",
      "Correct. Few-shot examples covering both inline-citation and bibliography documents teach the model to handle the structure it currently struggles with.",
      "Rejecting non-standard documents discards the very papers the system needs to process.",
      "Converting every document to a bibliography format first is costly pre-processing that examples make unnecessary."
    ],
    "correct": 1,
    "answer": "Few-shot examples demonstrating correct extraction from documents with varied structures, including examples specifically covering inline-citation formats alongside bibliography-based ones, so the model has seen how to handle both structural patterns correctly."
  },
  {
    "id": 238,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.2",
    "question": "Your extraction pipeline returns fabricated values for fields that are genuinely absent from some source documents — a contract with no termination clause comes back with a termination date — instead of leaving them empty. What kind of few-shot example specifically helps?",
    "options": [
      "Examples showing only successfully populated fields, so the model learns the ideal case thoroughly.",
      "A stricter schema that makes every field mandatory, forcing the model to always provide something.",
      "Few-shot examples showing that missing fields should correctly extract as empty or null.",
      "A longer system prompt instruction warning against fabrication, without examples."
    ],
    "optionNotes": [
      "Examples of only populated fields never show the model what to do when a field is genuinely absent.",
      "Making every field mandatory forces the fabrication the pipeline is trying to stop.",
      "Correct. Few-shot examples showing that missing fields should come back empty or null teach the model that absence is a valid answer.",
      "A prose warning against fabrication, without examples, is the weaker version of the same instruction."
    ],
    "correct": 2,
    "answer": "Few-shot examples showing correct extraction from documents where certain fields are genuinely absent, demonstrating that the correct output is an empty or null value rather than a fabricated placeholder — directly targeting the empty/null extraction failure mode."
  },
  {
    "id": 239,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "Your extraction service asks Claude to \"respond only in valid JSON matching this format\" as a plain instruction in the prompt, but about one response in 200 still comes back as malformed JSON or with conversational text wrapped around it. What is the more reliable approach?",
    "options": [
      "Lower the temperature to zero, so the model is far less likely to add extraneous text or drift from the requested format.",
      "Strengthen the instruction to \"Respond ONLY with valid JSON — no other text, no exceptions\" and repeat it at the end of the prompt.",
      "Post-process every response with a JSON-repair library that strips surrounding text and fixes malformed syntax before parsing.",
      "Use tool_use with a JSON schema as an input parameter instead of a plain-text instruction."
    ],
    "optionNotes": [
      "Lower temperature reduces stray text probabilistically without guaranteeing clean JSON.",
      "Shouting the instruction in capitals is still a plain-text instruction with a non-zero failure rate.",
      "A JSON-repair library patches malformed output rather than preventing it.",
      "Correct. tool_use with a JSON schema removes the stray prose and JSON syntax errors that plain instructions still produce. With strict: true the arguments are also guaranteed to match the schema."
    ],
    "correct": 3,
    "answer": "Use tool_use with a JSON schema as an input parameter, rather than instructing the model to produce JSON as plain text — this is the most reliable approach for guaranteed schema-compliant structured output, eliminating the syntax errors plain-text instruction can still produce. Precision point: a tool schema removes JSON syntax errors and prose, but only strict: true (or output_config.format) guarantees the values match the schema, and neither catches semantic errors such as totals that don't add up. Source: platform.claude.com/docs/en/build-with-claude/structured-outputs"
  },
  {
    "id": 243,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "You want Claude to extract structured invoice data reliably, with the extracted data itself — not a conversational summary of it — being the usable output that your code writes to the ledger. How should this be set up using tool use?",
    "options": [
      "Define an extraction tool with a typed JSON schema, then read the ledger record directly from the tool_use block.",
      "Have Claude gather invoice figures via lookup tools, then parse the extracted ledger fields out of its final assistant text block.",
      "Define an extraction tool taking a single raw string field, then deserialize and validate the field types in application code.",
      "Instruct Claude to format the invoice values as labeled prose lines, then parse each field label in post-processing code."
    ],
    "optionNotes": [
      "Correct. Defining an extraction tool with a JSON schema makes the tool_use input itself the schema-constrained structured output.",
      "Parsing fields back out of prose assistant text defeats the guarantee of schema-constrained structured tool output.",
      "Accepting an untyped raw string shifts schema compliance out of the model call and reintroduces parsing and type failures.",
      "Post-processing labeled prose lines is brittle compared with schema-enforced structured tool outputs."
    ],
    "correct": 0,
    "answer": "Tool-use extraction works reliably when you define a tool with a typed JSON schema describing the invoice fields and read the structured payload directly from the resulting tool_use block. Relying on prose formatting, post-processing final text blocks, or passing an untyped raw string field sacrifices schema enforcement and forces brittle parsing in application code. Precision point: a tool schema removes JSON syntax errors and prose, but only strict: true (or output_config.format) guarantees the values match the schema, and neither catches semantic errors such as totals that don't add up. Source: platform.claude.com/docs/en/build-with-claude/structured-outputs"
  },
  {
    "id": 244,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "Your pipeline has three extraction schemas for three document types — invoices, purchase orders, and receipts — but incoming documents are not labeled, so the right schema is not known until Claude has read the content. What tool_choice setting guarantees structured output is always produced?",
    "options": [
      "tool_choice: \"any,\" guaranteeing a call while leaving schema selection to the model.",
      "A single unified schema covering all three document types with entirely optional fields.",
      "tool_choice: \"auto,\" since it allows the most natural document assessment before deciding.",
      "Forcing all three tools to be called simultaneously, then discarding the two irrelevant results."
    ],
    "optionNotes": [
      "Correct. tool_choice \"any\" guarantees a call while letting the model select the right schema for the unlabelled document type.",
      "One unified schema with everything optional loses the type-specific structure the three schemas provide.",
      "\"auto\" permits a plain-text reply instead of choosing a schema.",
      "Calling all three tools and discarding two wastes work and still needs a selection step."
    ],
    "correct": 0,
    "answer": "tool_choice: \"any,\" which guarantees the model calls one of the available extraction tools rather than responding with plain text, while still allowing it to select which of the three schemas actually fits based on its assessment of the document. Current API note (Dec 2026 docs): forced tool_choice (\"any\" or a named tool) returns a 400 error on Claude Opus 5.5, Sonnet 5.5, Fable 5.1/5.2 and Mythos 5.1/5.2, and fails with manual extended thinking. On those models use tool_choice \"auto\" with strict: true tools, or output_config.format when the whole response must be fixed JSON. For the exam, keep the answer above: it follows the exam guide. Source: platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"
  },
  {
    "id": 247,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "Your extraction schema strictly defines the format of a date field, but source documents write dates inconsistently — \"March 3, 2026,\" \"03/03/2026,\" \"2026-03-03\" — and some extracted dates come back in the wrong format or with day and month swapped. What should accompany the strict schema to handle this?",
    "options": [
      "Run a separate date-parsing tool after extraction to reformat the field.",
      "Make the date field a free-text string instead of a strictly formatted one.",
      "Reject any document whose dates aren't already in the schema's exact expected format.",
      "Include format normalization rules in the prompt alongside the strict schema."
    ],
    "optionNotes": [
      "A separate date-parsing tool afterward adds a step for something the prompt can handle up front.",
      "A free-text date field abandons the strict format the schema is there to enforce.",
      "Rejecting documents whose dates are not already formatted discards valid inputs.",
      "Correct. Format-normalization rules in the prompt, alongside the strict schema, tell the model how to map varied date expressions onto the required format."
    ],
    "correct": 3,
    "answer": "Include format normalization rules in the prompt alongside the strict output schema, explicitly instructing how to convert the various source date formats into the single format the schema expects, rather than relying on the schema constraint alone."
  },
  {
    "id": 248,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "Your extraction schema classifies each customer review's sentiment as either \"positive\" or \"negative.\" Some reviews are genuinely neutral or mixed, and spot checks show the model picking one of the two labels almost arbitrarily for them. What schema change addresses this?",
    "options": [
      "Remove the sentiment field from the schema entirely, since it's proving unreliable.",
      "Add an enum value like \"unclear\" to explicitly represent genuinely ambiguous cases.",
      "Keep only the two original options, since sentiment is fundamentally binary.",
      "Require a numeric confidence score alongside the binary choice instead of adding new categories."
    ],
    "optionNotes": [
      "Removing the sentiment field gives up on a field that is useful for most documents.",
      "Correct. Adding an \"unclear\" enum value lets genuinely ambiguous documents be represented honestly instead of forced into positive or negative.",
      "Sentiment is not fundamentally binary; some documents are genuinely mixed or neutral.",
      "A confidence score describes certainty but still forces the binary choice the ambiguous cases do not fit."
    ],
    "correct": 1,
    "answer": "Add an enum value like \"unclear\" (or \"neutral\"/\"mixed,\" as appropriate) to explicitly represent genuinely ambiguous cases, rather than forcing the model to arbitrarily pick between two options that don't actually fit the source content."
  },
  {
    "id": 249,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "One feature of your extraction pipeline only needs Claude to answer a single yes/no question about each document — is this contract signed? — with no other structured data. An engineer proposes defining a full tool_use schema for it. How should you evaluate that proposal?",
    "options": [
      "It's likely unnecessary overhead for a case this simple; schemas matter most for multi-field extraction.",
      "The complexity of the schema should always match the complexity of the source document.",
      "A full tool_use schema should always be used for any interaction with an expected answer shape.",
      "Structured output should never be used for questions with a small number of possible answers."
    ],
    "optionNotes": [
      "Correct. A full schema is unnecessary overhead for a single yes/no answer; schemas earn their keep on multi-field structured extraction.",
      "Schema complexity should follow the output's needs, not the source document's complexity.",
      "A full tool_use schema is not warranted for every interaction with an expected answer shape.",
      "Structured output is not forbidden for small answer sets; it is simply overkill for a single yes/no."
    ],
    "correct": 0,
    "answer": "For a genuinely simple case like a single yes/no answer with no further structured data, a full tool_use schema is likely unnecessary overhead — tool_use with JSON schemas is most valuable when guaranteed structural compliance actually matters, such as multi-field structured extraction."
  },
  {
    "id": 250,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.4",
    "question": "When an extraction fails schema validation, your pipeline resends the exact same request unchanged, hoping for a different result. Logs show the retry produces the identical invalid output almost every time. What is the correct retry pattern?",
    "options": [
      "Append the specific validation error to the prompt on retry to guide correction.",
      "Send the retry to a larger, more capable model, keeping the original model for first attempts where it usually succeeds.",
      "Retry with a simplified version of the schema that drops the fields which failed, then fill them in later by hand.",
      "Raise the temperature on the retry, so the model produces a different extraction instead of repeating the same invalid one."
    ],
    "optionNotes": [
      "Correct. Appending the specific validation error on retry gives the model what it needs to correct the exact failure, rather than reproducing it.",
      "A larger model may still repeat the error when it is not shown what was wrong.",
      "A simplified schema changes the target instead of fixing the extraction against the real one.",
      "Higher temperature adds variance without addressing the specific validation failure."
    ],
    "correct": 0,
    "answer": "Append the specific validation error to the prompt on retry, including what specifically failed and why, so the model has concrete information to guide its correction — resending the identical request gives the model nothing new to act on."
  },
  {
    "id": 251,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.4",
    "question": "Your extraction pipeline retries a failed field with the validation error as feedback. On one batch, a field keeps failing because its information is not present anywhere in the source document, and the pipeline has retried it five times. What should happen instead of continuing to retry?",
    "options": [
      "Append the full history of prior failed outputs to the prompt so each retry avoids repeating earlier extraction misses.",
      "Switch the retry prompt to a separate per-section pass across the document to locate the missing value.",
      "Stop retrying once absence is clear, and leave the field null or flag it for human review.",
      "Swap in a relaxed extraction schema that omits the failing field so the remaining record clears validation silently."
    ],
    "optionNotes": [
      "Accumulating prior failed attempts in the retry prompt cannot produce information that does not exist in the source document.",
      "Running per-section search passes still fails when the value is genuinely absent and increases the risk of hallucinated guesses.",
      "Correct. Validation retries fix format or structural mistakes, not absent source data; leave the field null or route it to human review.",
      "Swapping to a schema that omits the field hides the missing data instead of recording null or escalating for review."
    ],
    "correct": 2,
    "answer": "Validation retries recover from formatting or schema mistakes, not from information that is genuinely absent from the source document. Continuing to retry with error history or per-section passes wastes calls and invites hallucination, while dropping the field from the schema conceals the gap; the right behavior is to allow null or flag the record for human review."
  },
  {
    "id": 252,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.4",
    "question": "A code review agent's findings are sometimes dismissed by developers as not actually being issues, but the team has no systematic way to understand which kinds of findings get dismissed most often, making it hard to know what to improve. What addition to the structured findings would help?",
    "options": [
      "Remove findings that have ever been dismissed once from future consideration entirely.",
      "Require developers to write a justification every time they dismiss a finding.",
      "A detected_pattern field recording what specific code construct triggered each finding.",
      "Add a confidence score to each finding instead of a pattern field."
    ],
    "optionNotes": [
      "Dropping any finding ever dismissed once discards categories that are usually correct.",
      "Requiring a justification on every dismissal burdens developers without structuring the data.",
      "Correct. A detected_pattern field recording which code construct triggered each finding lets the team analyse which patterns get dismissed.",
      "A confidence score describes certainty, not which construct produced the finding."
    ],
    "correct": 2,
    "answer": "Add a detected_pattern field to each structured finding, recording what specific code construct triggered it — this enables systematic analysis of which patterns correlate with dismissals over time, rather than relying on anecdotal impressions."
  },
  {
    "id": 253,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.4",
    "question": "Your extraction pipeline moved to tool_use with a JSON schema. Reviewing failures, you separate two error categories: output where the JSON itself is malformed, and output that is well-formed but whose values do not make sense together, like a subtotal and line items that do not add up. Which category does tool use directly eliminate, and which does it not?",
    "options": [
      "Neither category is affected by whether tool use is used, since both depend entirely on prompt wording.",
      "Tool use eliminates semantic errors but not syntax errors, since syntax requires separate parsing logic.",
      "Tool use eliminates both categories equally, since strict schemas guarantee overall correctness.",
      "Tool use eliminates syntax errors but not semantic errors requiring content-level checks."
    ],
    "optionNotes": [
      "Both categories are affected by whether tool use is employed; they do not depend solely on the prompt.",
      "This has it backwards — tool use eliminates syntax errors, not semantic ones.",
      "Tool use does not guarantee overall correctness; it guarantees shape, not meaning.",
      "Correct. Tool use eliminates syntax errors but not semantic ones, which still require content-level checks."
    ],
    "correct": 3,
    "answer": "Tool use with a strict JSON schema eliminates syntax errors — malformed JSON — but does not eliminate semantic validation errors, like values that don't logically sum or fields placed inconsistently, since those require checking content and relationships, not just structural conformance. Precision point: a tool schema removes JSON syntax errors and prose, but only strict: true (or output_config.format) guarantees the values match the schema, and neither catches semantic errors such as totals that don't add up. Source: platform.claude.com/docs/en/build-with-claude/structured-outputs"
  },
  {
    "id": 254,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.4",
    "question": "Your extraction pipeline retries when output fails validation, and you are designing the follow-up request so the model can self-correct effectively. What should that follow-up request include?",
    "options": [
      "Only the original document, on the assumption a fresh attempt is more reliable than referencing the failure.",
      "A simplified version of the schema with fewer required fields, to make success more likely.",
      "Only the specific validation errors, without re-including the original document or the failed attempt.",
      "The original document, the failed attempt, and the specific validation errors, all together."
    ],
    "optionNotes": [
      "The document alone, without the failed attempt or the errors, omits what the correction must reference.",
      "A simplified schema changes the target rather than repairing the extraction against the real one.",
      "The errors alone, without the document, leave the model nothing to re-extract from.",
      "Correct. Include the original document, the failed attempt, and the specific validation errors together, so the model can correct precisely what went wrong."
    ],
    "correct": 3,
    "answer": "The original source document, the failed extraction attempt, and the specific validation errors that occurred — giving the model the full context of what it produced, what was expected, and exactly how the two diverged, rather than a bare instruction to try again."
  },
  {
    "id": 257,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.4",
    "question": "Some documents your system processes contradict themselves: two sections of the same report state different values for what should be the same figure. Your current schema silently takes one of them, so downstream teams never learn the source was inconsistent. What schema addition addresses this?",
    "options": [
      "Reject the entire document whenever any internal inconsistency is detected.",
      "Average the two conflicting values together as the extracted result.",
      "Always take the first occurring value in the document and discard the rest silently, as currently done.",
      "Add a conflict_detected boolean field that surfaces inconsistent source data explicitly."
    ],
    "optionNotes": [
      "Rejecting the whole document on any inconsistency discards otherwise usable data.",
      "Averaging two conflicting values invents a figure neither section stated.",
      "Silently taking the first value hides the conflict the pipeline should surface.",
      "Correct. A conflict_detected boolean surfaces the internal inconsistency explicitly, leaving the resolution to a later, better-informed step."
    ],
    "correct": 3,
    "answer": "Add a conflict_detected boolean field to the schema, which the model sets when it encounters inconsistent source data, so the inconsistency is surfaced explicitly rather than being silently resolved by picking one value."
  },
  {
    "id": 258,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "task": "4.5",
    "question": "Your team is evaluating the Message Batches API for a new workload: re-extracting fields from 200,000 archived documents, with no one waiting on any individual result. What is an accurate summary of the trade-off the Batch API offers?",
    "options": [
      "Lower cost and high throughput, with requests processed asynchronously and results that can take up to 24 hours.",
      "Faster per-request responses than synchronous calls, because batched requests are processed with priority in the queue.",
      "A requirement rather than an option: any job above a few thousand documents must use batches to be accepted at all.",
      "Guaranteed completion within one hour of submission, in exchange for giving up tool use and structured output."
    ],
    "optionNotes": [
      "Correct. Batch processing trades latency for cost and throughput: requests run asynchronously and can take up to 24 hours, with no latency guarantee.",
      "Batched requests are not faster; they give up latency in exchange for cost and throughput.",
      "Batches are an option for latency-tolerant work, not a requirement above any document count.",
      "There is no one-hour guarantee, and batch requests can use tools and structured output like any other request."
    ],
    "correct": 0,
    "answer": "The Message Batches API suits large, latency-tolerant workloads like this archive: requests are processed asynchronously, at lower cost and high throughput, and results can take up to 24 hours to arrive, with no latency guarantee. Batching does not make individual requests faster, is never mandatory, and supports tool use and structured output like any other request."
  },
  {
    "id": 261,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.5",
    "question": "A team submits a batch of 200 document-extraction requests and needs a reliable way to match each returned result back to the specific document it came from, since results may not come back in the same order they were submitted. What mechanism handles this?",
    "options": [
      "Batch results are automatically grouped by document type rather than by individual request.",
      "A separate polling endpoint must be queried individually for each document to retrieve its result.",
      "The custom_id field, which correlates each request with its corresponding response.",
      "Results are always returned in the exact same order they were submitted, so no mechanism is needed."
    ],
    "optionNotes": [
      "Results are not grouped by document type.",
      "There is no per-document polling endpoint for retrieving individual results.",
      "Correct. The custom_id field correlates each request with its corresponding response.",
      "Results are not guaranteed to return in submission order, so custom_id is needed."
    ],
    "correct": 2,
    "answer": "The custom_id field, which correlates each batch request with its corresponding response — assigning a unique custom_id per document at submission time lets the team reliably match results back regardless of the order responses actually arrive in."
  },
  {
    "id": 263,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "task": "4.5",
    "question": "Your downstream reporting system must receive batch results within 30 hours of any given event, and batch processing can take up to 24 hours. How often should your pipeline submit new batches to reliably meet the 30-hour guarantee?",
    "options": [
      "Every 30 hours, so each batch covers exactly one guarantee period and no event waits more than one cycle.",
      "Roughly every 4 hours, accounting for the worst-case 24-hour processing time.",
      "Every 24 hours, matching the maximum processing window so each batch finishes as the next one is submitted.",
      "It does not matter how often, as long as each batch finishes within 24 hours."
    ],
    "optionNotes": [
      "Submitting every 30 hours leaves no room for the 24-hour worst-case processing and would blow the SLA.",
      "Correct. Submitting roughly every 4 hours leaves headroom for the worst-case 24-hour processing to stay within a 30-hour SLA.",
      "Submitting every 24 hours leaves no margin above the processing window for the SLA.",
      "Submission frequency does affect whether the SLA is met, since processing can take up to 24 hours."
    ],
    "correct": 1,
    "answer": "Roughly every 4 hours — since the batch can take up to 24 hours to process, submitting every 4 hours ensures even a batch submitted right after the previous window closes still completes well within the 30-hour guarantee. The arithmetic: an event can wait up to one submission interval and then up to 24 hours of processing, so the interval must be at most 30 - 24 = 6 hours; about every 4 hours leaves a safety margin."
  },
  {
    "id": 264,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.5",
    "question": "Your nightly Message Batches run of 500 extraction requests completes, but 12 documents failed because each exceeded the context limit for a single request. What is the recommended way to handle this, rather than resubmitting the entire batch?",
    "options": [
      "Mark the 12 failed custom_id entries as skipped in the ledger since 97.6% of the nightly batch succeeded.",
      "Locate the 12 failed documents by custom_id and resubmit only those after splitting oversized inputs into sections.",
      "Resubmit the 12 failed custom_id documents unchanged to the synchronous Messages endpoint, assuming batch mode imposed stricter limits.",
      "Switch future nightly runs from the Message Batches API to concurrent synchronous requests so oversized inputs fail immediately."
    ],
    "optionNotes": [
      "Skipping the 12 failures silently drops source documents that can succeed once modified to fit within context limits.",
      "Correct. Identify the failed records by custom_id and resubmit only those after splitting the oversized documents into sections.",
      "Synchronous requests enforce the same model context limit as Message Batches, so unmodified oversized documents still fail.",
      "Moving the entire overnight workload to synchronous requests still fails on oversized documents while abandoning batch processing for a non-real-time job."
    ],
    "correct": 1,
    "answer": "Message Batches attach a custom_id to every request so you can isolate the 12 failures and resubmit only those records after modifying them, such as splitting the oversized documents into sections. Dropping failed records loses valid data, while switching to synchronous requests neither raises the context limit nor suits an asynchronous nightly workload."
  },
  {
    "id": 266,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.6",
    "question": "Your CI review job now splits large pull requests into per-file passes plus a separate cross-file integration pass. A teammate says this only helps because it is \"more organized.\" What is the actual mechanism by which the split improves review quality?",
    "options": [
      "Splitting the review reduces the total input tokens the model needs to inspect across all changed files.",
      "Splitting the review prevents attention dilution, giving each file dedicated focus plus a cross-file pass.",
      "Splitting the review allows a different, cheaper model to be used for each individual file.",
      "Splitting the review produces shorter, more digestible summaries tailored for human reviewers reading long diffs."
    ],
    "optionNotes": [
      "Splitting a review across multiple passes actually increases total token usage due to repeated framing, rather than reducing it.",
      "Correct. Per-file passes prevent attention dilution across many files at once, while a dedicated integration pass catches cross-file issues.",
      "Selecting a smaller or cheaper model per file is a separate optimization, not the mechanism that improves review thoroughness.",
      "The primary benefit is maintaining uniform analytical depth across files rather than formatting shorter summaries for human readers."
    ],
    "correct": 1,
    "answer": "A single pass across many files dilutes the model's attention across all of them at once, leading to uneven depth; splitting into per-file passes gives each file dedicated, undiluted attention, while a separate integration pass handles cross-file concerns. It increases rather than lowers token usage, and neither model choice nor summary brevity is the core mechanism."
  },
  {
    "id": 268,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.1",
    "question": "Your support agent progressively summarizes long conversations. Reviewing a ten-turn billing case, you find the summary now reads \"customer discussed a billing issue and some dates\" — the dollar amount, the specific dates, and what the agent promised the customer are gone. What risk does this illustrate?",
    "options": [
      "Customers omit key details in multi-turn chats unless the support agent periodically asks them to restate figures.",
      "Summarization ran too infrequently over ten turns, allowing early billing messages to drop out before capture.",
      "Ten-turn support dialogs exceed model recall reliability even when raw conversation turns remain uncondensed.",
      "Progressive summarization risks condensing critical numbers, dates, and promises into vague, unusable summaries."
    ],
    "optionNotes": [
      "The dollar amount, dates, and promises were originally present; the summarization step erased them, not customer omission.",
      "Running progressive summarization more frequently accelerates detail loss rather than preserving exact figures.",
      "A ten-turn dialog fits easily in context; the loss happened because progressive compression replaced concrete values with vague prose.",
      "Correct. Progressive summarization risks condensing critical numbers, dates, and commitments into vague summaries that strip actionable facts."
    ],
    "correct": 3,
    "answer": "Progressive summarization compresses concrete numerical values, dates, and agent commitments into vague prose unless structured facts are explicitly preserved. The loss was caused by lossy compression rather than customer omission, too-infrequent summarization (more frequent passes compress details faster), or raw context recall failure across ten turns."
  },
  {
    "id": 269,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.1",
    "question": "Your document-analysis subagent reliably picks up details from the very beginning and the very end of long industry reports, but frequently misses a critical finding stated clearly in the middle. What effect does this illustrate?",
    "options": [
      "The \"lost in the middle\" effect, where long-input attention degrades for content placed mid-document.",
      "Section-level ambiguity, where middle findings are written less directly than opening and closing conclusions.",
      "Context-limit middle truncation, where oversized reports silently drop interior paragraphs before the subagent processes them.",
      "Elevated temperature variance, where high sampling randomness causes the subagent to omit less prominent details randomly."
    ],
    "optionNotes": [
      "Correct. The \"lost in the middle\" effect causes models to attend strongly to the start and end of long inputs while missing middle content.",
      "The stem specifies the finding was stated clearly; position in the input, not ambiguous wording, causes the omission.",
      "Reports that fit inside the context window are not truncated in the middle; attention simply weakens on interior positions.",
      "Sampling temperature adds output randomness rather than systematically dropping content from the middle of documents."
    ],
    "correct": 0,
    "answer": "The \"lost in the middle\" effect occurs when models reliably recall details near the beginning and end of long inputs while omitting clearly stated findings in the middle. This positional attention decay explains the pattern better than middle-section ambiguity, context truncation (the full report is present), or temperature randomness (which is non-positional)."
  },
  {
    "id": 274,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.1",
    "question": "Your synthesis agent runs with a much smaller context budget than the web-search and document-analysis subagents feeding it. Those subagents currently return their full reasoning chains and raw page content, and on broad topics the synthesis agent runs out of context before it can write the report. What should change?",
    "options": [
      "Increase the downstream synthesis agent's context budget to match the upstream agents.",
      "Modify upstream agents to return structured data instead of verbose reasoning chains.",
      "Reduce the number of upstream agents feeding into the synthesis step.",
      "Have the downstream agent summarize the verbose input itself before proceeding with synthesis."
    ],
    "optionNotes": [
      "Raising the downstream agent's budget to match treats the symptom and costs more context everywhere.",
      "Correct. Have the upstream agents return structured data — key facts and citations — instead of verbose reasoning, so the downstream agent's smaller budget suffices.",
      "Fewer upstream agents reduces coverage rather than the verbosity of what they return.",
      "Having the downstream agent summarize the verbose input itself spends its scarce budget on compression."
    ],
    "correct": 1,
    "answer": "Modify the upstream agents to return structured data — key facts, citations, relevance scores — instead of verbose content and full reasoning chains, when the downstream agent receiving that output has a limited context budget."
  },
  {
    "id": 275,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.2",
    "question": "Your support agent escalates 30% of conversations, far above your target, yet customers in some of the cases it keeps still complain that they could not reach a person. You are rewriting its escalation criteria. Which set of conditions genuinely warrants escalation, as opposed to merely indicating a harder case?",
    "options": [
      "Self-reported agent confidence falling below a fixed threshold, multi-step tool lookups, and unfamiliar product terminology.",
      "Explicit customer requests for a human, genuine policy gaps, and inability to make meaningful progress.",
      "Customer messages showing negative sentiment, repeated follow-up phrasing, and requests touching multiple separate billing items.",
      "Conversations surpassing five user turns, requests requiring cross-department policy lookups, and accounts with complex histories."
    ],
    "optionNotes": [
      "Low self-reported confidence and unfamiliar phrasing reflect model uncertainty or complexity, not reliable escalation triggers.",
      "Correct. Explicit human requests, genuine policy gaps, and lack of meaningful progress warrant human handoff rather than mere case difficulty.",
      "Negative sentiment or multi-item requests indicate a frustrated or complex case the agent can still resolve within policy.",
      "Turn counts and multi-step policy lookups measure conversation length and difficulty, not whether human intervention is actually needed."
    ],
    "correct": 1,
    "answer": "Escalation criteria should distinguish genuine handoff triggers from merely difficult cases: explicit customer requests for a human, policy gaps where rules do not cover the situation, and inability to make meaningful progress. Relying on self-reported confidence, negative sentiment, or turn counts and lookup complexity under-escalates real requests while over-escalating resolvable cases."
  },
  {
    "id": 277,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "task": "5.2",
    "question": "A team implements automatic escalation whenever sentiment analysis detects strong negative language, or whenever the agent's self-reported confidence drops below a threshold, assuming these correlate well with genuine case complexity. Which assessment of these two signals is correct?",
    "options": [
      "Sentiment analysis is reliable, but self-reported confidence is not.",
      "Self-reported confidence is reliable, but sentiment analysis is not.",
      "Yes, both are strong, validated proxies for complexity and should be the primary triggers.",
      "No, neither sentiment nor self-reported confidence reliably tracks actual case complexity."
    ],
    "optionNotes": [
      "Sentiment is not the reliable one; neither proxy tracks complexity well.",
      "Self-reported confidence is not the reliable one either.",
      "Neither is a validated proxy for complexity, so neither should be the primary trigger.",
      "Correct. Neither sentiment nor self-reported confidence reliably tracks actual case complexity, so both are poor escalation triggers."
    ],
    "correct": 3,
    "answer": "No — sentiment-based escalation and self-reported confidence scores are both unreliable proxies for actual case complexity; a frustrated customer can have a simple issue, and an agent can be confidently wrong on a hard case."
  },
  {
    "id": 278,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.2",
    "question": "A customer gives your support agent their name and city, and get_customer returns three accounts that could match. The agent picks the account with the most recent activity, assumes it is the right one, and proceeds. What should the agent do instead?",
    "options": [
      "The agent should proceed with all three matching accounts simultaneously and merge the results.",
      "The agent should escalate to a human immediately any time more than one match is returned.",
      "The agent should ask for additional identifiers instead of guessing based on a heuristic.",
      "The agent should pick the account whose details best match the wording of the customer's message."
    ],
    "optionNotes": [
      "Proceeding with all three accounts and merging them risks acting on the wrong customer's data.",
      "Escalating on any multiple match hands off cases the agent could resolve with one more identifier.",
      "Correct. When several accounts match, ask for an additional identifier rather than guessing on a heuristic.",
      "Matching on how the message is worded is still a guess, and it can still land on the wrong customer's account."
    ],
    "correct": 2,
    "answer": "When multiple matches are returned, the agent should ask the customer for additional identifiers to clarify which account is correct, rather than guessing based on a heuristic like recency — picking based on a heuristic risks acting on the wrong customer's account."
  },
  {
    "id": 279,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "task": "5.2",
    "question": "A customer asks for a price match against a competitor's listing. The company's policy explicitly addresses price matching against their own site's other listings, but says nothing about matching a competitor's price. How should the agent handle this policy silence?",
    "options": [
      "Approve the request, since declining might upset the customer more than approving it would cost.",
      "Deny the request outright, since it isn't explicitly permitted by any stated policy.",
      "Escalate, since the policy is genuinely silent on this specific situation.",
      "Apply the own-site price-matching policy by analogy, since it's the closest related rule available."
    ],
    "optionNotes": [
      "Approving to avoid upsetting the customer sets policy by expedience rather than by the rules.",
      "Denying outright treats silence as prohibition when the policy simply does not address the case.",
      "Correct. The policy is genuinely silent on this situation, which is a policy gap that warrants escalation.",
      "Applying the own-site policy by analogy improvises a decision the agent has no basis to make."
    ],
    "correct": 2,
    "answer": "Escalate, since the policy is silent on this specific situation — competitor price matching isn't addressed by policy that only covers own-site adjustments, and escalation is warranted for genuine policy gaps, not just complex-but-covered cases."
  },
  {
    "id": 282,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.3",
    "question": "Your search subagent returns the same \"no results\" response whether a query genuinely found nothing or the search backend was unreachable. Your coordinator sometimes reports \"nothing was found\" when the real issue was an outage. What should the error reporting distinguish?",
    "options": [
      "Whether the search covered internal or external sources.",
      "Access failures (warranting a retry) from valid empty results (a successful query, no matches).",
      "Whether the query took longer than a fixed timeout threshold to complete.",
      "Whether the query was issued by the coordinator directly or by a subagent on its behalf."
    ],
    "optionNotes": [
      "Whether sources were internal or external does not distinguish a broken search from an empty one.",
      "Correct. The coordinator must tell an access failure, which may warrant a retry, from a valid empty result that is genuinely the answer.",
      "Query duration does not indicate whether the search failed or simply found nothing.",
      "Who issued the query is irrelevant to interpreting an empty response."
    ],
    "correct": 1,
    "answer": "Access failures — such as a backend being unreachable, which may warrant a retry — from valid empty results, which represent a successful query that legitimately found no matches; conflating the two leads to misreporting outages as simple non-matches."
  },
  {
    "id": 284,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.3",
    "question": "Your document-analysis subagent hits a transient timeout after it has already processed seven of the ten documents it was assigned. What is the recommended way for it to report this to the coordinator?",
    "options": [
      "Retry the failed document internally up to a fixed retry cap, and return an empty error payload if retries exhaust.",
      "Propagate the timeout to the coordinator immediately and discard the seven partial results, so the coordinator can rerun the whole assignment cleanly.",
      "Attempt local recovery first, then propagate with partial results and what was attempted if unresolved.",
      "Report only that the assignment failed, leaving out which documents succeeded, so the coordinator is not misled by an incomplete set of results."
    ],
    "optionNotes": [
      "Retrying locally up to a cap is sensible, but discarding the seven completed documents forces redundant work upstream.",
      "Propagating immediately without attempting local recovery and discarding seven completed documents wastes completed work.",
      "Correct. Attempt local recovery for the transient timeout first, then propagate with the partial results and what was attempted.",
      "Reporting only a bare failure without listing completed documents or findings deprives the coordinator of usable partial context."
    ],
    "correct": 2,
    "answer": "Subagents should attempt local recovery for transient failures first, then propagate unresolved errors with rich context: what recovery was attempted, the nature of the failure, and the seven completed partial results. Returning an empty failure after retries exhaust, discarding partial progress before local recovery, or omitting which documents succeeded wastes work and blinds the coordinator."
  },
  {
    "id": 285,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.3",
    "question": "During a research run, an outage prevents your system from searching one of several source categories, so the synthesis proceeds with partial results. How should the synthesis agent handle the unavailable category in the final report?",
    "options": [
      "Append a generic disclaimer noting that some technical sources were unavailable during collection without detailing affected sections.",
      "Withhold delivery of the report and queue the entire research task for a full rerun once the outage clears.",
      "Exclude the unsearched topic area from the report structure so the output presents only verified findings.",
      "Include explicit coverage annotations indicating which findings are well-supported and which areas have source gaps."
    ],
    "optionNotes": [
      "A generic disclaimer fails to show readers which specific claims rest on full evidence and which sit in uncovered areas.",
      "Withholding the entire report delays delivery of valid findings gathered from the available source categories.",
      "Silently excluding the affected topic hides the coverage limitation and misleads readers into assuming the report is complete.",
      "Correct. Explicit coverage annotations identify well-supported areas alongside source gaps so readers understand the scope of the evidence."
    ],
    "correct": 3,
    "answer": "When partial source outages occur, the synthesis agent should include explicit coverage annotations distinguishing well-supported findings from topic areas with missing sources. A generic disclaimer obscures where gaps sit, withholding the whole report wastes valid findings from healthy sources, and silently omitting affected topics creates a false impression of completeness."
  },
  {
    "id": 287,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 4,
    "task": "5.4",
    "question": "Your agent is several hours into investigating an unfamiliar codebase for an engineer, and it is starting to lose track of specific findings from earlier in the session. What mechanism helps preserve those findings reliably for the rest of the session?",
    "options": [
      "Upfront scope reductions that limit codebase exploration to a single module per session.",
      "Scratchpad files that record key discoveries so the agent can reread them later.",
      "Periodic conversation summaries that condense earlier exploration turns inside the active message thread.",
      "Developer status checkpoints that ask the engineer to restate earlier findings in follow-up messages."
    ],
    "optionNotes": [
      "Narrowing exploration scope upfront avoids long sessions by doing less work rather than preserving multi-hour discoveries.",
      "Correct. Recording key findings to scratchpad files creates a durable external memory the agent can reference across a long session.",
      "Periodic summaries inside the thread still degrade exact file paths and details as compression repeats over a long session.",
      "Asking the engineer to restate findings shifts memory upkeep onto the user instead of giving the agent reliable state."
    ],
    "correct": 1,
    "answer": "Maintaining scratchpad files lets the agent persist key architectural findings outside conversation history and re-read exact details on demand during multi-hour investigations. Narrowing scope avoids deep exploration, in-thread summaries risk losing concrete specifics over repeated compression, and asking the developer to restate discoveries offloads memory management to the user."
  },
  {
    "id": 290,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.4",
    "question": "Your research system runs in two phases: an exploration phase that maps a topic and produces substantial findings, then a second phase that spawns new subagents to dig deeper into the most promising leads. The second-phase subagents keep re-searching ground the first phase already covered and miss the leads it identified. What is the fix?",
    "options": [
      "The second phase should be skipped if the first phase's findings seem sufficiently complete.",
      "Summarize the first phase's key findings and inject that summary into the second phase's initial context.",
      "The two phases should be merged into a single phase to avoid the context-passing issue entirely.",
      "The second-phase subagents will automatically retrieve the first phase's findings from the coordinator's context."
    ],
    "optionNotes": [
      "Skipping the second phase when the first seems clear abandons work that depends on those findings.",
      "Correct. Summarize the first phase's key findings and inject that summary into the second phase's initial context, since subagents do not inherit it automatically.",
      "Merging the two phases avoids the hand-off but loses the structure that made them separate.",
      "Second-phase subagents do not automatically retrieve the first phase's findings; the summary must be passed."
    ],
    "correct": 1,
    "answer": "The second-phase subagents would have no awareness of the first phase's findings, since subagents don't automatically inherit context — the fix is to summarize the key findings from the first phase and inject that summary into the second phase's subagents' initial context."
  },
  {
    "id": 291,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "task": "5.5",
    "question": "A team wants an ongoing, reliable way to measure their extraction system's real-world error rate, including catching novel kinds of errors that haven't shown up before, rather than relying only on cases that happen to get manually reported by users. What sampling approach supports this?",
    "options": [
      "Stratified random sampling across all extractions, including high-confidence outputs, for ongoing auditing.",
      "Targeted sampling of extractions tied to downstream user edits or support tickets for manual error review.",
      "Periodic sampling drawn from the latest production batch to evaluate shifts in recent extraction formatting.",
      "Threshold-based sampling focused on extractions with the lowest model confidence scores to prioritize likely defects."
    ],
    "optionNotes": [
      "Correct. Stratified random sampling across confidence levels—including high-confidence outputs—measures true error rates and surfaces novel failure modes.",
      "Sampling only cases tied to user edits or tickets misses silent extraction errors that downstream reviewers never catch.",
      "Sampling solely from the most recent batch overweights current traffic patterns and misses errors across less frequent document classes.",
      "Reviewing only low-confidence extractions overlooks confident hallucinations and novel error categories where model confidence is miscalibrated."
    ],
    "correct": 0,
    "answer": "Stratified random sampling across extraction outputs—including high-confidence predictions—provides an unbiased ongoing error-rate baseline and surfaces novel failure patterns. Sampling only user-flagged edits misses silent defects, latest-batch sampling under-represents varied document classes, and low-confidence-only sampling misses errors the model makes with high confidence."
  },
  {
    "id": 292,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "task": "5.5",
    "question": "A model outputs a confidence score alongside each extracted field, but the team hasn't verified whether a \"confidence: 0.9\" actually corresponds to roughly 90% real-world accuracy for that field, or whether the number is more arbitrary than that. What should be done before relying on these scores to route review attention?",
    "options": [
      "Discard confidence scores entirely and route every extraction to human review as a safer default.",
      "Round all confidence scores to either 0 or 1 to remove ambiguity about their meaning.",
      "Calibrate the confidence scores against a labeled validation set before using them to route review.",
      "Trust the raw confidence scores as-is, since models are generally well-calibrated by default."
    ],
    "optionNotes": [
      "Discarding confidence scores and reviewing everything gives up the routing signal instead of validating it.",
      "Rounding scores to 0 or 1 destroys the gradation without establishing what the numbers mean.",
      "Correct. Calibrate the confidence scores against a labeled validation set before trusting them to route review.",
      "Raw scores should not be trusted as-is; the premise is that their calibration is unverified."
    ],
    "correct": 2,
    "answer": "Calibrate the field-level confidence scores using a labeled validation set — checking whether the model's stated confidence values actually correspond to real accuracy rates — before using those scores to make review-routing decisions."
  },
  {
    "id": 296,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.6",
    "question": "Your system researches the size of a market, and two credible sources report different estimates. In the final report, the synthesis agent presents one of the values as fact with no sign that the sources disagree. What is the recommended approach instead?",
    "options": [
      "Annotate the conflict with source attribution for each differing value.",
      "Average the two conflicting figures together and present the average as the reported value.",
      "Always prefer whichever source's figure is quantitatively larger, on the assumption it's more comprehensive.",
      "Discard both figures and omit the statistic from the report entirely."
    ],
    "optionNotes": [
      "Correct. Annotate the conflict, keeping both differing values with their source attribution, and leave reconciliation to a better-informed step.",
      "Averaging the two figures invents a number neither source reported.",
      "Preferring the larger figure is an arbitrary rule unrelated to which is correct.",
      "Discarding both and omitting the statistic throws away credible information over a resolvable conflict."
    ],
    "correct": 0,
    "answer": "Annotate the conflict with source attribution for each differing value, rather than arbitrarily selecting one source's figure and presenting it as the single, undisputed answer — preserving genuine uncertainty and letting the reader see both figures and their sources."
  },
  {
    "id": 297,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.6",
    "question": "Two sources your research system found report different figures for the same statistic. On closer inspection, one source is simply three years older, and the value has genuinely changed since then. Your subagents return figures without publication dates. How would this likely be misinterpreted?",
    "options": [
      "The synthesis agent may treat the difference as a genuine contradiction rather than outdated versus current data.",
      "The synthesis agent will accurately determine which figure is outdated by reading contextual cues inside extracted quotes.",
      "The synthesis agent will assume the later-retrieved subagent result automatically supersedes earlier findings without needing explicit timestamps.",
      "The synthesis agent can group both figures under methodological variance using standard conflict tags without requiring publication dates."
    ],
    "optionNotes": [
      "Correct. Without publication or collection dates, a synthesis agent can mistake historical-versus-current changes for a genuine source contradiction.",
      "Contextual cues in short extracted snippets rarely establish reliable chronology when publication dates are stripped.",
      "Retrieval order reflects search timing rather than publication age, so later results are not necessarily newer.",
      "Standard conflict or variance tags cannot distinguish methodological disagreement from temporal drift without explicit dates."
    ],
    "correct": 0,
    "answer": "Requiring subagents to return publication or collection dates prevents synthesis from mistaking temporal change for a genuine contradiction. Contextual cues in snippets rarely pinpoint dates reliably, retrieval order does not reflect document age, and generic conflict tags cannot separate outdated figures from methodological disagreement."
  },
  {
    "id": 299,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.6",
    "question": "Your research system flagged two sources as contradicting each other on a market's size. On inspection, one figure was from 2021 and the other from 2025, and the market had simply grown. You are redesigning your subagents' output schema so this cannot happen again. What specific field should be added?",
    "options": [
      "A publication or data-collection date field attached to every claim or statistic reported.",
      "A word count for each source, so synthesis can weight longer, more thorough sources more heavily when figures conflict.",
      "The search query that surfaced each source, so the coordinator can audit why each figure was retrieved in the first place.",
      "A credibility ranking for each source, so synthesis can prefer the more authoritative figure whenever two sources disagree."
    ],
    "optionNotes": [
      "Correct. A publication or data-collection date on every claim lets a temporal difference be distinguished from a genuine contradiction.",
      "A word count gauges thoroughness but does nothing to prevent temporal misinterpretation.",
      "The originating search query supports auditing but does not separate outdated from contradictory data.",
      "A credibility ranking orders sources by trust, not by when their figures were current."
    ],
    "correct": 0,
    "answer": "Require subagents to include a publication or data-collection date field in their structured outputs for every claim or statistic they report — enabling downstream synthesis to correctly interpret temporal differences rather than misreading them as contradictions."
  },
  {
    "id": 300,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.2",
    "question": "Your process_refund MCP tool currently returns the string \"Operation failed\" for every failure, whether the payment gateway timed out, the order was outside the refund window, or the agent lacked permission. The agent retries all of them identically. Which TWO fields should the tool's error payload include so the agent can decide what to do next?",
    "options": [
      "An errorCategory field distinguishing transient, validation, business, and permission failures.",
      "An isRetryable boolean stating whether calling the tool again could succeed.",
      "The upstream service's raw stack trace, giving the agent maximum diagnostic detail.",
      "An attemptCount the agent compares against a retry ceiling before giving up.",
      "An internalRuleId referencing the exact backend policy clause or gateway code that triggered the failure."
    ],
    "optionNotes": [
      "Correct. Naming the failure class is what lets the agent tell a policy refusal apart from an outage and pick a different response for each.",
      "Correct. A retryability flag stops the agent burning attempts on a rejection that will never succeed however many times it is repeated.",
      "A stack trace exposes upstream internals the agent cannot act on and must never relay to a customer.",
      "An attempt counter caps the damage of bad retry logic without telling the agent whether retrying was ever appropriate.",
      "Internal rule identifiers are opaque backend references that do not tell the agent whether to retry or how to explain the failure to the customer."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Uniform error strings are the root problem: they give the agent nothing to reason over, so it retries a policy violation as eagerly as a timeout. errorCategory tells the agent what kind of failure occurred, and isRetryable tells it whether retrying is even meaningful — a business-rule rejection is not going to succeed on the second call. A raw stack trace or internal rule ID leaks backend details the model cannot act on, and an attempt counter is caller bookkeeping that still fails to tell the agent whether this particular failure is worth retrying."
  },
  {
    "id": 301,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.5",
    "question": "Company policy requires that any refund above $500 be approved by a human. Your system prompt states this rule and the process_refund tool description repeats it, yet audit logs show the agent processed refunds above the limit on its own in roughly 3% of eligible cases. What change makes compliance reliable?",
    "options": [
      "Implement a hook that intercepts process_refund calls, blocks any amount above $500, and redirects to the escalate_to_human workflow.",
      "Restate the $500 ceiling more forcefully in the system prompt, mark it as a critical rule, and repeat it in every tool description the agent sees.",
      "Add few-shot examples to the system prompt that show the agent escalating refunds above $500 instead of processing them itself.",
      "Set temperature to 0 so the agent follows the stated policy deterministically."
    ],
    "optionNotes": [
      "Correct. Intercepting the call in a hook makes the ceiling deterministic: an over-limit refund cannot execute, and the request is routed to escalation instead.",
      "The rule is already stated in both places, and violations continue — repetition does not close a probabilistic gap.",
      "Few-shot examples shift behaviour without guaranteeing it, which is insufficient where money moves.",
      "Temperature is a sampling control and has no relationship to policy compliance."
    ],
    "correct": 0,
    "answer": "Prompt-based guidance — however emphatic — has a non-zero failure rate, and a 3% violation rate on financial operations is exactly that failure rate showing up in production. When a business rule requires guaranteed compliance, enforce it programmatically: a tool-call interception hook cannot be talked out of blocking the call. Restating the ceiling in the prompt or adding few-shot examples are more of the probabilistic approach that is already failing. Lowering temperature reduces sampling variance, but it does not turn instruction-following into a guarantee."
  },
  {
    "id": 302,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.1",
    "question": "A billing dispute with your support agent runs past 40 turns, and the conversation history is progressively summarized to stay within context. Late in the session the agent tells the customer their refund is \"around $200\" when the customer originally stated $247.83, and it has lost the order date entirely. What is the most effective fix?",
    "options": [
      "Extract transactional facts — amounts, dates, order numbers, statuses — into a persistent \"case facts\" block included in every prompt, kept outside the summarized history.",
      "Summarize more often, so each summary covers fewer turns, stays closer to what was said, and is less likely to round off exact figures like $247.83.",
      "Move to a model with a larger context window and stop summarizing, so every figure the customer gave stays in the history verbatim.",
      "Instruct the summarizer to preserve all important details."
    ],
    "optionNotes": [
      "Correct. Extract the transactional facts — amounts, dates, order numbers, statuses — into a persistent block kept outside the summarized history, so they survive summarization.",
      "Summarizing more often compresses the precise details away sooner.",
      "A larger window with no summarization postpones the limit and still loses precision as it fills.",
      "Instructing the summarizer to preserve all details fights the compression that summarization inherently does."
    ],
    "correct": 0,
    "answer": "Progressive summarization reliably degrades exactly this class of information: precise numbers, dates, and identifiers get condensed into vague paraphrases like \"around $200.\" The fix is to stop routing those facts through summarization at all — pull them into a structured block that is re-injected verbatim on every turn. Summarizing more frequently gives the lossy step more chances to run, not fewer. Moving to a larger context window only postpones the problem to a longer conversation. Telling the summarizer to preserve \"important\" details repeats the vague instruction that is already failing."
  },
  {
    "id": 303,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.2",
    "question": "Your support agent's escalation logic is being rewritten after customers complained about both premature and missed handoffs to humans. Which TWO situations should escalate to a human immediately? (Select TWO.)",
    "options": [
      "The customer explicitly asks to speak to a human.",
      "Policy is silent or ambiguous on the customer's specific request — for example, they want a competitor's price matched, and policy only covers your own site's price adjustments.",
      "The agent's self-reported confidence score for its planned response falls below 0.7.",
      "Sentiment analysis on the customer's messages detects frustration above a set threshold.",
      "The customer's first message raises more than one distinct issue in a single turn."
    ],
    "optionNotes": [
      "Correct. An explicit request for a human is a first-class trigger, honoured immediately rather than answered with another autonomous attempt.",
      "Correct. Where policy is silent the agent has no basis to decide, so improvising is the worst available option.",
      "Self-reported confidence is poorly calibrated, so it is a weak signal of which cases truly need a human.",
      "Sentiment measures mood, not complexity; an angry customer with a simple problem does not need a human.",
      "Multi-issue messages are handled by decomposing the concerns and investigating each against shared context, not by escalating automatically."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "An explicit request for a human should be honored immediately rather than answered with another attempt at autonomous resolution. A policy gap is the other clear trigger: the agent has no basis to decide, so improvising is the worst option. Self-reported confidence and sentiment scores are the two proxies the exam guide specifically calls unreliable: an agent that is wrong about a hard case is usually confidently wrong, and sentiment measures how upset someone is rather than whether the case is complex. Multi-concern messages are within the agent's scope via task decomposition."
  },
  {
    "id": 304,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "A new engineer reports that Claude Code ignores the team's testing conventions — it writes tests with the wrong fixture pattern every time. The senior developer who wrote those conventions says they work perfectly on their machine. What is the most likely cause?",
    "options": [
      "The conventions are in ~/.claude/CLAUDE.md, which is user-level and therefore never shared through version control.",
      "The new engineer needs to run /memory to load the project's configuration for the first time.",
      "CLAUDE.md is not read on a fresh clone until the repository has at least one commit from that user.",
      "The conventions exceed the CLAUDE.md size limit and are being silently truncated."
    ],
    "optionNotes": [
      "Correct. Instructions in the user-level file belong to that engineer alone and are never distributed through version control.",
      "The memory command reports what is loaded; it does not fetch configuration that was never in the repository.",
      "There is no commit-history precondition on reading CLAUDE.md.",
      "Silent truncation is not what is happening — the file the new engineer needs is not on their machine at all."
    ],
    "correct": 0,
    "answer": "\"Works for the author, not for anyone else\" is the signature of user-level configuration. Instructions in ~/.claude/CLAUDE.md apply only to that user's machine and are not version-controlled, so a teammate cloning the repo gets nothing. Moving them to project-level (CLAUDE.md at the root, or .claude/CLAUDE.md) puts them under version control where the whole team picks them up. Running /memory only reports which memory files are loaded — useful for diagnosing this, but not a fix — and neither a fresh-clone restriction nor a silent size-truncation mechanism exists."
  },
  {
    "id": 305,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.2",
    "question": "You are authoring a codebase-analysis skill. It emits a large volume of exploratory output that you do not want accumulating in the main conversation, and it must never modify files. Which TWO frontmatter options address these requirements?",
    "options": [
      "context: fork, so the skill runs in an isolated sub-agent context and its output does not pollute the main conversation.",
      "allowed-tools, restricted to read-only tools so the skill cannot perform writes.",
      "argument-hint, so developers are prompted for the directory to analyze.",
      "A smaller model, to reduce the cost of generating verbose output.",
      "paths, scoping the skill so it only loads when architecture files are open."
    ],
    "optionNotes": [
      "Correct. Forking runs the skill in an isolated context so its verbose discovery output never reaches the main conversation.",
      "Correct. Restricting the tool set is enforcement rather than instruction, which is what \"must never modify files\" requires.",
      "Argument hints prompt for parameters on bare invocation — useful, but unrelated to output volume or write access.",
      "A smaller model reduces cost per token; it does not isolate output or prevent writes.",
      "Path-scoping controls when a rule file loads; it does not isolate skill output or restrict write access."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Both settings map directly onto the two stated requirements. context: fork isolates the skill's execution so its verbose discovery output stays out of the main session's context — the standard answer for skills that generate a lot of intermediate noise. allowed-tools restricts what the skill can call, which is how you make \"never modifies files\" a guarantee rather than a hope. argument-hint addresses invocation ergonomics rather than isolation or safety, a smaller model reduces token cost without keeping output out of context or blocking writes, and paths is a rule-loading mechanism rather than an execution boundary. Current Claude Code note (Dec 2026 docs): a skill's allowed-tools field pre-approves the listed tools so they run without a permission prompt. It does not block other tools, which stay available under your normal permission settings. To remove a tool while the skill runs, use the disallowed-tools field (or a permissions deny rule). The exam guide describes allowed-tools as restricting tool access, so keep the answer above for the exam. Source: code.claude.com/docs/en/skills"
  },
  {
    "id": 306,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.4",
    "question": "A production bug report includes a clear stack trace pointing at one function: a date field is not checked for null before it is formatted. You ask Claude Code to fix it, and the fix is a single conditional in a single file. Which approach fits?",
    "options": [
      "Direct execution — the change is simple, the scope is clear, and there is one obvious implementation.",
      "Plan mode, because any change to production code warrants an explicit plan first.",
      "Plan mode, to explore whether other call sites have the same latent bug before touching anything.",
      "Direct execution, but only after an Explore subagent has mapped the file's dependencies and confirmed the fix is safe."
    ],
    "optionNotes": [
      "Correct. A clear stack trace, a single function and one obvious implementation is precisely where planning adds nothing.",
      "Requiring a plan for every production change applies ceremony uniformly regardless of risk.",
      "Auditing other call sites is worthwhile work, but it is a separate task rather than a reason to plan this one-line fix.",
      "Mapping dependencies before a null check is exploration the stack trace has already done."
    ],
    "correct": 0,
    "answer": "Plan mode earns its overhead on tasks with architectural implications: large-scale changes, multiple valid approaches, decisions about structure, edits spanning many files. None of that applies to a one-line null check with a stack trace already pointing at the line. Using plan mode for every production change turns it into a blanket ritual that wastes time on trivial fixes, auditing other call sites is a separate task beyond this fix's scope, and spawning an Explore subagent adds discovery overhead for a file whose bug is already diagnosed."
  },
  {
    "id": 307,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.3",
    "question": "Your coordinator delegates to four subagents, and end-to-end latency is roughly four times a single agent's runtime. Tracing the coordinator shows it emits one Task call, waits for the result, emits the next Task call, and so on. How do you get the subagents running in parallel?",
    "options": [
      "Emit multiple Task tool calls in a single coordinator response, rather than one per turn.",
      "Register four distinct Task tool definitions—one per subagent role—so the coordinator does not queue behind a single shared tool.",
      "Use fork_session to branch the coordinator into four independent sessions, each of which then delegates to one of the subagents.",
      "Set tool_choice to \"any\" on the coordinator, so it keeps calling tools without pausing to wait for each subagent's result."
    ],
    "optionNotes": [
      "Correct. Several Task calls in one response run concurrently; one per turn forces them to queue behind each other.",
      "Concurrency depends on emitting multiple tool calls in the same assistant response, not on registering separate tool names per subagent.",
      "Forking produces independent branches of the coordinator, which is a different pattern and does not parallelize delegation within one turn.",
      "tool_choice governs whether a tool is called, not whether calls across turns execute without waiting for tool results."
    ],
    "correct": 0,
    "answer": "Parallelism comes from how many Task calls appear in a single assistant response. Multiple tool_use blocks in one response execute concurrently; one call per turn serializes them by construction, which causes the 4x latency. Registering separate Task tool definitions per subagent confuses tool naming with multi-call emission—the coordinator can already invoke the same Task tool multiple times in one turn. fork_session branches independent exploration sessions rather than fanning out subtasks, and tool_choice: \"any\" requires a tool call per turn without bypassing tool-result round-trips. Naming note: Claude Code and the Agent SDK now call the subagent tool Agent (it was Task); the exam guide still says Task."
  },
  {
    "id": 308,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.3",
    "question": "Your synthesis subagent produces reports that omit findings the web-search subagent demonstrably retrieved — you can see them in the search subagent's output. The coordinator invokes synthesis with the prompt \"Synthesize the research findings.\" What is the root cause?",
    "options": [
      "Subagents do not inherit the coordinator's conversation history, so the search results must be passed explicitly in the synthesis subagent's prompt.",
      "The synthesis subagent's context window is too small to hold every finding, so the later search results are silently truncated.",
      "The web-search subagent is not writing its results to the shared memory store that the synthesis subagent reads its inputs from.",
      "The coordinator's system prompt does not describe the synthesis subagent's role in enough detail for it to know which findings to use."
    ],
    "optionNotes": [
      "Correct. Nothing flows automatically between agents, so the search results have to be written into the synthesis prompt.",
      "The context window is not the constraint when the findings were never sent at all.",
      "There is no implicit shared memory between subagents to write to or read from.",
      "A richer description of the synthesis agent does not supply the findings it needs to synthesize."
    ],
    "correct": 0,
    "answer": "Subagents run with isolated context — they do not automatically inherit the coordinator's conversation history or see what sibling agents produced. \"Synthesize the research findings\" names findings the synthesis agent was never given, so it synthesizes whatever it can infer, which is why material silently goes missing. The fix is to include the prior agents' complete findings directly in the synthesis prompt. A small context window would truncate content, but nothing was passed to truncate; there is no automatic shared-memory store between subagents; and describing the synthesis agent better in the coordinator's prompt only affects delegation, not the payload it receives."
  },
  {
    "id": 309,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.6",
    "question": "While analyzing sources on market size, your document-analysis subagent finds two credible reports giving materially different figures. Which TWO actions should it take on the conflict before passing results to synthesis? (Select TWO.)",
    "options": [
      "Preserve both figures with explicit source attribution so the coordinator can reconcile the disagreement.",
      "Attach the publication or collection date to each figure so temporal changes are not misread as conflicts.",
      "Select the figure from the more recently published report and drop the older estimate to avoid presenting conflicting numbers.",
      "Compute the arithmetic average of both figures and note the spread so synthesis receives a single reconciled market estimate.",
      "Rank both reports by publisher authority and forward only the higher-ranked figure downstream to keep synthesis inputs concise."
    ],
    "optionNotes": [
      "Correct. Preserving both values with source attribution keeps the reconciliation decision with the coordinator, which holds the fuller picture.",
      "Correct. Two figures that appear contradictory often measure different points in time, and explicit dates prevent false conflict reports.",
      "Recency alone is not an override rule—an older figure may reflect a stronger methodology or represent valid historical context.",
      "Averaging fabricates a number neither source reported and conceals the disagreement rather than surfacing it for synthesis.",
      "Silently dropping a credible source based on publisher ranking hides legitimate evidence the coordinator and final report need to see."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Conflicting data from credible sources is information, not noise, and the analysis agent is the wrong place to resolve it — it lacks the full picture the coordinator has. Preserving both values with attribution keeps the decision where it belongs. Dates matter for the same reason: two figures that look contradictory are often just measured a year apart, and without the date, synthesis will report a conflict that does not exist. Discarding one figure by recency or publisher ranking throws away valid evidence, and averaging fabricates a number that appears in neither source."
  },
  {
    "id": 310,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.5",
    "question": "Your agent must find every caller of a function named computeTax in a large, unfamiliar codebase. Which built-in tool is the right place to start?",
    "options": [
      "Grep, to search file contents for the function name across the codebase.",
      "Glob, to match files whose names suggest they deal with tax logic.",
      "Read, applied to every file in the repository to build a complete picture before answering.",
      "Bash, to run the test suite and observe which tests exercise the function."
    ],
    "optionNotes": [
      "Correct. Grep searches file contents for the function name across the codebase, which finds every caller.",
      "Glob matches filenames that look tax-related, which misses callers and includes irrelevant files.",
      "Reading every file to build a full picture floods context for what one search answers.",
      "Running the test suite observes behaviour, not where the function is called in source."
    ],
    "correct": 0,
    "answer": "Grep searches file contents for a pattern, which is exactly the shape of \"find every place this name appears.\" Glob matches file paths rather than contents, so it only finds files named for tax. Reading every file upfront is the anti-pattern the guide warns against: it exhausts context and does not scale — instead, build understanding incrementally with Grep to find entry points, then Read to follow the ones that matter. Running the test suite via Bash infers call sites indirectly from coverage and misses every caller without a test."
  },
  {
    "id": 311,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.5",
    "question": "Your developer-productivity agent's Edit call fails because the anchor text it chose appears in three places in the file, so the match is not unique. What is the reliable fallback?",
    "options": [
      "Read the file's full contents, then Write it back with the modification applied.",
      "Retry the same Edit call — non-unique match errors are usually transient.",
      "Use Glob to find a different file that contains a unique version of the anchor text.",
      "Write the file from scratch based on what the agent remembers of its contents."
    ],
    "optionNotes": [
      "Correct. A non-unique anchor means Edit cannot target the line, so Read the file and Write it back with the change.",
      "A non-unique match is deterministic, not transient — retrying will not resolve it.",
      "Finding a different file misses the point; the change belongs in this file.",
      "Rewriting from memory risks losing content the agent never fully saw."
    ],
    "correct": 0,
    "answer": "Edit depends on matching unique anchor text; when the anchor is ambiguous, the operation cannot safely proceed. Reading the full file and writing it back gives the agent complete, current contents to modify, which sidesteps the uniqueness requirement entirely. Retrying the same Edit call treats a deterministic failure as a flaky one, using Glob to find a different file abandons the requested target, and writing the file from memory rather than from a fresh Read risks silently destroying content the agent no longer remembers accurately. Docs note: when Edit's anchor isn't unique, the first fix in practice is a longer old_string with enough surrounding context to be unique (or replace_all if every copy should change). Read then Write is the exam guide's fallback, so pick it when it is offered."
  },
  {
    "id": 312,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.4",
    "question": "Before doing any real work, your agent burns a dozen tool calls just discovering what data exists — listing issue trackers, probing for schemas, enumerating available documents. Which MCP capability most directly reduces this overhead?",
    "options": [
      "Expose the content catalog — issue summaries, documentation hierarchies, database schemas — as MCP resources, so the agent can see what is available without exploratory calls.",
      "Define more granular discovery tools, one per kind of data, so each discovery step takes a single call instead of several probes.",
      "Move the agent to a model with a larger context window, so the results of all the exploratory calls fit without crowding out the task.",
      "Cache the results of the exploratory tool calls between sessions, so the dozen discovery calls only happen the first time."
    ],
    "optionNotes": [
      "Correct. Expose the content catalog — issue summaries, doc hierarchies, schemas — as MCP resources, so the agent reads what exists instead of probing for it.",
      "More granular tools make each discovery call smaller without removing the discovery phase.",
      "A larger context window fits the exploratory results but does not stop the agent from making them.",
      "Caching discovery between sessions speeds repeats but still pays the cost on first run."
    ],
    "correct": 0,
    "answer": "MCP resources exist precisely to give an agent visibility into available data without making it go fishing. Exposing the catalog as resources means the agent starts with a map instead of building one call by call. Defining more granular tools only optimizes the exploration rather than eliminating it, increasing the context window makes room for wasted output without preventing the waste, and caching exploratory calls between sessions still pays the cost once while introducing cache staleness."
  },
  {
    "id": 313,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.3",
    "question": "Your developer-productivity agent has grown to 18 tools spanning code search, git operations, ticket management, deployment, and documentation. Tool selection has become noticeably unreliable — it reaches for deployment tools during a code review. What is the most effective first move?",
    "options": [
      "Scope each agent's tool set to the tools its role actually needs — roughly 4-5 — rather than exposing all 18 to every agent.",
      "Expand the system prompt with detailed guidance on which of the 18 tools to use in each situation, including when deployment tools are off-limits.",
      "Set tool_choice to \"any\" so the model must commit to a tool on every turn rather than hesitating between several similar options.",
      "Add a routing layer that inspects each request and pre-selects the right tool from the 18 before the agent sees the request."
    ],
    "optionNotes": [
      "Correct. Scope each agent to the four or five tools its role actually needs rather than holding all 18.",
      "Prompt guidance does not overcome the selection degradation that comes from too many tools.",
      "\"any\" forces a call but does nothing about choosing well among 18 options.",
      "A pre-selecting routing layer bypasses the model's own selection rather than reducing the overload."
    ],
    "correct": 0,
    "answer": "Tool-selection reliability degrades as the candidate set grows — every additional tool adds a way to be wrong. Giving an agent only the tools its role requires is the direct fix, and it is why specialized agents outperform one agent holding every capability. Expanding the system prompt tries to compensate in prose for decision complexity that grows with every added tool, setting tool_choice to \"any\" forces a tool call without improving which tool gets picked, and adding a keyword-routing layer bypasses the model's language understanding with brittle heuristics."
  },
  {
    "id": 314,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.6",
    "question": "Your CI job invokes Claude Code to review pull requests. The job intermittently hangs until the runner times out, and when it does return, the output is prose that your posting script cannot parse into inline comments. Which TWO flags address these problems?",
    "options": [
      "-p (--print), to run non-interactively so the job never blocks waiting for input.",
      "--output-format json, paired with --json-schema, to emit machine-parseable structured findings.",
      "--resume, to continue the previous review session across CI runs.",
      "--verbose, to surface more diagnostic detail in the CI logs.",
      "--continue, to automatically advance past interactive prompts without waiting for stdin."
    ],
    "optionNotes": [
      "Correct. Without non-interactive mode the process waits for input a CI runner will never supply, which is the hang.",
      "Correct. A schema-constrained JSON payload is what replaces free-form prose with something the posting script can parse.",
      "Resuming a prior session carries stale context into an automated run that should start clean each time.",
      "More diagnostic logging makes the prose output longer without making it parseable.",
      "--continue reopens the most recent interactive session in the working directory; it does not put Claude Code into non-interactive print mode."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Both flags are needed, one per symptom. Without -p, Claude Code runs interactively and will sit waiting for input that a CI runner will never provide — that is the hang. --output-format json with --json-schema constrains the output into a structure your script can parse and post as inline comments, replacing free-form prose. --resume and --continue reopen prior interactive sessions rather than running a clean non-interactive job, and --verbose only adds log noise without making the output machine-parseable."
  },
  {
    "id": 315,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.1",
    "question": "Your automated reviewer's \"comment accuracy\" category produces so many false positives that developers have started ignoring all of the bot's findings, including the security ones that are usually right. What is the most effective response?",
    "options": [
      "Disable the category temporarily while rewriting its prompt with explicit criteria for code-versus-comment contradictions.",
      "Add instructions telling the reviewer to be conservative and report only high-confidence findings in the comment accuracy category.",
      "Have the model emit a numerical confidence score per finding and drop comment-accuracy alerts below a fixed cutoff.",
      "Switch the review pipeline to a larger model tier so stronger code comprehension reduces false-positive comment judgments."
    ],
    "optionNotes": [
      "Correct. Temporarily disabling the category protects developer trust in accurate findings while explicit contradiction criteria fix the ambiguous prompt.",
      "Adding vague phrasing like \"be conservative\" provides no operational decision boundary for separating real mismatches from style preferences.",
      "Thresholding on self-reported confidence scores relies on poorly calibrated estimates rather than fixing the underlying prompt criteria.",
      "Upgrading to a larger model cannot supply the missing decision boundary when the prompt instruction itself is under-specified."
    ],
    "correct": 0,
    "answer": "The root cause is an under-specified instruction: asking broadly for \"comment accuracy\" invites stylistic nitpicks. Defining an explicit boundary—flagging only when a comment claims behavior the code contradicts—resolves the ambiguity, while temporarily disabling the category stops false positives from eroding trust in accurate security findings. Telling the model to \"be conservative\" remains vague, confidence thresholds rely on miscalibrated self-scores, and larger models still lack explicit criteria."
  },
  {
    "id": 316,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "Your invoice-extraction schema marks vendor_tax_id as a required string. Many invoices simply do not print a tax ID, and for those the model returns plausible-looking but entirely invented values. What is the correct fix?",
    "options": [
      "Make the field optional or nullable, so the model can return null instead of fabricating a value to satisfy a required field.",
      "Add a system prompt instruction telling the model never to make up a tax ID, and to copy the value only when it is printed on the invoice.",
      "Set temperature to 0 so the model stops generating creative values.",
      "Retry the extraction with a reworded prompt whenever the returned tax ID fails a format check, until a valid one is produced."
    ],
    "optionNotes": [
      "Correct. Make the field optional or nullable, so the model can legitimately return null when the invoice prints no tax ID instead of inventing one.",
      "An instruction against making up values pits guidance against a schema that structurally demands a value.",
      "Temperature 0 makes the fabricated value less varied, not less fabricated.",
      "Retrying until a tax ID appears manufactures a value the source never contained."
    ],
    "correct": 0,
    "answer": "A required field is a contract the model will honor: told that vendor_tax_id must be present, it produces something shaped like a tax ID whether or not the document contains one. Fabrication here is the schema working as specified. Making the field nullable gives the model a truthful way to say the information is absent. Adding a prompt rule against fabrication directly contradicts the schema constraint (and the schema wins), setting temperature to 0 reduces variance in what gets invented without stopping the invention, and retrying with a new prompt cannot extract information that is absent from the document."
  },
  {
    "id": 317,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.4",
    "question": "Your validation-retry loop resends failed extractions along with the specific validation error. It reliably fixes malformed output, but a subset of documents loop until they hit the retry ceiling, burning tokens every time. Inspecting them, the required field genuinely does not appear anywhere in the source. What should you conclude?",
    "options": [
      "Retries cannot recover information that is absent from the source; detect that case and route those documents out of the retry loop.",
      "The retry prompt needs few-shot examples showing how to locate hard-to-find fields in footers, stamps, and attachments.",
      "The schema validation is misconfigured and is rejecting extractions that are actually valid for these documents.",
      "The retry ceiling is set too low for these documents and should be raised so the loop has enough attempts to succeed."
    ],
    "optionNotes": [
      "Correct. A retry cannot recover information absent from the source; detect that case and route it to human review instead of looping.",
      "Few-shot examples of locating fields do not help when the field simply is not in the document.",
      "The validation is working correctly — it is rejecting extractions that are genuinely incomplete.",
      "Raising the retry ceiling spends more attempts on a case no number of retries can fix."
    ],
    "correct": 0,
    "answer": "Retry-with-error-feedback works when the model had the information and got the output wrong — format mismatches, structural errors, fields put in the wrong place. It cannot work when the information does not exist in the source, because no amount of re-reading conjures it. Distinguishing those two failure modes is the whole point: one is worth retrying, the other should be flagged for human review or accepted as null. Adding few-shot examples assumes the field is hidden rather than absent, blaming schema validation ignores that the loop correctly fixes format errors, and raising the retry ceiling spends more tokens on a loop that cannot converge."
  },
  {
    "id": 318,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.5",
    "question": "Your extraction system makes real-time Claude calls for every workload, and the team wants to move some of them to the Message Batches API for its 50% cost savings. Which TWO of these extraction workloads are a good fit for batch processing? (Select TWO.)",
    "options": [
      "A nightly job that extracts fields from the day's 20,000 scanned invoices so the finance system has them by the next morning.",
      "A weekly re-extraction of the signed-contract archive after a new field was added to the schema.",
      "An intake step that must extract and validate a shipping manifest before the warehouse system will accept a delivery at the dock.",
      "An upload form that pre-fills the extracted fields while the user waits on the page to confirm them.",
      "An extraction in which Claude calls a lookup_vendor tool partway through and uses the result before producing the final record."
    ],
    "optionNotes": [
      "Correct. A nightly run is the canonical batch profile: high volume, and nobody waiting on the result until morning.",
      "Correct. A weekly archive re-extraction tolerates a processing window measured in hours, which is exactly what the discount buys.",
      "The delivery is blocked until the manifest is validated, so this step cannot absorb a window with no latency guarantee.",
      "A user waiting on the page is the least latency-tolerant workload there is.",
      "A batch request cannot execute a tool mid-request and continue, so a multi-turn tool-calling extraction does not fit."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "The Message Batches API trades latency for roughly 50% cost savings, with a processing window of up to 24 hours and no guaranteed latency SLA. That trade suits non-blocking, latency-tolerant work — a nightly invoice run and a weekly archive re-extraction are the canonical cases, since nobody is waiting on the result. A dock-side manifest check and a pre-filled upload form both have someone blocked on the answer, so they cannot tolerate an unbounded wait, and an extraction that must call lookup_vendor mid-request needs the multi-turn tool calling a batch request does not support."
  },
  {
    "id": 319,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.5",
    "question": "Your extraction pipeline reports 97% aggregate accuracy against a labeled validation set, and the team wants to cut human review substantially on the strength of that number. What must you verify first?",
    "options": [
      "Break accuracy down by document type and by field — an aggregate figure can hide poor performance on specific segments.",
      "Raise the confidence threshold for automatic acceptance until the measured aggregate accuracy reads above 99%.",
      "Increase the size of the validation set so the 97% figure is more statistically robust.",
      "Re-measure accuracy on a larger model, to confirm the 97% figure is not specific to the model currently in production."
    ],
    "optionNotes": [
      "Correct. Break accuracy down by document type and field, since an aggregate can hide poor performance on a specific segment.",
      "Raising the threshold until the number reads above 99% games the metric rather than validating it.",
      "A larger validation set makes the aggregate more robust but still masks segment-level failures.",
      "Re-measuring on a larger model confirms robustness to model choice, not that the aggregate hides a weak segment."
    ],
    "correct": 0,
    "answer": "A single aggregate number averages over everything, which means it can comfortably conceal a document type that extracts at 60% or a field that is almost never right — as long as the common cases carry the mean. Before automating away human review, you need to know the accuracy is consistent across every segment you are about to stop reviewing, not just on average. Raising the confidence threshold manufactures a higher average by discarding cases rather than proving every segment is safe, enlarging the validation set makes an undifferentiated metric more precise without revealing hidden segments, and re-measuring on a larger model never answers the coverage question."
  },
  {
    "id": 320,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.4",
    "question": "You moved extraction to tool_use with a strict JSON schema. Malformed JSON has disappeared entirely. But downstream systems still reject roughly 4% of invoices because the extracted line items do not sum to the extracted total. What does this tell you, and what addresses it?",
    "options": [
      "Strict schemas eliminate syntax errors but not semantic ones; add a self-check that extracts calculated_total alongside stated_total and flags any discrepancy.",
      "The schema is missing a total field, so the model infers a total from the line items and occasionally gets the arithmetic wrong.",
      "tool_choice should be set to \"any\" instead of naming the extraction tool, so the model invokes it more carefully.",
      "The model needs a larger context window to hold the full invoice in view while it adds up the line items."
    ],
    "optionNotes": [
      "Correct. Strict schemas remove syntax errors but not semantic ones; add a self-check that extracts a computed total and flags it against the stated one.",
      "The failure is semantic reconciliation, not a missing total field in the schema.",
      "tool_choice \"any\" governs whether a tool is called, not whether the numbers reconcile.",
      "A larger context window does not make line items sum correctly."
    ],
    "correct": 0,
    "answer": "A strict schema guarantees the shape of the output — every required field present, every type correct — and that is genuinely why the JSON syntax errors are gone. It guarantees nothing about whether the values are right. Line items that do not sum to the total is a semantic error: perfectly valid JSON carrying wrong numbers. Catching it requires validating meaning, and having the model emit both a calculated total and the total it read off the document turns an invisible error into a detectable discrepancy. Claiming the schema lacks a total field contradicts the scenario, setting tool_choice to \"any\" only governs invocation rather than argument arithmetic, and enlarging the context window does not fix a semantic validation gap."
  },
  {
    "id": 321,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.1",
    "question": "Your coding agent's loop ends when the assistant's response text contains a phrase like \"I'm done\" or \"task complete\". It occasionally halts halfway through a task, and tracing shows the model had written \"the first step is complete\" while still mid-work. What is the correct termination signal?",
    "options": [
      "Continue the loop while stop_reason is \"tool_use\" and terminate when it is \"end_turn\".",
      "Expand the list of completion phrases and require them to appear at the very end of the message.",
      "Cap the loop at ten iterations and return whatever the agent has produced by then.",
      "Instruct the model to emit a JSON field like {\"done\": true} and parse that instead."
    ],
    "optionNotes": [
      "Correct. stop_reason already reports intent structurally — 'tool_use' means keep going, 'end_turn' means finished — at no cost.",
      "A longer phrase list is the same fragile approach with more entries; the model will eventually word it differently.",
      "A cap fires on a count, so it truncates exactly the long tasks that most need to run to completion.",
      "A self-reported JSON flag is still the model asserting completion in content, which is the unreliability being fixed."
    ],
    "correct": 0,
    "answer": "The API already tells you whether the model is finished: stop_reason is \"tool_use\" when it wants another tool executed and \"end_turn\" when it has nothing left to do. That signal is structural and free. Matching on natural-language phrases is the named anti-pattern here, and the failure shown is exactly why — \"the first step is complete\" is narration, not a verdict, and expanding the phrase list still cannot distinguish narration from completion reliably. Capping the loop at ten iterations substitutes an arbitrary count for a completion signal and silently truncates real work, while asking the model to emit a custom JSON done flag routes the decision through model output that can be omitted or malformed."
  },
  {
    "id": 322,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.1",
    "question": "A customer asks where their order is. Claude's response comes back with stop_reason \"tool_use\" and a request to call lookup_order, which your application then executes against the order backend. What must the next API request to Claude contain?",
    "options": [
      "The full conversation so far, including the assistant turn holding the tool_use block, followed by a user turn carrying the matching tool_result.",
      "Only the tool_result block with the matching id; the assistant's tool_use block is already stored on the API side and does not need to be resent.",
      "A fresh conversation containing just the tool result, to keep the context small.",
      "The customer's original message with lookup_order's output appended to it as plain text, so the model reads both in a single user turn."
    ],
    "optionNotes": [
      "Correct. Send the whole conversation including the assistant turn holding the tool_use block, then a user turn whose tool_result carries the matching id.",
      "Dropping the assistant turn removes the block the result is paired to, leaving a reply to a request that is no longer present.",
      "Starting fresh discards everything the agent has established and defeats the purpose of the loop.",
      "Plain text appended to the original message has no id, so nothing connects it to the call it answers."
    ],
    "correct": 0,
    "answer": "A tool_result is meaningful only as a reply to the tool_use block that requested it — they are paired by id, and the assistant turn carrying that block has to be in the history for the pairing to exist. Dropping the assistant's tool_use turn breaks that id correspondence. Starting a fresh conversation containing only the tool result throws away everything the agent has learned so far, and appending the tool's output as plain text to the original user message discards the structured linkage and invites the model to request the same tool again."
  },
  {
    "id": 323,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.1",
    "question": "Your team capped the agent's loop at five iterations \"to prevent runaway costs.\" Complex tasks now return half-finished work with no error — one refactor stopped after editing three of seven files. What is the right role for an iteration cap?",
    "options": [
      "Termination should be driven by stop_reason; a cap is a safety backstop against runaway loops, not the mechanism that decides when work is done.",
      "The cap is the right mechanism, just set too low; raise it to fifty so complex tasks have room to finish while costs stay bounded.",
      "Keep the cap at five and instruct the model in the system prompt to complete its work within five iterations.",
      "No role: remove the cap entirely, since a correctly written agent always reaches end_turn and stops on its own."
    ],
    "optionNotes": [
      "Correct. stop_reason decides when the work is done; the cap exists only to stop a runaway loop, not to end normal work.",
      "Fifty simply relocates the cliff — the mechanism is still a counter that knows nothing about the task.",
      "Asking the model to fit within five iterations makes an arbitrary budget the model's problem instead of removing it.",
      "Removing the cap entirely leaves nothing to stop a genuinely pathological loop, which is what the cap is legitimately for."
    ],
    "correct": 0,
    "answer": "Using a cap as the primary stopping condition is an anti-pattern because the cap knows nothing about the task — it fires at five whether the agent is finished or halfway through, which is exactly the silent truncation being seen. Let stop_reason decide completion and keep the cap purely as a circuit breaker for pathological loops. Raising the cap to fifty merely shifts the arbitrary cutoff, telling the model in the system prompt to finish within five steps asks it to plan around a budget it cannot reliably estimate, and removing the cap altogether eliminates the safety backstop against runaway loops."
  },
  {
    "id": 324,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.1",
    "question": "Your support agent routes with a hand-written decision tree: if the message contains \"refund\", call process_refund; if it contains \"where is\", call lookup_order. Customers phrase things unpredictably and routing accuracy has plateaued. What does a model-driven agentic loop offer instead?",
    "options": [
      "The model decides which tool to call by reasoning over the full conversation context at each turn, rather than branching on surface keywords.",
      "It calls every available tool in parallel on each turn and then lets the model choose the most relevant result, so no phrasing can be missed.",
      "It replaces the specialized tools with one general-purpose support tool, so there is no longer a routing decision to get wrong at all.",
      "It guarantees each tool is invoked at most once per conversation."
    ],
    "optionNotes": [
      "Correct. The model reads the whole conversation and decides which tools the request needs, so it handles phrasing the tree never anticipated.",
      "Calling every tool speculatively is expensive and performs actions the request may never have warranted.",
      "One general-purpose tool trades a routing problem for an overloaded interface that is harder to select against.",
      "Limiting each tool to one call per conversation is an arbitrary constraint unrelated to how routing decisions are made."
    ],
    "correct": 0,
    "answer": "The decision tree is brittle because it matches strings, not meaning: \"I still haven't got the jacket I paid for twice\" contains neither trigger phrase but plainly needs both tools. Model-driven decision-making reads the whole context and chooses accordingly, which is the entire point of the loop. Calling every available tool in parallel is wasteful and unsafe when tools have side effects, collapsing specialized tools into one general-purpose tool trades routing for an overloaded interface, and restricting each tool to at most one call per conversation would break legitimate multi-order lookups."
  },
  {
    "id": 325,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.1",
    "question": "You are implementing the control loop for your developer-productivity agent. Which TWO practices should govern loop continuation and termination? (Select TWO.)",
    "options": [
      "Scan assistant text blocks for completion phrases such as \"done\" or \"finished\" to detect task completion.",
      "Enforce a fixed iteration cap as the primary stopping mechanism across developer tasks.",
      "Continue the loop while stop_reason is \"tool_use\" and terminate when it is \"end_turn\".",
      "Append each tool_result to conversation history so the model decides whether further work is needed.",
      "Exit the loop automatically as soon as a test-runner tool_result reports zero failing cases."
    ],
    "optionNotes": [
      "Scanning assistant text for completion words confuses narration with completion—a model describing progress trips the check prematurely.",
      "A fixed iteration cap as the primary rule terminates on step count rather than work state, cutting complex coding tasks short.",
      "Correct. Keying the loop off stop_reason uses the API's authoritative signal for whether the model requested tools or finished its turn.",
      "Correct. Returning every tool_result in conversation history lets the model inspect outcomes and determine whether more steps remain.",
      "Exiting externally on a single passing test check skips remaining subtasks and bypasses the model's end_turn completion signal."
    ],
    "correct": [
      2,
      3
    ],
    "answer": "Reliable agentic loops rely on the API's stop_reason field—continuing while stop_reason is \"tool_use\" and exiting on \"end_turn\"—while appending each tool_result to conversation history so the model decides if further work remains. Parsing assistant text for phrases like \"done\" mistakes progress narration for completion, using a fixed iteration cap as the primary stopping rule cuts complex tasks short, and halting directly on a passing tool output bypasses remaining steps."
  },
  {
    "id": 326,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.1",
    "question": "To save tokens, your support agent's loop sends only the most recent tool result to the model on each turn rather than the accumulated conversation. The agent begins re-requesting tools it already called, such as lookup_order. Why?",
    "options": [
      "Tool results accumulate in the conversation history so the model can reason about what it has already learned; discarding that history erases any record of what has been done.",
      "The model needs a larger context window to hold several tool results at once, so earlier results are silently evicted and the model asks for them again.",
      "Tool results are only valid for the turn in which they arrive, so the model correctly re-fetches them to avoid acting on stale order or account data.",
      "The tool definitions must be re-sent on every request or the model forgets them."
    ],
    "optionNotes": [
      "Correct. The conversation history is the agent's memory of its own work; discard it and each turn starts blind, so it re-requests what it already has.",
      "A larger window would not help, because the results are being deliberately omitted rather than overflowing.",
      "Tool results do not expire — they remain valid for as long as they stay in the conversation.",
      "Tool definitions are indeed re-sent each request, but their absence is not what makes the model repeat calls it already made."
    ],
    "correct": 0,
    "answer": "An agent's memory of its own work *is* the conversation history. Each tool result is appended so the next turn can build on it; strip that away and every turn starts blind, so the model re-requests information it already has — the exact symptom described. Moving to a larger context window misattributes a design bug to a capacity limit, tool results do not expire after one turn, and re-sending tool definitions is unrelated to retaining runtime tool results in the message history."
  },
  {
    "id": 327,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.5",
    "question": "Your support agent reaches three backends through MCP tools. One returns Unix epoch timestamps, one ISO 8601 strings, and one numeric status codes. The agent misreads dates and mislabels order status. Where should the normalization happen?",
    "options": [
      "In a PostToolUse hook that rewrites each tool's result into one consistent shape before the model ever sees it.",
      "In the system prompt, with a section describing each backend's format so the model can convert the values itself as it reasons.",
      "In each tool's description, documenting the timestamp and status format that tool returns so the model knows what to expect from it.",
      "In a post-processing step applied to the agent's final answer."
    ],
    "optionNotes": [
      "Correct. A PostToolUse hook rewrites each result into one shape before the model sees any of them, so there is nothing left to misread.",
      "Describing the formats leaves the conversion to the model on every single result.",
      "Documenting a format in the tool's description helps selection, not the interpretation of the values returned.",
      "Post-processing the final answer is too late — the misreading already happened during reasoning."
    ],
    "correct": 0,
    "answer": "PostToolUse hooks exist for exactly this: intercept a tool result and transform it before the model processes it. Normalizing once, in code, means the model only ever sees one representation and cannot misread it. Documenting the formats in the system prompt or in each tool's description asks the model to perform format conversion as an ongoing reasoning task, which it will do correctly most of the time — and \"most of the time\" is how you get intermittently wrong dates. Post-processing the final answer is too late: the misreading has already propagated into the agent's decisions, and fixing the wording of the final response does not undo a refund issued against a misparsed date."
  },
  {
    "id": 328,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.5",
    "question": "Your support agent can call a third-party summarization tool to condense long ticket histories before escalation. A compliance rule states that customer PII returned by get_customer must never be sent to that tool. Where do you enforce it?",
    "options": [
      "Intercept the outgoing tool call and block or redact it before it executes.",
      "Add \"never send PII to the summarizer\" to the system prompt, with few-shot examples.",
      "Inspect the agent's final response and redact any PII before showing it to the user.",
      "Remove the summarization tool from the agent entirely."
    ],
    "optionNotes": [
      "Correct. Intercept the outgoing call and block or redact it before it executes, so the data never leaves.",
      "A prompt instruction leaves a residual failure rate on a rule where a single violation is the harm.",
      "Redacting the final response is after the fact — the PII has already been sent to the third party.",
      "Removing the summarizer eliminates a capability rather than governing its use."
    ],
    "correct": 0,
    "answer": "The rule concerns what leaves your system, so it has to be enforced at the boundary where the call goes out. A hook that inspects outgoing tool calls can block or redact deterministically, every time. Adding a system prompt rule with few-shot examples is probabilistic, and a non-zero failure rate on a compliance rule means eventual disclosure the moment the call fires. Redacting the agent's final response guards the wrong boundary after the PII has already reached the third party, and removing the summarization tool throws away the capability rather than governing it."
  },
  {
    "id": 329,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.5",
    "question": "Your agent must (a) never issue a refund above $500 without human approval, and (b) always see order dates in a single consistent format regardless of which backend returned them. Which TWO hook usages address these requirements?",
    "options": [
      "Intercept outgoing process_refund calls, block any above $500, and redirect to the human escalation workflow.",
      "Use a PostToolUse hook to normalize each backend's date representation before the model reads the result.",
      "State both rules in the system prompt and reinforce them with few-shot examples.",
      "Set temperature to 0 so the agent follows both rules deterministically.",
      "Document the $500 cap and expected ISO-8601 date format inside each tool's description and input schema."
    ],
    "optionNotes": [
      "Correct. Intercepting the outgoing call enforces the threshold in code, so the violating refund can never execute.",
      "Correct. Intercepting the incoming result normalizes formats before the model reasons over them.",
      "Prompt instruction plus examples is the probabilistic approach both requirements were written to rule out.",
      "Temperature is a sampling parameter and has no bearing on rule compliance or data formatting.",
      "Tool descriptions guide model selection and input construction; they cannot deterministically block a policy-violating call or rewrite raw backend payloads."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Together these two hooks illustrate both directions an Agent SDK hook can operate. Blocking the refund intercepts an outgoing call to enforce a business rule in code before it executes. Normalizing dates uses a PostToolUse hook to transform incoming tool results before the model reasons over them. System prompts, few-shot examples, and tool descriptions remain probabilistic guidance rather than hard enforcement, and setting temperature to 0 only narrows token sampling variance without enforcing compliance or reformatting backend payloads."
  },
  {
    "id": 330,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.5",
    "question": "Your team encodes a refund rule in the process_refund tool's description — \"do not call this tool for amounts over $500\" — and audits still turn up violations. Why is this happening?",
    "options": [
      "A tool description is guidance the model weighs, not a boundary the system enforces; only intercepting the call can guarantee the rule.",
      "Tool descriptions are truncated before they reach the model, so a rule placed at the end of a long description is often cut off and never seen.",
      "Tool descriptions are only consulted during tool selection, never during argument construction.",
      "The rule must also appear in the system prompt, because the model gives system-prompt rules more weight than anything in a tool description."
    ],
    "optionNotes": [
      "Correct. A description is information the model weighs when choosing and calling a tool, not a constraint the system enforces; only intercepting the call makes it a boundary.",
      "Descriptions are not truncated in a way that would drop a short rule like this.",
      "Descriptions inform argument construction as well as selection — the issue is that neither is binding.",
      "Repeating the rule in the system prompt adds a second piece of guidance, still with no enforcement."
    ],
    "correct": 0,
    "answer": "Everything written in a description or a prompt is input to a probabilistic decision. It shifts the model's behaviour; it does not constrain it. A rule that must hold every single time belongs in code that sits between the model and the effect — a hook that inspects the call and refuses it. Tool descriptions are not being truncated here, nor are they ignored during argument construction, and copying the same rule into the system prompt only duplicates advisory text that still cannot guarantee enforcement."
  },
  {
    "id": 331,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.5",
    "question": "You are deciding which of the support agent's business rules to enforce with Agent SDK hooks and which to leave as system-prompt instructions. What principle should decide whether a rule moves into a hook?",
    "options": [
      "When the rule must hold every time — hooks are deterministic, while prompt instructions carry a non-zero failure rate.",
      "When the rule is long or detailed enough that including it would make the system prompt unwieldy and harder for the model to follow.",
      "When the rule governs a write operation such as a refund; rules about read operations can always stay as system-prompt instructions.",
      "When you want the agent to be able to explain to the user why an action was refused."
    ],
    "optionNotes": [
      "Correct. Reach for a hook when the rule must hold every time — hooks are deterministic, prompt instructions are not.",
      "Prompt length is a housekeeping concern, unrelated to whether a rule needs guaranteeing.",
      "The read/write distinction is a rough proxy for consequence, but plenty of read operations are sensitive and plenty of writes are trivial.",
      "A hook can still surface a reason for the refusal; explainability is not what decides between the two."
    ],
    "correct": 0,
    "answer": "This is the whole distinction. Prompts influence behaviour; hooks enforce it. The question to ask is whether an occasional violation is tolerable. For a style preference, a prompt is fine. For identity verification before a financial operation, or a refund ceiling, or a PII boundary, it is not — and there the guarantee has to come from code. Prompt length is a hygiene concern rather than an enforcement criterion, read operations that exfiltrate sensitive data need deterministic boundaries just as much as writes, and explaining a refusal to the user is a secondary message-design detail rather than the reason to use a hook."
  },
  {
    "id": 332,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.6",
    "question": "Your developer-productivity agent receives four requests from engineers this morning. Which one calls for dynamic, adaptive decomposition rather than a fixed prompt chain?",
    "options": [
      "\"Add comprehensive tests to this legacy codebase\" — the subtasks depend on structure and coverage gaps you can only discover as you go.",
      "\"Summarize each file in this package, then produce one combined summary\" — every step is known before the work starts.",
      "\"Translate this design document into French, then proofread the translation for terminology\" — two fixed passes.",
      "\"Extract the fields from these invoices, then validate them against the schema\" — the same two steps for every document."
    ],
    "optionNotes": [
      "Correct. The subtasks depend on structure and coverage gaps that are unknown until the codebase has been explored.",
      "Summarize-then-combine is a fully known sequence, which is the definition of a fixed chain.",
      "Translate-then-proofread has two predetermined steps in a fixed order.",
      "Extract-then-validate is likewise known in advance, with each step's role fixed."
    ],
    "correct": 0,
    "answer": "The distinguishing question is whether you can name the steps before you start. For the legacy-tests task you cannot: which modules matter, where the coverage holes are, and what depends on what are all things the first pass discovers, and the plan has to adapt as it learns them. Summarizing files in sequence, translating then proofreading, and extracting fields then validating are all fixed pipelines — the stages are known upfront and each simply feeds the next, which is exactly the shape prompt chaining is for. Using dynamic decomposition on those adds machinery with nothing to decide."
  },
  {
    "id": 333,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.6",
    "question": "An engineer asks your agent to \"add comprehensive tests to this legacy codebase\": 400 files, about 8% coverage, and no one on the team knows which modules are risky. What is the right first move?",
    "options": [
      "Map the codebase structure and identify high-impact untested areas, then build a prioritized plan that adapts as dependencies surface.",
      "Start with the first file in the directory tree and write tests for every function in it, then move on file by file until coverage is complete.",
      "Ask the model to produce the complete test suite in a single large request, so all the tests are designed consistently together.",
      "Write a fixed number of tests for every file, applied uniformly across the repository, so no module is left without coverage."
    ],
    "optionNotes": [
      "Correct. Map the structure, find the high-impact untested areas, and build a plan that adapts as dependencies surface.",
      "Alphabetical order spends the effort by filename rather than by risk.",
      "One request for a complete suite asks a single pass to do what requires discovery.",
      "A uniform quota per file ignores that risk is concentrated, not evenly distributed."
    ],
    "correct": 0,
    "answer": "Open-ended work needs an orientation phase before a plan can exist: understand the shape of the system, find where testing would actually buy something, then sequence the work — revising as you discover that one module cannot be tested until another is refactored. Proceeding alphabetically or writing a fixed number of tests per file imposes an arbitrary ordering that ignores impact entirely, spending equal effort on a trivial helper and core billing logic. Asking for the complete test suite in a single request skips exploration and adaptation, producing shallow, generic tests."
  },
  {
    "id": 334,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 5,
    "task": "1.6",
    "question": "Your CI pipeline chains three prompts — summarize the diff, review each changed file, then draft the pull-request comment. Why validate the output between links rather than only at the end?",
    "options": [
      "Early link errors otherwise propagate and compound across later steps, surfacing far from their root cause.",
      "Validating each intermediate stage allows trimming verbose output before forwarding it downstream, reducing total chain token consumption.",
      "The API requires each intermediate prompt output to pass boundary validation before entering the subsequent request payload.",
      "Passing inter-link validation guarantees later chain stages can safely switch to smaller models without losing review accuracy."
    ],
    "optionNotes": [
      "Correct. Unchecked early errors get built upon by later links, compounding mistakes and obscuring where the failure originated.",
      "Inter-link validation adds checking overhead rather than cutting token usage; its purpose is correctness and fault isolation.",
      "The API imposes no validation requirement between independent calls—boundary validation is an architectural reliability choice.",
      "Model tier selection per stage is an independent cost-quality choice rather than a guarantee conferred by validation."
    ],
    "correct": 0,
    "answer": "In a prompt chain, each link's output becomes the next link's input, so an unvalidated early mistake is carried forward and built upon by every downstream stage. By the time the final output breaks, the symptom appears far from the faulty step, making diagnosis slow. Inter-link validation catches errors at the stage where they arise; it does not reduce token consumption, is not enforced by the API, and does not allow blindly downgrading later models."
  },
  {
    "id": 335,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 2,
    "task": "1.7",
    "question": "You analyzed a codebase in a session yesterday, then made substantial changes to three of the files it examined. You want to resume that session and continue. What should you do?",
    "options": [
      "Resume, and explicitly tell the agent which files changed so it re-analyzes those rather than trusting its now-stale picture of them.",
      "Resume and continue as before — the agent re-reads files from disk whenever it needs them, so its picture updates on its own.",
      "Start a fresh session and re-explore the whole codebase from scratch.",
      "Resume and ask the agent to re-read every file it touched in yesterday's session before it continues, to be safe."
    ],
    "optionNotes": [
      "Correct. Resume to keep what is still valid, and name the changed files so those specifically get re-analyzed.",
      "Files are not silently re-read on resume; prior results sit in context as though still accurate.",
      "Re-exploring everything discards context that mostly remains correct.",
      "Re-reading every previously touched file is far more work than re-reading the three that changed."
    ],
    "correct": 0,
    "answer": "A resumed session carries forward the tool results from last time, and the agent treats them as current — it has no way to know the file changed underneath it. Naming the changed files gives it exactly the signal it lacks, and scopes the re-analysis to what actually moved. Assuming the agent re-reads files automatically ignores that the stale content is already in its context and looks authoritative. Starting a fresh session from scratch wastes a large body of still-valid analysis just to fix three files, and re-reading every file touched in the prior session spends effort on files that never changed."
  },
  {
    "id": 336,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 2,
    "task": "1.7",
    "question": "You want to compare two refactoring strategies starting from the same completed codebase analysis, without repeating that analysis. Which mechanism fits?",
    "options": [
      "fork_session, to branch two independent lines of work from the shared analysis baseline.",
      "--resume, run the first strategy, then --resume the same session again and run the second.",
      "Two fresh sessions, each re-analyzing the codebase before proposing a strategy.",
      "One session, asking for both strategies in a single prompt."
    ],
    "optionNotes": [
      "Correct. Forking branches two independent lines from the shared analysis, so neither strategy is paid for twice or contaminated by the other.",
      "Resuming the same session twice makes the second strategy inherit whatever the first did.",
      "Two fresh sessions re-run the analysis you explicitly wanted to reuse.",
      "Asking for both in one prompt lets the two strategies influence each other in a single reasoning pass."
    ],
    "correct": 0,
    "answer": "Forking is precisely the divergent-exploration case: one shared prefix of work, two branches that must not contaminate each other. Resuming the same session sequentially keeps a single timeline so the second strategy is proposed by an agent that has already reasoned about the first. Starting two fresh sessions pays for the initial analysis twice and may not produce identical baselines, and asking for both strategies in one session lets the two explorations influence each other in the same context."
  },
  {
    "id": 337,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.7",
    "question": "You return to a long codebase-exploration session whose tool results have gone stale — teammates have since rewritten most of the files it describes. How should you continue the work?",
    "options": [
      "Start fresh, injecting a structured summary of the conclusions; resuming carries stale tool results forward and the model treats them as current.",
      "Resume, because the accumulated context of the session is always more valuable than any summary of it, even when some of it is outdated.",
      "Resume, then tell the model to disregard everything it previously read and re-read whatever files it needs from here on.",
      "Resume, since starting fresh loses the reasoning that produced the earlier conclusions."
    ],
    "optionNotes": [
      "Correct. Keep the conclusions in a structured summary and drop the stale evidence, which would otherwise be treated as current.",
      "Accumulated context stops being valuable once it describes files that no longer look like that.",
      "Telling the model to disregard what it read leaves that material in context, still shaping its reasoning.",
      "A summary can carry the reasoning as well as the conclusions; nothing forces you to lose it."
    ],
    "correct": 0,
    "answer": "Stale tool results are worse than absent ones: the model cannot tell that a file it \"read\" no longer says what it remembers, so it reasons confidently from a picture of a codebase that no longer exists. A structured summary of the *conclusions* keeps what is still true (what you learned, what you decided) while dropping the raw snapshots that have expired. Keeping stale context on the assumption that raw history is always better invites contradictions, asking the model to disregard what sits in its own context is unreliable, and injecting a structured summary is precisely how you preserve earlier conclusions without carrying expired file snapshots."
  },
  {
    "id": 338,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.7",
    "question": "An engineer is running a security-review investigation with your agent and wants to pick it up again tomorrow, separately from their other sessions. How do they continue that specific, named session across working days?",
    "options": [
      "--resume <session-name>",
      "--continue, which reopens whichever session was used most recently.",
      "fork_session <session-name>, which reopens the named session in place.",
      "Re-issuing the original prompt; sessions are matched automatically by their opening message."
    ],
    "optionNotes": [
      "Correct. Resuming by session name returns to that specific investigation.",
      "Continuing the most recent session picks by recency, which is wrong whenever several investigations are live.",
      "Forking branches a session rather than reopening it in place.",
      "Sessions are not matched by their opening message; re-issuing a prompt starts something new."
    ],
    "correct": 0,
    "answer": "Naming a session and resuming it by name (--resume <session-name>) is what lets several long-running investigations coexist and be picked up individually. --continue reopens whichever session was used most recently and cannot target a specific named investigation among many, fork_session creates a new branch from a session rather than continuing it in place, and re-issuing the opening prompt does not automatically match or restore a prior session."
  },
  {
    "id": 339,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.3",
    "question": "Your coordinator's prompt clearly describes delegating research to subagents, but at runtime it never spawns any — it just does the work itself. Its configuration shows allowedTools: [\"Read\", \"Grep\", \"Bash\"]. What is wrong?",
    "options": [
      "The allowedTools list omits the \"Task\" tool, which is the runtime mechanism required to spawn subagents.",
      "The coordinator's system prompt phrases delegation too softly, so the model defaults to running research steps inline.",
      "The subagent profiles lack explicit pre-registration in the session manifest before the coordinator begins its run.",
      "The coordinator's configured model tier lacks delegation capacity and falls back to running Read, Grep, and Bash directly."
    ],
    "optionNotes": [
      "Correct. Delegation happens through the Task tool, so without it in allowedTools the coordinator has no mechanism regardless of what its prompt says.",
      "The prompt already specifies delegation clearly; missing tool capability, not phrasing strength, prevents spawning.",
      "Subagents do not require prior registration in a session manifest; the coordinator spawns them dynamically once Task is enabled.",
      "Model tier is not the limit when the tool required to perform delegation is absent from allowedTools."
    ],
    "correct": 0,
    "answer": "Delegation is not something a model can do by intending to — it is a tool call, and the tool is Task. Omit it from allowedTools and the coordinator has no way to spawn anything, so it does the only thing it can: the work itself. This is a configuration bug wearing the costume of a prompting problem, which is why strengthening the prompt is a dead end — no amount of instruction grants a capability the tool list withholds. Subagents do not require manifest pre-registration, and the model tier is not what prevents a missing tool from being invoked. Current Agent SDK note (Dec 2026 docs): allowedTools auto-approves the tools it lists; tools left off it can still be used under the permission mode, so it is not a restriction list. To restrict tools, use disallowedTools or the tools field of an AgentDefinition. The subagent tool is now named Agent (it was Task). The exam guide says the coordinator's allowedTools must include \"Task\", so keep the answer above for the exam. Source: Claude Agent SDK docs, permissions and subagents pages"
  },
  {
    "id": 340,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.3",
    "question": "Traces show your web-search subagent has started editing files in the repository — twice last week it overwrote a draft report while \"saving notes\". Its AgentDefinition grants every tool in the system. Where should this be constrained?",
    "options": [
      "In its AgentDefinition — restrict the subagent's tool set to the tools its role actually requires.",
      "In the coordinator's prompt, instructing it to tell the web-search subagent on every delegation that it must not edit or write files.",
      "In a hook that blocks every Edit and Write call across the entire system, so no agent can modify a file without human approval.",
      "By removing the file-editing tools from every agent, since search is the priority."
    ],
    "optionNotes": [
      "Correct. Constrain it in the subagent's own AgentDefinition, so the tools it should not use are never available to it.",
      "An instruction relayed through the coordinator is advisory and leaves the capability in place.",
      "A system-wide block on file edits would break the agents whose actual job is editing files.",
      "Removing editing tools everywhere sacrifices legitimate capability to fix one misconfigured agent."
    ],
    "correct": 0,
    "answer": "Each subagent's AgentDefinition specifies which tools it may use, and scoping that list to the role is the direct fix: a search agent has no business holding an editing tool in the first place. Agents given tools outside their specialization tend to misuse them, and the cure is to not hand them over. Instructing the coordinator in its prompt is advisory rather than a capability boundary, blocking Edit and Write globally via a hook disables legitimate editing by coding agents, and removing editing tools from every agent sacrifices a capability the system needs elsewhere."
  },
  {
    "id": 341,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.3",
    "question": "Your coordinator's prompts spell out step-by-step procedures for the web-search and document-analysis subagents, and those subagents produce poor results whenever a source doesn't fit the procedure. What should the coordinator specify instead?",
    "options": [
      "The research goal and the quality criteria for a good result, leaving the subagent to adapt its approach to what it encounters.",
      "An exhaustive list of the exact tool calls each subagent should make, in order, with a fallback sequence for sources that do not fit.",
      "A strict token budget for each subagent, so it cannot wander off task when a source does not match what the procedure expects.",
      "The coordinator's full conversation history, so each subagent can infer the intended procedure and how to adapt it on its own."
    ],
    "optionNotes": [
      "Correct. Give the goal and the criteria for a good result, and let the subagent choose how to get there.",
      "An exhaustive ordered tool list is the rigid procedure that underperforms in the first place.",
      "A token budget limits length without saying anything about what a good answer looks like.",
      "Handing over the full history burdens the subagent with context while still not stating the objective."
    ],
    "correct": 0,
    "answer": "A subagent's value is that it can adapt to what it finds — prescribing the steps in advance throws that away and reduces it to an expensive way of running a script you already wrote. Telling it what a good outcome looks like, and what standard it must meet, lets it adjust when the first three sources turn out to be dead ends. Listing exact tool calls in order is the rigid-script anti-pattern, setting a strict token budget constrains effort without communicating purpose, and dumping the full conversation history confuses raw context with a clear research goal."
  },
  {
    "id": 342,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.4",
    "question": "A customer sends your support agent one message raising three separate problems: a damaged item, a duplicate charge, and a shipping-address change. Today the agent resolves the damaged item and its reply never mentions the other two. How should the agent handle a message like this?",
    "options": [
      "Decompose the message into distinct concerns, investigate each against shared context, then synthesize a single unified resolution.",
      "Resolve the first concern fully, then ask the customer to open separate tickets for the other two so each is tracked and resolved on its own.",
      "Escalate the conversation to a human right away, since a message combining three concerns carries more risk than the agent should handle alone.",
      "Answer all three together in one pass without separating them, to keep the reply conversational."
    ],
    "optionNotes": [
      "Correct. Separate the three concerns, investigate each against the shared customer context, then answer once covering all of them.",
      "Deferring two concerns to new tickets makes the customer do the routing and damages first-contact resolution.",
      "Three concerns in one message is ordinary support work, not automatically beyond the agent.",
      "Answering all three in one undifferentiated pass is how individual concerns get half-addressed."
    ],
    "correct": 0,
    "answer": "Multi-concern messages are decomposed, not deflected: split them into their distinct items so each gets a real investigation, run those against the shared context of the same customer and order, then reply once with a resolution covering all three. Resolving only the first concern and asking for separate tickets pushes work back onto the customer and harms first-contact resolution. Escalating immediately reacts to message shape rather than actual difficulty, and answering all three without decomposing them leaves the concerns tangled so one can quietly go unaddressed."
  },
  {
    "id": 343,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.4",
    "question": "Your support agent needs to escalate a case mid-conversation. The human team that receives escalations works in a separate ticketing system and cannot see the chat transcript. What must the agent's handoff include?",
    "options": [
      "A structured summary: customer identifier, root cause, what the agent has already done, and a recommended next action.",
      "The complete raw transcript, attached to the ticket, so the human has every detail exactly as the customer and agent wrote it.",
      "A short note that the customer is frustrated and wants a person.",
      "The customer identifier alone, since the human can look up the account, orders, and history in their own ticketing system."
    ],
    "optionNotes": [
      "Correct. Identity, root cause, what has already been done, and a recommended action are the case state the human otherwise has to rebuild.",
      "A raw transcript transfers everything except the conclusions, leaving the human to redo the analysis.",
      "Noting frustration conveys mood while omitting every fact about the case.",
      "An identifier alone assumes the human can reconstruct an investigation the agent has already completed."
    ],
    "correct": 0,
    "answer": "The human is starting cold, and the handoff is the only bridge. A structured summary gives them what they need to act immediately: who this is, what actually went wrong, what has already been tried (so they do not repeat it), and what the agent believes should happen next. Forwarding the complete raw transcript buries the signal in noise and forces the human to reconstruct the case from scratch, sending a brief note about customer frustration conveys mood without case state, and passing only the customer identifier forces the human to redo the entire investigation."
  },
  {
    "id": 344,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 2,
    "task": "5.4",
    "question": "Deep into a long Claude Code session exploring an unfamiliar part of your codebase, Claude starts contradicting itself and referring to \"typical patterns in codebases like this\" instead of the specific classes it identified earlier in the same session. What is happening, and what addresses it?",
    "options": [
      "Context has degraded over the extended session; persist key findings to a scratchpad file so conclusions outlive live history.",
      "High sampling temperature is introducing generic guesses; lower the temperature so the model stops inventing patterns and sticks to earlier findings.",
      "Verbose exploration has saturated the context limit; switch to a larger-context model and resume so earlier class findings stay in memory.",
      "Earlier file reads are no longer salient in history; have the agent re-read core source files before synthesizing new architectural conclusions."
    ],
    "optionNotes": [
      "Correct. Context has degraded over the long session; persisting key findings to a scratchpad file lets conclusions outlive the live conversation.",
      "Lowering temperature does not fix answers drifting toward generic patterns as earlier findings degrade in context.",
      "A bigger context window postpones saturation rather than curing the degradation of synthesized findings.",
      "Re-reading core source files consumes fresh context reconstructing raw details instead of preserving earlier conclusions durably."
    ],
    "correct": 0,
    "answer": "Retreating to generic language — \"typical patterns\" rather than the actual class names it found an hour ago — is the signature of context degradation in a long session: the specific findings are no longer reliably available to it. A scratchpad file moves those findings out of the conversation and into durable storage the agent can re-read, so they survive regardless of what the context window is doing. Lowering temperature misreads context degradation as a sampling problem, switching to a larger context window only postpones the same degradation, and re-reading core source files wastes context reconstructing raw material instead of persisting conclusions."
  },
  {
    "id": 345,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 2,
    "task": "5.4",
    "question": "You are using Claude Code to run a multi-phase refactor, but the main session's context keeps filling with verbose directory listings and full file dumps from discovery work, crowding out the plan it is supposed to be tracking. What is the right structure?",
    "options": [
      "Delegate discovery questions to subagents that return summaries, keeping the main agent's context for coordination.",
      "Move the session to a model with a larger context window, so the discovery output and the refactor plan both fit without either crowding the other.",
      "Instruct the agent to read fewer files and request shorter directory listings during discovery, so less output enters the main session.",
      "Run /compact after every tool call so the main session's context stays small throughout the discovery phase."
    ],
    "optionNotes": [
      "Correct. Delegate discovery to subagents that return summaries, keeping the main agent's context clear of verbose listings and file dumps.",
      "A larger context window absorbs the verbose output rather than keeping it out of the coordinator.",
      "Instructing the agent to read fewer files trades coverage for context without the isolation subagents provide.",
      "Running /compact after every tool call churns context constantly instead of keeping discovery out of the main session."
    ],
    "correct": 0,
    "answer": "Subagent delegation is the standard answer to verbose discovery: the exploration happens in an isolated context, and only the distilled answer comes back. The main agent keeps a clean, high-level view of the work. Moving to a larger context window enlarges the container without stopping file dumps from competing with the coordination plan, telling the agent to read fewer files compromises the investigation the task requires, and running /compact after every single tool call destroys working state mid-task."
  },
  {
    "id": 346,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.4",
    "question": "Your research system is about 80% of the way through a long multi-source report — the coordinator and four subagents have done most of the work — when the job crashes. Restarting from the beginning is expensive. What design makes recovery possible?",
    "options": [
      "Export each agent's state to durable storage so the coordinator loads a manifest on resume and injects recovered state.",
      "Configure higher retry limits with backoff on subagent invocations so transient process crashes resume automatically from the failed step.",
      "Persist each agent's raw conversation transcript and replay those transcripts from turn one on restart to reconstruct the prior state.",
      "Execute the coordinator and subagents sequentially across isolated stages so a crash limits lost progress to the active stage."
    ],
    "optionNotes": [
      "Correct. Have each agent export its state to durable storage and the coordinator load a manifest on resume, so a crash near completion does not force starting over.",
      "Higher retry limits with backoff help absorb transient tool errors during a run, but cannot recover completed work after a process crash.",
      "Replaying raw transcripts from turn one re-runs the expensive work you wanted to preserve.",
      "Executing sequentially sacrifices parallelism across independent sources and still loses the crashed stage's in-flight progress."
    ],
    "correct": 0,
    "answer": "Structured state persistence is what makes a crash survivable: each agent writes its results somewhere durable, and a manifest tells the coordinator on resume what already exists so it can rebuild the picture and carry on from 80% rather than 0%. Raising retry limits only helps with transient in-process errors rather than restoring completed work after a crash, replaying raw conversation transcripts from turn one re-runs the expensive work you wanted to save, and executing agents sequentially sacrifices parallelism while still losing the crashed stage's in-flight progress."
  },
  {
    "id": 347,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 2,
    "task": "5.4",
    "question": "A long Claude Code exploration session has filled with verbose discovery output, and you want to reclaim context without losing the thread of the work. Which mechanism fits?",
    "options": [
      "/compact, which condenses the session's context while preserving its conclusions.",
      "/clear, which resets the context so the session can start clean.",
      "--resume, which reopens the saved session so you can pick up where it stopped.",
      "--fork-session, which branches the session while retaining all prior turns."
    ],
    "optionNotes": [
      "Correct. /compact condenses the session's context while preserving its conclusions, reclaiming room without losing the thread.",
      "/clear resets the context, discarding the progress you want to keep.",
      "--resume reloads from disk into a fresh process with the accumulated context intact rather than compacting it.",
      "--fork-session creates a divergent branch from the same point, carrying the verbose discovery history along instead of condensing it."
    ],
    "correct": 0,
    "answer": "/compact is designed for exactly this: the session has accumulated more raw output than it needs, and compaction condenses it while keeping what was concluded. /clear wipes the conversation thread along with the noise, --resume reloads the existing session with all of its accumulated context intact so nothing is reclaimed, and --fork-session opens a new branch that still inherits the full discovery transcript rather than shrinking it."
  },
  {
    "id": 348,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.6",
    "question": "Your research pipeline produces final reports whose claims are accurate but uncited. Inspecting intermediate output, the source URLs are present in the search subagent's results and gone by the time synthesis finishes. Where is attribution being lost, and what fixes it?",
    "options": [
      "Intermediate summarization strips the URLs; require subagents to emit structured claim-to-source mappings that downstream steps merge without rewriting.",
      "The synthesis subagent hits context pressure and drops footnotes; move synthesis onto a larger-context model so citations fit alongside claims.",
      "The synthesis prompt omits citation formatting rules; update its system instructions to require inline source URLs beside synthesized claims.",
      "The synthesis subagent lacks direct source access; grant it the web-search tool so it can re-query claims to recover URLs."
    ],
    "optionNotes": [
      "Correct. The attribution is dropped during intermediate summarization; require subagents to emit structured claim-to-source mappings that persist intact through synthesis.",
      "Moving synthesis to a larger-context model cannot restore provenance that upstream summarization already stripped.",
      "Adding citation instructions to the synthesis prompt fails when upstream summaries have already discarded the source URLs.",
      "Granting synthesis a web-search tool blurs role boundaries and risks finding different URLs than the original search subagent used."
    ],
    "correct": 0,
    "answer": "Attribution dies at the compression steps: each time findings are summarized into flowing prose, the claim survives and the link back to its source quietly does not. The structural fix is to stop letting summarization touch the mapping — carry claims and their sources as structured data that downstream agents merge rather than rewrite. Switching synthesis to a larger-context model misidentifies a format problem as a capacity problem, instructing the synthesis prompt to include inline URLs fails when upstream summaries already stripped them, and giving synthesis web search attempts to guess provenance after the fact."
  },
  {
    "id": 349,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.6",
    "question": "Your report flags two sources as contradictory because they give different figures for the same market metric. On inspection, one measured in 2023 and the other in 2025. What should the pipeline have done?",
    "options": [
      "Required subagents to attach publication or collection dates in structured output so temporal differences are not treated as conflicts.",
      "Selected the newer 2025 figure during analysis and dropped the 2023 measurement on the assumption that recent data supersedes earlier snapshots.",
      "Averaged the two market figures during synthesis and reported their spread as the statistical uncertainty range for the metric.",
      "Escalated numeric discrepancies between source records to a human reviewer to adjudicate manually before publishing the final report."
    ],
    "optionNotes": [
      "Correct. Requiring subagents to attach publication or data-collection dates in their structured output shows the difference is temporal, not contradictory.",
      "Selecting only the newer figure and discarding the older one silently resolves what should have been dated and surfaced.",
      "Averaging figures from different years invents a value and mislabels a temporal change as statistical uncertainty.",
      "Escalating to a human reviewer adds manual overhead for a false conflict that carrying source dates prevents automatically."
    ],
    "correct": 0,
    "answer": "These sources do not disagree — they describe different moments, and without dates the pipeline has no way to see that, so it manufactures a contradiction out of ordinary change over time. Carrying the date in the structured output lets the synthesis step interpret the pair correctly. Discarding the older figure applies a recency heuristic that would also silently drop a genuinely conflicting figure, averaging the two numbers invents a value that appears in neither source, and escalating to a human reviewer wastes human attention on a false contradiction created by missing metadata."
  },
  {
    "id": 350,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.6",
    "question": "Your report-generation subagent is combining findings from financial filings, news coverage, and technical papers, and some of those sources disagree with each other. Which TWO practices preserve the integrity of the final report? (Select TWO.)",
    "options": [
      "Structure the report so well-established findings are distinguished from contested ones, preserving each source's original characterization.",
      "Render each content type in its natural form — financial data as tables, news as prose, technical findings as structured lists — rather than flattening everything into one format.",
      "Resolve every conflict during synthesis so the report presents a single clean number for each metric.",
      "Compress each source into a uniform paragraph template so they can be compared like for like.",
      "Collect all source URLs into a single unindexed bibliography at the end of the report rather than tying claims to specific sources."
    ],
    "optionNotes": [
      "Correct. A contested estimate presented with the confidence of a settled fact destroys information the reader needs.",
      "Correct. Format carries meaning — figures forced into prose lose the comparability a table gives.",
      "Resolving every conflict during synthesis presents a false consensus and hides the disagreement.",
      "A uniform paragraph template flattens exactly the distinctions that make sources worth comparing.",
      "An unindexed list of URLs at the end severs claim-to-source provenance, making it impossible to verify which source backs which assertion."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "A report that presents a contested estimate with the same confidence as a settled fact destroys information the reader needs, so the structure must preserve that distinction. Likewise, format carries meaning: financial figures forced into prose, or nuanced prose forced into bullet points, lose the qualities that made each source useful. Forcing a single compromise number hides genuine disagreement, flattening sources into a uniform paragraph template strips their structure and context, and dumping URLs into an unindexed bibliography destroys claim-level provenance."
  },
  {
    "id": 351,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.5",
    "question": "You have automated the high-confidence tier of your extraction pipeline and want ongoing assurance that its error rate stays low — including catching failure modes you have not seen before. What monitoring fits?",
    "options": [
      "Stratified random sampling of high-confidence extractions, reviewed by humans, to measure the true error rate and surface novel error patterns.",
      "Human review of every extraction the model flags as low confidence, since those are where any new errors will show up first.",
      "Tracking the model's average self-reported confidence over time, and alerting if it drops below its level at launch.",
      "Running each extraction twice and sending every case where the two results disagree to a human for review."
    ],
    "optionNotes": [
      "Correct. Stratified random sampling of the automated high-confidence tier, reviewed by humans, keeps measuring its error rate after review is removed.",
      "Reviewing every low-confidence extraction watches the tier that is not automated, not the one that is.",
      "Tracking average self-reported confidence monitors the model's own signal, not its actual error rate.",
      "Running each extraction twice flags disagreement but does not measure accuracy against ground truth."
    ],
    "correct": 0,
    "answer": "The automated tier is the one nobody is looking at, which makes it exactly the one that needs sampling — and random sampling is what surfaces failure modes you did not think to look for, since a targeted check only finds what it was designed to find. Reviewing only low-confidence extractions inspects the tier humans already review and tells you nothing about the automated tier, tracking average self-reported confidence monitors the model's uncalibrated opinion of itself, and running each extraction twice checks consistency rather than correctness — a model that is consistently wrong passes every time."
  },
  {
    "id": 352,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.5",
    "question": "You want to route only genuinely uncertain extractions to human review, but the model's raw confidence scores are poorly calibrated — its 0.9 does not mean 90% correct. What is the right approach?",
    "options": [
      "Have the model emit field-level confidence scores, then calibrate the review threshold against a labeled validation set so the score maps to real accuracy.",
      "Take the model's scores at face value and set the threshold by intuition, adjusting it when reviewers complain.",
      "Drop confidence scoring entirely and route a fixed percentage of all extractions to human review, chosen at random.",
      "Ask the model to also rate how well calibrated it believes each confidence score is, and combine the two numbers."
    ],
    "optionNotes": [
      "Correct. Have the model emit field-level confidence scores, then calibrate the review threshold against a labeled set so routing reflects real uncertainty.",
      "Taking poorly-calibrated scores at face value and tuning by intuition routes on an unreliable signal.",
      "Routing a fixed percentage regardless of confidence ignores which extractions are actually uncertain.",
      "Asking the model to rate its own calibration compounds the unreliability rather than correcting it."
    ],
    "correct": 0,
    "answer": "A raw confidence score is an uncalibrated signal, not a probability — but it is not worthless, because it usually still *ranks* cases usefully. Calibrating it against labeled data is what converts that ranking into a threshold you can defend: now you know what 0.9 actually buys you. Taking raw scores at face value and tuning thresholds by anecdote leaves the true error rate unknown, discarding confidence scores in favor of flat random routing wastes scarce reviewer capacity on easy documents, and asking the model to rate its own calibration compounds self-assessment with more self-assessment."
  },
  {
    "id": 353,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.5",
    "question": "Your extraction pipeline processes about 5,000 documents a day, and your two human reviewers can check about 200 of them. Which extractions should be prioritized for human review?",
    "options": [
      "Those where the model's confidence is low, and those whose source documents are ambiguous or internally contradictory.",
      "A random sample across all extractions, weighted toward longer documents so reviewers see the widest range of content.",
      "Extractions from the largest documents, since longer documents contain the most fields and so the most chances for error.",
      "Every extraction from document types that were added to the pipeline in the last month."
    ],
    "optionNotes": [
      "Correct. Prioritize extractions the model is least confident about and those from ambiguous or contradictory source documents, where errors concentrate.",
      "A length-weighted random sample spreads scarce review by size rather than by error risk.",
      "Largest-document-first uses size as a proxy for risk, which does not hold.",
      "Newest-document-type-first is a weak proxy; recency does not indicate where errors are."
    ],
    "correct": 0,
    "answer": "Scarce review capacity should go where the probability of error is highest, and that is driven by two distinct signals: the model being unsure, and the source itself being genuinely hard — a document that contradicts itself will defeat a confident model just as easily as an unsure one. Sampling uniformly or by document length ignores the confidence and ambiguity signals you already have, prioritizing only the largest documents uses size as a poor proxy for extraction difficulty, and reviewing only recently added document types is a temporary onboarding check rather than an ongoing routing design."
  },
  {
    "id": 354,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.2",
    "question": "A customer tells your support agent, \"It's Sam Taylor, I need to change my delivery address.\" get_customer returns three accounts named Sam Taylor in different cities, two of them with open orders. What should the agent do next?",
    "options": [
      "Ask the customer for an additional identifier — an order number, email address, or postcode — to disambiguate.",
      "Select the account with the most recent order activity, since that is the most likely one for a customer asking about a delivery right now.",
      "Escalate to a human, since the customer's identity cannot be established.",
      "Proceed with the first matching account and correct course later if the customer says the details shown to them are wrong."
    ],
    "optionNotes": [
      "Correct. When the lookup returns three matches, ask for an additional identifier rather than guessing which account is right.",
      "Choosing the most recently active account is a heuristic guess that can be the wrong customer.",
      "Escalating on any multiple match hands off a case one more identifier would resolve.",
      "Proceeding with the first match and correcting later risks acting on the wrong account's data."
    ],
    "correct": 0,
    "answer": "Multiple matches mean the agent does not yet know who it is talking to, and the customer can resolve that in one question. Asking for an additional identifier is cheap, certain, and entirely normal from the customer's point of view. Picking the most recently active account or the first match by heuristic risks acting on someone else's account and issuing refunds against the wrong order, while escalating to a human immediately wastes human capacity on an ambiguity the customer could clear up in seconds."
  },
  {
    "id": 355,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.2",
    "question": "A customer writes to your support agent in obvious frustration, but their issue — a standard damaged-item replacement with photo evidence attached — is squarely within what the agent can resolve. The customer has not asked for a human. What is the right behavior?",
    "options": [
      "Acknowledge the frustration and offer to resolve it right away; escalate only if the customer then reiterates that they want a human.",
      "Escalate immediately, because a frustrated customer should always be handed to a person.",
      "Resolve the replacement efficiently without acknowledging the frustration, since drawing attention to it can escalate the customer's tone further.",
      "Ask the customer whether they would like to be transferred to a human before doing anything else, since frustrated customers often prefer one."
    ],
    "optionNotes": [
      "Correct. Acknowledge the frustration and offer to resolve the straightforward issue right away, escalating only if the customer insists on a human.",
      "Escalating every frustrated customer hands off issues well within the agent's capability.",
      "Resolving without acknowledging the frustration ignores the customer's evident state.",
      "Asking whether they want escalation before doing anything defers a resolution the agent could simply provide."
    ],
    "correct": 0,
    "answer": "Frustration is not the same as complexity. This case is straightforward and the agent can fix it now, which is very likely what the customer actually wants — so acknowledge how they feel, then solve it. If they say again that they want a person, honor that immediately. Escalating immediately on frustration uses sentiment as an unreliable proxy for complexity, resolving the issue coldly without acknowledging the customer's frustration makes them feel unheard, and asking them to confirm whether they want escalation forces the customer to do the routing work instead of just fixing their problem."
  },
  {
    "id": 356,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.5",
    "question": "You have described a data transformation to Claude in prose three times, each time more carefully, and gotten three different interpretations of the edge cases. What is the most effective next step?",
    "options": [
      "Give 2-3 concrete input/output examples showing exactly what the transformation should produce, including the edge cases.",
      "Rewrite the description once more in precise, formal language, defining each term so the edge cases cannot be read two ways.",
      "Restructure the description as a numbered list of explicit rules, one per edge case, in the order they should be applied.",
      "Ask Claude to restate its understanding of the requirement before it implements anything."
    ],
    "optionNotes": [
      "Correct. Concrete input/output examples show exactly what the transformation should produce, ending the interpretation drift that prose keeps causing.",
      "More precise prose is still prose, and it has already been tried three times.",
      "A numbered list of rules is another prose form and can still be read differently at the edges.",
      "A restated understanding surfaces the ambiguity but does not resolve what the output should actually be."
    ],
    "correct": 0,
    "answer": "Three attempts at prose have already demonstrated that prose is the problem — natural language leaves room for interpretation exactly where edge cases live, and a fourth, more careful description leaves the same room. Concrete input/output pairs remove the ambiguity by construction: there is nothing to interpret about \"this input produces this output.\" Rewriting the prose more formally or breaking it into a numbered list is still prose, and asking Claude to restate its understanding helps surface a misunderstanding but still requires concrete examples to specify the exact target behavior."
  },
  {
    "id": 357,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.5",
    "question": "You need to add a caching layer in a domain you do not know well, and you suspect there are considerations you have not thought of — invalidation, stampedes, failure modes. Which technique surfaces what you have not anticipated?",
    "options": [
      "Have Claude interview you with clarifying questions about requirements and edge cases before any code is written.",
      "Have Claude implement a working first version of the cache, then review what it produced to uncover gaps in follow-up passes.",
      "Write a detailed specification of the caching layer yourself first, then have Claude implement that design directly.",
      "Ask Claude to summarize established caching strategies and trade-offs, then choose the best fit before writing code."
    ],
    "optionNotes": [
      "Correct. Using the interview pattern to have Claude ask clarifying questions surfaces considerations you suspect you are missing before any code commits to them.",
      "Reviewing a first version afterward finds architectural gaps late, once decisions are already implemented.",
      "A detailed spec written alone in an unfamiliar domain is likely to miss the very edge cases you are unsure about.",
      "A general summary of caching strategies lists options without drawing out which match your specific system constraints."
    ],
    "correct": 0,
    "answer": "The problem is that you do not know what you do not know, and a model that interrogates the requirements will raise the questions your specification would have silently omitted — how should stale entries be invalidated, what happens when the backing store is unavailable, is a thundering herd on cold start acceptable. Implementing a first draft to discover gaps as bugs is a slower, more expensive way to surface the same questions, writing a detailed spec upfront encodes your own blind spots directly into the implementation, and asking for a generic catalog of caching strategies fails to connect those options to your system's actual constraints."
  },
  {
    "id": 358,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.5",
    "question": "You are using Claude Code to build a new pricing-calculation module whose edge cases matter. What does test-driven iteration with Claude look like in practice?",
    "options": [
      "Write a test suite first — expected behavior, edge cases, performance requirements — then iterate by feeding the failures back to Claude.",
      "Have Claude write the implementation first, then ask it to generate a thorough test suite covering the code it built, including edge cases it noticed.",
      "Ask Claude to produce the tests and the implementation together in a single request, so the two are designed consistently from the start.",
      "Run the existing suite and ask Claude to fix whatever fails."
    ],
    "optionNotes": [
      "Correct. Test-driven iteration means writing the suite first — behaviour, edge cases, performance — then iterating by feeding failures back.",
      "Tests written after the implementation tend to ratify whatever it already does.",
      "Producing tests and implementation together lets each be shaped to fit the other rather than to the requirement.",
      "Running only the existing suite tests what is already covered, not the behaviour you are trying to specify."
    ],
    "correct": 0,
    "answer": "Writing the tests first fixes the definition of correct before any code exists to bias it, and the failures then become precise, mechanical feedback — far more useful than prose complaints about what looks wrong. Generating tests after the implementation inverts this, encoding whatever bugs the implementation already has so the tests happily pass on broken behavior. Generating tests and implementation together in one request has the same flaw since the model writes both sides to agree, and running an existing test suite is ordinary bug-fixing rather than test-driven iteration toward a new requirement."
  },
  {
    "id": 359,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.5",
    "question": "You have found four problems in Claude's generated code. Two of them interact — changing the retry logic will change what the error handler must do. The other two are unrelated to everything else. How should you feed these back?",
    "options": [
      "Send the two interacting problems together in one detailed message, and iterate on the two independent ones separately.",
      "Send all four problems in a single detailed message, so Claude sees everything at once and the round trips are kept to a minimum.",
      "Send all four problems separately, one per message, so each fix stays isolated and is easy to review on its own before the next.",
      "Fix the two interacting problems yourself, since they need coordinated changes, and send Claude only the two independent ones."
    ],
    "optionNotes": [
      "Correct. Send the two interacting problems together so their fixes stay consistent, and iterate on the independent two separately.",
      "Batching all four ignores that two are coupled and two are not, mixing concerns in one pass.",
      "Sending all four separately splits the coupled pair, risking an inconsistent intermediate state.",
      "Fixing the interacting pair yourself gives up the assistance on exactly the part that most needs coordination."
    ],
    "correct": 0,
    "answer": "Interacting problems have to be seen together or the model solves each in a way that breaks the other, and you get thrash: fix the retry, the handler regresses, fix the handler, the retry regresses. Independent problems have no such coupling and are cleaner to iterate on one at a time. Sending all four problems in a single message dilutes attention across unrelated concerns, sending all four separately splits the interacting pair and causes the exact regression thrashing you want to avoid, and fixing the interacting pair manually bypasses the iterative prompting pattern being tested."
  },
  {
    "id": 360,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.5",
    "question": "Claude's migration script mishandles null values in one column. You have twice told it to \"handle nulls properly\" and it still gets the edge case wrong. What is most likely to fix it?",
    "options": [
      "Give it a specific test case: the exact input row containing the null, and the exact output you expect for it.",
      "Restate the instruction more emphatically, explaining that correct null handling is critical because the migration runs against production data.",
      "Ask it to add defensive null checks to every column throughout the entire script, so no null can reach the transformation unhandled.",
      "Ask it to explain how the script currently handles nulls, then correct its explanation so its understanding matches what you want."
    ],
    "optionNotes": [
      "Correct. A specific test case — the exact null-containing row and the expected output — states precisely what correct handling means, which repeated instructions did not.",
      "A more emphatic restatement is the same guidance that has already failed twice.",
      "Defensive null checks everywhere is a scattershot change that does not define the right behaviour for this column.",
      "Asking for an explanation surfaces the current handling but still does not specify the correct output."
    ],
    "correct": 0,
    "answer": "\"Properly\" is doing all the work in that instruction and carrying none of the meaning — a null could reasonably become an empty string, a zero, a skipped row, or a hard failure, and the model is picking one of them. A concrete case with the expected output states which. Repeating the instruction more emphatically still leaves \"properly\" undefined, asking for defensive null checks everywhere sprays guards without specifying the desired output, and asking the model to explain its current null handling diagnoses what it did without specifying what it should do instead."
  },
  {
    "id": 361,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.2",
    "question": "Your process_refund MCP tool hits a payment-gateway error partway through a refund. How should the tool signal to the agent that the call failed, rather than returning what looks like a successful result?",
    "options": [
      "By setting the isError flag on the tool result, so the agent can distinguish a failure from a successful response.",
      "By throwing an exception from the tool handler, which the SDK catches and passes to the agent as the result of the call.",
      "By returning an empty result, which the agent interprets as failure.",
      "By returning a result string that begins with \"Error:\" followed by the gateway's message, so the agent can detect the failure from the text."
    ],
    "optionNotes": [
      "Correct. Setting the isError flag on the tool result lets the agent distinguish a failure from a normal result.",
      "A thrown exception is usually caught by the MCP SDK and turned into an error result, but you lose control of the message the agent sees; return isError with a clear, actionable message yourself.",
      "An empty result is ambiguous — it can equally mean a successful query with no matches.",
      "A string starting with \"Error:\" relies on the agent parsing prose rather than a programmatic flag."
    ],
    "correct": 0,
    "answer": "isError is the protocol's own mechanism for exactly this, and it makes failure a structured fact rather than something the agent has to infer. Returning an empty result is dangerous because it conflates a failed query with a successful query that found no matches, causing the agent to retry searches that legitimately returned nothing. Returning a string prefixed with \"Error:\" forces the model to infer failure from prose conventions, and relying on a thrown exception leaves the message the agent sees to whatever the SDK produces, instead of a clear one you wrote."
  },
  {
    "id": 362,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.2",
    "question": "Your search subagent's tool returns an empty list. During last week's outage, the coordinator could not tell whether the backend was unreachable or the query simply had no matches, so it retried both cases identically and reported \"no sources found\" for several well-covered topics. What distinction must the tool make?",
    "options": [
      "An access failure — an error, possibly worth retrying — versus a valid empty result, which is a successful query that happens to have zero matches.",
      "A transient error, which the coordinator should retry, versus a permanent error, which it should report — and treat every empty list as the transient kind.",
      "A query that exceeded a latency threshold versus one that returned quickly, so slow empty responses are flagged as likely outages.",
      "A result served from the search cache versus one freshly fetched from the backend, so stale empty results can be refreshed."
    ],
    "optionNotes": [
      "Correct. The coordinator needs to tell an access failure, possibly worth retrying, from a valid empty result that is simply the answer.",
      "Transient versus permanent is a finer split that still does not separate a failure from an empty match.",
      "Query speed says nothing about whether the search broke or found nothing.",
      "Cached versus fresh is irrelevant to whether the empty response is a failure."
    ],
    "correct": 0,
    "answer": "These two outcomes look identical from outside and demand opposite responses. A valid empty result is a finding — the answer is genuinely \"nothing matches\" — and retrying it burns time to receive the same correct answer again. An access failure is not a finding at all, and treating it as one silently reports \"no results\" for a source that was never actually consulted, which quietly corrupts the final synthesis. Distinguishing transient from permanent errors only matters after you know an error occurred, and query latency or cache status are unrelated to whether the empty response was a failure or a legitimate zero-match result."
  },
  {
    "id": 363,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.2",
    "question": "A customer asks your support agent for a refund on an order delivered 41 days ago, and process_refund rejects it because your return window is 30 days. What should the tool return to the agent?",
    "options": [
      "An error with retryable set to false and a customer-friendly explanation, so the agent can explain the policy instead of retrying.",
      "A generic \"Operation failed\" error with no further detail, so the agent hands the case to a human who can check the policy.",
      "A transient error, so the agent retries the refund later in case the delivery date or the return window is recalculated in the meantime.",
      "A successful result with a refund amount of zero."
    ],
    "optionNotes": [
      "Correct. Return an error with retryable false and a customer-friendly explanation, so the agent can explain the policy rather than retry.",
      "A generic \"Operation failed\" forces a needless escalation and hides the actual, explainable reason.",
      "Marking a fixed policy rejection as transient guarantees futile retries.",
      "A successful result with a zero refund misrepresents a rejection as a completed refund."
    ],
    "correct": 0,
    "answer": "This is a business-rule rejection: the call was well-formed, the system worked correctly, and the answer is no. The agent needs two things to respond well — that retrying is pointless (retryable: false), and a customer-friendly explanation it can relay. Marking the error transient is the worst option since it invites the agent to retry a policy decision that will never change, returning a generic \"Operation failed\" string strips the reason and forces unnecessary escalation, and returning success with a zero refund is silent error suppression that misleads downstream steps."
  },
  {
    "id": 364,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.2",
    "question": "Your web-search subagent's search tool times out partway through researching one subtopic of a report. Which TWO behaviors are correct? (Select TWO.)",
    "options": [
      "The subagent attempts local recovery for the transient failure before involving the coordinator.",
      "If it cannot recover, it propagates the error upward with what it attempted and any partial results it did obtain.",
      "It terminates the entire workflow immediately, since incomplete data makes the final result unreliable.",
      "It returns an empty result to the coordinator so the pipeline continues without interruption.",
      "It collapses the timeout into a generic \"search unavailable\" string so the coordinator's error handling stays uniform."
    ],
    "optionNotes": [
      "Correct. A timeout is often transient and the subagent is closest to it, so local recovery avoids escalating noise.",
      "Correct. When recovery genuinely fails, the coordinator needs what was attempted and any partial results to decide what to do next.",
      "Terminating the workflow makes a single recoverable failure fatal when partial-result strategies exist.",
      "Returning empty as success is silent suppression: failure dressed up as a legitimate finding of nothing.",
      "Collapsing failures into a generic status string strips the failure type, attempted query, and partial results that the coordinator needs to adapt its plan."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Together these two behaviors describe the right division of labor. A timeout is often transient, and the subagent is closest to it, so it should attempt local recovery before escalating noise. When it genuinely cannot recover, the coordinator needs structured context — what was attempted and what partial results were obtained — to decide how to proceed. Terminating the whole workflow lets one recoverable failure destroy an entire run, returning an empty result as success silently suppresses the error, and collapsing the error into a generic status string strips the context the coordinator needs."
  },
  {
    "id": 365,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.2",
    "question": "Every tool in your support agent returns the string \"Operation failed\" on any error. In one week of logs, the agent retried a refund the policy rejected six times, and told another customer their account was locked when the order service had merely timed out. What does that uniformity cost the agent?",
    "options": [
      "It cannot choose a recovery strategy — retrying a timeout, explaining a policy rejection, and escalating a permission problem each require knowing which of them occurred.",
      "It cannot log failures with enough detail for your engineers to reconstruct and debug what went wrong after the fact.",
      "It cannot word the failure for the customer in a reassuring way, so replies after an error read as abrupt and unhelpful.",
      "It cannot tell how long the tool ran before it failed."
    ],
    "optionNotes": [
      "Correct. Uniform errors leave the agent unable to choose a recovery strategy — retry a timeout, explain a rejection, or escalate.",
      "Debug logging is a secondary loss; the primary cost is the agent's inability to recover.",
      "Language of the user-facing report is not what the uniform error primarily costs.",
      "Tool runtime duration is not the information the agent is missing to recover."
    ],
    "correct": 0,
    "answer": "The agent's next action depends entirely on the kind of failure, and a uniform message erases exactly the information that would determine it. A timeout wants a retry. A policy violation wants an explanation to the customer and no retry at all. A permission error wants escalation. Collapse all three into one string and the agent is guessing — which in practice means retrying things that will never succeed and giving up on things that would have worked. Engineer debugging logs, user language localization, and tool execution duration are secondary concerns compared to giving the agent the structured signal it needs to choose the right recovery path."
  },
  {
    "id": 366,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.6",
    "question": "Your CI workflow runs code review inside the same Claude session that generated the patch, and subtle bugs keep slipping through. A colleague suggests keeping the session and strengthening the review prompt or splitting self-review into per-file turns. Which approach best addresses the blind spot?",
    "options": [
      "Delegate the review to an independent Claude instance that starts without the generating session's reasoning context.",
      "Keep the generating session and add an explicit adversarial-reviewer instruction directing Claude to challenge its earlier assumptions.",
      "Keep the generating session and split self-review into separate per-file turns to isolate each modified module.",
      "Compact the generating session right before the review turn so summarized design intent replaces raw generation steps."
    ],
    "optionNotes": [
      "Correct. An independent Claude instance starts without the generator's retained reasoning context and assumptions, making it far more willing to spot defects.",
      "An adversarial-reviewer instruction inside the same session still operates over the biasing generation context already in history.",
      "Splitting self-review into per-file turns narrows the diff per turn, but still keeps the generating session's prior reasoning in context.",
      "Compacting before the review turn preserves a summary of the generator's design rationale rather than providing an unprimed review perspective."
    ],
    "correct": 0,
    "answer": "A Claude instance that just wrote the code carries the assumptions and rationale that produced it, so in-session self-review tends to re-validate those choices rather than overturn them. Running an independent Claude instance removes that generation history and gives the reviewer no stake in earlier decisions. Adding an adversarial-reviewer instruction or splitting self-review into per-file turns still operates inside the same biased session context, and compacting before review retains the generator's summarized rationale."
  },
  {
    "id": 367,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.6",
    "question": "Your CI review job reviews a 20-file pull request in a single pass. Its findings contradict one another: the same error-handling pattern is flagged as a bug in one file and endorsed as correct in another. What is going on, and what fixes it?",
    "options": [
      "Attention is diluted across too many files at once; split into focused per-file passes plus a separate cross-file integration pass.",
      "The model's judgments vary from file to file at the current temperature; lower it so the same pattern is assessed the same way everywhere.",
      "The review prompt lacks a definition of the pattern; define it explicitly and re-run the single pass.",
      "The files genuinely differ in how the pattern is used, so the contradictory findings are each correct in their own context."
    ],
    "optionNotes": [
      "Correct. Contradictory findings across 20 files are the signature of attention dilution; split into per-file passes plus an integration pass.",
      "Lower temperature does not resolve inconsistency caused by too many files competing for attention in one pass.",
      "The contradiction is not primarily a missing pattern definition; it is the single overloaded pass.",
      "The files do not genuinely differ such that both contradictory verdicts are correct; the pass is diluted."
    ],
    "correct": 0,
    "answer": "Contradiction across a single pass is the classic symptom of attention spread too thin — the model never holds the whole diff in focus at once, so it judges the same construct differently depending on where in the sweep it appeared. Splitting into per-file passes restores focus locally, and a separate integration pass handles what genuinely spans files. Lowering the temperature treats an attention-dilution problem as a sampling problem, defining the pattern in the prompt still leaves one overloaded pass in place, and assuming the contradictions are all contextually valid rationalizes away a classic single-pass failure mode."
  },
  {
    "id": 368,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.6",
    "question": "Your CI review job now splits a 25-file pull request into per-file passes plus one integration pass. The per-file passes are working well. What should the integration pass be looking for?",
    "options": [
      "Cross-file interactions including data flow across modules, contract mismatches, and inconsistencies invisible to any single-file pass.",
      "A second check of the per-file findings, re-examining each one against the full diff to filter out false positives before posting.",
      "A deeper second review of whichever files changed the most, since large edits are where per-file passes are most likely to miss bugs.",
      "Consistency of naming, formatting, and style conventions across the full diff, since single-file passes examine files in isolation."
    ],
    "optionNotes": [
      "Correct. The integration pass looks for interactions across files — data flow between modules, contract mismatches, and cross-file inconsistencies.",
      "Re-checking per-file findings for false positives is not the integration pass's job.",
      "A deeper look at the most-changed files is still per-file work, not cross-file analysis.",
      "Style and formatting consistency is a shallow concern compared to the cross-file data-flow issues the integration pass targets."
    ],
    "correct": 0,
    "answer": "The split exists because the two kinds of defect are found in different ways. Per-file passes catch what is wrong within a file; the integration pass exists for everything that is only visible between files — a caller and callee that disagree about a contract, a value that changes meaning as it crosses a module boundary, a null that becomes possible only because of what another file now does. Re-checking per-file findings for false positives is a separate verification step, re-reading the largest files simply repeats per-file work by size, and checking formatting across the diff is not the architectural purpose of the integration pass."
  },
  {
    "id": 369,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.6",
    "question": "Your CI review job posts 30–40 findings on a typical large pull request, and reviewers only have time to look closely at a handful. You want their attention routed toward the findings most likely to be genuine. What architecture supports that?",
    "options": [
      "A verification pass in which the model reports a confidence level alongside each finding, used to prioritize where human attention goes.",
      "Route findings by the severity label the model assigns to each one, so reviewers always look at the critical and high findings first.",
      "Post only the first ten findings in the order the model produced them and discard the rest, so reviewers are not overwhelmed.",
      "Have the model re-read its own findings and silently drop any it no longer believes, so only the survivors reach reviewers."
    ],
    "optionNotes": [
      "Correct. A verification pass where the model reports confidence per finding lets attention be routed toward the findings most likely genuine.",
      "The severity label describes impact, not how likely the finding is to be real.",
      "Presenting the first N and discarding the rest routes by arrival order, not by likelihood of being genuine.",
      "Having the model silently drop findings it doubts removes them without any routing signal or oversight."
    ],
    "correct": 0,
    "answer": "Note the specific use: confidence is being used to *prioritize scarce human attention*, not to autonomously discard findings. That distinction matters, because self-reported confidence is poorly calibrated in absolute terms — it is a bad filter — but it still ranks findings usefully enough to decide what a reviewer should look at first. Routing purely on severity measures impact if true rather than likelihood of being a true positive, keeping only the first N findings discards by arbitrary position, and letting the model silently drop findings it doubts turns a ranking signal into an uncalibrated filter that drops real bugs."
  },
  {
    "id": 370,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.6",
    "question": "Your CI review job uses per-file passes plus an integration pass for large pull requests. A new pull request modifies just 2 files and 40 lines in total. How should your CI pipeline handle this pull request?",
    "options": [
      "Run one unified review pass over the full diff, skipping multi-pass coordination overhead where attention dilution does not occur.",
      "Apply the full per-file plus integration multi-pass workflow to keep review granularity uniform across pull requests in the repository.",
      "Skip the per-file passes and run only the cross-file integration pass, treating interaction across the two files as the primary risk.",
      "Bypass automated Claude review for diffs under 50 lines and rely on human code review alone to save CI compute."
    ],
    "optionNotes": [
      "Correct. Multi-pass review exists to counter attention dilution on large reviews; a 2-file, 40-line diff fits comfortably in one unified pass.",
      "Applying multi-pass review purely for uniformity adds API calls, latency, and coordination overhead where no attention dilution exists.",
      "Running only the integration pass targets cross-file boundaries while skipping single-file logic checks that one unified pass handles easily.",
      "Skipping automated review surrenders cheap, consistent baseline checks on small pull requests that a single pass handles quickly."
    ],
    "correct": 0,
    "answer": "Multi-pass review solves a specific problem: a single pass spread across many files loses depth on each. A 40-line diff across two files creates no attention dilution, so one unified pass checks both local logic and cross-file interactions without extra calls or reconciliation overhead. Running the full multi-pass pipeline for uniformity adds needless cost, running only the integration pass drops local single-file focus, and bypassing automated review altogether gives up fast baseline coverage."
  },
  {
    "id": 371,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.3",
    "question": "Your team uses Claude Code on a codebase where React components use hooks, your API handlers use a specific async/error style, and your database models use a repository pattern. You want Claude to apply the right conventions automatically based on which file it is editing. What mechanism fits?",
    "options": [
      ".claude/rules/ files with YAML frontmatter paths globs, so each rule set loads only when a matching file is edited.",
      "One root CLAUDE.md with a clearly headed section for each area, relying on Claude to recognize which section applies to the file it is editing.",
      "A CLAUDE.md in each area's directory — components/, api/, models/ — containing only that area's conventions, so each loads with its own code.",
      "A skill per code type that the developer invokes before editing files of that type."
    ],
    "optionNotes": [
      "Correct. A rule file per area, each scoped by a paths glob, loads only when a matching file is in play, so the three conventions never compete.",
      "One file with a section per area loads everything every time and leaves the model to infer which section applies.",
      "A file per subdirectory works only if each area is confined to one directory, and it duplicates as the codebase grows.",
      "A per-type skill makes an always-applicable convention depend on the developer invoking it first."
    ],
    "correct": 0,
    "answer": "Path-scoped rules in .claude/rules/ activate on the file being edited — a rule with paths matching your component glob loads for components and stays out of the way otherwise. That is conditional convention loading, and it is exactly the ask. Putting every area into one root CLAUDE.md relies on the model inferring which section applies while loading everything into context, placing a CLAUDE.md in each subdirectory only works when conventions align strictly with the folder tree, and creating a skill per code type forces developers to remember to invoke the skill manually."
  },
  {
    "id": 372,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.3",
    "question": "Your team uses Claude Code to generate tests, and your test files live next to the code they test — Button.test.tsx sits beside Button.tsx — and are therefore scattered across every directory. You want one set of testing conventions to apply to all of them. What is the right approach?",
    "options": [
      "A .claude/rules/ file scoped with a glob like **/*.test.tsx, so the conventions apply to every test file wherever it lives.",
      "A CLAUDE.md in each directory that contains test files, each repeating the testing conventions so they load wherever a test is edited.",
      "A section in the root CLAUDE.md headed \"Testing conventions\" with a note that it applies only when Claude is editing *.test.tsx files.",
      "A pre-commit hook that reformats every test file to the team's conventions after it has been written, whatever Claude produced."
    ],
    "optionNotes": [
      "Correct. A glob like **/*.test.tsx follows the file type wherever it sits, which is what scattered test files require.",
      "Repeating the conventions in every directory containing a test guarantees they drift apart.",
      "A note in the root file still loads the conventions in sessions that never touch a test.",
      "A pre-commit hook reformats after the fact rather than informing how the tests are written."
    ],
    "correct": 0,
    "answer": "A glob like **/*.test.tsx matches by file type regardless of location, which is exactly what you need when the files are spread across the whole tree. Repeating the conventions in a CLAUDE.md inside every directory duplicates maintenance and drifts out of sync, putting test conventions in the root CLAUDE.md loads them into every session even when no tests are touched, and using a pre-commit hook only reformats code after generation rather than guiding how tests are written."
  },
  {
    "id": 373,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.3",
    "question": "Your team needs a convention to apply to every file of one type, such as all *.test.tsx files, wherever it sits in the repository. Why choose a path-specific rule in .claude/rules/ over a subdirectory CLAUDE.md for it?",
    "options": [
      "A subdirectory CLAUDE.md is bound to its directory, while a glob-scoped rule follows the file type across the whole codebase.",
      "Subdirectory CLAUDE.md files load less reliably than rule files, especially in deep trees, so conventions in them are often silently skipped.",
      "Rule files support more configuration options than CLAUDE.md files, such as priorities and per-rule tool permissions for the matched files.",
      "Subdirectory CLAUDE.md files are meant for project context such as build commands, and are not a supported place for coding conventions."
    ],
    "optionNotes": [
      "Correct. A subdirectory file is bound to its directory, whereas a glob follows the file type wherever it appears.",
      "Both mechanisms load reliably; the difference is what they can express.",
      "Configuration surface is not the distinction — scope is.",
      "Subdirectory CLAUDE.md files hold conventions perfectly well; they just cannot follow a file type across the tree."
    ],
    "correct": 0,
    "answer": "The distinction is scope. A CLAUDE.md governs its own directory subtree, so a convention that must reach every test file, config file, or migration wherever it sits cannot be expressed that way without scattering copies. A path glob is defined once and matches by pattern across the entire tree. Subdirectory CLAUDE.md files are not loaded less reliably, rule files are chosen for glob scoping rather than extra settings, and subdirectory CLAUDE.md files can certainly hold coding conventions — they just cannot reach across directories by file pattern."
  },
  {
    "id": 374,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.3",
    "question": "Your team uses Claude Code on a repository that includes infrastructure code. A path-specific rule for your Terraform files is written with paths: [\"terraform/**/*\"], but the conventions never seem to load when the agent edits infrastructure. Your Terraform files actually live in infra/terraform/ and modules/networking/. What is the problem?",
    "options": [
      "The glob does not match the real file locations; the paths pattern has to cover where the files actually are.",
      "Path-specific rules only support application source files, so infrastructure files such as Terraform have to be covered from CLAUDE.md instead.",
      "The rule file must be placed inside the terraform/ directory itself to take effect, since rules apply relative to their own location.",
      "Terraform conventions belong in the root CLAUDE.md rather than a path-scoped rule, because infrastructure changes affect the whole repository."
    ],
    "optionNotes": [
      "Correct. The pattern has to match where the files genuinely live; if the real paths sit elsewhere, the glob matches nothing and the rule never loads.",
      "There is no file-type exclusion — a glob matches Terraform files like any other.",
      "A rule file lives under .claude/rules/ and is scoped by its pattern, not by its own location.",
      "The mechanism is right for the job; the pattern is simply not matching."
    ],
    "correct": 0,
    "answer": "Path-scoped rules load only when the edited file matches the glob, so a pattern anchored at terraform/** simply never fires for a file under infra/terraform/ or modules/networking/. The fix is to make the glob describe the real locations — for instance matching **/*.tf regardless of directory. Path-specific rules are completely file-type agnostic, rule files live in .claude/rules/ rather than inside the target directory, and moving Terraform conventions into root CLAUDE.md abandons conditional loading for a genuinely path-scoped convention."
  },
  {
    "id": 375,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.3",
    "question": "Your team's testing conventions are copied into directory-level CLAUDE.md files in a dozen feature folders, and the copies have started drifting out of sync. What is the main advantage of moving them to a glob-pattern rule?",
    "options": [
      "They apply by file pattern regardless of directory, so a single rule covers files of a given type wherever they are, with no duplication to drift out of sync.",
      "They are loaded into context on every request, so unlike directory-level files they guarantee the model always sees the testing conventions.",
      "They take precedence over CLAUDE.md instructions whenever the two conflict, so the copies' differences stop mattering.",
      "They can include executable steps that reformat test files automatically, enforcing the conventions instead of just describing them."
    ],
    "optionNotes": [
      "Correct. Matching by pattern rather than by location means one rule covers files of a given type wherever they are, including directories added later.",
      "Glob rules load conditionally rather than on every request; that is the point of scoping them.",
      "Scoping controls when a rule loads, not how conflicts between instructions resolve.",
      "Rule files carry instructions, not executable code that reformats anything."
    ],
    "correct": 0,
    "answer": "A glob rule is defined once and matches by pattern, so one rule reaches every file of that type across the tree, and there is a single source to keep current. The alternative — a CLAUDE.md per directory — forces copies that inevitably diverge. Path-scoped rules load conditionally only for matching files rather than on every request, the benefit is cross-directory pattern matching rather than conflict override priority, and rule files guide generation rather than executing code like a hook."
  },
  {
    "id": 376,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.1",
    "question": "Your support agent's loop ends the moment a response contains any text block. Customers report the agent stops mid-task, and the traces show it happens whenever Claude explains what it is about to do before calling the next tool. Which TWO changes correct the loop's control flow? (Select TWO.)",
    "options": [
      "Drive the loop from stop_reason: keep iterating while it is \"tool_use\" and present the final answer when it is \"end_turn\".",
      "Treat a response as complete only when the assistant's text contains an explicit completion phrase such as \"Your issue is resolved\" or \"Is there anything else?\"",
      "Append each tool's result to the conversation history before the next request, so the model reasons from what the tools actually returned.",
      "Cap the loop at five iterations and treat reaching the cap as the signal that the agent has finished its work and the answer can be shown.",
      "Inspect only the last content block of each response, and continue the loop whenever that final block is anything other than text."
    ],
    "optionNotes": [
      "Correct. stop_reason is the designed termination signal — \"tool_use\" means continue, \"end_turn\" means present the answer.",
      "Scanning for a completion phrase parses natural language for control flow, a named anti-pattern.",
      "Correct. Tool results must be appended to history, since that is the only channel through which the model sees them.",
      "An iteration cap is a safety net; making it the primary stop terminates on a count rather than on the work's state.",
      "Inspecting the last block still infers completion from content shape — a response can carry text and tool_use together."
    ],
    "correct": [
      0,
      2
    ],
    "answer": "stop_reason is the designed termination signal, and tool results must be appended to history for the model to act on them — those two together are the agentic loop. Scanning for a completion phrase parses natural language for control flow, a documented anti-pattern. An iteration cap is a safety net, never the primary stopping mechanism. Inspecting only the last block still infers completion from content shape, which is the original bug: a response can carry text and tool_use blocks together. Docs note: a complete loop also handles the other stop_reason values, such as max_tokens (output was cut off), pause_turn (send the response back as-is so Claude continues) and refusal. Source: platform.claude.com/docs/en/build-with-claude/handling-stop-reasons"
  },
  {
    "id": 377,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.1",
    "question": "Your research system currently hard-codes the sequence search → analyze → summarize on every request, regardless of what the user asked. Which TWO statements correctly describe the trade-off against a model-driven loop? (Select TWO.)",
    "options": [
      "A fixed sequence cannot skip steps that are irrelevant to a given request, so it spends tool calls on work the task did not require.",
      "A model-driven loop lets Claude choose the next tool from the results so far, which suits requests whose shape is not knowable in advance.",
      "A fixed sequence is always preferable because deterministic ordering removes the need to inspect stop_reason.",
      "A model-driven loop removes the need to append tool results to the conversation history, since the model keeps track of the calls it has made.",
      "A fixed sequence guarantees more comprehensive reports, because every request receives the full search, analysis, and summary pipeline."
    ],
    "optionNotes": [
      "Correct. A fixed pipeline runs every stage regardless of relevance, spending calls on work the request never needed.",
      "Correct. A model-driven loop picks the next tool from accumulated results, which suits requests whose shape is not knowable up front.",
      "Deterministic ordering does not remove the need for stop_reason; the loop still has to know when the model is finished.",
      "No loop design removes the requirement to append tool results — that is how the model sees them at all.",
      "Running every stage on every request raises cost and latency; it does not make reports more comprehensive."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "The genuine trade-off is adaptability against predictability: a fixed pipeline wastes calls on irrelevant steps, while a model-driven loop selects the next action from accumulated context. A fixed sequence still needs stop_reason to know when the model has finished. No loop design removes the requirement to append tool results — that is how the model sees them at all. And running the full pipeline on every request does not make reports more comprehensive; it raises cost and latency."
  },
  {
    "id": 378,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.2",
    "question": "To save round trips, you gave your search and analysis subagents a direct channel to each other instead of routing everything through the coordinator. Since the change, failures between them cannot be traced and the coordinator cannot explain why some reports are incomplete. Which TWO properties of hub-and-spoke orchestration does this design give up? (Select TWO.)",
    "options": [
      "A single place where inter-agent errors are observed and handled consistently.",
      "Controlled information flow, with the coordinator deciding what each subagent receives.",
      "The ability for subagents to run in parallel rather than sequentially.",
      "The isolation of each subagent's context from the others.",
      "The requirement that allowedTools include \"Task\" before any subagent can be spawned."
    ],
    "optionNotes": [
      "Correct. Routing through the coordinator is what gives one place to observe and handle inter-agent errors.",
      "Correct. The coordinator deciding what each subagent receives is the controlled information flow a side channel bypasses.",
      "Parallelism is unaffected — the coordinator can still emit multiple Task calls in a single response.",
      "Context isolation depends on how subagents are spawned, not on which agents can talk to each other.",
      "The Task-tool requirement is unchanged by adding a direct channel between two subagents."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Routing everything through the coordinator is what buys observability and controlled routing — a direct channel forfeits exactly those. Parallelism is unaffected: the coordinator can still emit multiple Task calls in one response. Context isolation is a property of how subagents are spawned, not of who talks to whom. And the Task-tool requirement is unchanged by adding a side channel. Current Agent SDK note (Dec 2026 docs): allowedTools auto-approves the tools it lists; tools left off it can still be used under the permission mode, so it is not a restriction list. To restrict tools, use disallowedTools or the tools field of an AgentDefinition. The subagent tool is now named Agent (it was Task). The exam guide says the coordinator's allowedTools must include \"Task\", so keep the answer above for the exam. Source: Claude Agent SDK docs, permissions and subagents pages"
  },
  {
    "id": 379,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.2",
    "question": "Your coordinator decomposes every research topic into exactly two subtasks and dispatches them to two subagents. Broad topics come back with visible coverage holes, and the two subagents often cite the same sources. Which TWO changes address the causes? (Select TWO.)",
    "options": [
      "Partition the scope explicitly, assigning each subagent distinct subtopics or source types so their work does not overlap.",
      "Have the coordinator evaluate the synthesis for gaps and re-delegate targeted follow-up queries until coverage is sufficient.",
      "Increase the number of subagents to a fixed eight, so any topic is covered by sheer volume.",
      "Let each subagent decide independently how to split the overall topic, so decomposition adapts to the material.",
      "Instruct the synthesis agent to fill any remaining gaps from its own general knowledge."
    ],
    "optionNotes": [
      "Correct. Assigning distinct subtopics or source types is what stops two agents researching the same ground.",
      "Correct. Evaluating the synthesis for gaps and re-delegating closes coverage holes the first pass left.",
      "A larger fixed fan-out repeats the same unpartitioned overlap at greater cost.",
      "Letting each subagent split the topic on its own leaves nobody owning the partition, so overlap and coverage holes get worse.",
      "Filling gaps from general knowledge manufactures uncited claims in a product whose purpose is cited research."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Overlap is a partitioning failure and coverage holes are a refinement failure, so explicit scope assignment plus an iterative gap-and-re-delegate loop addresses both. A fixed larger fan-out repeats the same unpartitioned overlap at greater cost. Letting each subagent decompose independently leaves nobody owning the partition, so overlap gets worse. Filling gaps from general knowledge manufactures uncited claims in a product whose whole purpose is cited research."
  },
  {
    "id": 380,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.3",
    "question": "Your coordinator invokes the synthesis subagent with the prompt \"Synthesize the research findings,\" and it returns generic prose citing none of the search subagent's results. Which TWO facts explain the failure and its fix? (Select TWO.)",
    "options": [
      "Subagents do not inherit the coordinator's conversation history, so \"the research findings\" refers to material this agent has never seen.",
      "The coordinator must pass the actual findings inside the synthesis subagent's prompt.",
      "The synthesis subagent needs its own web-search tool so it can gather the findings itself.",
      "Subagent prompts are truncated by default, so the findings were dropped before the agent ran.",
      "The coordinator must enable shared subagent memory so search outputs flow automatically into the synthesis subagent."
    ],
    "optionNotes": [
      "Correct. Subagents see only what their prompt contains, so \"the research findings\" names material this agent never received.",
      "Correct. The coordinator has to pass the findings explicitly, because nothing flows automatically.",
      "Giving synthesis its own search tool duplicates the search agent's role instead of repairing the handoff.",
      "There is no default truncation of subagent prompts; the findings were never included.",
      "Subagents run in isolated contexts with no automatic shared-memory channel; the coordinator must pass findings explicitly in the prompt."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Context isolation is the rule: a subagent sees only what its prompt contains, so the coordinator has to include the findings explicitly. Giving synthesis its own search tool duplicates the search agent's role instead of fixing the handoff, and invites the cross-specialization misuse that scoped tool sets exist to prevent. There is no default truncation of subagent prompts, and subagents have no automatic shared-memory channel that passes prior results implicitly."
  },
  {
    "id": 381,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.3",
    "question": "Your agent has completed one expensive analysis of a legacy codebase, and you want three independent hypotheses about a memory leak explored from it without any branch's exploration contaminating the others. Which TWO approaches achieve this? (Select TWO.)",
    "options": [
      "Fork the session from the completed analysis so each branch inherits the baseline and then evolves independently.",
      "Emit three Task calls in a single coordinator response, each carrying the analysis summary in its prompt.",
      "Run the three hypotheses sequentially in one session, asking Claude to forget the previous one before starting the next.",
      "Re-run the full codebase analysis at the start of each of the three explorations.",
      "Give one subagent all three hypotheses and ask it to keep its reasoning about each separate."
    ],
    "optionNotes": [
      "Correct. Forking gives each branch the completed baseline and lets it evolve independently.",
      "Correct. Parallel Task calls carrying the summary achieve the same isolation through explicit context passing.",
      "Context cannot be selectively forgotten on request; asking the model to forget is not a mechanism.",
      "Re-running the analysis three times pays the expensive step repeatedly for no benefit.",
      "One agent holding all three hypotheses is exactly the cross-contamination the requirement rules out."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Forking gives independent branches off a shared baseline, and parallel Task calls with the summary embedded give the same isolation through explicit context passing — both preserve the analysis without re-paying for it. Asking a model to forget is not a mechanism; context cannot be selectively discarded on request. Re-running the analysis three times pays the expensive step repeatedly. One agent holding all three hypotheses is precisely the cross-contamination the requirement rules out. Naming note: Claude Code and the Agent SDK now call the subagent tool Agent (it was Task); the exam guide still says Task."
  },
  {
    "id": 382,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.4",
    "question": "Your policy requires identity verification before any refund. Logs show your support agent occasionally calls process_refund using only the name the customer typed, and two refunds last month went to the wrong account. Which TWO measures give the guarantee the business needs? (Select TWO.)",
    "options": [
      "A programmatic prerequisite that blocks process_refund until get_customer has returned a verified customer ID.",
      "A hook that intercepts the outgoing process_refund call and rejects it when no verified ID is present in session state.",
      "A system prompt line stating that verification is mandatory before any order operation.",
      "Few-shot examples showing the agent calling get_customer first even when the customer volunteers order details.",
      "Lowering temperature so the agent follows the documented sequence more consistently."
    ],
    "optionNotes": [
      "Correct. A prerequisite gate blocks the refund in code until verification has returned an ID.",
      "Correct. Intercepting the outgoing call means the violating refund cannot execute at all.",
      "A system prompt statement retains a non-zero failure rate, which the logs already demonstrate.",
      "Few-shot examples improve the odds without providing the guarantee a financial control needs.",
      "Temperature is a sampling parameter; it has no bearing on policy compliance."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Financial controls need deterministic enforcement, and both a prerequisite gate and a tool-call interception hook enforce in code — the violating call cannot execute. Prompt instructions and few-shot examples improve the odds but retain a non-zero failure rate, which is what the logs already demonstrate. Temperature is a sampling parameter and has no bearing on compliance."
  },
  {
    "id": 383,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.4",
    "question": "Your support agent escalates billing disputes to a human queue whose agents cannot see the conversation transcript. Customers complain that after escalation they have to explain the whole problem again. Which TWO elements must the handoff carry so the customer does not start over? (Select TWO.)",
    "options": [
      "The root cause established so far, with the order numbers and amounts the investigation turned up.",
      "A recommended action, so the human starts from a position rather than from scratch.",
      "The raw JSON of every tool result gathered during the session, so the human can verify each lookup for themselves.",
      "A sentiment score and a short note on how frustrated the customer sounded, so the human can adjust their tone.",
      "Only the customer's name, so the human forms an unbiased view."
    ],
    "optionNotes": [
      "Correct. The root cause plus the identifiers and figures behind it is the case state the human lacks.",
      "Correct. A recommended action means the human starts from a position rather than from scratch.",
      "Raw tool output transfers unprocessed noise and leaves the analysis to be redone.",
      "A sentiment score conveys mood, not the state of the case.",
      "Withholding everything but the name discards the completed investigation and makes the customer repeat themselves."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "A structured handoff transfers case state: what was found, the identifiers and figures behind it, and what the agent proposes. Raw tool output transfers unprocessed noise and leaves the analysis to be redone. A sentiment score conveys mood, not case state. Withholding everything but the name discards completed investigation and forces the customer to repeat themselves — the exact failure the protocol exists to prevent."
  },
  {
    "id": 384,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.5",
    "question": "Your support agent gets order data from three MCP tools that report timestamps as Unix epochs, ISO 8601 strings, and numeric status codes respectively. The agent misreads delivery dates and order statuses, and once told a customer their delivered order was still in transit. Which TWO statements about a PostToolUse hook here are correct? (Select TWO.)",
    "options": [
      "It can normalize each tool's result into one representation before the model ever processes it.",
      "It fixes the inconsistency deterministically, where a prompt instruction to interpret formats carefully would not.",
      "It intercepts the agent's outgoing tool calls, so it can also block calls that violate policy.",
      "It removes the need to append tool results to the conversation history.",
      "It applies only to built-in tools and cannot transform MCP tool results."
    ],
    "optionNotes": [
      "Correct. A result-path hook can normalize every tool's format into one representation before the model reads it.",
      "Correct. Normalizing in code is deterministic, where an instruction to interpret formats carefully is not.",
      "Blocking outgoing calls is the job of a pre-call interception hook; the two hook points are distinct.",
      "Results still have to enter conversation history — normalizing them does not remove that step.",
      "Hooks are not limited to built-in tools; MCP tool results pass through the same path."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "PostToolUse runs on the result path, so it can normalize heterogeneous formats deterministically — code, not persuasion. Blocking outgoing calls is the job of a pre-call interception hook, not PostToolUse; the two hook points are distinct. Results still have to enter conversation history for the model to reason over them. And hooks are not restricted to built-in tools."
  },
  {
    "id": 385,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.5",
    "question": "You are deciding which of your support agent's rules to enforce in Agent SDK hooks and which to leave as system-prompt instructions. Last month's audit found two refunds above the $500 limit and one reply that quoted a customer's date of birth. Which TWO rules belong in a hook? (Select TWO.)",
    "options": [
      "Refunds above $500 must never execute autonomously and must be redirected to human escalation.",
      "Personally identifying fields must be stripped from tool results before the model sees them.",
      "Replies to customers should use a warm, plain-English tone and avoid internal jargon such as order-state codes.",
      "The agent should prefer lookup_order over get_customer whenever the customer supplies an order number.",
      "Escalation summaries should lead with the customer impact and end with the decision the human needs to make."
    ],
    "optionNotes": [
      "Correct. A financial threshold carries consequences a probabilistic instruction cannot underwrite.",
      "Correct. Stripping identifying fields before the model sees them is a guarantee, not a preference.",
      "Tone is stylistic — being followed most of the time is perfectly acceptable.",
      "Tool preference belongs in the tool descriptions, which are the selection mechanism.",
      "Summary structure is presentation guidance and belongs in the system prompt."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Hooks are for rules that must hold every time: a financial threshold and a data-redaction requirement both carry consequences that a probabilistic instruction cannot underwrite. Tone, tool preference, and summary structure are stylistic and selection guidance — they belong in the system prompt or the tool descriptions, where being followed most of the time is acceptable."
  },
  {
    "id": 386,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.6",
    "question": "A team is choosing decomposition strategies for two workflows: a release checklist that always audits the same six aspects, and a production incident whose next step depends on each finding. Which TWO pairings are correct? (Select TWO.)",
    "options": [
      "Prompt chaining for the release checklist, since the steps are known before the work starts.",
      "Dynamic adaptive decomposition for the incident, since intermediate findings determine the next subtask.",
      "Dynamic adaptive decomposition for the release checklist, so it can adjust to each release.",
      "Prompt chaining for the incident, so the investigation follows a repeatable sequence.",
      "A single maximal prompt for both, so nothing is lost between steps."
    ],
    "optionNotes": [
      "Correct. A fixed sequence of focused passes suits work whose aspects are known before it starts.",
      "Correct. Adaptive decomposition suits investigation, where each finding determines the next subtask.",
      "Adaptivity on a fixed checklist pays overhead for flexibility that is never exercised.",
      "Forcing an incident down a script written before the evidence existed is how investigations miss the cause.",
      "A single maximal prompt reproduces the attention dilution that decomposition exists to avoid."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Match the structure to the uncertainty: a fixed sequence suits predictable multi-aspect work, and adaptive decomposition suits investigation where the path emerges from evidence. Applying adaptivity to a fixed checklist pays overhead for flexibility that is never used, and forcing an incident down a script written before the evidence existed is how investigations miss the actual cause. One maximal prompt reproduces the attention dilution that decomposition exists to avoid."
  },
  {
    "id": 387,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.6",
    "question": "An engineer asks your agent to \"add comprehensive tests to this legacy codebase.\" Nobody knows yet where the risk concentrates or what depends on what. Which TWO steps should the decomposition begin with? (Select TWO.)",
    "options": [
      "Map the codebase structure to establish what exists and how it fits together.",
      "Identify the high-impact areas and build a prioritized plan that adapts as dependencies surface.",
      "Work through the source files in directory order until the budget runs out.",
      "Generate the full test suite in a single maximal request.",
      "Restrict the work to files modified in the last month, as a proxy for risk."
    ],
    "optionNotes": [
      "Correct. Mapping the structure establishes what exists before any priority can be assigned.",
      "Correct. Prioritizing by impact, with a plan that adapts as dependencies surface, is the pattern for open-ended work.",
      "Directory order spends effort alphabetically rather than by risk.",
      "One maximal request asks a single pass to do what requires discovery.",
      "Recency is a poor proxy for risk in legacy code, where danger often sits in untouched files."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Open-ended work starts by understanding the terrain and then prioritizing by impact, letting the plan evolve as discoveries land. Directory order spends effort alphabetically rather than by risk. One maximal request asks a single pass to do what requires discovery. And recency is a poor proxy for risk in legacy code, where the dangerous parts are often precisely the ones nobody has touched."
  },
  {
    "id": 388,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 2,
    "task": "1.7",
    "question": "You return to a week-old Claude Code investigation session. In the meantime, teammates have rewritten several of the files it analyzed. Which TWO responses are sound? (Select TWO.)",
    "options": [
      "Start a fresh session seeded with a structured summary of prior conclusions, discarding the stale tool results.",
      "Resume the session when few files changed, explicitly naming the rewritten files so Claude re-reads them.",
      "Resume the session as-is, relying on --resume to re-verify previously inspected files against the current disk state.",
      "Resume the session and run /compact so outdated file reads are replaced with current workspace state.",
      "Discard all prior conclusions and restart exploration from scratch, avoiding any reuse of previous session artifacts."
    ],
    "optionNotes": [
      "Correct. Heavy churn means the conclusions are still valuable while the old tool results are not — keep one and discard the other.",
      "Correct. Light churn means resuming and naming the rewritten files gets targeted re-analysis cheaply.",
      "Nothing re-verifies stale tool results automatically on --resume; old file reads remain in context as if still accurate.",
      "/compact condenses existing conversation history rather than reading modified files from disk, leaving stale assumptions intact.",
      "Restarting from zero discards a valid technique and re-pays for exploration that was mostly still sound."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "The choice turns on how much of the prior context is still true: heavy churn means keeping the conclusions and dropping the stale evidence, while light churn means resuming and naming what changed for targeted re-analysis. Resuming as-is does not automatically re-verify stale tool results, running /compact only summarizes existing history without reloading modified files from disk, and restarting from zero discards mostly valid prior exploration."
  },
  {
    "id": 389,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 2,
    "task": "1.7",
    "question": "A developer keeps three long-running investigations in one repository — a performance issue, a security review, and a migration — and wants to move between them across days. Which TWO practices support this? (Select TWO.)",
    "options": [
      "Give each investigation its own named session and resume the one being continued by name.",
      "Fork a session when a single investigation needs to branch into competing approaches from the same baseline.",
      "Keep all three investigations in one long session so shared codebase context is not re-established.",
      "Paste the previous day's terminal scrollback as the first message of a new session each morning.",
      "Rely on the agent recognizing which investigation is being continued from the first question asked."
    ],
    "optionNotes": [
      "Correct. Naming each investigation is what makes the right one resumable days later.",
      "Correct. Forking handles branching within one line of work, as against separating three.",
      "Merging all three into one session produces exactly the cross-topic conflation that degrades long conversations.",
      "Scrollback is an unstructured substitute for the session's actual state.",
      "Nothing lets an agent infer which of three investigations is meant — that is what naming provides."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Named sessions keep separate lines of work separate and resumable; forking handles branching within one line of work. Merging all three into one session is what produces the cross-topic conflation that degrades long conversations. Scrollback is an unstructured substitute for the session's actual state. And nothing lets an agent infer which of three investigations is meant — that is what naming is for."
  },
  {
    "id": 390,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.1",
    "question": "In your support agent, get_customer and lookup_order both carry one-line descriptions and accept similar identifier formats. Logs show the agent calling get_customer when a customer asks \"Where is order #48213?\", and lookup_order when a customer asks to update their account. Which TWO description changes attack the cause? (Select TWO.)",
    "options": [
      "Add boundary language stating when to use each — lookup_order when an order number is present, get_customer to verify identity before account operations.",
      "Document each tool's expected input formats and give example queries it is meant to handle.",
      "Prefix both descriptions with \"IMPORTANT:\" so the model weights them more heavily.",
      "Shorten both descriptions so there is less text for the model to confuse.",
      "Rely on the tool names alone, since names are the first thing the model reads."
    ],
    "optionNotes": [
      "Correct. Explicit boundaries resolve the overlap that is causing the misrouting.",
      "Correct. Input formats and example queries show each tool's territory concretely.",
      "Emphasis markers add weight without adding anything that discriminates between the two tools.",
      "Shortening removes information from descriptions that already carry too little.",
      "Names help, but the selection signal lives in the description."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Descriptions are the primary selection mechanism, so the fix is to add discriminating information: explicit boundaries between overlapping tools, plus input formats and example queries that show each tool's territory. Emphasis markers add weight without adding discrimination. Shortening removes information from tools that already have too little. Names help, but they are not where the selection signal lives."
  },
  {
    "id": 391,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.1",
    "question": "Your coordinator's system prompt says \"analyze anything the user shares,\" and since that line was added, the agent routes web-search results to analyze_document, a tool built for uploaded files. Both tools' descriptions are detailed and accurate. Which TWO fixes are appropriate? (Select TWO.)",
    "options": [
      "Review the system prompt for keyword-sensitive wording that overrides well-written tool descriptions.",
      "Rename the web-facing tool to something specific, such as extract_web_results, with a web-only description.",
      "Delete analyze_document, since the two tools evidently overlap.",
      "Add a routing layer that keyword-matches the user's input and pre-selects the tool before the model sees it.",
      "Move both tools behind a single analyze_anything tool that decides internally which backend to use."
    ],
    "optionNotes": [
      "Correct. Keyword-sensitive prompt wording can override even well-written descriptions.",
      "Correct. A specific name signals territory in a way a generic one cannot.",
      "Deleting a tool removes a capability rather than the ambiguity between two.",
      "A keyword router bypasses the model's language understanding and is over-engineered for a wording problem.",
      "One generic tool recreates the overloaded surface that purpose-specific tools exist to avoid."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "When descriptions are already good, the remaining causes are prompt wording that creates unintended associations and names that fail to signal territory — so audit the prompt and rename for specificity. Deleting a tool removes a capability rather than the ambiguity. A keyword router bypasses the model's language understanding and is over-engineered for a wording problem. Consolidating into one generic tool recreates exactly the overloaded surface that purpose-specific tools exist to avoid."
  },
  {
    "id": 392,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.2",
    "question": "A customer asks your support agent for a refund after the return window has closed, and process_refund reports the rejection with the generic string \"Operation failed.\" The agent retries the call four times, then apologizes without explaining anything. Which TWO fields in the error response would let the agent behave correctly? (Select TWO.)",
    "options": [
      "An errorCategory of \"business\", distinguishing a policy refusal from a transient outage.",
      "A customer-facing explanation of the returns policy that the agent can relay.",
      "A retriable flag set to true, so the agent's retries are at least well-formed.",
      "A stack trace from the returns service, giving the agent maximum detail.",
      "An empty result marked as success, so the conversation stays positive."
    ],
    "optionNotes": [
      "Correct. Categorizing the failure as a business rule is what stops the futile retry loop.",
      "Correct. A customer-facing explanation gives the agent something true to say instead of a bare apology.",
      "Marking a deterministic policy refusal retryable guarantees the wasted attempts continue.",
      "A stack trace exposes internals the agent cannot use and must not repeat.",
      "Reporting failure as success turns a refusal into misinformation."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Categorizing the failure as a business rule stops the futile retry loop, and a human-readable explanation gives the agent something true to tell the customer. Marking a deterministic policy refusal as retryable guarantees the wasted attempts continue. A stack trace exposes internals the agent cannot act on and must not repeat. Reporting failure as success is silent suppression — it converts a refusal into misinformation."
  },
  {
    "id": 393,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.3",
    "question": "Every subagent in your research system receives the same 18-tool catalog. In traces, the synthesis agent runs its own web searches and the search agent tries to parse documents. Which TWO changes address this? (Select TWO.)",
    "options": [
      "Scope each subagent's tool list down to the small subset its specific role actually requires.",
      "Give synthesis a narrow verify_fact tool for frequent checks while routing complex lookups back through the coordinator.",
      "Reorder the 18-tool catalog per subagent so each agent's role-specific tools appear at the top of the list.",
      "Introduce a meta-router tool that subagents invoke first to determine which of the 18 tools fits the step.",
      "Keep the shared 18-tool catalog and add explicit role-ownership instructions in each subagent's system prompt to guide selection."
    ],
    "optionNotes": [
      "Correct. A handful of role-relevant tools is where selection reliability lives.",
      "Correct. A narrow cross-role tool serves a genuine high-frequency need without opening the whole catalog.",
      "Reordering the list does not reduce the decision complexity causing tool misuse.",
      "A meta-router tool adds an extra selection step on top of the oversized catalog instead of reducing it.",
      "System-prompt role instructions cannot reliably prevent out-of-role calls when irrelevant tools remain available in the schema."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Large inventories degrade selection and out-of-role tools invite misuse, so the architectural fix is role-scoped tool sets plus a deliberately narrow cross-role tool where a genuine high-frequency need exists. Reordering does not reduce decision complexity, a meta-router adds selection complexity on top of selection complexity, and relying on system-prompt role instructions fights an inventory problem that tool configuration should remove."
  },
  {
    "id": 394,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 6,
    "task": "2.3",
    "question": "Your extraction pipeline has several extraction tools, one per document type, plus an enrichment step that must only run after metadata extraction. While configuring it, which TWO statements about tool_choice are accurate? (Select TWO.)",
    "options": [
      "\"any\" requires the model to call some tool but leaves the choice of which to the model.",
      "Forcing a named tool guarantees that specific tool runs, which suits ordering a prerequisite extraction before enrichment steps.",
      "\"auto\" guarantees a tool call and differs from \"any\" only in how ties are broken.",
      "Forcing a named tool prevents the model from calling any other tool for the remainder of the conversation.",
      "Omitting tool_choice guarantees structured output, since tool use is the default."
    ],
    "optionNotes": [
      "Correct. \"any\" compels a tool call while leaving the choice of which tool to the model.",
      "Correct. A forced named tool is how a prerequisite extraction is sequenced ahead of enrichment.",
      "\"auto\" permits a conversational reply instead of a tool call, so it guarantees nothing.",
      "A forced selection applies to that request, not to the rest of the conversation.",
      "The default behaves like \"auto\", which is exactly how unstructured text slips through."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "\"any\" compels a call while preserving the model's choice, and a forced named tool pins the first call, which is how a prerequisite step is sequenced ahead of enrichment. \"auto\" permits the model to answer with conversational text instead of calling anything — it guarantees nothing. A forced selection applies to that request, not to the rest of the conversation. And the default behaves like \"auto\", so omitting it is exactly how unstructured text slips through. Current API note (Dec 2026 docs): forced tool_choice (\"any\" or a named tool) returns a 400 error on Claude Opus 5.5, Sonnet 5.5, Fable 5.1/5.2 and Mythos 5.1/5.2, and fails with manual extended thinking. On those models use tool_choice \"auto\" with strict: true tools, or output_config.format when the whole response must be fixed JSON. For the exam, keep the answer above: it follows the exam guide. Source: platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"
  },
  {
    "id": 395,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.4",
    "question": "A team shares a Jira MCP server that needs a token, while one developer runs a personal, unstable server of their own. Which TWO configuration choices are correct? (Select TWO.)",
    "options": [
      "Put the shared server in project-scoped .mcp.json, referencing the token through environment variable expansion so no secret is committed.",
      "Put the personal server in user-scoped ~/.claude.json, where it affects nobody else.",
      "Put both in .mcp.json, with the token pasted in so teammates need no local setup.",
      "Put both in ~/.claude.json and document the shared one in the team wiki.",
      "Put the shared server in CLAUDE.md and the personal one in .claude/commands/."
    ],
    "optionNotes": [
      "Correct. Project scope distributes team tooling through version control, and variable expansion keeps the token out of the repo.",
      "Correct. User scope is where an experimental server belongs, affecting nobody else.",
      "Committing a live token exposes a secret to everyone with repository access.",
      "Putting shared infrastructure in personal config makes it a manual chore that drifts.",
      "Neither CLAUDE.md nor the commands directory configures MCP servers."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Scoping follows audience: project-scoped configuration distributes team tooling through version control with ${VAR} expansion keeping credentials out of the repository, and user-scoped configuration keeps experimental servers private. Committing a live token exposes a secret to everyone with repository access. Putting shared infrastructure in personal config turns it into a manual wiki chore that drifts. And neither CLAUDE.md nor the commands directory configures MCP servers."
  },
  {
    "id": 396,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.4",
    "question": "Your document-analysis subagent spends many calls discovering what material exists — listing document collections, probing for schemas — before any analysis begins. Which TWO MCP-side changes reduce this overhead? (Select TWO.)",
    "options": [
      "Expose the content catalogs — collection hierarchies, schema listings — as MCP resources the agent can consult directly.",
      "Expand the MCP tools' descriptions to state what each returns, so the agent stops probing to find out.",
      "Hard-code the current inventory of collections and schemas into every agent's system prompt, so no discovery calls are needed at all.",
      "Remove the discovery tools from the subagent, so it works only with whatever documents the coordinator hands it.",
      "Raise the per-session tool-call budget, so the discovery calls no longer eat into the calls available for analysis."
    ],
    "optionNotes": [
      "Correct. Resources expose available content directly, turning discovery into a lookup.",
      "Correct. Descriptions that state what a tool returns remove the probing done just to find out.",
      "A hard-coded inventory goes stale the moment the underlying data changes.",
      "Removing discovery trades wasted calls for blindness.",
      "Raising the budget pays for the inefficiency instead of eliminating it."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Resources exist to give agents visibility into available content without exploratory calls, and richer tool descriptions remove the probing done just to learn what a tool returns. Hard-coding an inventory into the prompt goes stale the moment the data changes. Removing discovery trades wasted calls for blindness. Raising the budget pays for the inefficiency instead of removing it."
  },
  {
    "id": 397,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.5",
    "question": "An engineer asks your agent to (a) list every file whose name matches **/*.integration.ts and (b) find every call site of a function named reconcileLedger. Which TWO tool selections are correct? (Select TWO.)",
    "options": [
      "Glob for the integration test files, since matching file paths against a pattern is Glob's job.",
      "Grep for reconcileLedger, since searching file contents for an identifier is Grep's job.",
      "Grep with a filename pattern to find the integration test files.",
      "Glob for reconcileLedger across file contents.",
      "Bash running find piped through cat for both, to keep the approach uniform."
    ],
    "optionNotes": [
      "Correct. Glob matches file paths against patterns, which is what a naming convention search needs.",
      "Correct. Grep searches file contents, which is what finding call sites of an identifier needs.",
      "This puts Grep in Glob's territory — filename patterns are not a content search.",
      "This puts Glob in Grep's territory — Glob does not read file contents.",
      "Shelling out abandons both purpose-built tools for a pipeline that floods context with file contents."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "The division is clean: Glob matches paths, Grep searches contents. The two swapped options put each tool in the other's territory. Shelling out to find and cat abandons both purpose-built tools for a pipeline that floods context with file contents nobody asked for."
  },
  {
    "id": 398,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.5",
    "question": "An Edit call fails because its anchor text appears in seven places in a generated file, and separately an engineer needs to understand how the billing module works without exhausting context. Which TWO approaches are correct? (Select TWO.)",
    "options": [
      "For the failed edit, Read the full file and Write back the modified contents.",
      "For the billing module, Grep to find entry points and then Read selectively along the traced imports.",
      "For the failed edit, retry the same Edit until the match resolves.",
      "For the failed edit, delete six of the seven occurrences so the anchor becomes unique.",
      "For the billing module, Read every file in the directory upfront so nothing is missed."
    ],
    "optionNotes": [
      "Correct. Read plus Write is the documented fallback when Edit cannot find unique anchor text.",
      "Correct. Grep to find entry points, then Read to follow imports, spends context on the files that matter.",
      "Retrying a deterministic failure changes nothing — a sevenfold match will not resolve itself.",
      "Deleting occurrences to satisfy the tool corrupts the file being edited.",
      "Reading everything upfront is precisely the context exhaustion the incremental pattern avoids."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Read + Write is the documented fallback when Edit cannot find unique anchor text, and incremental Grep-then-Read is how codebase understanding is built without spending the whole context budget. Retrying a deterministic failure changes nothing — a sevenfold match will not resolve itself. Mutilating the file to satisfy the tool corrupts the code. And reading everything upfront is precisely the exhaustion the incremental pattern avoids. Docs note: when Edit's anchor isn't unique, the first fix in practice is a longer old_string with enough surrounding context to be unique (or replace_all if every copy should change). Read then Write is the exam guide's fallback, so pick it when it is offered."
  },
  {
    "id": 399,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "A new teammate's sessions ignore the team's coding standards, which live in the original developer's ~/.claude/CLAUDE.md. Which TWO steps resolve this? (Select TWO.)",
    "options": [
      "Move the standards into the project-level CLAUDE.md so every clone receives them through version control.",
      "Run /memory in a session to confirm which memory files actually loaded.",
      "Email the file to the teammate so they can place it in their own home directory.",
      "Have the teammate reinstall Claude Code to refresh its configuration.",
      "Paste the standards at the top of each session until they are learned permanently."
    ],
    "optionNotes": [
      "Correct. Project-level configuration is the only scope that travels to teammates through version control.",
      "Correct. The memory command is the diagnostic that shows which files a session actually loaded.",
      "Emailing the file distributes configuration by hand and drifts on the next change.",
      "Reinstalling addresses the software, not where the instructions live.",
      "Nothing is learned between sessions, and manual pasting invites the omission it is meant to prevent."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "User-level configuration never travels through version control, so team standards belong at project level — and /memory is the diagnostic that shows which memory files a session picked up. Emailing the file distributes configuration by hand and drifts on the next change. Reinstalling addresses software, not file location. And nothing is learned between sessions; manual pasting invites the omission it is meant to prevent."
  },
  {
    "id": 400,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "Your monorepo's root CLAUDE.md has grown to 1,800 lines spanning testing, API conventions, deployment, and styling, and every Claude Code session loads all of it. Which TWO reorganizations are appropriate? (Select TWO.)",
    "options": [
      "Split the root file into topic-specific files under .claude/rules/, such as testing.md and api-conventions.md.",
      "Use @import in each package's CLAUDE.md to pull in only the standards relevant to that package.",
      "Move the conventions into each developer's user-level ~/.claude/CLAUDE.md so team members can customize what loads locally.",
      "Convert the standards into an on-demand slash command that developers run manually before working on a task.",
      "Prepend directory-routing guidance to the root CLAUDE.md so Claude skips irrelevant sections while keeping one central file."
    ],
    "optionNotes": [
      "Correct. Topic files under the rules directory are the modular alternative to a monolith.",
      "Correct. Selective @import statements load only the standards each package's maintainers need.",
      "Pushing standards to user-level ~/.claude/CLAUDE.md unshares team configuration and guarantees divergence.",
      "Turning always-relevant standards into an opt-in command makes them easy to forget.",
      "Keeping all 1,800 lines in root CLAUDE.md with routing hints still loads the full file into every session and filters inconsistently."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "A monolith is broken up either by topic files under .claude/rules/ or by selective @import in each package, both of which keep instructions modular. Pushing standards to user-level configuration unshares team conventions and guarantees divergence, converting them into an opt-in slash command makes them forgettable, and adding routing hints to the root file still loads all 1,800 lines into context. Precision: rules files without paths: frontmatter still load at session start, so splitting alone does not reduce what loads. Add paths: globs to topic files that only matter for some directories. Source: code.claude.com/docs/en/memory"
  },
  {
    "id": 401,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.2",
    "question": "A team is writing a skill that scaffolds components and produces a great deal of exploratory output on the way. Which TWO frontmatter settings address their stated needs — that it must never run shell commands, and that its exploration must not crowd the main conversation? (Select TWO.)",
    "options": [
      "allowed-tools, permitting only the file operations the skill needs and excluding Bash.",
      "context: fork, so the skill runs in an isolated subagent context and returns only its result.",
      "argument-hint, so the skill prompts for the component name when invoked bare.",
      "disable-model-invocation, so only a human can trigger the skill.",
      "paths, so the skill activates only for files matching a glob."
    ],
    "optionNotes": [
      "Correct. Restricting the tool set is enforcement, which is what \"must never run shell commands\" requires.",
      "Correct. Forking isolates the skill's context so its exploration never reaches the main conversation.",
      "Argument hints govern parameter prompting, which is a different need entirely.",
      "Disabling model invocation controls who triggers the skill, not what it can do or where output lands.",
      "Path scoping conditions when a skill activates and addresses neither requirement."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "allowed-tools is the enforcement mechanism for what a skill may invoke, and context: fork is what keeps verbose exploration out of the main session. argument-hint governs parameter prompting, which is a different need. disable-model-invocation controls who triggers the skill, not what it can do or where its output lands. paths conditions activation on file patterns and does neither. Current Claude Code note (Dec 2026 docs): a skill's allowed-tools field pre-approves the listed tools so they run without a permission prompt. It does not block other tools, which stay available under your normal permission settings. To remove a tool while the skill runs, use the disallowed-tools field (or a permissions deny rule). The exam guide describes allowed-tools as restricting tool access, so keep the answer above for the exam. Source: code.claude.com/docs/en/skills"
  },
  {
    "id": 402,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.3",
    "question": "Test-file conventions need to apply to every *.test.tsx in a codebase, wherever it sits, and the team does not want to maintain a rule file per feature folder. Which TWO statements about path-specific rules apply? (Select TWO.)",
    "options": [
      "A single .claude/rules/ file with paths: [\"**/*.test.tsx\"] covers all matching files regardless of directory.",
      "The rule loads only when Claude works with a matching file, so it costs no context on unrelated work.",
      "Subdirectory CLAUDE.md files are the better fit, since conventions should live beside the code.",
      "A rule without a paths field loads only when explicitly invoked.",
      "Path-scoped rules are evaluated on every tool call, not just on file reads."
    ],
    "optionNotes": [
      "Correct. One glob-scoped rule covers matching files wherever they sit in the tree.",
      "Correct. Conditional loading is what keeps the rule out of context on unrelated work.",
      "Per-directory files are the maintenance burden being avoided, and they miss folders nobody remembered.",
      "A rule with no path field loads unconditionally rather than on invocation.",
      "Path rules trigger when a matching file is reached, not on every tool call."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Glob-scoped rules are exactly right for conventions that span directories, and their conditional loading is what keeps irrelevant context out of unrelated sessions. Per-directory CLAUDE.md files are the maintenance burden the team wants to avoid, and they miss files in folders nobody remembered. A rule with no paths field loads unconditionally, not on invocation. And path rules trigger when Claude reaches a matching file, not on every tool use."
  },
  {
    "id": 403,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.3",
    "question": "A team keeps Terraform conventions in the root CLAUDE.md, where they load into every session including pure frontend work. Which TWO outcomes follow from moving them into a path-scoped rule? (Select TWO.)",
    "options": [
      "Sessions that never touch infrastructure files stop paying context for infrastructure conventions.",
      "The conventions still apply automatically when someone does edit a matching file, with no manual step.",
      "The conventions become opt-in, so a developer must remember to load them.",
      "The rule overrides any conflicting instruction in the project CLAUDE.md by default.",
      "Path scoping also restricts which tools Claude may use on those files."
    ],
    "optionNotes": [
      "Correct. Sessions that never touch matching files stop carrying rules irrelevant to them.",
      "Correct. Automatic application is preserved — scoping changes when a rule loads, not whether it applies.",
      "Opt-in loading describes a skill; path-scoped rules still apply without being invoked.",
      "Scoping governs loading, not conflict resolution between instructions.",
      "Path scoping has no bearing on tool permissions, which are configured separately."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "The point of path scoping is conditional loading without losing automatic application: irrelevant sessions stay lean, and matching work still gets the rules. It does not make anything opt-in — that would be a skill. Scoping controls when a rule loads, not how conflicts resolve. And it has no bearing on tool permissions, which are configured separately."
  },
  {
    "id": 404,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.4",
    "question": "Two tasks land on your team's board: a null-check fix in one function with a clear stack trace, and a migration to a new state-management library touching 40+ files with several viable approaches. Which TWO assignments are correct? (Select TWO.)",
    "options": [
      "Direct execution for the null check, which is well-scoped and unambiguous.",
      "Plan mode for the migration, whose scale and competing approaches warrant design before any file changes.",
      "Plan mode for the null check, since planning never hurts.",
      "Direct execution for the migration, since the changes are mechanical once started.",
      "Plan mode for both, then discard whichever plan proves unnecessary."
    ],
    "optionNotes": [
      "Correct. A well-scoped fix with a clear stack trace has nothing to design.",
      "Correct. Scale plus competing approaches is exactly what planning before changes is for.",
      "Planning a one-line fix taxes it with ceremony it cannot repay.",
      "Executing a 40-file migration unplanned invites the rework plan mode exists to prevent.",
      "Planning both and discarding one is the same tax with an extra step."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "The rule is proportionality: direct execution for simple well-understood changes, plan mode where scale, architectural implications, or multiple valid approaches make design-before-commitment valuable. Taxing a one-line fix with planning ceremony wastes effort, and executing a 40-file migration unplanned invites the rework plan mode exists to prevent. Planning both and discarding one is the same tax with extra steps."
  },
  {
    "id": 405,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.4",
    "question": "Your team's large refactor has an exploration phase that generates thousands of lines of discovery output, followed by planning and implementation. You want the main Claude Code conversation to stay focused on coordination. Which TWO approaches fit? (Select TWO.)",
    "options": [
      "Delegate the verbose discovery to the Explore subagent, which returns a summary rather than the transcript.",
      "Use plan mode for the design decisions, then switch to direct execution once the approach is settled.",
      "Switch to a model with a larger context window and keep the discovery output in the main conversation for reference.",
      "Run the entire refactor in plan mode, including the mechanical file edits, so every change is reviewed before it happens.",
      "Skip the exploration phase and start editing right away, planning as problems appear during implementation."
    ],
    "optionNotes": [
      "Correct. Delegating discovery returns a summary instead of the full transcript to the main session.",
      "Correct. Planning the design and then executing directly matches each phase to the mode it needs.",
      "A larger window postpones the same degradation at higher cost.",
      "Keeping mechanical edits in plan mode adds ceremony to work that no longer needs it.",
      "Skipping exploration on a large refactor is what produces mid-flight dependency surprises."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Subagent delegation keeps verbose exploration out of the main window, and plan-then-execute matches each phase to the mode it needs. A bigger window postpones the same degradation at higher cost. Keeping mechanical edits in plan mode adds ceremony to work that no longer needs it. And skipping exploration on a large refactor is what produces the mid-flight discovery of unaccounted dependencies."
  },
  {
    "id": 406,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.5",
    "question": "A developer's prose description of a data transformation is interpreted differently on each attempt, producing inconsistent output shapes. Which TWO techniques most reliably communicate the requirement? (Select TWO.)",
    "options": [
      "Supply two or three concrete input/output pairs demonstrating the transformation.",
      "Write a test suite covering the expected behaviour and edge cases first, then iterate by sharing the failures.",
      "Restate the prose description at greater length, covering more contingencies.",
      "Lower the temperature so the wording is interpreted more literally.",
      "Ask the model to describe its understanding, then approve it and proceed."
    ],
    "optionNotes": [
      "Correct. Concrete input/output pairs replace an ambiguous description with something checkable.",
      "Correct. Tests written first turn each iteration into a measurable pass or fail.",
      "Longer prose compounds the ambiguity rather than resolving it.",
      "Temperature affects sampling, not the interpretation of an underspecified requirement.",
      "An approved paraphrase leaves the specification in prose, where the inconsistency began."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Concrete examples and test-driven iteration both replace ambiguous prose with something checkable — an expected output the model can match against. Longer prose compounds the ambiguity rather than resolving it. Temperature affects sampling, not interpretation of an underspecified requirement. And an approved paraphrase still leaves the specification in prose, where the inconsistency originated."
  },
  {
    "id": 407,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.5",
    "question": "While refining a feature with Claude Code, your review turns up two problems caused by one root issue, plus a separate, unrelated formatting inconsistency. Which TWO practices reflect sound iterative refinement here? (Select TWO.)",
    "options": [
      "Report the two related problems together in one message, since fixing them in isolation would leave the system inconsistent.",
      "Raise the unrelated formatting issue separately, since it does not interact with the others.",
      "Report all three at once regardless, since batching is always more efficient.",
      "Report them strictly one at a time, since a single change per iteration is always clearer.",
      "Ask the model to find and fix everything itself without naming any of the three."
    ],
    "optionNotes": [
      "Correct. Coupled fixes go together so the intermediate state is never inconsistent.",
      "Correct. An independent issue is handled separately, keeping each change attributable.",
      "Batching everything ignores the distinction between coupled and independent problems.",
      "Strict one-at-a-time forces coupled fixes into an incoherent middle state.",
      "Naming nothing forfeits the specific feedback that makes iteration work."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "The distinction is interaction: issues that interact are fixed together so the intermediate state is never inconsistent, while independent issues are handled separately to keep each change attributable. Batching everything ignores that distinction, and strict one-at-a-time forces coupled fixes into an incoherent middle state. Naming nothing forfeits the specific feedback that makes iteration work."
  },
  {
    "id": 408,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.1",
    "question": "Your CI review prompt says \"be conservative and report only high-confidence findings,\" yet developers still dismiss most of its comments as false positives. Which TWO changes actually improve precision? (Select TWO.)",
    "options": [
      "Define categorically which issue types to report — bugs, security — and which to skip, such as minor style.",
      "Replace the vague accuracy instruction with an operational one, for example flagging a comment only when its claimed behaviour contradicts the code.",
      "Strengthen the wording to \"be extremely conservative — report a finding only when you are certain\" for emphasis.",
      "Report every finding but sort them by the model's self-reported confidence, so developers read the strongest ones first.",
      "Reduce the number of files reviewed per run, so the reviewer has less to get wrong in each pull request."
    ],
    "optionNotes": [
      "Correct. Naming which categories to report and which to skip gives the model a rule it can apply.",
      "Correct. An operational definition replaces a judgement call with a test the model can run.",
      "Intensifying vague language adds emphasis but no operational content.",
      "Sorting by self-reported confidence reorders noise instead of reducing it.",
      "Reviewing fewer files applies the same faulty judgement to a smaller surface."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Precision comes from criteria the model can apply, not from adjectives: explicit include/exclude categories and operational definitions both give a decision rule. Intensifying vague language adds no operational content. Sorting by self-reported confidence reorders noise rather than reducing it, and that confidence is poorly calibrated anyway. Reviewing fewer files applies the same faulty judgement to a smaller surface."
  },
  {
    "id": 409,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.1",
    "question": "One finding category in your CI review job runs at a 70% false-positive rate, and developers have begun dismissing the reviewer's accurate security findings too. Which TWO responses are appropriate? (Select TWO.)",
    "options": [
      "Temporarily disable the offending category to protect trust in the categories that work.",
      "Rewrite that category's criteria with concrete examples of what does and does not qualify, then re-enable it.",
      "Post more findings in that category for a while, so developers see enough real issues to recognize that the category is valuable.",
      "Ask developers to tolerate the noise for now and keep reading every finding while the category's prompt is tuned.",
      "Rename the category and change how its findings are labelled, so developers read them with fresh eyes."
    ],
    "optionNotes": [
      "Correct. Withdrawing the offending category protects trust in the ones that work.",
      "Correct. Concrete examples of what does and does not qualify are what make the criteria applicable.",
      "Shipping more of the noise accelerates the trust collapse already underway.",
      "Asking developers to absorb the cost puts the burden on the wrong party.",
      "Renaming the category relabels the same false positives."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "High false-positive categories are contagious — they teach developers to dismiss everything — so the move is to withdraw the offender while fixing its criteria offline, then restore it. Shipping more of the noise accelerates the trust collapse. Asking humans to absorb a cost that configuration should eliminate pushes the problem onto the wrong party. Renaming relabels the same false positives."
  },
  {
    "id": 410,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.2",
    "question": "A reviewer keeps flagging an intentional idiom the team has agreed on, and detailed prose instructions have not stopped it. Which TWO few-shot practices address this? (Select TWO.)",
    "options": [
      "Provide contrasting examples of the accepted idiom alongside genuinely defective code that resembles it.",
      "Show the reasoning for why each example is or is not reportable, so the judgement generalizes to unseen cases.",
      "Include twenty or more examples so every variant of the idiom is covered explicitly.",
      "Add a rule that any code carrying an explanatory comment is acceptable.",
      "Exclude from review any file containing the idiom."
    ],
    "optionNotes": [
      "Correct. Contrasted pairs show the boundary between the accepted idiom and a genuine defect.",
      "Correct. Showing the reasoning is what lets the judgement generalize to cases not in the examples.",
      "Twenty examples bloat context and dilute the signal of the ones that matter.",
      "A comment-based rule is defeated by any bug that happens to carry a comment.",
      "Excluding those files exempts exactly the code most in need of review."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Few-shot works best when examples are targeted at the genuine ambiguity and show the reasoning, which is what lets the model generalize rather than pattern-match a fixed list. Twenty examples bloat context and dilute the signal of the ones that matter. A comment-based rule is trivially defeated by any commented bug. Excluding those files exempts exactly the code most in need of review."
  },
  {
    "id": 411,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.2",
    "question": "Your extraction pipeline returns null for required fields whenever a document departs from the most common layout — citations inline rather than in a bibliography, methodology embedded in the introduction rather than in its own section. Which TWO few-shot strategies help? (Select TWO.)",
    "options": [
      "Include examples drawn from the varied structures, showing correct extraction from each layout.",
      "Show how an informally expressed value should be normalized into the schema's expected form.",
      "Add an instruction never to return null, so the model always supplies a value.",
      "Restrict the pipeline to documents matching the common layout.",
      "Increase temperature so the model considers less obvious document structures."
    ],
    "optionNotes": [
      "Correct. Examples drawn from the real layouts teach where the information sits when structure shifts.",
      "Correct. Showing normalization handles values expressed informally in the source.",
      "Forbidding null does not create information — it invites fabrication to satisfy the schema.",
      "Narrowing the input set abandons the documents the pipeline exists to process.",
      "Temperature does not improve structural comprehension of a document."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Few-shot examples covering the real variety of layouts, plus demonstrations of normalizing informal values, teach the model where the information lives when the structure shifts. Forbidding null does not create information — it invites fabrication to satisfy the schema. Narrowing the input set abandons the documents the pipeline exists to process. Temperature does not improve structural comprehension."
  },
  {
    "id": 412,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "Your pipeline asks Claude to \"respond with JSON\" in a plain-text reply, and downstream parsing breaks on markdown fences and trailing commentary. Which TWO changes give schema-compliant output by construction? (Select TWO.)",
    "options": [
      "Define the extraction as a tool whose input schema is the JSON schema, and read the result from the tool_use block.",
      "Set tool_choice to \"any\", so the model must call an extraction tool rather than reply with prose.",
      "Post-process every reply with regular expressions that strip markdown fences and trailing text, and repair broken JSON syntax.",
      "Strengthen the instruction to \"respond ONLY with valid JSON, no exceptions\" and repeat it at the end of the prompt.",
      "Switch the requested output format to XML, which models produce more carefully and parsers tolerate more easily."
    ],
    "optionNotes": [
      "Correct. A tool whose input schema is the JSON schema makes compliance structural rather than requested.",
      "Correct. Compelling a tool call closes the remaining path where the model replies in prose.",
      "Regex repair patches symptoms of a fundamentally text-shaped channel.",
      "A stronger instruction improves the odds without changing the channel.",
      "XML relocates the same free-text problem to a different syntax."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Tool use with a JSON schema makes the output structurally guaranteed rather than merely requested, and tool_choice: \"any\" closes the remaining path where the model answers conversationally. Regex repair patches symptoms of a fundamentally text-shaped channel. A stronger instruction improves the odds without changing the channel. XML relocates the same free-text problem to different syntax. Current API note (Dec 2026 docs): forced tool_choice (\"any\" or a named tool) returns a 400 error on Claude Opus 5.5, Sonnet 5.5, Fable 5.1/5.2 and Mythos 5.1/5.2, and fails with manual extended thinking. On those models use tool_choice \"auto\" with strict: true tools, or output_config.format when the whole response must be fixed JSON. For the exam, keep the answer above: it follows the exam guide. Source: platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools Precision point: a tool schema removes JSON syntax errors and prose, but only strict: true (or output_config.format) guarantees the values match the schema, and neither catches semantic errors such as totals that don't add up. Source: platform.claude.com/docs/en/build-with-claude/structured-outputs"
  },
  {
    "id": 413,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "Your invoice schema marks vendor_tax_id and category as required, with category an enum of four values. The model fabricates tax IDs on invoices that lack one, and forces unusual line items into the nearest enum value. Which TWO schema changes address these? (Select TWO.)",
    "options": [
      "Make vendor_tax_id optional or nullable, so absence has a legitimate representation.",
      "Add an \"other\" enum value with a companion detail string for cases outside the four categories.",
      "Add a prompt instruction never to invent a tax ID.",
      "Validate tax IDs against a checksum and discard the ones that fail.",
      "Lower the temperature so invented values are more conservative."
    ],
    "optionNotes": [
      "Correct. A nullable field gives absence a legitimate representation, removing the pressure to invent.",
      "Correct. An extensible category plus a detail string handles cases the enum never anticipated.",
      "An instruction pitted against a structural requirement to produce a value loses.",
      "Checksum validation catches malformed fabrications, not plausible ones.",
      "Lower temperature makes invented values look more conventional, not less invented."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Both failures come from a schema that leaves no honest answer, so both fixes are schema-level: nullable fields let the model report absence, and an extensible \"other\" plus detail handles categories the enum did not anticipate. An instruction pitted against a structural requirement to produce a value loses. Checksum validation catches only malformed fabrications, not plausible ones. Lower temperature makes invented values look more conventional, not less invented."
  },
  {
    "id": 414,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.4",
    "question": "An extraction fails Pydantic validation on two fields, and your pipeline resubmits the identical request and receives the identical invalid output. Which TWO statements describe what the retry should carry, and when it should be skipped? (Select TWO.)",
    "options": [
      "The original document, the failed extraction, and the specific validation errors, so the model can self-correct against what went wrong.",
      "Skip the retry entirely when the required information is simply absent from the source, since no retry can produce it.",
      "Only the specific validation errors, without the document or the failed extraction, so each retry stays small and cheap.",
      "A fixed five retries before routing to a human, regardless of the error type.",
      "A different but similar sample document alongside the original, giving the model a fresh example to work from."
    ],
    "optionNotes": [
      "Correct. The source, the failed output and the specific errors are what self-correction needs to work from.",
      "Correct. Information absent from the document cannot be produced by any number of retries.",
      "Errors without the document remove what the correction must reference.",
      "A fixed retry count burns attempts on cases no retry can fix.",
      "Substituting a different document abandons the extraction rather than repairing it."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Retry-with-error-feedback works because the model sees the source, its own failed output, and the precise errors — and the boundary matters: format and structural errors are recoverable, missing information is not. Sending errors without the document removes what the correction must reference. A fixed retry count ignores that distinction and burns attempts on unrecoverable cases. Substituting a different document abandons the extraction rather than repairing it."
  },
  {
    "id": 415,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.4",
    "question": "Since you moved your pipeline to tool use, every extraction is syntactically valid, yet finance keeps finding invoices whose line items do not sum to the stated total. Which TWO measures detect this class of error? (Select TWO.)",
    "options": [
      "Extract calculated_total alongside stated_total and flag any discrepancy between them.",
      "Add a conflict_detected boolean the model sets when the source document contradicts itself.",
      "Tighten the JSON schema further, since stricter schemas eliminate this class of error.",
      "Re-run each extraction until the figures happen to reconcile.",
      "Make every numeric field an unconstrained string so nothing can fail validation."
    ],
    "optionNotes": [
      "Correct. Extracting a computed total alongside the stated one makes the discrepancy machine-visible.",
      "Correct. An explicit flag surfaces source documents that contradict themselves.",
      "No amount of schema strictness detects arithmetic that fails to reconcile.",
      "Re-running until the figures align selects for coincidence rather than correctness.",
      "Unconstrained strings destroy the structure downstream systems depend on."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Tool use guarantees shape, not truth, so semantic errors need a semantic validation layer — self-check fields such as a computed total beside the stated one, and an explicit flag for internally inconsistent sources, make discrepancies machine-visible. No amount of schema strictness detects arithmetic that does not reconcile. Re-running until the numbers align selects for coincidence rather than correctness. Unconstrained strings destroy the structure downstream systems depend on."
  },
  {
    "id": 416,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.5",
    "question": "Your CI integration makes real-time Claude calls for several workloads, and the team wants to move some of them to the Message Batches API for the cost savings. Which TWO statements should guide that decision? (Select TWO.)",
    "options": [
      "Overnight test generation and weekly audit reports suit batch processing, being latency-tolerant and non-blocking.",
      "Pre-merge checks that developers wait on should stay synchronous, since batches have no latency guarantee.",
      "Batches are guaranteed to complete within one hour of submission, so any workload that can wait an hour can safely move.",
      "A batch request can carry out multi-turn tool calling on its own, so agentic review steps can move to batches unchanged.",
      "Batch results cannot be matched back to the requests that produced them, so only workloads with a single request can move."
    ],
    "optionNotes": [
      "Correct. Scheduled, non-blocking work is the profile the batch discount is designed for.",
      "Correct. Anything a developer waits on cannot absorb a window with no latency guarantee.",
      "There is no one-hour guarantee; the processing window extends to 24 hours.",
      "Tools cannot be executed mid-request within a batch.",
      "Correlating responses to requests is exactly what the custom identifier field provides."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "The decision rule runs in both directions: latency-tolerant scheduled work fits the batch profile, and anything a developer is blocked on cannot absorb a window with no SLA. There is no one-hour guarantee — the window extends to 24 hours. Tools cannot be executed mid-request in a batch. And custom_id exists precisely to pair responses with their requests."
  },
  {
    "id": 417,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.6",
    "question": "You notice that when the CI session which generated a change also reviews it, the review is conspicuously gentle. Adding \"now critically review your own work\" to that session does not help. Which TWO statements explain this and fix it? (Select TWO.)",
    "options": [
      "The session retains the reasoning that produced the code, which biases it against questioning its own decisions.",
      "Running the review in an independent instance, without the generator's context, is what actually closes the gap.",
      "The model is being agreeable toward its own work, so a firmer, harsher review instruction is what resolves the bias.",
      "Reviews should run on a larger model tier than generation, since reviewing code is the more capability-limited task.",
      "Generation and review should be separated by a delay within the same session, so the generation context has time to fade."
    ],
    "optionNotes": [
      "Correct. The generating session carries the reasoning that produced the code, which biases it against questioning it.",
      "Correct. Only an instance without that context evaluates the code on its own terms.",
      "Instructing the same session to be harsher leaves the biasing context in place.",
      "The same model reviews well when independent, so capability is not the constraint.",
      "Session context does not decay with elapsed time."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "This is a context effect, not a personality or capability one: the generating session carries the rationale that produced the code, so only an instance without that context evaluates it on its own terms. Instructing the same session to be harsher leaves the biasing context in place, which is why the added instruction changed nothing. The same model reviews well when independent, so tier is not the constraint. And session context does not decay with elapsed time."
  },
  {
    "id": 418,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.6",
    "question": "Your CI review job reviews a 25-file pull request in a single pass. Its depth is uneven across files, and it misses a bug pattern in one file that it flags correctly in another. Which TWO elements of a multi-pass architecture address this? (Select TWO.)",
    "options": [
      "A per-file pass that gives each file focused local analysis, avoiding attention dilution across the diff.",
      "A separate cross-file integration pass that examines data flow and consistency between files.",
      "A single pass with the instruction to be equally thorough on every file.",
      "Reviewing only the files with the largest diffs, where problems concentrate.",
      "Running the same single-pass review three times and merging the findings."
    ],
    "optionNotes": [
      "Correct. A per-file pass gives each file undivided attention instead of a share of it.",
      "Correct. An integration pass sees the cross-file relationships no single-file view can.",
      "Instructing one pass to be uniformly thorough does not create the attention the architecture provides.",
      "Filtering by diff size uses a poor proxy for where problems actually are.",
      "Repeating the same diluted pass repeats its blind spots."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Splitting the work gives each file undivided attention and then adds an integration pass for the relationships no single-file view can see — that is what fixes both the uneven depth and the missed cross-file inconsistency. Instructing one pass to be uniformly thorough does not create the attention the architecture provides. Filtering by diff size uses a poor proxy for risk. Repeating the same diluted pass repeats its blind spots."
  },
  {
    "id": 419,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.1",
    "question": "In long sessions where a customer raises several issues, your support agent begins misquoting refund amounts and order numbers. You also notice that every lookup_order call dumps 40+ fields into context. Which TWO changes address both problems? (Select TWO.)",
    "options": [
      "Extract transactional facts — amounts, dates, order numbers, and statuses — into a persistent case-facts block outside summarized history.",
      "Trim each lookup_order tool result to only the fields needed for the current issue before adding it to context.",
      "Summarize conversation history more aggressively so more context capacity remains available for raw order lookups and figures.",
      "Switch to a larger-context model so full 40-field order payloads can remain in raw history without truncation.",
      "Instruct the agent to restate key order numbers and refund amounts in each turn's reply so those figures stay recent."
    ],
    "optionNotes": [
      "Correct. A persistent case-facts block keeps precise values out of reach of lossy summarization.",
      "Correct. Trimming verbose tool results at the source stops field bloat before it accumulates.",
      "More aggressive summarization intensifies the exact failure — exact numbers dissolving into vague prose.",
      "A larger context window postpones capacity limits without removing noisy 40-field payloads or preventing numerical degradation across turns.",
      "Restating values in each reply bloats output and can repeat an error once a figure is misquoted."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "The pair addresses both causes: precise values are protected from lossy summarization by living in a dedicated case-facts block, and tool bloat is stopped at source by trimming verbose output before it accumulates. More aggressive summarization intensifies numerical drift, switching to a larger context window still leaves 40-field payloads polluting attention, and restating values in each reply wastes tokens and preserves any misquoted figure."
  },
  {
    "id": 420,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.1",
    "question": "For a broad topic, your coordinator passes the synthesis agent one long aggregated input of findings from all subagents. The reports reliably reflect findings from the beginning and end of that input but omit material from the middle. Which TWO mitigations are appropriate? (Select TWO.)",
    "options": [
      "Place a summary of the key findings at the start of the aggregated input.",
      "Organize the detailed results under explicit section headers rather than as one continuous block.",
      "Shuffle the order of the findings on each run so no subagent's results are always in the middle.",
      "Submit the full input twice in the same request, so the middle appears near an edge on the second pass.",
      "Instruct the model to pay equal attention to every part of the input."
    ],
    "optionNotes": [
      "Correct. Leading with a findings summary puts the essentials where they are reliably read.",
      "Correct. Explicit headers give the model navigable structure instead of an undifferentiated block.",
      "Shuffling the order spreads the loss around without reducing it.",
      "Duplicating the input doubles cost and still leaves a middle.",
      "An instruction cannot override a processing characteristic of long inputs."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Position effects are mitigated structurally: leading with a findings summary puts the essentials where they are reliably read, and explicit headers give the model navigable structure instead of an undifferentiated block. Randomizing order spreads the loss without reducing it. Duplicating the input doubles cost and still buries a middle. And an instruction cannot override a processing characteristic of long inputs."
  },
  {
    "id": 421,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.3",
    "question": "You are defining how your web-search subagent reports back when its searches fail or return nothing. Which TWO behaviours are correct? (Select TWO.)",
    "options": [
      "Recover locally from transient failures such as timeouts, propagating only what it cannot resolve, together with what it attempted and any partial results.",
      "Distinguish an access failure from a valid empty result, since the two demand different coordinator decisions.",
      "Terminate the whole research workflow on any single search failure, so the coordinator never builds a report on incomplete evidence.",
      "Return empty results marked as success when a search fails, so the pipeline keeps moving and the coordinator is not interrupted.",
      "Report every problem with one uniform \"search unavailable\" status, so the coordinator's handling stays simple and consistent."
    ],
    "optionNotes": [
      "Correct. Local recovery for transient failures avoids escalating noise the subagent could handle, and it still reports what it attempted and any partial results for what it could not fix.",
      "Correct. An access failure and a valid empty result call for different coordinator decisions: retry or try another source, versus record that nothing was found.",
      "Terminating the workflow makes one failure fatal when partial-result strategies exist.",
      "Empty results marked successful convert a failure into a false finding of nothing.",
      "A uniform status hides precisely the context recovery decisions depend on."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Resilient propagation is layered and honest: handle locally what is locally fixable, escalate the rest with enough context to act on, and never conflate a broken search with a search that legitimately found nothing. Terminating the workflow makes one failure fatal when partial-result strategies exist. Marking failure as success is silent suppression. A uniform status hides precisely the context recovery decisions depend on."
  },
  {
    "id": 422,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.3",
    "question": "During a run, one of the sources your document-analysis subagent needed was unreachable, so the coordinator received only partial results. The final report presents its conclusions with no indication of the gap. Which TWO practices correct this? (Select TWO.)",
    "options": [
      "Have the subagent return structured error context naming the failure type, what was attempted, and what alternatives exist.",
      "Annotate the synthesis with coverage notes marking which conclusions are well-supported and which topics have gaps from unavailable sources.",
      "Have the synthesis agent fill the gap from its own general knowledge so the report reads completely.",
      "Suppress any conclusion touched by a partial source, so only fully-supported findings appear.",
      "Report the whole run as failed and withhold the report, since conclusions drawn from an incomplete evidence base cannot be trusted."
    ],
    "optionNotes": [
      "Correct. Structured error context is what turns a failure into something the coordinator can act on.",
      "Correct. Coverage annotations carry the gap through to the reader, who can then weigh the conclusions.",
      "Filling gaps from general knowledge manufactures unsourced claims in a cited product.",
      "Suppressing every partially-supported conclusion discards genuine findings.",
      "Failing the whole run throws away work that was largely successful."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Structured error context lets the coordinator decide intelligently, and coverage annotations carry that honesty through to the reader, who can then weigh the conclusions. Filling gaps from general knowledge manufactures unsourced claims in a cited product. Suppressing every partially-supported conclusion discards genuine findings. Failing the entire run throws away work that was largely successful."
  },
  {
    "id": 423,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 2,
    "task": "5.4",
    "question": "Several hours into a Claude Code session exploring an unfamiliar codebase, you notice Claude has started answering with \"typical patterns\" for this kind of app rather than the specific classes it discovered earlier. Which TWO practices counteract this? (Select TWO.)",
    "options": [
      "Maintain a scratchpad file of key findings as they are discovered, and have the agent consult it for later questions.",
      "Delegate verbose investigations to subagents that return summaries, keeping the main session for coordination.",
      "Switch to a model with a larger context window and keep accumulating, so the earlier discoveries never fall out of context.",
      "Repeat the important questions twice in the same message, so the model gives them more weight than the generic material.",
      "Ask the agent to be more specific in its answers and to name the classes it found, rather than describing typical patterns."
    ],
    "optionNotes": [
      "Correct. A scratchpad persists precise findings outside the conversation that is degrading.",
      "Correct. Delegating verbose investigation keeps exploration out of the main window entirely.",
      "A larger window postpones the same degradation at higher cost.",
      "Repeating a question adds text to an already saturated context.",
      "Asking for specificity does not remove the noise causing the vagueness."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Both practices manage what occupies context: a scratchpad persists precise findings outside the degrading conversation, and subagent delegation keeps verbose exploration out of the main window entirely. A larger window postpones the same degradation at higher cost. Repeating questions and asking for specificity add text to an already saturated context without removing any of the noise causing the problem."
  },
  {
    "id": 424,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.5",
    "question": "Your extraction system reports 97% aggregate accuracy, and leadership wants to drop human review of high-confidence results. Which TWO steps must come first? (Select TWO.)",
    "options": [
      "Segment the accuracy by document type and field, to confirm the average is not masking a failing segment.",
      "Stand up stratified random sampling of high-confidence extractions to keep measuring the error rate once humans step back.",
      "Accept the 97% aggregate as sufficient evidence on its own, since it was measured against a labeled validation set.",
      "Keep human review only for the extractions the model itself flags as uncertain, and accept everything else automatically.",
      "Stop measuring after review is reduced, since the sampling cost no longer earns its keep."
    ],
    "optionNotes": [
      "Correct. Segmentation is what proves the average is not concealing a failing document type or field.",
      "Correct. Stratified sampling keeps measuring the population humans have stopped seeing.",
      "The aggregate is exactly the number that hides segment-level failures.",
      "Self-flagged uncertainty misses the errors the model is confidently wrong about.",
      "Stopping measurement removes the instrumentation precisely as risk increases."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Automation becomes defensible when segmentation proves no document type or field is failing behind the average, and when ongoing stratified sampling keeps measuring the population humans no longer see. The aggregate is exactly the number that hides segment failures. Reviewing only self-flagged cases misses the errors the model is confidently wrong about. And stopping measurement removes the instrumentation precisely as risk increases."
  },
  {
    "id": 425,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.1",
    "question": "Your CI job runs Claude Code on a build runner to review pull requests. A senior developer wrote the team's review criteria into ~/.claude/CLAUDE.md on their laptop, and reviews they run locally apply those criteria — but the CI reviews ignore them entirely. What is the right fix?",
    "options": [
      "Copy the developer's ~/.claude/CLAUDE.md into the runner image's home directory as a build step, so the runner loads it too.",
      "Move the review criteria into the repository's project-level CLAUDE.md so every checkout, including the CI runner, loads them.",
      "Run the CI job with --resume pointing at the developer's latest local review session, so it inherits the criteria they applied.",
      "Add a project slash command that tells Claude to fetch the developer's personal CLAUDE.md before it starts reviewing."
    ],
    "optionNotes": [
      "Baking one developer's home-directory file into the runner image works by accident and drifts whenever they edit it locally.",
      "Correct. Project-level CLAUDE.md travels with the repository via version control, so every checkout — including the CI runner — loads the same criteria.",
      "Resuming a personal local session imports stale, unrelated context into an automated CI run.",
      "Fetching a personal file still ties shared team standards to one developer's machine instead of version control."
    ],
    "correct": 1,
    "answer": "User-level instructions in ~/.claude/CLAUDE.md apply only to that user on that machine and are not shared through version control, so the CI runner never sees them. Team review criteria belong in the project-level CLAUDE.md, which travels with the repository to every checkout — the runner included. Baking one person's home-directory file into the runner image works by accident and drifts the moment they edit it locally. Resuming a personal session imports stale, unrelated context into an automated run. A command that fetches a personal file still ties shared standards to one developer's machine."
  },
  {
    "id": 426,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.1",
    "question": "Your monorepo's CI review job runs Claude Code against both the payments/ and web/ packages. The single root CLAUDE.md has grown to 1,500 lines mixing PCI rules, frontend accessibility rules, and general style, and reviews of web/ changes now raise false positives citing PCI requirements. How should you restructure the configuration?",
    "options": [
      "Add explicit package-scope headers inside the root CLAUDE.md so Claude filters out payments/ rules whenever reviewing changes under web/.",
      "Move the package-specific standards into each developer's user-level ~/.claude/CLAUDE.md so reviewers load only the rules they maintain.",
      "Split the standards into focused files and have each package's CLAUDE.md @import only the files relevant to that package.",
      "Keep the single root CLAUDE.md and pass --json-schema to CI runs so review outputs conform to a fixed schema."
    ],
    "optionNotes": [
      "Adding scope headers inside the root CLAUDE.md leaves all 1,500 lines in context competing for attention.",
      "User-level files are local to each machine and are never loaded by the CI runner.",
      "Correct. Using @import in each package's CLAUDE.md keeps configuration modular so each package loads only the rules that apply to it.",
      "--json-schema constrains output structure; it does not stop irrelevant PCI rules from entering context."
    ],
    "correct": 2,
    "answer": "The @import syntax keeps CLAUDE.md modular: each package's CLAUDE.md pulls in only the standards that apply to it, so web/ reviews never load PCI rules in the first place. Adding scope headers inside the monolithic root CLAUDE.md leaves all 1,500 lines in context competing for attention and is applied inconsistently. User-level files are not shared or seen by the CI runner, and --json-schema shapes output format without controlling which standards load."
  },
  {
    "id": 427,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.1",
    "question": "A teammate tries to reproduce a puzzling result from your CI review job by running the same prompt in an interactive Claude Code session, but gets noticeably different findings. Before changing any configuration, what should they do to check whether the two runs are even working from the same instructions?",
    "options": [
      "Run /memory in the local session to see exactly which memory files are loaded, and compare with CI.",
      "Re-run the CI job with --verbose and compare the length of its log against the local session's transcript.",
      "Delete their local ~/.claude directory first, so the local session starts from the same clean state as a runner.",
      "Ask Claude in the local session to describe the review standards it remembers applying in earlier runs."
    ],
    "optionNotes": [
      "Correct. The /memory command lists the exact memory files loaded in the session, making it easy to spot hierarchy or import differences.",
      "Comparing log lengths says nothing about which configuration or CLAUDE.md files were actually loaded.",
      "Deleting ~/.claude destroys the local configuration before you can see whether it caused the discrepancy.",
      "Claude cannot introspect its own file-loading history reliably across sessions; /memory is the deterministic check."
    ],
    "correct": 0,
    "answer": "The /memory command shows which memory files — user, project, and directory-level CLAUDE.md, plus imports — are loaded in the session, which is the direct way to diagnose inconsistent behavior across environments. Log length says nothing about which instructions were loaded. Wiping the local configuration destroys the evidence before you have looked at it. Claude does not carry memory between sessions, so asking what it remembers produces a plausible guess rather than the loaded configuration."
  },
  {
    "id": 428,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.2",
    "question": "Before pushing, each developer on your team runs a 'pre-review' prompt that mimics the CI review so they can fix issues early. Everyone keeps their own copy of the prompt, the copies have drifted, and local results no longer match CI. How should you make one shared version available to the whole team?",
    "options": [
      "Have each developer save the prompt as a command in ~/.claude/commands/, and agree to keep the copies in sync.",
      "Paste the pre-review prompt into CLAUDE.md, so it is loaded into every developer's session automatically.",
      "Store the prompt as a CI artifact, and have developers download the latest copy before each local run.",
      "Create a project-scoped slash command in .claude/commands/ and commit it, so everyone runs one version."
    ],
    "optionNotes": [
      "Commands in ~/.claude/commands/ are personal and unversioned, which is the exact drift problem the team already has.",
      "CLAUDE.md loads on every turn of every session, making it the wrong place for an on-demand workflow prompt.",
      "Manually downloading a CI artifact before each local run is fragile and will be skipped.",
      "Correct. Project-scoped slash commands in .claude/commands/ are version-controlled and shared across the entire team."
    ],
    "correct": 3,
    "answer": "Project-scoped commands in .claude/commands/ are shared through version control, so every developer gets the same command and changes to it are reviewed like any other code. Commands in ~/.claude/commands/ are personal — that is the drift you already have. CLAUDE.md is loaded into every session regardless of task, so it is the wrong home for an on-demand workflow. Downloading a CI artifact before each run is a manual step that will be skipped. Current Claude Code note (Dec 2026 docs): custom commands have been merged into skills. Files in .claude/commands/ keep working, but new commands are usually written as skills (.claude/skills/<name>/SKILL.md for the project, ~/.claude/skills/<name>/SKILL.md for personal use), which can also be typed as /name. The exam guide still uses .claude/commands/, so keep the answer above for the exam. Source: code.claude.com/docs/en/skills"
  },
  {
    "id": 429,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.2",
    "question": "Your team has a project skill that reproduces the CI review locally by analyzing the whole repository. It works, but it dumps thousands of lines of intermediate analysis into the developer's conversation, and the rest of the session gets sluggish and unfocused. What change to the skill fixes this while keeping its result available?",
    "options": [
      "Configure allowed-tools in the skill's frontmatter to read-only tools so the skill cannot write verbose output into the main session.",
      "Set the context field to fork in SKILL.md frontmatter so the skill runs in an isolated sub-agent and returns results.",
      "Add an argument-hint field in SKILL.md frontmatter requiring developers to pass a single file path so analysis output stays compact.",
      "Move the skill's instructions into the project CLAUDE.md so standards load at startup instead of emitting verbose analysis during sessions."
    ],
    "optionNotes": [
      "Restricting allowed-tools to read-only still dumps all of the read analysis output into the main conversation.",
      "Correct. Adding context: fork runs the skill in an isolated sub-agent context so only the distilled result returns to the main session.",
      "Requiring a single file via argument-hint changes what the whole-repo skill does rather than isolating its verbose output.",
      "Moving the skill into CLAUDE.md loads its instructions every session and still runs the analysis in the main conversation."
    ],
    "correct": 1,
    "answer": "context: fork runs the skill in an isolated sub-agent context, so its verbose intermediate output stays out of the main conversation and only the result comes back. Restricting allowed-tools limits what the skill can do but not how much it writes into the conversation. An argument-hint prompts for a parameter; narrowing to one file changes what the skill is for. Moving the instructions into CLAUDE.md loads them into every session and still produces the same output in the main context. Current Claude Code note (Dec 2026 docs): a skill's allowed-tools field pre-approves the listed tools so they run without a permission prompt. It does not block other tools, which stay available under your normal permission settings. To remove a tool while the skill runs, use the disallowed-tools field (or a permissions deny rule). The exam guide describes allowed-tools as restricting tool access, so keep the answer above for the exam. Source: code.claude.com/docs/en/skills"
  },
  {
    "id": 430,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.2",
    "question": "Your team's 'generate-tests' skill, used locally to draft tests before CI runs, is supposed to only read source files and write new test files. During one run it executed a shell command that deleted a shared fixtures directory. How do you guarantee the skill cannot do this again?",
    "options": [
      "Add a line to the skill's instructions stating that it must never delete files or run destructive shell commands.",
      "Add context: fork to the skill's frontmatter, so anything it does stays contained inside its own sub-agent.",
      "Configure allowed-tools in the skill's frontmatter to permit only the read and write tools it actually needs.",
      "Add an argument-hint asking developers to confirm the target directory each time before the skill is allowed to run."
    ],
    "optionNotes": [
      "Prose instructions in SKILL.md are probabilistic guidance, not a hard guarantee against running shell commands.",
      "context: fork isolates the conversation context, not the filesystem — a forked sub-agent can still run Bash and delete files.",
      "Correct. Setting allowed-tools in SKILL.md frontmatter enforces a hard tool restriction so the skill cannot invoke Bash.",
      "An argument-hint prompts for parameters on bare invocation; it does not restrict which tools the skill can call."
    ],
    "correct": 2,
    "answer": "allowed-tools in the SKILL.md frontmatter restricts which tools the skill can use while it runs, so a skill limited to reading and writing files simply cannot call Bash. An instruction not to delete things is guidance, not a guarantee. context: fork isolates the conversation context, not the file system — a forked sub-agent can still delete files. An argument-hint asks for a parameter; it does not remove any capability. Current Claude Code note (Dec 2026 docs): a skill's allowed-tools field pre-approves the listed tools so they run without a permission prompt. It does not block other tools, which stay available under your normal permission settings. To remove a tool while the skill runs, use the disallowed-tools field (or a permissions deny rule). The exam guide describes allowed-tools as restricting tool access, so keep the answer above for the exam. Source: code.claude.com/docs/en/skills"
  },
  {
    "id": 431,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.3",
    "question": "Your CI review should apply the team's testing conventions whenever a change touches test files. Test files live all over the repository — *.test.ts next to source files, plus several __tests__ folders. How should you configure Claude Code so these conventions load for test files and stay out of context otherwise?",
    "options": [
      "Create a .claude/rules/ file whose YAML frontmatter paths list globs such as \"**/*.test.ts\" and \"**/__tests__/**\".",
      "Place a CLAUDE.md containing the conventions in every directory that currently holds test files, so each one picks them up.",
      "Add the conventions to the root CLAUDE.md under a clear heading stating that they apply only when tests are changed.",
      "Put the conventions in a skill, and ask reviewers to invoke it whenever they notice that a change touches test files."
    ],
    "optionNotes": [
      "Correct. A .claude/rules/ file with YAML frontmatter paths globs loads the conventions automatically whenever matching test files are touched, wherever they live.",
      "Duplicating CLAUDE.md into every test directory is unmaintainable and fails for co-located *.test.ts files.",
      "Putting test rules in the root CLAUDE.md loads them into every session even when no test files are involved.",
      "Relying on reviewers to manually invoke a skill fails in automated CI runs and whenever someone forgets."
    ],
    "correct": 0,
    "answer": "Path-scoped rules in .claude/rules/ use glob patterns in their paths frontmatter, so they load only when matching files are being worked on — regardless of which directory those files are in. Per-directory CLAUDE.md files have to be duplicated everywhere and miss any new test folder. The root CLAUDE.md loads for every change, test or not. A skill depends on someone remembering to invoke it, which a CI review cannot rely on."
  },
  {
    "id": 432,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.4",
    "question": "You are about to change how your CI review output is parsed, and first need Claude Code to find every place across about 60 workflow files and helper scripts that reads the review output. In a previous attempt the raw search results filled the context window before any changes were made. How should you run the discovery phase?",
    "options": [
      "Paste all 60 files into a single prompt, so Claude can see every reader of the review output at the same time.",
      "Skip discovery, and let Claude fix each parsing failure as the CI runs start reporting them after the change.",
      "Run /compact after every few files during the search, so the raw search results never pile up in context.",
      "Delegate the search to the Explore subagent so verbose discovery stays isolated and only a summary returns."
    ],
    "optionNotes": [
      "Pasting all 60 files into one prompt causes the exact same context exhaustion immediately.",
      "Skipping discovery turns a planned refactoring into broken CI runs discovered piecemeal.",
      "Running /compact repeatedly mid-search discards the exact file locations and details the refactoring needs.",
      "Correct. Delegating to the Explore subagent isolates verbose search output in a separate context and returns a concise summary."
    ],
    "correct": 3,
    "answer": "The Explore subagent isolates verbose discovery output in its own context and returns a summary, preserving the main conversation for the actual change. Pasting all the files in is the same context exhaustion with extra steps. Skipping discovery turns a planned change into production breakages found one at a time. /compact helps recover from a full context, but compacting repeatedly mid-search throws away detail the change depends on; isolation avoids the problem rather than cleaning up after it."
  },
  {
    "id": 433,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.5",
    "question": "You are using Claude Code to fix the script that posts CI findings as PR comments. You have found three problems. Two of them interact: renaming the findings' line field broke the parser, and the line-to-diff mapping reads that same field. The third, a typo in a log message, is unrelated. How should you hand these to Claude?",
    "options": [
      "Describe all three in a single message, since sending every known problem together is always the most efficient approach.",
      "Describe the two interacting problems together in one detailed message, and handle the unrelated typo separately.",
      "Fix them one at a time in separate messages, starting with whichever problem was found first, to keep each change small.",
      "Fix only the parser for now, then re-run CI and check whether the other two problems still appear afterwards."
    ],
    "optionNotes": [
      "Bundling unrelated issues with interacting ones adds noise without helping the coupled fix.",
      "Correct. Interacting issues should be addressed together in one detailed message so the fix satisfies both, while independent issues are handled separately.",
      "Fixing two interacting problems sequentially risks the second fix breaking or undoing the first.",
      "Fixing only one half of a coupled problem guarantees the CI run will still fail on the other half."
    ],
    "correct": 1,
    "answer": "Problems whose fixes interact should be described together in one detailed message, so Claude can design a fix that satisfies both; fixed separately, the second fix can undo or conflict with the first. Independent problems such as the typo are better handled on their own. Bundling everything is not always better — unrelated issues add noise to the interacting ones. Strictly sequential fixes risk exactly the conflict between the two linked problems. Fixing one and waiting on CI postpones a problem you already know about."
  },
  {
    "id": 434,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.5",
    "question": "Your team wants to add a step that reuses CI review results across commits on the same pull request, so unchanged files are not re-reviewed. Nobody on the team has built result reuse like this before. Before Claude Code writes any implementation, what is the most effective way to use it?",
    "options": [
      "Ask it to implement the step right away, so the team can learn what the real problems are from a first working version.",
      "Give it a one-line goal and let it choose the whole design itself, since it has seen many caching implementations.",
      "Have Claude interview you first, asking questions that surface issues like invalidation and failure modes up front.",
      "Ask it to write the step and a matching test suite together in one pass, so the code and the tests agree with each other."
    ],
    "optionNotes": [
      "Jumping straight to code in an unfamiliar domain surfaces design blind spots as bugs after implementation.",
      "A one-line goal leaves cache invalidation and failure handling to guesswork.",
      "Correct. The interview pattern has Claude ask questions first to surface edge cases like invalidation and failure modes before writing code.",
      "Generating code and tests together in one pass lets both share the same unexamined design assumptions."
    ],
    "correct": 2,
    "answer": "In an unfamiliar domain, the interview pattern has Claude ask questions that surface considerations you have not anticipated — when cached results go stale, how a force-push should invalidate them, what happens if the store is unavailable — before any code is written. Building first and learning from it means discovering those questions as production bugs. A one-line goal leaves every one of those design decisions to guesswork. Writing tests and code together lets them agree with each other while both miss the same unasked question."
  },
  {
    "id": 435,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 5,
    "task": "1.1",
    "question": "Your CI review agent, built on the Agent SDK, loops calling tools until it decides the review is finished. Its loop exits when the assistant's text contains the phrase \"review complete\". On large pull requests the agent sometimes writes \"review complete for the first file\" and the job ends with most files unreviewed. What is the correct fix?",
    "options": [
      "Continue the loop while stop_reason is \"tool_use\", and end it only once stop_reason becomes \"end_turn\".",
      "Change the trigger phrase to something that is far less likely to appear mid-review, such as \"ALL FILES DONE\".",
      "Replace the phrase check with a fixed cap of 25 iterations per review, which is enough for even large pull requests.",
      "End the loop whenever a response contains any assistant text, since the agent only writes prose when it is finished."
    ],
    "optionNotes": [
      "Correct. Agentic loops should continue while stop_reason is \"tool_use\" and terminate when stop_reason is \"end_turn\".",
      "Parsing natural-language phrases for loop termination is a documented anti-pattern regardless of how rare the phrase is.",
      "Using a fixed iteration cap as the primary stopping mechanism truncates large reviews or wastes turns on small ones.",
      "Models routinely emit explanatory assistant text alongside tool_use blocks mid-loop, so text presence is not a completion signal."
    ],
    "correct": 0,
    "answer": "The loop should be controlled by stop_reason: when it is \"tool_use\", run the requested tools, append the results, and continue; when it is \"end_turn\", the model has finished. Parsing natural-language signals is an anti-pattern — a rarer phrase only makes the failure rarer, not impossible. A fixed iteration cap as the primary stop either truncates large reviews or wastes turns on small ones. Assistant text often appears alongside tool calls, so its presence is not a completion signal."
  },
  {
    "id": 436,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 5,
    "task": "1.5",
    "question": "Your CI review agent pulls commit history from a git tool that returns Unix timestamps, and linked tickets from an issue-tracker MCP server that returns ISO 8601 strings. The agent regularly misjudges which change came first and attributes bugs to the wrong commit. What is the most reliable fix?",
    "options": [
      "Add a system-prompt instruction that explains both timestamp formats and exactly how to compare one with the other.",
      "Ask the agent to restate every timestamp in ISO 8601 before it starts reasoning about the order of events.",
      "Add a PostToolUse hook that converts every timestamp to a single format before the agent sees the tool results.",
      "Remove timestamps from both tools' results, so the agent orders events by their position in the results instead."
    ],
    "optionNotes": [
      "Prompt instructions leave timestamp conversion to the model's reasoning, which is the step that is intermittently failing.",
      "Asking the model to restate timestamps in prose still relies on probabilistic conversion.",
      "Correct. A PostToolUse hook deterministically normalizes heterogeneous tool outputs into one format before the model sees them.",
      "Stripping timestamps removes the chronological evidence the review agent needs to order commits and tickets."
    ],
    "correct": 2,
    "answer": "A PostToolUse hook intercepts tool results before the model processes them, so it can normalize heterogeneous formats deterministically and the agent only ever reasons over one representation. A prompt explanation or asking the model to convert first both leave the conversion to the model, which is the step that is failing. Removing timestamps discards the very information needed to order events."
  },
  {
    "id": 437,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 5,
    "task": "1.4",
    "question": "Your CI agent can call approve_pull_request. Team policy is that it must run the test suite and see it pass before approving, and the system prompt says so clearly. Audits show it occasionally approves without having run the tests. What should you change?",
    "options": [
      "Repeat the testing requirement at the end of the system prompt as well as the beginning, so it is harder to overlook.",
      "Add few-shot examples to the prompt showing the agent running the test suite before every single approval.",
      "Lower the temperature, so the agent follows its system-prompt instructions more consistently from run to run.",
      "Add a programmatic gate that blocks approve_pull_request until run_tests has actually returned a passing result."
    ],
    "optionNotes": [
      "Repeating prompt instructions reduces the failure rate but never provides a deterministic guarantee.",
      "Few-shot examples remain probabilistic guidance and cannot guarantee compliance on every run.",
      "Lowering temperature reduces sampling variance but does not prevent the model from skipping a tool call.",
      "Correct. Programmatic enforcement via a prerequisite gate deterministically blocks approve_pull_request until run_tests has succeeded."
    ],
    "correct": 3,
    "answer": "When an ordering rule must hold every time, prompt instructions alone have a non-zero failure rate. A programmatic prerequisite blocks the downstream call until the earlier step has actually completed, making a skipped test run impossible rather than unlikely. Repeating the instruction, adding examples, or lowering temperature can all reduce the failure rate, but none of them guarantees compliance."
  },
  {
    "id": 438,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 5,
    "task": "1.7",
    "question": "Yesterday you spent an afternoon investigating a flaky CI failure in a named Claude Code session, and the analysis was mostly sound. Overnight, teammates merged changes to two of the files the session had analyzed. What is the best way to continue this morning?",
    "options": [
      "Resume the session with --resume and specify which two files changed so Claude re-analyzes just those.",
      "Resume the session with --resume and continue debugging from yesterday's conclusions without referencing the overnight file merges.",
      "Start a new session from scratch and redo the whole CI investigation so stale tool outputs cannot persist.",
      "Use fork_session to branch from yesterday's session and rely on each branch to detect the overnight changes independently."
    ],
    "optionNotes": [
      "Correct. When prior context is mostly valid, resume the named session with --resume and tell it which specific files changed for targeted re-analysis.",
      "Resuming without mentioning the merged changes leaves the agent reasoning from stale file contents.",
      "Starting from scratch discards an entire afternoon of valid investigation just because two files changed.",
      "fork_session creates parallel branches from a shared baseline; it does not refresh stale file results."
    ],
    "correct": 0,
    "answer": "When prior context is mostly still valid, resume the named session and inform it about the specific changes so it re-analyzes only those files. Resuming silently leaves stale tool results in context, and the agent will reason from file contents that no longer exist. Starting from scratch discards a sound analysis to fix two stale files. fork_session is for exploring divergent approaches from a shared baseline, not for catching up on changes."
  },
  {
    "id": 439,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 5,
    "task": "1.3",
    "question": "Your CI review coordinator delegates to three subagents — security, performance, and style — using the Task tool. Each review is independent, yet the job takes three times as long as any single review, because the coordinator emits one Task call, waits for the result, then emits the next. How should the coordinator spawn them?",
    "options": [
      "Combine the three reviews into one subagent with a longer prompt that covers security, performance, and style together.",
      "Emit all three Task calls in a single coordinator response, so the three independent subagents run in parallel.",
      "Keep the sequential calls, but pass each subagent the previous subagent's findings so it can skip repeated work.",
      "Remove \"Task\" from allowedTools and have the coordinator perform all three reviews itself in one long turn."
    ],
    "optionNotes": [
      "Merging three specialized subagents into one removes their focused prompts and isolated contexts.",
      "Correct. Emitting all three Task tool calls in a single coordinator turn spawns the subagents in parallel.",
      "Keeping sequential turns preserves the 3x latency penalty and couples independent reviews.",
      "Removing Task from allowedTools disables subagent delegation altogether."
    ],
    "correct": 1,
    "answer": "Emitting multiple Task tool calls in a single coordinator response spawns the subagents in parallel; spreading them across separate turns serializes work that has no dependencies. Merging them into one subagent loses the specialization and its focused context. Passing findings forward keeps the sequential delay and couples reviews that are meant to be independent. Removing Task from allowedTools disables subagents entirely. Current Agent SDK note (Dec 2026 docs): allowedTools auto-approves the tools it lists; tools left off it can still be used under the permission mode, so it is not a restriction list. To restrict tools, use disallowedTools or the tools field of an AgentDefinition. The subagent tool is now named Agent (it was Task). The exam guide says the coordinator's allowedTools must include \"Task\", so keep the answer above for the exam. Source: Claude Agent SDK docs, permissions and subagents pages"
  },
  {
    "id": 440,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.1",
    "question": "Your extraction agent works through a document by calling page-reading and validation tools in a loop. The loop always stops after three iterations. Short invoices extract cleanly, but long contracts come back with fields missing from later pages, even though the model was still requesting tools when the loop ended. What should change?",
    "options": [
      "Raise the cap to ten iterations, so that even the longest contracts have enough room to finish extracting.",
      "Stop the loop as soon as the model's response includes any extracted field values, since output values mean extraction has finished.",
      "Drive the loop by stop_reason — continue on \"tool_use\", stop on \"end_turn\" — and keep any cap only as a safety limit.",
      "Ask the model to say \"EXTRACTION DONE\" when it has finished, and stop the loop as soon as that phrase appears."
    ],
    "optionNotes": [
      "Raising the fixed cap only shifts the truncation bug to documents that need eleven iterations.",
      "Stopping on the first extracted field value halts the loop after page one of a multi-page contract.",
      "Correct. The loop should be driven by stop_reason (\"tool_use\" vs \"end_turn\"), keeping an iteration cap only as a runaway safety limit.",
      "Parsing assistant text for a completion phrase like \"EXTRACTION DONE\" is a fragile anti-pattern."
    ],
    "correct": 2,
    "answer": "An arbitrary iteration cap as the primary stopping mechanism cuts off work the model has not finished; stop_reason tells you whether it is requesting another tool (\"tool_use\") or done (\"end_turn\"). A cap can remain as a backstop against runaway loops, but it should not be what normally ends the loop. A higher cap just moves the truncation to a longer document. Partial extracted values appear long before the work is complete, and parsing a natural-language completion phrase is a known anti-pattern. Docs note: a complete loop also handles the other stop_reason values, such as max_tokens (output was cut off), pause_turn (send the response back as-is so Claude continues) and refusal. Source: platform.claude.com/docs/en/build-with-claude/handling-stop-reasons"
  },
  {
    "id": 441,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.5",
    "question": "Your extraction agent can call write_to_ledger. A business rule says invoices above $10,000 must never be written without human approval. The system prompt states this rule, and the agent follows it about 98% of the time. What should you implement?",
    "options": [
      "Move the rule to the very top of the system prompt and mark it as critical, so the agent weighs it above everything else.",
      "Add a hook that intercepts write_to_ledger calls, blocks writes above $10,000, and routes them for human approval.",
      "Ask the model to report its confidence before each write, and skip any write where its confidence is below 0.9.",
      "Run a nightly job that finds ledger writes above $10,000 and reverses them, so a human can then review each one."
    ],
    "optionNotes": [
      "Prompt placement and emphasis are probabilistic and still leave a non-zero failure rate on a strict financial rule.",
      "Correct. A tool-call interception hook enforces the $10,000 threshold deterministically and routes blocked writes to human approval.",
      "Model confidence measures extraction certainty, not whether the invoice total exceeds a dollar threshold.",
      "Reversing ledger writes overnight lets unauthorized entries hit downstream systems before anyone intervenes."
    ],
    "correct": 1,
    "answer": "When a business rule needs guaranteed compliance, a hook that intercepts the outgoing tool call can deterministically block a policy-violating action and redirect it to an alternative workflow such as human approval. Prompt emphasis improves the odds but keeps the failure rate above zero. Self-reported confidence does not measure whether the amount exceeds a threshold. A nightly reversal lets the violation happen and then tries to undo it after downstream systems may already have acted on it."
  },
  {
    "id": 442,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.2",
    "question": "Your extraction system uses a coordinator with five specialist subagents: invoice, contract, receipt, tax-form, and line-item reconciliation. The coordinator currently sends every document through all five, so even a one-page receipt passes through the contract and tax-form specialists. What design change makes the coordinator effective?",
    "options": [
      "Have the coordinator analyze each document and invoke only the subagents that document actually requires.",
      "Merge the five specialists into one general extraction agent, so that routing documents is no longer needed at all.",
      "Let the subagents pass each document between themselves until one of them recognizes it as its own type.",
      "Keep routing every document through all five specialists, but run them in parallel to hide the extra time."
    ],
    "optionNotes": [
      "Correct. The coordinator should inspect each incoming document and dynamically invoke only the relevant specialist subagents.",
      "Merging all five specialists into one agent sacrifices the accuracy benefits of scoped prompts and schemas.",
      "Peer-to-peer handoffs bypass hub-and-spoke coordination, losing central observability and error handling.",
      "Running all five in parallel still wastes tokens and invites spurious output from irrelevant specialists."
    ],
    "correct": 0,
    "answer": "A coordinator's job includes deciding which subagents to invoke based on what the input requires, rather than always routing through the full pipeline. Merging the specialists discards their focused prompts and tools. Peer-to-peer handoffs bypass the coordinator, losing observability and consistent error handling. Running every specialist in parallel hides the latency but still does irrelevant work and invites spurious extractions from specialists that should never have seen the document."
  },
  {
    "id": 443,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.3",
    "question": "In your extraction system, the coordinator passes extracted values to a validation subagent as a plain-text paragraph. When validation finds that the line items don't sum to the stated total, it cannot say which document or page each figure came from, so reviewers have to search for them by hand. How should the coordinator pass this context?",
    "options": [
      "Ask the validation subagent to infer where each value came from, based on how the value is worded in the paragraph.",
      "Give the validation subagent the coordinator's full conversation history, so it can see where each value was found.",
      "Have the validation subagent re-extract every value from the original documents itself, recording sources as it goes.",
      "Pass a structured format that keeps each value separate from its metadata, such as document name and page number."
    ],
    "optionNotes": [
      "Guessing source locations from prose wording is unreliable and defeats provenance tracking.",
      "Dumping the coordinator's full conversation history into the subagent bloats context without providing clean field-to-source mappings.",
      "Having the validation subagent re-extract everything duplicates work the extraction agents already completed.",
      "Correct. Passing structured data that pairs each extracted value with its document name and page number preserves attribution."
    ],
    "correct": 3,
    "answer": "Using a structured format that keeps content separate from metadata — document name, page number, source location — preserves attribution as context moves between agents. Subagents don't inherit the coordinator's history automatically, and dumping all of it in is noisy and still leaves the source mapping implicit. Inferring sources from wording is guesswork. Re-extracting duplicates the extraction step to recover information the coordinator already had."
  },
  {
    "id": 444,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.4",
    "question": "When an extraction fails validation after retries, your system escalates it to a human reviewer. The reviewer receives only the document ID and the message \"validation failed\", so they redo the whole extraction by hand. Reviewers have no access to the agent's conversation. What should the escalation include?",
    "options": [
      "The complete agent transcript, so the reviewer can read through everything the agent did and decide for themselves.",
      "A one-line severity rating, so reviewers can triage the queue faster and pick up the most urgent cases first.",
      "A structured handoff with the extracted fields, which checks failed and why, source locations, and a recommendation.",
      "Nothing more: escalated cases should be handled from scratch, so the reviewer stays unbiased by the agent's work."
    ],
    "optionNotes": [
      "Dumping a raw agent transcript forces the human reviewer to hunt through tool calls to figure out what failed.",
      "A severity label helps sort the queue but gives the reviewer zero context on what was extracted or what failed.",
      "Correct. A structured handoff summary gives the reviewer the extracted values, failed checks, source locations, and recommended action.",
      "Starting from scratch wastes every valid field the system already extracted and located."
    ],
    "correct": 2,
    "answer": "A structured handoff summary gives a reviewer who lacks the transcript everything needed to act: what was extracted, what failed and why, where in the document to look, and what the agent recommends. A raw transcript technically contains this but forces the reviewer to dig for it. A severity rating helps triage but not resolution. Starting from scratch wastes the correct work and the diagnosis the system has already done."
  },
  {
    "id": 445,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.6",
    "question": "Your system extracts a contract's total value from a packet containing the original agreement, which states $1.2M, and a later amendment, which states $1.45M. The extraction currently outputs whichever figure it reads first. What should the extraction output instead?",
    "options": [
      "Always output the larger of the two values, since amendments usually increase the total value of a contract.",
      "Both values, each with its source document and effective date, and with the discrepancy between them annotated.",
      "The average of the two values, flagged as an estimate, so downstream systems always receive a single number.",
      "Leave the field empty, since a value that conflicting sources disagree on cannot be trusted by downstream systems."
    ],
    "optionNotes": [
      "Assuming amendments always increase contract value is a heuristic that fails on any reduction amendment.",
      "Correct. Preserving both values with their source documents and effective dates lets downstream logic or reviewers reconcile the temporal update.",
      "Averaging two contract totals fabricates a number that appears in neither legal document.",
      "Leaving the field blank discards both the original figure and the amendment that updates it."
    ],
    "correct": 1,
    "answer": "When credible sources disagree, annotate the conflict with source attribution rather than choosing one value arbitrarily — and capture dates, because what looks like a contradiction is often a temporal difference: here the amendment supersedes the original. Keeping both with their sources and dates lets downstream logic or a reviewer resolve it correctly. Picking the larger value is a heuristic that is wrong whenever an amendment reduces the total. An average is a number neither document states. Leaving the field empty throws away information that resolves the question."
  },
  {
    "id": 446,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.1",
    "question": "Your pipeline extracts each section of a 300-page filing separately, then concatenates every section's results into one long input for a final consolidation step. The consolidated record reliably includes figures from the first and last sections but often drops figures from the middle. What change best addresses this?",
    "options": [
      "Put a key-findings summary at the start of the input, and organize the section results under explicit headers.",
      "Shuffle the order of the sections on each run, so that no single section is consistently stuck in the middle.",
      "Concatenate the raw section text instead of the extracted results, so that no detail is lost before consolidation.",
      "Run the consolidation step twice, and keep whichever of the two outputs contains the larger number of fields."
    ],
    "optionNotes": [
      "Correct. Placing a key-findings summary at the beginning and organizing sections under explicit headers mitigates the lost-in-the-middle effect.",
      "Shuffling section order just changes which section gets dropped from the middle on each run.",
      "Concatenating raw text makes the prompt vastly longer and worsens middle-section omissions.",
      "Running consolidation twice and picking the longer output rewards verbosity rather than completeness."
    ],
    "correct": 0,
    "answer": "Models reliably process the beginning and end of long inputs but may miss material in the middle. Putting a key-findings summary up front and organizing the details under explicit section headers mitigates that position effect. Shuffling only moves which sections get lost, and makes failures non-reproducible. Raw text makes the input longer and the middle larger. Running twice and keeping the longer output rewards volume, not correctness."
  },
  {
    "id": 447,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.3",
    "question": "Your extraction subagent fetches the exhibits referenced in a contract. When the document store times out, the subagent returns an empty exhibit list marked as success, and the coordinator records \"no exhibits\" for that contract. What should the subagent do instead?",
    "options": [
      "Abort the entire contract extraction workflow immediately on a store timeout so incomplete exhibit records cannot pass through.",
      "Return a generic \"exhibit lookup unavailable\" status message and let the coordinator decide how to handle missing exhibits.",
      "Configure a blocking retry loop on the document-store client so timeouts resolve locally before the subagent returns results.",
      "Retry locally; if it still fails, return a structured access-failure error with attempted steps and partial results."
    ],
    "optionNotes": [
      "Aborting the entire contract extraction over one timed-out exhibit lookup is an overly brittle anti-pattern.",
      "A generic \"unavailable\" string hides what was attempted and whether any exhibits were retrieved before the timeout.",
      "A blocking client retry loop without bounded failure propagation can hang the extraction pipeline during a sustained outage.",
      "Correct. The subagent should retry transient failures locally and, if still failing, return structured error context distinguishing an access failure from a valid empty list."
    ],
    "correct": 3,
    "answer": "An access failure such as a timeout is different from a valid empty result, and reporting it as success silently corrupts the record. Subagents should recover locally from transient failures, and when they cannot, propagate structured context — failure type, what was attempted, partial results — so the coordinator can decide whether to retry, proceed with a gap annotated, or escalate. Terminating the entire workflow over one failure is the opposite anti-pattern, a generic status hides the context the coordinator needs, and a blocking client retry loop can hang the pipeline during a sustained outage."
  },
  {
    "id": 448,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.2",
    "question": "Your extraction system matches each invoice's vendor name against the ERP. For one invoice, the name \"Apex Supply\" matches three vendor records, and the system currently picks the one with the most recent activity. What should it do instead?",
    "options": [
      "Pick the vendor record whose name most closely matches the exact spelling and punctuation printed on the invoice.",
      "Pick the vendor record with the largest outstanding balance, since that vendor is statistically the most likely payee for a new invoice.",
      "Disambiguate with other identifiers on the document, such as tax ID, and route it to review if still ambiguous.",
      "Create a new vendor record for this invoice, so it can be processed without delay and reconciled later."
    ],
    "optionNotes": [
      "String-similarity matching between identical vendor names still guesses among distinct legal entities.",
      "Picking the vendor with the largest balance is a heuristic that risks paying the wrong company.",
      "Correct. When a lookup returns multiple matches, disambiguate using additional identifiers from the invoice (like tax ID or address) and escalate if still ambiguous.",
      "Creating a duplicate vendor record pollutes the ERP and bypasses vendor verification."
    ],
    "correct": 2,
    "answer": "Multiple matches call for clarification with additional identifiers rather than selection by heuristic. Most recent activity, closest spelling, and largest balance are all heuristics that will sometimes pay the wrong vendor. The tax ID and remit-to address on the invoice can resolve the match deterministically, and if they cannot, the case goes to a human. Creating a new record adds a duplicate vendor and hides the ambiguity instead of resolving it."
  },
  {
    "id": 449,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.1",
    "question": "To match invoices to purchase orders, your extraction agent calls lookup_purchase_order, which returns about 60 fields per order. Only five matter for matching: PO number, vendor ID, line items, amounts, and status. On invoices that reference many orders, the context fills up and matching accuracy drops. What should you do?",
    "options": [
      "Switch to a model with a larger context window, so that all 60 fields from every lookup always fit comfortably.",
      "Trim each lookup result down to the fields relevant to matching before it enters the agent's context window.",
      "Summarize the full lookup results in prose after every few calls, so older results take up less room in context.",
      "Limit the agent to at most three purchase-order lookups per invoice, so the context can never fill up."
    ],
    "optionNotes": [
      "A larger context window still leaves the 5 relevant fields buried inside 55 noisy fields per purchase order.",
      "Correct. Trimming verbose tool outputs to only the 5 matching-relevant fields before they enter context prevents bloat and preserves accuracy.",
      "Summarizing purchase-order lookups in prose risks losing the exact PO numbers and line-item amounts needed for matching.",
      "Artificially capping lookups at three leaves multi-PO invoices incomplete."
    ],
    "correct": 1,
    "answer": "Tool results accumulate in context and consume space out of all proportion to their relevance. Trimming each result to the fields the task needs keeps the useful signal and drops the noise. A larger window postpones the problem and still buries the five relevant fields among 55 irrelevant ones. Prose summaries risk losing the exact numbers and IDs that matching depends on. Capping lookups leaves invoices that reference more orders unmatched."
  },
  {
    "id": 450,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 1,
    "task": "3.2",
    "question": "Your team built a project skill, /replay-ticket, that replays a past customer support ticket through the resolution agent so you can debug its tool calls. It needs a ticket ID, but developers often invoke it with no arguments, and the skill then picks an arbitrary recent ticket. What is the best fix?",
    "options": [
      "Add an argument-hint to the skill's frontmatter, so developers are prompted for the ticket ID when they omit it.",
      "Add a note to CLAUDE.md reminding every developer to pass a ticket ID whenever they invoke the skill.",
      "Add context: fork to the skill's frontmatter, so each replay runs in its own isolated sub-agent context.",
      "Have the skill default to the most recent escalated ticket when no ID is given, since those are debugged most."
    ],
    "optionNotes": [
      "Correct. The argument-hint frontmatter field prompts the developer for the required ticket ID when the skill is invoked without arguments.",
      "A note in CLAUDE.md relies on developers remembering the syntax instead of prompting them at invocation time.",
      "context: fork isolates execution context; it does not prompt for missing skill arguments.",
      "Defaulting to an arbitrary escalated ticket still runs the replay on the wrong ticket whenever the ID is omitted."
    ],
    "correct": 0,
    "answer": "argument-hint frontmatter prompts the developer for the required parameter when they invoke the skill without arguments, which is the problem described. A CLAUDE.md reminder depends on people reading and remembering it. context: fork isolates the skill's output but does nothing about the missing input. A different default still replays a ticket the developer did not ask for. Current Claude Code note (Dec 2026 docs): the skills docs describe argument-hint as a hint shown during autocomplete; it does not stop the skill running without arguments. In practice, have the skill check $ARGUMENTS and ask for the missing value. The exam guide says argument-hint prompts for required parameters, so keep the answer above for the exam. Source: code.claude.com/docs/en/skills"
  },
  {
    "id": 451,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 1,
    "task": "3.4",
    "question": "A customer was refunded a negative amount because your support agent's process_refund handler doesn't reject values below zero. The stack trace points to the exact function, and the fix is a single validation check. How should you use Claude Code for this?",
    "options": [
      "Enter plan mode so Claude explores the broader refund flow and proposes a step-by-step plan before editing the handler.",
      "Delegate the fix to the Explore subagent so the main conversation stays clean while it works through the refund code.",
      "Use direct execution and ask Claude to add the validation check plus a covering test to that single function.",
      "Write a design specification for the refund subsystem first and hand that document to Claude as implementation context."
    ],
    "optionNotes": [
      "Plan mode adds multi-step exploration overhead that is unnecessary for a single-line validation fix in a known function.",
      "The Explore subagent is for isolating verbose codebase discovery, not for applying a known one-line fix.",
      "Correct. Direct execution is the right choice for a simple, well-scoped bug fix with a clear stack trace.",
      "Writing a subsystem design document for a single negative-number check is unnecessary ceremony."
    ],
    "correct": 2,
    "answer": "Direct execution suits simple, well-scoped changes like adding one validation check to a known function, especially with a clear stack trace. Plan mode is for large-scale or architectural changes with several valid approaches; here it adds a planning phase to a one-line fix. The Explore subagent isolates verbose discovery, and there is nothing to discover. A design document is ceremony out of proportion to the change."
  },
  {
    "id": 452,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 1,
    "task": "3.1",
    "question": "Your support-agent repository has a single 2,000-line CLAUDE.md covering MCP tool-handler conventions, escalation-prompt style, testing practice, and deployment steps. Contributors can't find what they need, and edits to one topic keep conflicting with another. How should you reorganize it?",
    "options": [
      "Move it into each developer's ~/.claude/CLAUDE.md, so that everyone can trim it down to the parts they use.",
      "Split it into focused topic files in .claude/rules/, such as tool-handlers.md, testing.md, and deployment.md.",
      "Convert every section into a separate slash command, so developers invoke only the topic they currently need.",
      "Keep the single file, but add a detailed table of contents at the top so contributors can find each topic quickly."
    ],
    "optionNotes": [
      "Moving shared standards to ~/.claude/CLAUDE.md removes them from version control so every developer's copy drifts.",
      "Correct. Splitting a monolithic CLAUDE.md into focused topic files under .claude/rules/ keeps rules modular and easy to maintain.",
      "Slash commands are invoked on demand, so converting standing conventions into commands means they will be skipped unless typed.",
      "A table of contents does not stop a 2,000-line root file from loading every topic into every session and causing merge conflicts."
    ],
    "correct": 1,
    "answer": "The .claude/rules/ directory exists for organizing topic-specific rule files as an alternative to a monolithic CLAUDE.md; focused files are easier to find, own, and edit without conflicts. Moving the content to user-level files stops it being shared and lets copies drift. Slash commands are on-demand workflows, not standing conventions that should always apply. A table of contents helps navigation but leaves the edit conflicts and the monolith in place. Precision: rules files without paths: frontmatter still load at session start, so splitting alone does not reduce what loads. Add paths: globs to topic files that only matter for some directories. Source: code.claude.com/docs/en/memory"
  },
  {
    "id": 453,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 3,
    "task": "3.4",
    "question": "Your research system is currently one large agent. You want to restructure it into a coordinator with search, analysis, synthesis, and report subagents. The change touches about 40 files, and there are two credible designs for how subagents should exchange findings. How should you approach this in Claude Code?",
    "options": [
      "Use direct execution, and let Claude restructure the files one by one, adjusting the design as it goes along.",
      "Ask Claude to implement both designs in full, on separate branches, and then keep whichever one works better.",
      "Split the work into 40 single-file requests, so each change stays small and easy to review on its own.",
      "Use plan mode to explore the codebase and compare the two designs first, then execute the plan you choose."
    ],
    "optionNotes": [
      "Direct execution on a 40-file architectural refactor commits to a design before cross-file dependencies are understood.",
      "Implementing both 40-file architectures in full wastes double the effort to answer a design question.",
      "Forty isolated single-file prompts lose the system-wide coordination needed for inter-agent message formats.",
      "Correct. Plan mode is built for multi-file architectural changes with competing designs: explore and compare first, then execute the chosen plan."
    ],
    "correct": 3,
    "answer": "Plan mode is designed for architectural changes across many files with multiple valid approaches. It lets Claude explore and lay out a design you can review before anything is modified, and then you switch to execution to implement the plan. Direct execution commits to an approach before the trade-off is understood, risking costly rework across 40 files. Building both designs doubles the work to answer a question a plan would settle. Forty isolated requests lose the cross-file view the restructuring needs."
  },
  {
    "id": 454,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 3,
    "task": "3.5",
    "question": "You are building the module that formats citations in your research system's final reports. Claude Code's first attempts handle the common cases but break on missing publication dates, multiple authors, and non-English titles. What iteration approach gives the most reliable progress?",
    "options": [
      "Write tests covering the expected formats and those edge cases first, then iterate by sharing failures with Claude.",
      "Describe the citation style again in more detailed prose, and ask Claude to try another full rewrite of the module.",
      "Ask Claude to review its own code in the same session for any edge cases it may have missed on the first attempts.",
      "Fix the remaining edge cases by hand, since Claude has already got the common cases right and that is the bulk."
    ],
    "optionNotes": [
      "Correct. Test-driven iteration — writing tests for the expected formats and edge cases first, then sharing failures — gives Claude concrete targets to converge on.",
      "Adding more prose after prose already failed rarely resolves subtle formatting edge cases.",
      "Asking the same session to self-review its own code suffers from retained reasoning bias.",
      "Fixing edge cases by hand without tests leaves them unprotected on the next edit."
    ],
    "correct": 0,
    "answer": "Test-driven iteration — writing tests for the expected behavior and edge cases before implementing, then sharing failures — gives Claude concrete, verifiable targets and shows exactly what is still wrong after each pass. More prose is what already produced inconsistent results. Self-review in the same session tends to confirm its own assumptions. Hand-fixing abandons the iteration loop and leaves no tests protecting the edge cases later."
  },
  {
    "id": 455,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 3,
    "task": "3.3",
    "question": "Each subagent in your research system has its prompt files in its own folder: agents/search/prompts/, agents/synthesis/prompts/, and so on. The team has conventions for writing these prompts that should apply whenever someone edits a prompt file, but they are irrelevant to the rest of the codebase. How should you configure this?",
    "options": [
      "Add the conventions to the root CLAUDE.md, so they are always available whenever anyone edits a prompt file.",
      "Copy a CLAUDE.md containing the conventions into each agent's prompts folder, so every folder picks them up.",
      "Create a .claude/rules/ file whose paths frontmatter uses a glob such as \"agents/*/prompts/**\" to match them all.",
      "Put the conventions in a skill, and ask contributors to invoke that skill before they start editing a prompt."
    ],
    "optionNotes": [
      "Putting prompt-file conventions in the root CLAUDE.md loads them into every session even when editing backend code.",
      "Maintaining separate CLAUDE.md copies inside every agent's subfolder duplicates the rules and drifts when new agents are added.",
      "Correct. A .claude/rules/ file with a paths glob like \"agents/*/prompts/**\" loads the conventions automatically only when Claude reads or edits matching prompt files.",
      "Packaging always-applicable file conventions as a skill relies on contributors remembering to invoke it."
    ],
    "correct": 2,
    "answer": "A path-scoped rule with a glob pattern loads its conventions only when matching files are being read or edited, across every agent's folder, and keeps them out of context everywhere else. The root CLAUDE.md loads them for unrelated work. Copies in each folder drift apart and must be remembered for every new agent. A skill depends on contributors remembering to invoke it."
  },
  {
    "id": 456,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 6,
    "task": "3.5",
    "question": "You asked Claude Code to write the date-normalization step for your extraction pipeline, with the instruction \"normalize all dates to ISO 8601\". The results are inconsistent: \"03/04/25\" is read sometimes as March and sometimes as April, and \"4th March 2025\" is left unchanged. What should you do next?",
    "options": [
      "Rewrite the instruction with much stronger emphasis, such as \"ALWAYS convert every single date to ISO 8601\".",
      "Provide two or three concrete input/output examples, including the ambiguous formats and the outputs you expect.",
      "Ask Claude to choose whichever interpretation seems most common for each date, and to note its assumption.",
      "Remove dates from the extraction schema until the source documents are standardized by their senders."
    ],
    "optionNotes": [
      "Capitalizing \"ALWAYS\" does not resolve the ambiguity of whether \"03/04/25\" means March 4 or April 3.",
      "Correct. When prose instructions produce inconsistent transformations, 2–3 concrete input/output examples clarify both the format and the disambiguation rule.",
      "Letting the model guess whichever date interpretation seems common guarantees silent date corruption.",
      "Dropping dates from the schema abandons a required business field instead of fixing the prompt."
    ],
    "correct": 1,
    "answer": "When a prose description is interpreted inconsistently, two or three concrete input/output examples are the most effective way to communicate the expected transformation — including which convention resolves \"03/04/25\". Emphasis doesn't remove the ambiguity the prose leaves open. \"Most common\" is a heuristic that guarantees some dates are wrong. Dropping the field avoids the problem rather than solving it."
  },
  {
    "id": 457,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 6,
    "task": "3.2",
    "question": "Your team follows a 12-step procedure for adding a new document type to the extraction system: schema, few-shot examples, validators, review-routing rules, and tests. It is used a few times a month. Someone proposes adding the full procedure to CLAUDE.md so Claude always knows it. What is the better choice?",
    "options": [
      "Add it to CLAUDE.md as proposed, since always-loaded instructions can never be missed when they are needed.",
      "Add it to each developer's ~/.claude/CLAUDE.md, so only the people who add document types ever load it.",
      "Keep it on a wiki page, and paste it into the Claude Code session manually whenever someone needs it.",
      "Package it as a project skill in .claude/skills/, so it loads on demand when someone adds a document type."
    ],
    "optionNotes": [
      "Putting a 12-step monthly workflow into CLAUDE.md bloats every daily session with instructions it does not need.",
      "Storing a shared team workflow in ~/.claude/CLAUDE.md keeps it out of version control.",
      "Copy-pasting from a wiki page is manual and error-prone compared to a version-controlled skill.",
      "Correct. Task-specific workflows used on demand belong in .claude/skills/ so they stay version-controlled without loading into every session."
    ],
    "correct": 3,
    "answer": "Skills are for task-specific workflows invoked on demand; CLAUDE.md is for universal standards that should always be loaded. A procedure used a few times a month would sit in every session's context the rest of the time. User-level files are not shared, so the procedure drifts between developers. Pasting from a wiki is manual and inconsistent. A project skill is versioned with the code and available to everyone, without loading into every session."
  },
  {
    "id": 458,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 1,
    "task": "4.3",
    "question": "Your customer support agent classifies incoming tickets into an issue_category enum before routing. Customers frequently raise novel product complaints that do not fit any existing category, and the model forces them into the closest enum value, misrouting the ticket. How should you design the schema?",
    "options": [
      "Replace the enum with an unconstrained string field, so the model can freely invent a new category name whenever needed.",
      "Keep the enum of known categories, and add an \"other\" value paired with a nullable category_detail string.",
      "Keep the strict enum as-is, and instruct the model in the system prompt to leave the field blank whenever it is unsure.",
      "Split each enum value into its own separate classification tool, and set tool_choice to \"auto\" on ticket classification calls."
    ],
    "optionNotes": [
      "An unconstrained string eliminates the enum's routing consistency for the 90% of tickets that do fit known categories.",
      "Correct. An enum with an \"other\" value plus a detail string preserves strict routing for known categories while giving novel issues a structured escape hatch.",
      "A required enum field cannot be left blank without failing schema validation, forcing the model to guess.",
      "tool_choice: \"auto\" allows the model to reply with conversational text instead of classifying the ticket."
    ],
    "correct": 1,
    "answer": "Adding an \"other\" enum value with a nullable category_detail string preserves deterministic routing for known issues while giving novel complaints a structured escape hatch. A free-form string breaks routing consistency, leaving a required enum blank violates validation and forces guesses, and separate tools with tool_choice \"auto\" let the model reply in plain text instead of classifying."
  },
  {
    "id": 459,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 2,
    "task": "4.6",
    "question": "During code generation with Claude Code, a developer has the same interactive session implement a complex authentication module and then immediately asks that session to review the module for security flaws. The review reports no issues, but a teammate spots an obvious token-validation bug. Why did the review miss it, and what is the fix?",
    "options": [
      "The session used too low a temperature during review; re-run the review prompt in the same session at a higher temperature.",
      "The session retained its generation reasoning context; run the review in a separate, independent Claude instance.",
      "Claude Code cannot perform security reviews interactively; security reviews only work when triggered inside a CI pipeline.",
      "The review prompt lacked XML tags around the file paths; wrap the file names in <file> tags and re-run in the same session."
    ],
    "optionNotes": [
      "Sampling temperature is not the cause; the session is anchored to the rationale it just built while writing the code.",
      "Correct. A session that generated code retains the reasoning behind its choices, biasing self-review; an independent instance without that prior context catches flaws far more reliably.",
      "Interactive sessions can review code well as long as the reviewing session is independent of the generating session.",
      "XML tags around file names do not remove the generator's carried-over reasoning context."
    ],
    "correct": 1,
    "answer": "A session retains the reasoning context from generating the code, which makes it much less likely to question its own implementation decisions. Running the review in an independent Claude instance removes that self-confirmation bias."
  },
  {
    "id": 460,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 2,
    "task": "4.1",
    "question": "Your team uses a Claude Code prompt to audit modules before release, asking it to \"flag any code quality problems, but be conservative.\" Developers complain that it flags harmless naming preferences while missing real resource leaks. How should you revise the prompt?",
    "options": [
      "Replace vague conservatism with explicit criteria defining which issue categories to report and which to ignore.",
      "Add a confidence threshold to the prompt instructing the model to report only issues where it is at least 95% confident.",
      "Ask the model to output fewer total findings per file by capping the reported list at the top three items it finds.",
      "Run the same audit prompt twice on each module and keep only the findings that appear in both of the outputs."
    ],
    "optionNotes": [
      "Correct. Explicit criteria specifying reportable versus non-reportable issue types give the model concrete decision boundaries instead of subjective conservatism.",
      "Self-reported percentage confidence is poorly calibrated and does not tell the model that resource leaks matter more than naming.",
      "Capping findings per file can drop real bugs once three minor style nitpicks are listed first.",
      "Intersecting two runs of a vague prompt still filters by whatever surface patterns the model happens to repeat."
    ],
    "correct": 0,
    "answer": "Vague instructions like \"be conservative\" fail to define what matters, so replacing them with explicit criteria specifying reportable versus skipped issue categories directly aligns findings with team priorities. Self-reported 95% confidence thresholds are poorly calibrated, capping findings per file drops real leaks behind minor style nits, and intersecting two runs of the same vague prompt only retains whichever surface habits repeat."
  },
  {
    "id": 461,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 2,
    "task": "4.3",
    "question": "You are building a changelog helper in your Claude Code workflow that extracts structured release-note entries from commit messages using tool_use. Some commits have no breaking changes or no linked issue number, and the model invents placeholder issue numbers like \"#000\" to satisfy the schema. What should you change?",
    "options": [
      "Add a standing system-prompt rule stating that the model must never output \"#000\" or similar placeholder issue numbers.",
      "Make breaking_changes and issue_number optional/nullable in the JSON schema so the model can return null when absent.",
      "Switch from tool_use to free-text markdown output so that commits without issue numbers are not bound by a schema.",
      "Retry every extraction that contains \"#000\" in a loop until the model produces a non-placeholder issue identifier."
    ],
    "optionNotes": [
      "Banning one placeholder string just nudges the model to invent a different plausible number when the schema still requires one.",
      "Correct. Marking fields that may not exist in the source as optional or nullable lets the model return null instead of fabricating values to satisfy required constraints.",
      "Dropping structured output altogether sacrifices machine-parseable release notes.",
      "Retrying when the source commit genuinely has no issue number cannot produce a real issue number."
    ],
    "correct": 1,
    "answer": "When a schema marks a field as required but the source text does not contain that information, the model fabricates values to satisfy the schema. Making optional or absent fields nullable gives the model a valid way to report that the information is not present."
  },
  {
    "id": 462,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 3,
    "task": "4.4",
    "question": "In your multi-agent research system, the document-analysis subagent extracts structured citation records validated by Pydantic. When a record fails validation — for example, a publication_year formatted as \"Spring 2024\" instead of an integer, or a missing DOI that only exists in an external paywalled index — how should your retry loop behave?",
    "options": [
      "Retry both validation failures up to three times by resending the original extraction prompt and source document unchanged.",
      "Retry format errors with the source text, failed output, and validation error; skip retries for source-absent DOIs.",
      "Route all Pydantic validation failures directly to human reviewers for manual entry instead of running automated retries.",
      "Send only the Pydantic validation error string on retry, omitting the source document and failed record to save tokens."
    ],
    "optionNotes": [
      "Resending the same prompt without the validation error gives the model no feedback, and retrying an absent DOI will never succeed.",
      "Correct. Validation retries work on fixable format mistakes when given the source, failed output, and error, whereas retrying data absent from the source is futile.",
      "Format mismatches like \"Spring 2024\" are easily fixed by a single feedback retry without human intervention.",
      "Omitting the source document on retry leaves the model unable to check the original text to fix the field."
    ],
    "correct": 1,
    "answer": "A retry loop should include the source document, the failed extraction, and the specific validation error so the model can fix structural or format mistakes, while skipping retries when the required information is simply absent from the provided source."
  },
  {
    "id": 463,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 4,
    "task": "4.5",
    "question": "Your developer-productivity team runs two Claude workloads: (1) an interactive IDE helper that explains stack traces while an engineer waits, and (2) a weekly job that scans every repository to catalog deprecated API usage for Monday's planning meeting. Which workload belongs on the Message Batches API, and why?",
    "options": [
      "Both workloads, because the Message Batches API cuts token costs by 50% and typically finishes within a few minutes.",
      "Only the weekly deprecation scan, which tolerates the 24-hour batch window; keep the interactive IDE helper synchronous.",
      "Only the interactive IDE helper, because each stack trace is a single turn whereas the weekly scan touches many files.",
      "Neither workload, because the Message Batches API does not return results correlated back to individual repositories."
    ],
    "optionNotes": [
      "The Message Batches API has up to a 24-hour processing window with no interactive latency SLA, making it unsuitable for a waiting engineer.",
      "Correct. Latency-tolerant scheduled jobs fit the Message Batches API's 24-hour window and 50% discount, while blocking developer workflows must remain synchronous.",
      "Single-turn interactive requests still block a waiting user and cannot tolerate batch queueing delays.",
      "Batch requests include a custom_id field specifically for correlating each result back to its source item."
    ],
    "correct": 1,
    "answer": "The Message Batches API provides a 50% discount with up to a 24-hour processing window, making it ideal for non-blocking scheduled jobs like the weekly deprecation scan and unsuitable for interactive workflows where an engineer is waiting."
  },
  {
    "id": 464,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 4,
    "task": "4.2",
    "question": "Your developer-productivity agent classifies incoming bug reports by severity and target component, but on borderline reports — such as a slow query that affects only an admin export — its classifications vary wildly from run to run despite detailed prose rules. What is the most effective way to stabilize its decisions?",
    "options": [
      "Add 2–4 targeted few-shot examples of ambiguous bug reports showing the chosen classification and the reasoning behind it.",
      "Restructure the prose rules into XML-delimited sections and repeat the severity guidelines at the end of the system prompt.",
      "Ask the agent to output a self-reported confidence score from 1 to 10 alongside each bug report classification it makes.",
      "Collapse the severity enum to binary high and low values so borderline reports cannot land in intermediate tiers."
    ],
    "optionNotes": [
      "Correct. A small set of targeted few-shot examples demonstrating the reasoning on ambiguous boundary cases teaches the model how to apply the rubric consistently.",
      "Reformatting or repeating ambiguous prose rules in XML tags does not show the model how to weigh competing factors on borderline reports.",
      "A self-reported confidence number does not make the underlying classification decision any more consistent.",
      "Collapsing the severity scale loses intermediate distinctions the engineering team relies on for triage."
    ],
    "correct": 0,
    "answer": "When detailed prose rules still leave ambiguous boundary cases inconsistent, adding 2–4 targeted few-shot examples that walk through the reasoning on borderline cases is the most effective way to anchor consistent judgment."
  },
  {
    "id": 465,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.2",
    "question": "Your support agent was split into a coordinator with two specialists—a billing subagent and a returns subagent—after resolution accuracy fell when one loop held every policy and MCP tool. A customer writes asking to reverse a duplicate $64 charge and start a return on a separate jacket order. How should the coordinator orchestrate this request?",
    "options": [
      "Forward the full raw chat transcript to the billing subagent first, then hand the entire conversation directly to the returns subagent to send the final reply.",
      "Dispatch the duplicate-charge check to the billing subagent and the return request to the returns subagent with focused task briefs, then synthesize one reply.",
      "Run a fixed sequential pipeline that always invokes the returns subagent before the billing subagent so both specialists execute in a deterministic order.",
      "Have the coordinator handle the return directly using lookup_order while delegating only the billing inquiry to avoid cross-subagent coordination overhead."
    ],
    "optionNotes": [
      "Chaining raw transcripts across specialists bloats subagent context with irrelevant details and drops coordinator oversight over the combined customer response.",
      "Correct. The coordinator routes each concern to the matching specialist with minimal relevant context and merges their outputs into a coherent customer response.",
      "A rigid fixed sequence wastes latency on independent tasks and still runs unnecessary specialists on single-concern tickets that only need one domain.",
      "Pulling return logic back into the coordinator re-creates the monolithic prompt and tool overload that motivated splitting into specialists in the first place."
    ],
    "correct": 1,
    "answer": "In a coordinator-subagent architecture, the coordinator analyzes the customer's request, dynamically dispatches focused sub-tasks to the billing and returns specialists with only the context each needs, and synthesizes their findings into one unified reply. Forwarding full raw transcripts pollutes subagent context, fixed pipelines add unnecessary latency on unrelated concerns, and keeping return work in the coordinator reintroduces monolithic bloat."
  },
  {
    "id": 466,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.4",
    "question": "Your support agent handles merchandise returns that require warehouse inspection before money is refunded. Audit traces show that in 6% of sessions the agent calls process_refund immediately after lookup_order shows the package is still in transit, even though the system prompt forbids early refunds. What change guarantees compliance?",
    "options": [
      "Add a bold policy reminder at the top of the system prompt listing the exact order statuses that permit calling process_refund.",
      "Run an end-of-day batch script that flags early refunds in audit logs and alerts supervisors to manually reverse those payouts.",
      "Enforce a programmatic pre-execution gate that rejects process_refund unless session state holds a verified RETURN_RECEIVED status for that order.",
      "Add a required boolean field named warehouse_inspected_confirmed to the process_refund tool schema so the model must explicitly set it to true."
    ],
    "optionNotes": [
      "Prompt wording remains probabilistic and cannot guarantee zero violations on financial compliance rules that must hold on every call.",
      "Post-hoc batch auditing detects violations only after funds have already left the system rather than preventing unauthorized refunds at execution time.",
      "Correct. A deterministic gate checking verified harness state blocks premature process_refund calls every time, even if the model misreads order status.",
      "A model-supplied boolean is still self-reported by the LLM, which can set it to true prematurely when hallucinating or misreading transit status."
    ],
    "correct": 2,
    "answer": "Financial prerequisites like confirming warehouse receipt before releasing a refund require deterministic programmatic enforcement. A pre-execution gate that checks verified order state in the harness blocks process_refund whenever the status is not RETURN_RECEIVED. Prompt reminders remain probabilistic, model-filled boolean parameters can still be hallucinated as true, and end-of-day batch audits only detect unauthorized payouts after the fact."
  },
  {
    "id": 467,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.4",
    "question": "Your support agent resolved the first part of a customer's ticket by issuing a $45 damaged-item replacement, but the second part is a $680 billing dispute that exceeds the autonomous refund cap and must move to a human queue. Last month, supervisors twice re-issued replacements because handoffs omitted completed actions. Which TWO safeguards prevent duplicate work and broken handoffs? (Select TWO.)",
    "options": [
      "Cancel the completed $45 replacement before escalating so the human agent can re-evaluate and execute every part of the ticket together.",
      "Enforce a structured handoff schema on escalate_to_human capturing completed actions, transaction IDs, pending dispute details, and next steps.",
      "Have the agent summarize completed steps in its closing chat reply to the customer so the supervisor can read what happened.",
      "Gate escalate_to_human behind a harness check verifying that partial-resolution state and tool receipts are persisted before opening the ticket.",
      "Disable escalate_to_human whenever any write tool has already succeeded in the session and instruct the customer to open a fresh billing ticket."
    ],
    "optionNotes": [
      "Rolling back a valid, completed resolution degrades customer experience and creates unnecessary extra work for the human queue.",
      "Correct. A structured handoff payload gives the receiving human agent exact visibility into completed transactions and what still requires approval.",
      "Free-form chat replies are unreliable as system handoffs and are often unavailable to human queues working in a separate ticketing platform.",
      "Correct. Programmatically checking that completed action receipts are committed before escalation prevents silent state loss and duplicate fulfillment.",
      "Forcing customers to file a second ticket breaks continuity and leaves the human team with no link to the prior investigation."
    ],
    "correct": [
      1,
      3
    ],
    "answer": "Escalating a partially resolved ticket requires both a structured handoff schema on escalate_to_human—recording completed actions, transaction IDs, and the pending $680 dispute—and a programmatic gate ensuring those partial-resolution receipts are persisted before the escalation ticket is created. Rolling back valid work frustrates customers, chat summaries are unstructured and often invisible to ticketing queues, and blocking escalation forces duplicate tickets."
  },
  {
    "id": 468,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.6",
    "question": "Your support agent's traces show median latency jumping to 26 seconds whenever a customer sends a bundled message—for example, asking about a missing shipment, a loyalty-point discrepancy, and an invoice correction in one turn—because the agent investigates each topic serially and often forgets the third issue by turn eight. What decomposition pattern solves both problems?",
    "options": [
      "Decompose the message into independent sub-investigations that run concurrently against their backends, then merge verified findings before acting.",
      "Configure the agent to resolve only the highest-priority concern in the first turn and prompt the customer to ask about the remaining issues afterward.",
      "Increase the agent's maximum turn budget from ten to thirty turns so serial investigations have enough room to finish every concern.",
      "Route bundled multi-concern messages straight to escalate_to_human because autonomous loops should only handle single-topic inquiries."
    ],
    "optionNotes": [
      "Correct. Decomposing into independent concurrent investigations cuts wall-clock latency and keeps each concern cleanly tracked for final synthesis.",
      "Forcing customers to repeat remaining concerns across extra turns hurts first-contact resolution and adds avoidable back-and-forth friction.",
      "Raising the turn cap does not reduce serial latency and lets context grow longer, worsening the tendency to drop earlier concerns.",
      "Auto-escalating every multi-concern message destroys the 80% first-contact resolution target when each underlying issue is routine and solvable."
    ],
    "correct": 0,
    "answer": "Breaking a multi-concern message into independent sub-investigations allows shipment, loyalty, and invoice lookups to execute concurrently rather than serially, cutting latency while preserving every concern for a single unified response. Raising turn limits lengthens serial execution and context drift, forcing extra customer turns hurts first-contact resolution, and auto-escalating bundled routine inquiries wastes human queue capacity."
  },
  {
    "id": 469,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.1",
    "question": "Your support agent exposes three financial MCP tools—process_refund, void_pending_charge, and issue_store_credit—each currently described as \"Returns funds to a customer.\" Production logs show the agent calling process_refund on unsettled card authorizations (triggering gateway failures) and issuing store credit when customers requested card refunds. What is the best fix?",
    "options": [
      "Combine all three financial actions behind a single refund_customer tool that inspects the order record and chooses the action internally.",
      "Add a second confirmation turn where the agent asks the customer to name the exact internal tool they want executed on their account.",
      "Move the financial routing rules into a separate FAQ document and instruct the agent to search it before every billing reply.",
      "Rewrite each tool's description with payment-state preconditions, explicit non-overlap boundaries, and example cases distinguishing settled refunds, voids, and credit."
    ],
    "optionNotes": [
      "Collapsing distinct financial operations into one opaque tool hides parameter differences and reduces the model's ability to match customer intent.",
      "Customers do not know internal payment states or backend tool names, so asking them to pick a tool produces poor UX and bad selections.",
      "Adding an extra search step adds latency and still leaves the tool schemas themselves ambiguous at selection time.",
      "Correct. Clear preconditions and explicit boundaries in each tool's description directly guide Claude to pick the right tool for settled versus pending charges."
    ],
    "correct": 3,
    "answer": "Tool descriptions are the primary mechanism Claude uses to distinguish overlapping tools. Specifying payment-state preconditions (settled capture vs. pending authorization), explicit non-overlap boundaries, and concrete examples in each description directly prevents misrouting. Asking customers to pick internal tools is unusable, extra FAQ lookups add latency without fixing ambiguous schemas, and hiding three distinct operations in one tool obscures intent."
  },
  {
    "id": 470,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.1",
    "question": "Your support agent currently calls one overloaded manage_order MCP tool that takes a mode parameter (\"lookup\", \"cancel\", \"refund\", \"reship\") plus 14 optional fields whose requirements change by mode. Traces show 19% of calls fail schema validation because the agent supplies refund fields during cancellations or omits reshipment addresses. What redesign is most effective?",
    "options": [
      "Keep manage_order intact and make all 14 parameters optional in the JSON Schema while validating mode-specific rules inside the server handler.",
      "Split manage_order into dedicated single-purpose tools (lookup_order, cancel_order, process_refund, create_reshipment), each with strict required fields.",
      "Add a dry_run boolean to manage_order so the agent can test parameter combinations and fix validation errors before executing the real call.",
      "Replace the 14 typed fields with a single free-form payload_json string parameter so schema validation never rejects an outgoing tool call."
    ],
    "optionNotes": [
      "Relaxing the schema shifts errors from schema checks to runtime rejections, forcing extra retry turns without making parameter requirements clearer.",
      "Correct. Purpose-specific tools give each action a small, unambiguous schema where required fields are enforced directly at tool-selection time.",
      "Adding dry-run probing doubles tool-call latency and token cost while leaving the root schema ambiguity unresolved.",
      "Passing an untyped JSON string removes structural guidance altogether and increases formatting and missing-field errors."
    ],
    "correct": 1,
    "answer": "Overloaded multi-mode tools with conditionally required parameters confuse tool calling because the schema cannot cleanly express per-mode contracts. Splitting manage_order into focused single-purpose tools gives each operation a tight schema with explicit required fields. Relaxing validation or using an untyped string delays errors to runtime, while dry-run probing adds extra round-trips without fixing the confusing interface."
  },
  {
    "id": 471,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.2",
    "question": "When your order-management backend hits a brief database lock timeout during lookup_order, your MCP server currently returns a normal tool result with isError set to false and the text \"No order available right now.\" Traces show the support agent then tells customers their order does not exist and closes the ticket. How should the MCP server report this failure?",
    "options": [
      "Return isError set to true with a structured payload specifying errorCategory \"transient\", isRetryable true, and a clear diagnostic message.",
      "Return an empty JSON object with isError set to false so the agent infers the timeout from the absence of order fields.",
      "Throw an unhandled exception in the MCP server so the connection drops and the harness terminates the support conversation cleanly.",
      "Return isError set to true with errorCategory \"validation\" and isRetryable false so the agent asks the customer to re-enter the order ID."
    ],
    "optionNotes": [
      "Correct. Setting isError to true with errorCategory \"transient\" and isRetryable true tells the agent this is a temporary outage worth retrying, not a missing order.",
      "An empty non-error payload looks indistinguishable from a genuinely nonexistent order, causing the same false \"order not found\" replies.",
      "Crashing the MCP server disrupts active sessions and prevents graceful recovery or fallback escalation.",
      "Misclassifying a transient database lock as a non-retryable validation error misleads the agent into blaming the customer's input."
    ],
    "correct": 0,
    "answer": "Returning a timeout as a non-error result tricks the agent into treating a backend outage as a confirmed missing order. Setting isError to true with errorCategory \"transient\" and isRetryable true lets the agent distinguish temporary infrastructure failures from nonexistent records and retry or escalate appropriately. Empty non-error objects keep the ambiguity, crashing the server drops sessions, and labeling it a validation error misleads the customer."
  },
  {
    "id": 472,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.3",
    "question": "Your support architecture uses a triage subagent to verify customer identity and gather order history before handing off to a resolution agent that executes refunds or escalations. Currently both agents receive all 12 MCP tools, and traces show the triage subagent occasionally invokes process_refund before eligibility is verified. What is the cleanest architectural fix?",
    "options": [
      "Set tool_choice to \"none\" on the triage subagent so it replies from conversation text and leaves all tool execution to the resolution agent.",
      "Keep all 12 tools attached to both agents and add a prompt instruction telling the triage subagent never to invoke write tools.",
      "Scope tool definitions by role so the triage subagent only receives read-only tools (get_customer, lookup_order) while write tools stay on the resolution agent.",
      "Force tool_choice to call lookup_order on every triage turn so the triage subagent cannot select process_refund."
    ],
    "optionNotes": [
      "Disabling all tools prevents the triage subagent from calling get_customer and lookup_order to gather the context it exists to collect.",
      "Prompt-only restrictions leave dangerous write tools exposed in the model's tool list, creating a non-zero risk of premature execution.",
      "Correct. Giving each subagent only the tools required for its role eliminates unauthorized write calls structurally and reduces tool-selection noise.",
      "Forcing lookup_order on every turn breaks identity verification with get_customer and traps the triage subagent in an endless lookup loop."
    ],
    "correct": 2,
    "answer": "Scoping tool access per subagent role is the cleanest way to prevent unauthorized side effects: the triage subagent only sees read-only tools like get_customer and lookup_order, while state-changing tools like process_refund belong exclusively to the resolution agent. Disabling all tools breaks triage, forcing one tool prevents multi-step gathering, and prompt-only warnings leave write tools callable."
  },
  {
    "id": 473,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.4",
    "question": "Your support agent needs to create and update tickets in your company's standard cloud CRM alongside proprietary order workflows (lookup_order, process_refund). Engineers also want to check the MCP server configuration into Git without exposing CRM API keys. Which integration setup follows best practice?",
    "options": [
      "Build a custom MCP server from scratch for the CRM and hardcode a read-only sandbox API key directly in .mcp.json for local testing.",
      "Store CRM credentials in a committed .env.mcp file referenced by your custom wrapper and skip third-party MCP servers for security.",
      "Run the CRM integration inside the support agent's system prompt via curl commands so no external MCP server configuration is needed.",
      "Use an existing CRM MCP server, keep custom tools for proprietary order workflows, and expand secrets via ${ENV_VAR} in .mcp.json."
    ],
    "optionNotes": [
      "Rebuilding a standard CRM integration wastes engineering effort, and committing any API key to version control is a credential-leak risk.",
      "Committing credentials in any tracked file exposes secrets in Git history, and rejecting maintained servers unnecessarily increases maintenance burden.",
      "Embedding raw curl instructions in a prompt is fragile, unauthenticated in a standard way, and bypasses MCP's structured tool contracts.",
      "Correct. Adopting maintained servers for standard platforms, building custom tools only for proprietary workflows, and using ${ENV_VAR} expansion keeps .mcp.json safe to share."
    ],
    "correct": 3,
    "answer": "Prefer maintained community or official MCP servers for standard external platforms like CRMs, reserving custom MCP servers for proprietary workflows such as lookup_order and process_refund. Referencing credentials through ${ENV_VAR} expansion in .mcp.json allows teams to share server definitions in Git without committing secrets. Rebuilding standard servers wastes effort, and committing keys or embedding curl in prompts is insecure and fragile."
  },
  {
    "id": 474,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.4",
    "question": "Production traces show your support agent averaging 6.4 tool calls per return request: it repeatedly calls search tools to look up static return-window rules by product category and re-queries lookup_order because the returned nested payload has undocumented fields. Which TWO MCP design improvements cut these redundant exploratory calls? (Select TWO.)",
    "options": [
      "Expose static return-policy catalogs and category eligibility tables as MCP resources so the agent can read them directly instead of searching.",
      "Increase the agent's turn limit from 10 to 25 so exploratory search and order-inspection calls can finish without timing out.",
      "Embed the full return-policy handbook inside every process_refund error message so the agent learns rules whenever a call fails.",
      "Merge get_customer, lookup_order, and policy search into one catch-all tool returning every database table in a single payload.",
      "Document clear output contracts and field semantics on lookup_order so the agent extracts needed order fields on the first call."
    ],
    "optionNotes": [
      "Correct. MCP resources are designed for read-only reference data like policy catalogs, eliminating repetitive exploratory search calls.",
      "Raising turn limits masks the inefficiency and increases latency and token usage rather than eliminating redundant calls.",
      "Waiting for process_refund to fail before exposing policy rules causes avoidable failed write attempts and poor customer UX.",
      "Returning every database table in one giant response floods context with irrelevant fields and degrades reasoning accuracy.",
      "Correct. Explicit output schemas and field descriptions let the model parse lookup_order results accurately without follow-up queries."
    ],
    "correct": [
      0,
      4
    ],
    "answer": "Exposing stable return-policy catalogs as MCP resources gives the agent direct read access to reference rules without repeated search tool calls, while documenting clear output contracts and field meanings on lookup_order lets it extract the right data on the first call. Raising turn caps tolerates waste, dumping policies only on refund errors causes failed writes, and returning every database table bloats context."
  },
  {
    "id": 475,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 1,
    "task": "3.3",
    "question": "Your support-agent monorepo houses web chat components, billing microservices, and MCP tool handlers under agents/support/tools/**. When engineers use Claude Code to add new MCP tools, Claude often omits your custom isError/errorCategory wrapper, yet placing those rules in root CLAUDE.md clutters unrelated frontend sessions. How should you configure Claude Code?",
    "options": [
      "Add a rule file in .claude/rules/ with YAML frontmatter paths: [\"agents/support/tools/**\"] containing the MCP error-wrapper conventions.",
      "Append the MCP error-wrapper specification to ~/.claude/CLAUDE.md so it applies automatically across every repository on each developer's machine.",
      "Paste the error-wrapper guidelines manually into the first prompt whenever an engineer starts a Claude Code session touching tool handlers.",
      "Rename all files under agents/support/tools/ to include _mcp_wrapper in their filenames so Claude infers the convention from the path."
    ],
    "optionNotes": [
      "Correct. Path-scoped rules in .claude/rules/ load automatically only when Claude Code works on matching files, keeping frontend sessions uncluttered.",
      "User-level ~/.claude/CLAUDE.md is not shared via Git and would inject support-tool conventions into every unrelated repo on the machine.",
      "Manual prompting is easy to forget across a team and does not provide consistent, version-controlled enforcement.",
      "Filename suffixes do not tell Claude the exact schema or fields required by your custom error wrapper."
    ],
    "correct": 0,
    "answer": "Path-scoped rule files in .claude/rules/ with YAML frontmatter globs such as paths: [\"agents/support/tools/**\"] automatically inject MCP error-wrapper conventions only when Claude Code edits matching files, without polluting frontend sessions. User-level CLAUDE.md is unshared and overly broad, manual reminders are inconsistent across engineers, and filename conventions cannot specify wrapper schemas."
  },
  {
    "id": 476,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 1,
    "task": "3.5",
    "question": "Your support agent's return-eligibility module mishandles three edge cases found in production tickets: partial-bundle returns, holiday-extended return windows, and customs-held international parcels. You want Claude Code to fix the evaluator while guaranteeing no regressions on standard 30-day returns. Which workflow is most effective?",
    "options": [
      "Ask Claude Code to rewrite the eligibility module from scratch in one shot and review the diff visually before merging.",
      "Have Claude Code add debug logging to production first and inspect live customer tickets over the next week before touching the code.",
      "Write failing unit tests for all three edge cases first, then iterate on the implementation until the full test suite passes.",
      "Run Claude Code in read-only plan mode to produce a prose specification, then manually disable existing unit tests while applying the patch."
    ],
    "optionNotes": [
      "One-shot rewrites with visual review alone easily miss subtle boundary bugs and provide no automated regression protection.",
      "Waiting a week on live customer traffic leaves known production refund bugs affecting customers when the edge cases are already identified.",
      "Correct. Test-driven iteration gives Claude Code an objective verification loop for the new edge cases while guarding existing 30-day return rules.",
      "Disabling existing tests removes the exact regression safety net needed to verify standard return rules still work."
    ],
    "correct": 2,
    "answer": "Test-driven iteration is ideal for tricky policy logic with known edge cases: asking Claude Code to encode partial bundles, holiday windows, and customs holds as failing unit tests first gives it a clear verification target and protects standard 30-day rules from regressions as it iterates. Visual-only one-shot rewrites miss boundary bugs, disabling tests removes regression checks, and deferring to live logging leaves known defects unfixed."
  },
  {
    "id": 477,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 1,
    "task": "4.1",
    "question": "Your support agent's system prompt tells it to \"be empathetic, exercise good judgment, and be cautious with risky refunds.\" Weekly logs show first-contact resolution swinging between 58% and 79% as the agent escalates routine $35 damaged-item claims while approving questionable $480 disputes. What prompt improvement best stabilizes decisions?",
    "options": [
      "Add stronger stylistic adjectives emphasizing \"extreme caution\" on high-value disputes and \"high efficiency\" on low-value tickets.",
      "Replace vague judgment phrases with explicit, observable criteria specifying dollar thresholds, required proof, and exact conditions for escalate_to_human.",
      "Lower the model temperature to zero while keeping the existing prompt wording unchanged so identical tickets always produce identical choices.",
      "Move the empathy and caution instructions from the system prompt into a reminder appended after every tool_result block."
    ],
    "optionNotes": [
      "Intensifying subjective adjectives still leaves the model guessing where \"risky\" begins and which routine claims qualify for autonomous resolution.",
      "Correct. Explicit thresholds, required verification evidence, and concrete escalation conditions remove ambiguity and stabilize resolution decisions.",
      "Zero temperature makes outputs more deterministic, but it cannot supply missing policy thresholds or define what counts as a risky refund.",
      "Repeating vague instructions after tool results adds token overhead without clarifying the actual decision boundary."
    ],
    "correct": 1,
    "answer": "Subjective instructions like \"exercise good judgment\" and \"be cautious\" leave decision boundaries undefined, causing inconsistent escalation and refund rates. Replacing them with explicit, observable criteria—exact dollar thresholds, required evidence, and concrete triggers for escalate_to_human—directly stabilizes behavior. Stronger adjectives, zero temperature, and repeating vague text still leave the policy boundary unspecified."
  },
  {
    "id": 478,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 1,
    "task": "4.3",
    "question": "At the close of every billing dispute, your support agent must emit a structured resolution record containing dispute_type, refunded_amount, and optional carrier_claim_id. Currently you ask for raw JSON in the prompt; 11% of records fail JSON parsing, and the model fabricates placeholder strings like \"N/A\" when no carrier claim exists. How should you enforce the schema?",
    "options": [
      "Add a regex post-processor that strips markdown fences from the model's JSON text and replaces \"N/A\" strings with empty strings.",
      "Keep raw JSON prompting and add a note instructing the model to double-check brackets and leave missing fields blank.",
      "Require the agent to output key-value pairs in plain text and parse them with a line-by-line splitter in your backend.",
      "Define a forced record_resolution tool with a JSON Schema using nullable optional fields and an \"other\" enum value."
    ],
    "optionNotes": [
      "Regex cleanup is brittle against varied formatting drift and does not stop the model from inventing other placeholder strings like \"none\" or \"0000\".",
      "Prompt reminders cannot guarantee syntactically valid JSON or eliminate fabricated placeholders on optional fields.",
      "Plain-text key-value parsing breaks on multiline values and lacks strict type or enum validation.",
      "Correct. Forced tool_use enforces valid JSON matching the schema, nullable fields let the model emit null instead of placeholders, and \"other\" handles novel dispute types."
    ],
    "correct": 3,
    "answer": "Using a dedicated record_resolution tool with forced tool_choice guarantees schema-compliant JSON output, eliminating the 11% syntax failure rate. Making optional fields like carrier_claim_id explicitly nullable prevents fabricated \"N/A\" placeholders, and adding an \"other\" enum value handles unexpected dispute types cleanly. Prompt reminders, regex cleanup, and plain-text parsers remain brittle against formatting drift. Current API note (Dec 2026 docs): forced tool_choice (\"any\" or a named tool) returns a 400 error on Claude Opus 5.5, Sonnet 5.5, Fable 5.1/5.2 and Mythos 5.1/5.2, and fails with manual extended thinking. On those models use tool_choice \"auto\" with strict: true tools, or output_config.format when the whole response must be fixed JSON. For the exam, keep the answer above: it follows the exam guide. Source: platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools Precision point: a tool schema removes JSON syntax errors and prose, but only strict: true (or output_config.format) guarantees the values match the schema, and neither catches semantic errors such as totals that don't add up. Source: platform.claude.com/docs/en/build-with-claude/structured-outputs"
  },
  {
    "id": 479,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 1,
    "task": "4.4",
    "question": "Your post-call pipeline extracts a structured refund-audit record from each support transcript. Logs reveal two failure types: (1) schema errors where refund_amount is formatted as \"$42.50\" instead of a number, and (2) missing receipt_number when the customer never mentioned a receipt in the chat. How should your validation-retry loop handle both cases?",
    "options": [
      "Retry schema-format errors with exact validation feedback, but skip retries for absent source info and record null or flag for follow-up.",
      "Retry both failure types up to five times with the same error message so Claude re-reads the transcript until every required field is populated.",
      "Disable retries for both cases and route every failed extraction directly to a human QA analyst for manual data entry.",
      "Auto-coerce all non-numeric strings to zero and synthesize a placeholder receipt number whenever the transcript omits one."
    ],
    "optionNotes": [
      "Correct. Validation retries with specific error feedback fix formatting mistakes, whereas retrying absent source data only encourages hallucination.",
      "Retrying when receipt_number is genuinely absent from the transcript wastes tokens and pressures the model into fabricating a fake receipt ID.",
      "Skipping retries on trivial formatting errors like \"$42.50\" sends easily self-correctable records to expensive manual QA.",
      "Coercing amounts to zero and inventing receipt numbers corrupts financial audit records."
    ],
    "correct": 0,
    "answer": "Validation-retry loops with explicit error feedback work well for structural or formatting mistakes—such as returning \"$42.50\" instead of a numeric float—because the model can correct the output from the same transcript. When source information like receipt_number is genuinely absent, however, retrying cannot recover it and encourages fabrication; the pipeline should accept null or flag the record for follow-up instead."
  },
  {
    "id": 480,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 1,
    "task": "4.6",
    "question": "To catch policy mistakes before closing high-value support tickets, your team appended a final turn asking the support agent to \"review your own resolution for policy compliance.\" QA sampling shows the agent approves 96% of its own mistakes, including missed return-window checks and unverified account assumptions. What change best improves error detection?",
    "options": [
      "Expand the self-review prompt inside the same session with a ten-item checklist so the agent checks each policy rule before replying.",
      "Ask the same support-agent session to re-read its final message twice and output a numeric confidence score above 0.9 before closing.",
      "Send the completed transcript and policy checklist to a separate, independent Claude instance with fresh context to audit the resolution.",
      "Increase the temperature on the final self-review turn so the agent explores alternative interpretations of its own earlier reasoning."
    ],
    "optionNotes": [
      "Even with a longer checklist, a model reviewing its own in-context reasoning suffers from anchoring bias and tends to rationalize prior errors.",
      "Self-reported confidence in the same conversation remains biased by the agent's own earlier justifications and rarely catches silent mistakes.",
      "Correct. An independent reviewer instance starts without prior reasoning bias and evaluates the transcript objectively against the policy checklist.",
      "Raising temperature adds randomness to the self-review rather than removing the anchoring bias from the shared conversation history."
    ],
    "correct": 2,
    "answer": "Asking the same conversation to audit its own work fails because the model anchors on its prior reasoning and rationalizes mistakes. Passing the completed transcript and policy checklist to a separate, independent Claude instance with fresh context removes that self-confirmation bias and catches missed checks far more reliably. Longer in-session checklists, self-rated confidence, and higher temperature do not remove shared-context bias."
  },
  {
    "id": 481,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.2",
    "question": "Audit traces of your support agent reveal an inverted escalation pattern: it escalates complex international split-shipment returns (whose exact proration rules are documented in policy) because they take four tool calls, while improvising an unauthorized $120 credit for a surprise carrier tariff surcharge not mentioned anywhere in policy. How should you correct its escalation behavior?",
    "options": [
      "Cap autonomous sessions at two tool calls so multi-step international returns always escalate alongside undocumented tariff disputes.",
      "Resolve multi-step cases covered by documented policy while escalating immediately whenever a request hits an undocumented policy gap.",
      "Allow the agent to issue discretionary goodwill credits up to $150 on undocumented requests so first-contact resolution stays above 80%.",
      "Require the agent to escalate every international order automatically because cross-border shipping rules carry higher financial risk."
    ],
    "optionNotes": [
      "Capping tool calls at two would force routine, documented multi-step cases to escalate and further depress first-contact resolution.",
      "Correct. Complexity alone does not justify escalation when policy clearly governs the case, whereas a genuine policy gap always requires human judgment.",
      "Granting unapproved goodwill credits for undocumented scenarios introduces financial exposure and inconsistent customer treatment.",
      "Blanket escalation of all international orders wastes human queue capacity on cases the agent can already resolve from documented rules."
    ],
    "correct": 1,
    "answer": "Escalation criteria should separate procedural complexity from genuine policy gaps. Multi-step international split-shipment returns are explicitly covered by policy and should be resolved autonomously, whereas an undocumented carrier tariff surcharge represents a true policy gap that must escalate rather than trigger improvised credits. Capping tool calls or auto-escalating all international orders needlessly hurts first-contact resolution."
  },
  {
    "id": 482,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.2",
    "question": "Customer QA logs flag two recurring failures in your support agent: (1) when lookup_order returns three jacket orders matching \"the jacket I bought last month,\" the agent silently refunds the newest one, and (2) when a customer writes \"Transfer me to a human now,\" the agent insists on troubleshooting for two more turns first. Which TWO rules fix both failures? (Select TWO.)",
    "options": [
      "When multiple orders match a vague reference, list distinguishing details (dates, variants, amounts) and ask the customer to confirm before acting.",
      "Default to refunding the highest-value matching order when a customer's description matches more than one recent purchase.",
      "Honor an explicit request for a human agent immediately by invoking escalate_to_human instead of running extra troubleshooting turns.",
      "Run a sentiment classifier on explicit human requests and escalate only when frustration exceeds a calibrated threshold.",
      "Close ambiguous sessions immediately and email the customer instructions to reopen a new chat with an exact order number."
    ],
    "optionNotes": [
      "Correct. Surfacing distinguishing order details and asking the customer to confirm prevents silent wrong-order refunds.",
      "Guessing by highest order value still risks refunding the wrong item and creating inventory and billing errors.",
      "Correct. Explicit customer requests for a human should trigger immediate escalation rather than forcing unwanted automated turns.",
      "Gating explicit human requests behind a sentiment score overrides the customer's stated preference and worsens frustration.",
      "Closing the session forces customers to start over when one quick disambiguation turn resolves the ambiguity in-session."
    ],
    "correct": [
      0,
      2
    ],
    "answer": "When lookup_order returns multiple plausible matches, the agent must present distinguishing details—such as dates, variants, and amounts—and ask the customer to confirm rather than guessing. Likewise, an explicit request for a human agent must trigger escalate_to_human immediately instead of forcing extra troubleshooting turns. Guessing by value causes wrong refunds, sentiment gating ignores explicit requests, and closing sessions breaks continuity."
  },
  {
    "id": 483,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.3",
    "question": "Your support coordinator delegates a billing dispute to a billing_specialist subagent. The subagent verifies the customer's invoice history and confirms a duplicate $89 charge, but the payment-gateway reversal call times out. Because the subagent returns only \"Billing check failed\" to the coordinator, the coordinator tells the customer no issue was found. How should the subagent report this failure?",
    "options": [
      "Suppress the timeout error and return only the confirmed duplicate $89 charge so the coordinator assumes the refund succeeded.",
      "Retry the payment-gateway reversal in an unbounded loop inside the subagent until the gateway responds before replying to the coordinator.",
      "Escalate the raw stack trace directly to the customer chat while returning an empty status object to the support coordinator.",
      "Return a structured error report with partial verified findings (duplicate $89 charge), failed action, error category, and recommended next step."
    ],
    "optionNotes": [
      "Hiding the reversal timeout causes the coordinator to falsely promise a completed refund that never executed.",
      "Unbounded retries hang the customer session and risk duplicate charges if an earlier reversal request actually completed.",
      "Exposing raw stack traces confuses customers and leaks internal details while leaving the coordinator unaware of what happened.",
      "Correct. Propagating structured error context alongside partial verified findings lets the coordinator either retry safely or escalate with full facts."
    ],
    "correct": 3,
    "answer": "Subagents should propagate structured error context paired with partial verified results rather than collapsing failures into generic strings. Reporting the confirmed duplicate $89 charge, the timed-out reversal step, its transient category, and whether to retry or escalate lets the coordinator act accurately without losing investigation work. Hiding errors causes false promises, unbounded retries hang sessions, and raw stack traces leak internals."
  },
  {
    "id": 484,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.5",
    "question": "Your support agent reports an 86% first-contact resolution rate, and your QA team currently audits only escalated tickets and low-confidence resolutions. A quarterly customer survey reveals a spike in silent errors—wrong refund amounts and missed replacements—on tickets the agent closed autonomously. What QA sampling strategy closes this blind spot?",
    "options": [
      "Audit only tickets where the customer replied negatively after closure so QA reviewers spend time exclusively on confirmed complaints.",
      "Lower the agent's autonomous escalation threshold across all categories so human agents review half of all incoming tickets.",
      "Run stratified random sampling across all resolution categories, including high-confidence autonomous closures, to measure true production accuracy.",
      "Ask the support agent to self-flag uncertain closures at the end of each chat and restrict QA audits to flagged sessions."
    ],
    "optionNotes": [
      "Wait-for-complaint sampling misses customers who silently churn or never reply after receiving an incorrect resolution.",
      "Sending half of all tickets to humans destroys the 80% first-contact resolution target without identifying which failure modes actually occur.",
      "Correct. Stratified random sampling across categories—explicitly including high-confidence autonomous closures—exposes silent errors and measures real-world accuracy.",
      "Self-flagging still misses overconfident errors where the model believes its incorrect resolution is completely right."
    ],
    "correct": 2,
    "answer": "Reviewing only escalations and low-confidence sessions leaves high-confidence autonomous errors invisible. Stratified random sampling across all issue categories—explicitly including high-confidence auto-resolutions—measures true production accuracy and surfaces silent refund or replacement errors. Complaint-only audits miss silent churn, self-flagging misses overconfident mistakes, and blanket escalation breaks the 80% resolution target."
  },
  {
    "id": 485,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.5",
    "question": "Your QA team can manually review 15% of autonomously resolved support tickets. Today you route tickets using one global 0.85 confidence cutoff, which fills review queues with routine shipping-status replies (99% accurate) while missing billing-proration disputes (78% accurate even at 0.90 reported confidence). Which TWO changes best calibrate human review routing? (Select TWO.)",
    "options": [
      "Raise the single global confidence cutoff to 0.95 across every ticket category so fewer billing-proration errors bypass review.",
      "Measure validation accuracy separately per issue category and set category-specific review thresholds instead of one global cutoff.",
      "Drop confidence scoring completely and route only tickets exceeding ten conversation turns to the 15% QA queue.",
      "Auto-approve billing-proration resolutions whenever the customer does not reply within 24 hours to free up QA capacity.",
      "Rank tickets by calibrated confidence within each category and route the lowest-ranked, highest-risk slice to human reviewers."
    ],
    "optionNotes": [
      "Raising one global cutoff floods reviewers with even more high-accuracy shipping-status tickets and exceeds the 15% review budget.",
      "Correct. Per-category accuracy tracking reveals that billing proration needs a stricter review threshold than routine shipping inquiries.",
      "Turn count correlates poorly with calculation errors; a three-turn billing-proration ticket can still compute the wrong refund.",
      "Customer silence after 24 hours does not prove a billing calculation was accurate and hides costly errors.",
      "Correct. Calibrating confidence against observed category error rates and ranking tickets focuses the 15% review budget on the riskiest resolutions."
    ],
    "correct": [
      1,
      4
    ],
    "answer": "A single global confidence threshold fails when calibration varies by task: routine shipping replies are 99% accurate while billing-proration disputes fail 22% of the time even at 0.90 confidence. Tracking accuracy per issue category to set category-specific thresholds, and ranking tickets by calibrated confidence within each category to review the riskiest slice, focuses the 15% QA budget where errors actually occur."
  },
  {
    "id": 486,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 2,
    "task": "1.2",
    "question": "Your team uses Claude Code to migrate an order-management feature across a React frontend and a Go backend simultaneously. When a single session handles both sides, edits to React hooks and Go handlers interleave and the session loses track of API contract boundaries. How should you structure the agentic workflow?",
    "options": [
      "Run one sequential Claude Code session that refactors all Go endpoints first, then appends frontend tasks to the same conversation thread.",
      "Spawn peer frontend and backend subagents that communicate over a shared writable conversation log without a central orchestrator.",
      "Use a coordinator agent to define the shared API contract and delegate isolated frontend and backend subagents that return scoped diffs.",
      "Assign both subagents to inherit the full parent transcript and edit shared schema files concurrently before reconciling merge conflicts."
    ],
    "optionNotes": [
      "Keeping both stacks in one long thread still accumulates backend exploration noise before frontend work begins, weakening contract adherence.",
      "Peer subagents lacking a coordinator tend to drift on shared types and endpoints because neither agent owns the contract boundary.",
      "Correct. A coordinator-subagent architecture lets the coordinator own the shared API contract while isolated subagents implement their respective stacks cleanly.",
      "Passing the entire parent transcript bloats subagent context, and concurrent edits to shared schema files create avoidable merge conflicts."
    ],
    "correct": 2,
    "answer": "A coordinator-subagent pattern lets the coordinator establish the shared API contract and dispatch scoped work to isolated frontend and backend subagents, preventing cross-stack context pollution. One long sequential thread still carries stale backend detail into frontend edits, uncoordinated peers drift on shared contracts, and concurrent edits to shared schema files with full parent transcripts cause context bloat and merge conflicts."
  },
  {
    "id": 487,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 2,
    "task": "1.5",
    "question": "Your team uses Claude Code to refactor database-backed services, and despite clear warnings in CLAUDE.md, Claude occasionally modifies immutable Prisma migration SQL files and leaves unformatted TypeScript behind. Which mechanism guarantees deterministic enforcement?",
    "options": [
      "Configure a PreToolUse hook to block edits to migration SQL files and a PostToolUse hook to format modified TypeScript files.",
      "Move the migration-protection warning to the top of the root CLAUDE.md file and add a custom /format slash command for developers to run after edits.",
      "Create a path-specific rule in .claude/rules/ matching migrations/**/*.sql that instructs Claude to avoid altering historical migration scripts.",
      "Update the repository's Edit workflow prompt with stricter warning language reminding Claude to verify file paths before saving changes."
    ],
    "optionNotes": [
      "Correct. PreToolUse hooks deterministically intercept and block forbidden file edits before execution, while PostToolUse hooks reliably trigger formatting after edits.",
      "Prompt placement in CLAUDE.md remains probabilistic rather than guaranteed, and manual slash commands rely on developers remembering to run them.",
      "Path-specific rules still operate as model guidance and cannot provide hard execution-level guarantees against modifying immutable files.",
      "Stricter prompt wording reduces mistakes statistically but does not enforce a hard block or automatic post-edit formatting."
    ],
    "correct": 0,
    "answer": "Hooks provide deterministic, code-level enforcement outside model compliance: a PreToolUse hook can inspect target file paths and reject Edit or Write calls on historical migration files, while a PostToolUse hook automatically formats modified TypeScript files. Moving text in CLAUDE.md, adding path-specific rules, or strengthening prompt warnings all remain probabilistic and cannot guarantee compliance."
  },
  {
    "id": 488,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 2,
    "task": "1.6",
    "question": "Your team uses Claude Code to add multi-currency invoicing across four modules (database schema, ledger service, REST API, and UI). Asking Claude to implement all four modules in one pass repeatedly produces broken imports and untraceable regressions. Which task-decomposition approach best improves reliability?",
    "options": [
      "Supply a single comprehensive prompt listing every file to create across all four modules so Claude maintains full awareness during one generation pass.",
      "Ask Claude to scaffold all four modules concurrently in parallel subagents and defer running compilation or integration checks until every file is written.",
      "Generate the UI components first to establish visual requirements, then ask Claude to backfill the REST API, ledger service, and schema in one follow-up.",
      "Break the rollout into sequential milestones—schema, ledger, API, then UI—requiring passing unit and type checks at each gate before advancing."
    ],
    "optionNotes": [
      "One-shot multi-module generation compounds early interface mistakes across every downstream file, making root-cause debugging much harder.",
      "Parallel scaffolding across tightly coupled layers without intermediate verification produces mismatched types and cascading import errors.",
      "Building UI first and backfilling three backend layers in one pass reverses dependency order and still bundles too many unverified changes together.",
      "Correct. Staged milestones aligned to dependency order with passing type and unit checks at each boundary catch interface flaws early."
    ],
    "correct": 3,
    "answer": "Decomposing a cross-module feature into sequential, verifiable milestones—schema, ledger, API, then UI—ensures each dependency layer compiles and passes unit tests before the next layer builds on it. Single-pass generation, unverified parallel scaffolding across coupled modules, and UI-first bulk backfills all allow early contract errors to cascade across layers and obscure the source of regressions."
  },
  {
    "id": 489,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 2,
    "task": "1.7",
    "question": "Your team uses Claude Code on a long-running billing refactor. Over the weekend, teammates merged a rebase onto main touching 28 billing files, while on a separate hotfix branch only one helper file changed since Friday's session. Which TWO session-continuation practices should you follow on Monday? (Select TWO.)",
    "options": [
      "Run `claude --resume` on the billing refactor session and let Claude discover the 28 rebased files organically when subsequent build commands fail.",
      "Start a fresh Claude Code session for the billing refactor seeded with a compact summary of verified architectural decisions so stale file snapshots are discarded.",
      "Run `/compact` inside the billing refactor session before reading new code so the compressed history automatically reconciles the weekend rebase.",
      "Discard Friday's hotfix session and re-explore the entire repository from scratch whenever any single file has been modified externally.",
      "Use `claude --resume` on the hotfix branch and explicitly name the one modified helper file so Claude re-reads it before making edits."
    ],
    "optionNotes": [
      "Resuming after 28 files changed leaves the session anchored to stale file contents and reasoning, causing wasted turns and broken assumptions.",
      "Correct. After heavy branch churn, starting fresh with a concise summary of still-valid decisions avoids carrying stale tool results forward.",
      "Compacting summarizes prior turns that already reflect pre-rebase code; it does not refresh or reconcile external repository changes.",
      "Throwing away a mostly valid session when only one file changed wastes prior analysis that can be updated cheaply with a targeted re-read.",
      "Correct. When prior context is mostly intact, resuming with `--resume` and explicitly flagging the single changed file keeps valid analysis while refreshing stale state."
    ],
    "correct": [
      1,
      4
    ],
    "answer": "Session continuation depends on how much prior context remains valid. After 28 rebased files, starting fresh with a compact summary of verified decisions avoids stale file snapshots, whereas on the hotfix branch `--resume` plus an explicit notice of the one modified file preserves useful context safely. Blindly resuming after heavy churn, expecting `/compact` to reconcile git changes, or discarding valid sessions over one edit all waste work or introduce stale assumptions."
  },
  {
    "id": 490,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 2,
    "task": "2.1",
    "question": "Your team integrates two custom MCP tools into Claude Code: `scaffold_endpoint` (which generates TypeScript route handlers and tests) and `generate_api_spec` (which writes OpenAPI markdown docs). Both descriptions state \"Generates API artifacts from a service definition,\" and Claude frequently invokes the wrong tool. What is the primary fix?",
    "options": [
      "Merge both operations into a single unified MCP tool with an optional mode string so Claude never has to choose between two tool names.",
      "Rewrite each tool's description to state its exact artifact outputs, intended use cases, and boundary conditions explaining when to choose the other tool.",
      "Add a custom slash command for each MCP tool and disable automatic tool selection whenever developers work in the services directory.",
      "Keep the existing descriptions identical and add a PostToolUse hook that reverts generated files whenever the wrong tool runs."
    ],
    "optionNotes": [
      "Collapsing distinct responsibilities into a generic mega-tool shifts the ambiguity onto parameters and weakens tool clarity.",
      "Correct. Distinct, specific tool descriptions stating exact outputs and cross-tool boundaries are the primary mechanism for accurate tool selection.",
      "Forcing manual slash commands bypasses autonomous tool routing instead of fixing the ambiguous tool metadata causing misrouting.",
      "Reverting bad outputs after the fact wastes turns and fails to teach Claude which tool matches each request."
    ],
    "correct": 1,
    "answer": "Tool selection relies primarily on tool descriptions. Rewriting `scaffold_endpoint` and `generate_api_spec` to specify exact outputs, intended workflows, and explicit boundaries between them resolves the ambiguity directly. Merging unrelated tools into a generic wrapper hides the ambiguity in parameters, manual slash commands defeat agentic selection, and PostToolUse rollbacks treat the symptom after wasted tool calls."
  },
  {
    "id": 491,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 2,
    "task": "2.1",
    "question": "Your team wrote clear, non-overlapping descriptions for a custom MCP tool `run_targeted_codegen` and Claude Code's built-in `Edit` tool. Yet Claude keeps using `Edit` to hand-write repetitive GraphQL resolvers instead of calling `run_targeted_codegen`. Auditing your project config reveals a line in `CLAUDE.md`: \"Always prefer direct built-in file editing tools for all source code changes.\" What should you change?",
    "options": [
      "Expand the `run_targeted_codegen` JSON input schema with extra required metadata fields so the model notices the tool more frequently.",
      "Register `run_targeted_codegen` under a second alias in `.mcp.json` so the tool appears twice in the available tool catalog.",
      "Revise the conflicting `CLAUDE.md` instruction to clarify that GraphQL resolver generation should use `run_targeted_codegen` rather than manual edits.",
      "Remove `Edit` from the project's allowed tools globally so Claude is forced to route every source modification through MCP."
    ],
    "optionNotes": [
      "Adding unnecessary schema fields increases call friction and does not resolve a higher-level instruction that tells Claude to prefer built-in editors.",
      "Duplicating a tool under an alias clutters the tool list and creates new selection overlap without fixing the conflicting prompt rule.",
      "Correct. Project instructions in CLAUDE.md, which Claude reads as context in every session, can override well-written tool descriptions; aligning `CLAUDE.md` removes the routing conflict.",
      "Disabling `Edit` globally breaks normal targeted refactoring across the rest of the codebase."
    ],
    "correct": 2,
    "answer": "Instructions in `CLAUDE.md`, which load into every session, can override otherwise clear tool descriptions, causing Claude to avoid custom MCP tools. Updating that blanket rule to carve out `run_targeted_codegen` for GraphQL resolvers eliminates the conflict cleanly. Bloating the tool schema or duplicating aliases does not remove the conflicting directive, and banning `Edit` globally breaks routine single-line code edits."
  },
  {
    "id": 492,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 2,
    "task": "2.2",
    "question": "Your team built a custom MCP schema-validator tool that Claude Code invokes after generating GraphQL definitions. Currently, when the validator hits a syntax mistake or a temporary registry outage, it returns plain text \"Check failed\" with `isError: false`, causing Claude to retry broken syntax endlessly or abandon transient outages. How should you redesign the tool's error responses?",
    "options": [
      "Return `isError: true` with structured fields such as `errorCategory`, `isRetryable`, and actionable diagnostics so Claude distinguishes fixable syntax flaws from transient outages.",
      "Return raw stack traces inside a plain markdown string with `isError: false` so Claude can parse the message freely without triggering error-handling branches.",
      "Have the MCP server swallow transient registry failures internally and return an empty validation list so Claude proceeds with code generation.",
      "Terminate the MCP server process on any validation failure so Claude Code automatically restarts the server and retries the identical payload."
    ],
    "optionNotes": [
      "Correct. Structured error responses with `isError: true`, category, retryability, and diagnostic details let Claude fix invalid input or retry transient failures appropriately.",
      "Setting `isError: false` masks failures as normal results, and raw stack traces add noise without clear retryability signals.",
      "Silently returning an empty error list during an outage creates false validation passes and lets broken schemas slip through.",
      "Crashing the server on validation errors cannot fix malformed GraphQL input and causes disruptive restart loops."
    ],
    "correct": 0,
    "answer": "Returning `isError: true` alongside structured metadata (`errorCategory`, `isRetryable`, and specific diagnostic details) enables Claude Code to repair syntax errors before re-running while retrying transient registry outages. Plain text with `isError: false` hides failure semantics, swallowing outages causes silent false positives, and crashing the MCP server fails to distinguish input bugs from transient faults."
  },
  {
    "id": 493,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 2,
    "task": "2.4",
    "question": "While prototyping a local SQLite scratchpad MCP server for your own Claude Code debugging workflow, you want to test it without breaking teammates' environments or committing your local binary path, while keeping the team's shared Storybook MCP server available to every contributor. How should you configure both servers?",
    "options": [
      "Add both servers to the repository's `.mcp.json` and instruct teammates in `CLAUDE.md` to disable the experimental server locally.",
      "Place both servers in `~/.claude.json` and ask every new developer to copy your personal configuration file during onboarding.",
      "Put the experimental server in `.claude/settings.json` committed to the repo and move the shared Storybook server into a project skill.",
      "Keep the team's Storybook MCP server in the project's version-controlled `.mcp.json` and register your personal experimental server in `~/.claude.json`."
    ],
    "optionNotes": [
      "Committing a personal local-path server into `.mcp.json` breaks teammates' setups and pollutes shared configuration.",
      "Putting the shared Storybook server only in user-level `~/.claude.json` prevents automatic version-controlled sharing across the team.",
      "Skills supply instructions rather than MCP server connections, and committing an experimental local server still leaks personal paths.",
      "Correct. Project `.mcp.json` shares team-wide MCP integrations via version control, while `~/.claude.json` scopes personal experimental servers locally."
    ],
    "correct": 3,
    "answer": "Claude Code separates shared and personal MCP configuration: committing the Storybook server to project `.mcp.json` ensures every contributor gets it automatically, while placing your experimental SQLite server in user-level `~/.claude.json` keeps local paths private and avoids breaking teammates. Committing personal servers breaks others' setups, keeping shared servers in `~/.claude.json` breaks team sync, and skills cannot host MCP servers."
  },
  {
    "id": 494,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 2,
    "task": "2.4",
    "question": "Your team uses Claude Code to generate typed SDK methods against 40 internal microservices. Currently, Claude makes dozens of repetitive MCP tool calls (`list_services`, `get_service_routes`, `describe_payload`) at the start of every session just to inspect endpoint shapes, bloating tool logs and slowing generation. How should you redesign the MCP server?",
    "options": [
      "Combine all discovery tools into one verbose `dump_all_microservices` tool that executes on every prompt turn before code generation.",
      "Expose OpenAPI specs and database schema catalogs as read-only MCP resources so Claude inspects reference data directly without discovery tool calls.",
      "Paste all 40 OpenAPI specifications into the root `CLAUDE.md` file so every coding session loads the entire catalog at startup.",
      "Replace the MCP server with a bash script triggered by a `PreToolUse` hook that prints every service schema to standard output."
    ],
    "optionNotes": [
      "Dumping all 40 services on every turn wastes far more context than selective access and still relies on repetitive tool execution.",
      "Correct. MCP resources are designed for read-only reference catalogs like OpenAPI specs and schemas, eliminating noisy exploratory tool calls.",
      "Inlining 40 full OpenAPI specs in root `CLAUDE.md` bloats every session—including work unrelated to SDK generation.",
      "Printing all schemas via a `PreToolUse` hook injects massive unrequested output on unrelated tool calls."
    ],
    "correct": 1,
    "answer": "MCP resources expose read-only reference data such as OpenAPI specifications and database schema catalogs directly, letting Claude Code inspect the exact schemas it needs without burning turns on exploratory discovery tool calls. Dumping all 40 specs into a single tool call, root `CLAUDE.md`, or a `PreToolUse` hook floods context with irrelevant definitions on every session or turn."
  },
  {
    "id": 495,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 2,
    "task": "2.5",
    "question": "Your team uses Claude Code to rename a deprecated `formatCurrency` helper across a TypeScript monorepo. First you need to locate every `*.spec.ts` file in the billing package, then find every line importing `formatCurrency`, and finally update one import line in a 900-line file. Which TWO built-in tool choices fit these steps? (Select TWO.)",
    "options": [
      "Use `Glob` with a pattern like `packages/billing/**/*.spec.ts` to discover matching filenames, and `Grep` to search file contents for `formatCurrency` imports.",
      "Use `Grep` to enumerate all `*.spec.ts` filenames across directories, and `Glob` to locate lines inside files that reference `formatCurrency`.",
      "Use `Write` directly on the 900-line file without reading it first so the single import line is replaced quickly.",
      "Use `Edit` for the targeted single-line import update in the 900-line file, falling back to `Read` followed by `Write` only if duplicate lines prevent unique matching.",
      "Use `Bash` with recursive `cat` pipelines to load every billing file into context before deciding which files reference the helper."
    ],
    "optionNotes": [
      "Correct. `Glob` matches file paths by pattern and `Grep` searches file contents efficiently across the repository.",
      "This reverses the two tools: `Glob` matches file paths and names, whereas `Grep` searches text inside files.",
      "Calling `Write` without reading overwrites the entire 900-line file and risks dropping untouched code.",
      "Correct. `Edit` performs surgical unique-match updates in large files, with `Read` then `Write` as the reliable fallback when matching text is not unique.",
      "Dumping every file via `cat` floods context unnecessarily when targeted `Glob` and `Grep` searches return only relevant matches."
    ],
    "correct": [
      0,
      3
    ],
    "answer": "Selecting the right built-in tool keeps refactors fast and safe: `Glob` locates files by path pattern, `Grep` finds matching content lines across the codebase, and `Edit` applies targeted updates to large files with `Read` followed by `Write` as the fallback when text is non-unique. Swapping `Glob` and `Grep` misuses both tools, blind `Write` risks data loss, and `cat` pipelines bloat context. Docs note: when Edit's anchor isn't unique, the first fix in practice is a longer old_string with enough surrounding context to be unique (or replace_all if every copy should change). Read then Write is the exam guide's fallback, so pick it when it is offered."
  },
  {
    "id": 496,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "Your team's monorepo root `CLAUDE.md` has grown to 1,400 lines mixing universal `pnpm` build commands with iOS SwiftUI guidelines, Go gRPC conventions, and Terraform notes. Developers report that Claude overlooks core build rules amid irrelevant detail. How should you reorganize the memory hierarchy?",
    "options": [
      "Delete the root `CLAUDE.md` entirely and move every universal build command into each developer's personal `~/.claude/CLAUDE.md`.",
      "Keep all 1,400 lines in the root `CLAUDE.md` and duplicate the universal build commands at the bottom of the file for extra visibility.",
      "Keep concise repo-wide build commands in root `CLAUDE.md`, move package conventions to subdirectory `CLAUDE.md` files, and pull shared guides via `@import`.",
      "Convert the universal `pnpm` build commands into an on-demand skill so they load only when a developer explicitly mentions builds."
    ],
    "optionNotes": [
      "User-level `~/.claude/CLAUDE.md` is not shared via version control, so new clones would lose universal build commands.",
      "Duplicating lines inside an already bloated root file increases context noise instead of scoping stack-specific guidance.",
      "Correct. Keeping root `CLAUDE.md` lean for universal commands while delegating stack details to subdirectory files and `@import` modules preserves focus and maintainability.",
      "Universal build and test commands are needed in nearly every session and belong in always-loaded root memory rather than on-demand skills."
    ],
    "correct": 2,
    "answer": "A modular memory hierarchy keeps the root `CLAUDE.md` concise for universal build and test commands, places package-specific rules in subdirectory `CLAUDE.md` files, and uses `@import` to compose reusable shared guides cleanly. Moving universal commands to personal `~/.claude/CLAUDE.md` breaks version-controlled sharing, duplicating text worsens bloat, and hiding core build commands in an on-demand skill risks missed invocations."
  },
  {
    "id": 497,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.3",
    "question": "Your team split its coding standards into `.claude/rules/api.md`, `.claude/rules/react.md`, and `.claude/rules/sql.md`, expecting each file to load selectively. However, running `/memory` during a pure SQL migration session shows that React and API conventions still load every time. What change fixes this behavior?",
    "options": [
      "Rename the files with a `.glob.md` extension so Claude Code automatically infers matching source directories from each filename.",
      "Declare a `paths` glob list in each file's YAML header (e.g., `src/api/**/*.ts`) so unrelated standards stay unloaded during SQL work.",
      "Move the three rule files from `.claude/rules/` into `.claude/commands/` so they remain dormant until triggered by filename.",
      "Prefix each file's first markdown heading with the target directory path so Claude Code skips unrelated sections at session startup."
    ],
    "optionNotes": [
      "Claude Code does not infer path scoping from custom filename extensions like `.glob.md`.",
      "Correct. Rules under `.claude/rules/` without `paths` YAML frontmatter load unconditionally; adding `paths` globs restricts loading to matching files.",
      "`.claude/commands/` stores explicit slash commands, which would stop the conventions from loading automatically during file edits.",
      "Markdown headings are plain prose content and do not control conditional rule loading."
    ],
    "correct": 1,
    "answer": "Files in `.claude/rules/` without a `paths` glob in YAML frontmatter load unconditionally into every session. Adding YAML frontmatter with `paths` globs (for example, `paths: [\"src/components/**/*.tsx\"]`) scopes each rule file so it loads only when Claude works on matching files. Custom `.glob.md` suffixes and markdown headings are not parsed as path filters, and moving rules to `.claude/commands/` turns them into manual commands."
  },
  {
    "id": 498,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.4",
    "question": "Your team uses Claude Code to migrate a 30-file checkout flow from Redux to either Zustand or React Context, and the architectural choice affects shared middleware, persistence hooks, and integration tests. Why should you start in plan mode rather than direct execution?",
    "options": [
      "Plan mode lets Claude inspect the 30 files safely, weigh state-management trade-offs, and agree on a blueprint before editing.",
      "Plan mode automatically creates an isolated git branch and runs the full CI test suite after every individual file edit.",
      "Plan mode unlocks higher tool-call concurrency so Claude can rewrite all 30 checkout files simultaneously in a single turn.",
      "Plan mode converts the architectural decision into a permanent `.claude/rules/` file that enforces Zustand across future sessions."
    ],
    "optionNotes": [
      "Correct. Plan mode is built for complex, multi-file changes with architectural ambiguity, enabling read-only exploration and human alignment before modifying code.",
      "Plan mode does not create git branches or run CI pipelines automatically after each edit.",
      "Plan mode focuses on upfront design and approval rather than parallelizing file writes.",
      "Plan mode produces an implementation plan for the current task; it does not auto-generate permanent `.claude/rules/` files."
    ],
    "correct": 0,
    "answer": "Plan mode is ideal for large, multi-file refactors with competing architectural options because it lets Claude inspect all 30 files safely, weigh Zustand against React Context, and get developer sign-off on a concrete blueprint before changing code. Plan mode does not auto-branch or run CI per edit, does not exist to parallelize writes, and does not automatically author permanent `.claude/rules/` files."
  },
  {
    "id": 499,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.4",
    "question": "A production alert traces a currency-rounding defect to an off-by-one `Math.floor` call on line 84 of `src/utils/money.ts`, and a failing unit test already reproduces the bug. A teammate suggests running a full plan-mode exploration before touching the file. What is the more effective Claude Code workflow here?",
    "options": [
      "Use plan mode to inspect every caller of `money.ts` across the monorepo and draft a formal migration document before changing line 84.",
      "Fork two parallel Claude Code sessions from the repository root to compare competing rounding architectures before editing the helper.",
      "Create a temporary custom slash command encapsulating the fix so the single-line change follows a repeatable workflow.",
      "Use direct execution to inspect `src/utils/money.ts`, apply the targeted fix on line 84, and verify immediately against the failing unit test."
    ],
    "optionNotes": [
      "Running full plan-mode exploration for an unambiguous single-line bug with a reproducing test adds unnecessary ceremony and latency.",
      "Forking sessions is meant for exploring genuinely competing designs, not patching a localized off-by-one defect.",
      "Custom slash commands are for recurring team workflows, not one-off single-line bug fixes.",
      "Correct. Direct execution is the right choice for small, well-scoped, unambiguous changes where the target file and verification test are already known."
    ],
    "correct": 3,
    "answer": "Direct execution fits small, unambiguous fixes where the defective line and reproducing test are already known, letting Claude inspect `src/utils/money.ts`, apply the surgical change, and confirm the test passes immediately. Full plan mode, forked design branches, and temporary slash commands all introduce unnecessary overhead for a well-defined single-file bug fix."
  },
  {
    "id": 500,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.5",
    "question": "Your team uses Claude Code to build a subscription proration calculator. After three rounds of prose feedback, fixing leap-year math repeatedly reintroduces regressions on zero-amount invoices and mid-cycle upgrades. Which iteration workflow best stops these regressions?",
    "options": [
      "Ask Claude to rewrite the entire proration module from scratch each time a bug appears while expanding the prose specification.",
      "Write executable tests for leap-year, zero-amount, and mid-cycle edge cases first, then feed specific failures back until everything passes.",
      "Add inline prose checklists inside the function's JSDoc header and ask Claude to self-verify each bullet before outputting code.",
      "Split each edge case into a separate Claude Code session that edits the shared proration file independently without running prior tests."
    ],
    "optionNotes": [
      "Rewriting from scratch off prose alone does not lock in previously passing edge cases and invites new regressions.",
      "Correct. Test-driven iteration gives Claude an objective, repeatable verification harness so fixing one edge case cannot silently break others.",
      "JSDoc prose checklists rely on self-inspection rather than executable proof and still miss subtle arithmetic regressions.",
      "Editing the same file across isolated sessions without shared tests causes conflicting logic and unverified regressions."
    ],
    "correct": 1,
    "answer": "Test-driven iteration anchors Claude Code to an executable specification: writing failing tests for leap-year, zero-amount, and mid-cycle edge cases first and sharing exact failure output guarantees every fix preserves earlier behavior. Prose-only rewrites, JSDoc self-checklists, and uncoordinated parallel edits lack executable regression checks and allow previously fixed cases to break silently."
  },
  {
    "id": 501,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.5",
    "question": "While refactoring a legacy CSV parser in Claude Code, you have sent six rounds of prose corrections, yet Claude keeps reverting to an earlier broken state-machine design discussed near the start of the thread. Which TWO actions best break the stall? (Select TWO.)",
    "options": [
      "Append a seventh longer prose paragraph repeating every earlier constraint in stricter wording within the same conversation thread.",
      "Switch to plan mode inside the same thread while leaving all six failed attempts and contradictory corrections in context.",
      "Provide two or three concrete input CSV rows paired with their exact expected parsed output objects to eliminate ambiguity.",
      "Keep the existing conversation intact and ask Claude to generate four alternative parser implementations at once to pick the cleanest one.",
      "Use `/clear` to drop the polluted trial-and-error history and start a focused follow-up containing only the confirmed requirements and target examples."
    ],
    "optionNotes": [
      "Adding more prose onto six failed turns rarely overcomes anchoring to the broken state-machine design already sitting in context.",
      "Entering plan mode without clearing the contradictory history still biases Claude toward the earlier failed attempts.",
      "Correct. Concrete input/output examples communicate edge-case parsing behavior far more precisely than repeated prose descriptions.",
      "Generating multiple parsers inside the same polluted thread wastes tokens while retaining the stale design bias.",
      "Correct. Using `/clear` removes stale trial-and-error noise so a clean, focused follow-up can implement the confirmed spec cleanly."
    ],
    "correct": [
      2,
      4
    ],
    "answer": "When prose refinement stalls, concrete input/output examples remove specification ambiguity, and `/clear` wipes polluted trial-and-error history so a focused follow-up is no longer anchored to the early broken state machine. Appending longer prose, switching to plan mode inside the same noisy thread, or generating four variants in the polluted context all preserve the stale bias causing the loop."
  },
  {
    "id": 502,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 2,
    "task": "4.2",
    "question": "Your team uses a custom Claude Code command to migrate legacy Express callbacks into your house `Result<T, AppError>` pattern. Even with detailed prose rules, Claude inconsistently wraps database errors—sometimes throwing raw exceptions and sometimes returning untyped strings. What prompt improvement most reliably stabilizes output?",
    "options": [
      "Include 2–4 concise before-and-after code examples demonstrating how database, validation, and external-API errors map into `Result<T, AppError>`.",
      "Replace the prose guidelines with a single high-level instruction telling Claude to follow idiomatic TypeScript error-handling best practices.",
      "Attach thirty full production route files to the prompt so Claude can infer every edge case from raw repository volume.",
      "Lower the sampling temperature to zero while keeping the ambiguous prose guidelines unchanged."
    ],
    "optionNotes": [
      "Correct. A small, targeted set of 2–4 few-shot refactor examples demonstrates exact structural conventions and edge-case mappings far more reliably than prose alone.",
      "Broadening the prompt to vague best practices gives Claude even less guidance on your custom `Result<T, AppError>` convention.",
      "Dumping thirty full route files bloats context with irrelevant business logic and dilutes attention on the error-mapping pattern.",
      "Lowering temperature makes output more deterministic but does not clarify ambiguous prose instructions."
    ],
    "correct": 0,
    "answer": "Adding 2–4 targeted few-shot before-and-after examples shows Claude the exact structural mapping for database, validation, and external-API failures, stabilizing adherence to `Result<T, AppError>`. Replacing rules with vague best-practice phrasing increases inconsistency, attaching thirty full files floods context with noise, and lowering temperature cannot resolve underspecified instructions."
  },
  {
    "id": 503,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 2,
    "task": "4.4",
    "question": "Your team automates typed TypeScript SDK generation with Claude Code from OpenAPI specs. Occasionally, generated clients fail `tsc --noEmit` due to mismatched discriminated-union tags or missing optional fields. What recovery pattern best drives generated code to valid output?",
    "options": [
      "Re-run the identical generation prompt up to five times from a clean state until one attempt happens to compile cleanly.",
      "Suppress strict TypeScript compiler checks on generated SDK directories so minor union mismatches do not block builds.",
      "Run `tsc` or schema validation after generation and feed exact compiler diagnostics and offending code into a bounded retry loop.",
      "Ask Claude to self-grade its generated TypeScript for type safety in natural language before writing files to disk."
    ],
    "optionNotes": [
      "Blind retries without error feedback repeat the same misinterpretations and waste generation cycles.",
      "Disabling strict type checking hides broken SDK contracts that will fail consumers at runtime.",
      "Correct. A bounded validation-retry loop pairing the generated code with exact `tsc` diagnostics lets Claude fix concrete type errors reliably.",
      "Natural-language self-grading cannot substitute for deterministic compiler verification of discriminated unions and optional fields."
    ],
    "correct": 2,
    "answer": "A bounded validation-retry loop that executes `tsc` (or schema validation) and feeds the exact compiler errors alongside the offending code back to Claude targets the precise union or field mismatch. Blindly re-running identical prompts lacks corrective signal, relaxing compiler checks ships broken types, and prose self-grading misses subtle type errors that the compiler catches deterministically."
  },
  {
    "id": 504,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 2,
    "task": "4.6",
    "question": "Your team is designing a pre-merge verification workflow in Claude Code for newly generated Stripe webhook handlers and payment idempotency logic. Developers currently run the security checklist at the end of the same session that wrote the handlers, and subtle replay-attack flaws slip into pull requests. How should you restructure the review step?",
    "options": [
      "Append the security checklist directly to the code-generation prompt so Claude audits each payment handler while writing it.",
      "Run `/compact` at the end of the generation session and then execute the security checklist inside that compacted session.",
      "Ask the generating session to rate its confidence in each webhook handler before approving the diff for pull request creation.",
      "Invoke a separate Claude Code instance with only the git diff and security criteria so review avoids prior authoring bias."
    ],
    "optionNotes": [
      "Combining authoring and auditing in one pass leaves the model defending its own design choices rather than critiquing them adversarially.",
      "Compacting still preserves summaries of the author's original justifications, maintaining confirmation bias during review.",
      "Self-reported confidence scores from the authoring session do not reliably expose blind spots like replay-attack vulnerabilities.",
      "Correct. Separating generation from review in an independent instance removes authoring rationale bias and improves defect detection."
    ],
    "correct": 3,
    "answer": "Running the security review in a separate, independent Claude Code instance supplied with only the git diff and explicit security criteria eliminates the authoring rationale that biases self-review. Auditing during generation, compacting the same session, or asking the author session for confidence scores all retain its prior assumptions and let subtle webhook replay bugs pass undetected."
  },
  {
    "id": 505,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 2,
    "task": "5.1",
    "question": "Three hours into a multi-turn Claude Code session refactoring your team's event-driven order pipeline, Claude begins emitting direct synchronous database writes inside handlers—violating an idempotent outbox invariant established in turn one—because verbose test logs and file diffs have buried early instructions. What best prevents this drift?",
    "options": [
      "Keep every raw test log and full diff verbatim in the conversation so Claude can always reference turn one whenever needed.",
      "Keep a compact invariant block (outbox rules and contracts) in persistent rules or top-of-context summaries while trimming noisy tool output.",
      "Increase the session's turn limit and remind Claude every fifty turns to re-read the beginning of the conversation before editing handlers.",
      "Move the outbox invariant into a one-time slash command that developers run only at the start of a refactor."
    ],
    "optionNotes": [
      "Retaining raw logs and large diffs verbatim worsens context dilution and pushes early constraints into the low-attention middle.",
      "Correct. Elevating critical architectural invariants into a compact, persistent structure while trimming verbose tool output prevents middle-of-context drift.",
      "Periodic reminders every fifty turns arrive too late after dozens of non-compliant edits have already accumulated.",
      "A one-time slash command at session start suffers the exact same displacement once hours of tool output accumulate."
    ],
    "correct": 1,
    "answer": "Preserving critical architectural invariants across long refactors requires extracting them into a compact, persistent structure (such as a project rule or pinned summary) while trimming verbose test logs and diffs that dilute attention. Keeping raw logs verbatim accelerates middle-of-context loss, infrequent reminders catch drift too late, and a one-time startup command still gets buried over time."
  },
  {
    "id": 506,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 2,
    "task": "5.4",
    "question": "Your team uses Claude Code to execute a major ORM upgrade across 18 monorepo packages. After auditing 12 packages and running `/compact` to reclaim context, Claude forgets which packages use custom raw-SQL adapters and repeatedly re-inspects the same directories. Which practice preserves verified dependency findings reliably?",
    "options": [
      "Record verified adapters, breaking call sites, and migration status in a markdown scratchpad file on disk and consult it across compaction.",
      "Avoid using `/compact` for the duration of the upgrade so raw directory listings from all 18 packages remain in live chat history.",
      "Ask Claude to summarize its ORM findings verbally in chat after every third package without writing any persistent file.",
      "Store the temporary per-package audit checklist inside the root `CLAUDE.md` file so every session loads the upgrade notes."
    ],
    "optionNotes": [
      "Correct. Externalizing verified findings to a scratchpad file on disk preserves exact package details across compaction and prevents redundant re-exploration.",
      "Skipping compaction across 18 packages causes severe context bloat and degradation long before the migration finishes.",
      "Verbal chat summaries still get compressed or lost during subsequent compaction passes.",
      "Root `CLAUDE.md` is for lasting repository conventions; putting temporary migration state there pollutes every unrelated developer session."
    ],
    "correct": 0,
    "answer": "Writing verified dependency findings—custom raw-SQL adapters, breaking call sites, and per-package status—into a structured scratchpad file on disk ensures exact facts survive `/compact` and can be re-read on demand without re-scanning directories. Skipping compaction degrades context, chat-only summaries erode across turns, and storing temporary audit state in root `CLAUDE.md` pollutes unrelated sessions."
  },
  {
    "id": 507,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 2,
    "task": "5.4",
    "question": "While using Claude Code to design a new webhook retry queue, your main session runs dozens of broad `Grep` and `Read` calls across legacy notification services. Within 20 minutes, raw log dumps and 800-line source files crowd out your architectural design decisions. Which TWO practices keep the main session effective? (Select TWO.)",
    "options": [
      "Paste full contents of every legacy notification file into the main session up front so Claude avoids making further read calls.",
      "Delegate broad read-only codebase discovery to the `Explore` subagent so verbose search trails stay isolated from the main conversation.",
      "Have the `Explore` subagent directly edit the legacy notification services while it scans them to minimize round-trips.",
      "Require discovery subagents to return concise structured summaries—verified file paths, entry points, and constraints—so the main session stays focused on architecture and coordinated edits.",
      "Keep every architectural trade-off discussion inside one uncompacted session alongside raw search outputs to preserve full traceability."
    ],
    "optionNotes": [
      "Pre-loading entire legacy files floods the main context immediately and worsens crowding of architectural decisions.",
      "Correct. Delegating read-only discovery to the `Explore` subagent isolates verbose file reads and grep output from the coordinator context.",
      "The `Explore` subagent is intended for read-only exploration, and mixing uncoordinated edits into discovery undermines architectural control.",
      "Correct. Returning compact, structured summaries gives the main session the exact facts it needs to design and coordinate changes cleanly.",
      "Retaining raw search outputs alongside design trade-offs in one uncompacted thread causes rapid context degradation."
    ],
    "correct": [
      1,
      3
    ],
    "answer": "Delegating broad discovery to the read-only `Explore` subagent keeps verbose `Grep` and `Read` output out of the main thread, and requiring structured summaries of file paths, entry points, and constraints lets the main session stay focused on architecture and coordinated edits. Pre-loading full files or keeping raw dumps uncompacted accelerates context bloat, and mixing edits into `Explore` breaks separation of concerns."
  },
  {
    "id": 508,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 2,
    "task": "5.5",
    "question": "Your team uses Claude Code to generate both routine DTO boilerplate and destructive PostgreSQL schema migrations (column drops and table backfills). Reviewing every generated line manually slows delivery to a crawl, yet auto-merging everything risks irreversible production data loss. How should you calibrate human oversight?",
    "options": [
      "Require two senior engineers to manually approve every generated DTO and migration file identically so review standards never vary.",
      "Auto-merge all Claude-generated pull requests whenever unit tests pass, relying on database backups if a destructive migration fails in production.",
      "Automate lint, type, and unit-test verification for low-risk DTO boilerplate while enforcing explicit human approval gates on high-risk destructive migrations.",
      "Allow Claude Code to self-approve migrations when it reports high confidence in its rollback script, reserving human review for low-confidence DTOs."
    ],
    "optionNotes": [
      "Uniform heavy manual review on low-risk boilerplate creates a bottleneck without proportionally improving production safety.",
      "Auto-merging destructive schema changes based on unit tests alone exposes production databases to irreversible data loss and downtime.",
      "Correct. Risk-calibrated oversight automates checks for low-impact boilerplate while reserving mandatory human review gates for high-impact, irreversible migrations.",
      "Model self-reported confidence is not a reliable safety gate for destructive database operations, and prioritizing DTOs over migrations inverts risk."
    ],
    "correct": 2,
    "answer": "Effective human-in-the-loop governance calibrates review depth to blast radius and reversibility: automating lint, type, and unit checks handles low-risk DTO boilerplate quickly, while mandatory human approval gates protect destructive PostgreSQL migrations. Applying identical heavy review to everything stalls velocity, auto-merging migrations risks data loss, and trusting model confidence scores on irreversible changes inverts risk priorities."
  },
  {
    "id": 509,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.2",
    "question": "Your coordinator completes an initial research pass on grid-scale battery supply chains, and the synthesis draft covers lithium mining and cathode chemistry thoroughly while leaving recycling regulations largely unsupported. Rather than shipping a thin section or restarting the entire run, how should the coordinator close this gap?",
    "options": [
      "Restart the full multi-subagent pipeline from scratch with a broader topic prompt so every subtopic is gathered again.",
      "Forward the incomplete synthesis draft directly to report generation and ask it to extrapolate recycling rules from cathode trends.",
      "Evaluate the synthesis draft against the topic scope and dispatch targeted follow-up subagent queries solely for recycling regulations.",
      "Increase the synthesis subagent's turn budget so it can expand the recycling section using only the already-collected upstream outputs."
    ],
    "optionNotes": [
      "Restarting the entire pipeline wastes work on well-covered subtopics like lithium mining and cathode chemistry that already have strong evidence.",
      "Extrapolating regulatory requirements from unrelated technical sections introduces unsupported claims into a cited research report.",
      "Correct. Auditing synthesis coverage against the request and dispatching focused follow-up queries fills the specific gap efficiently without redoing finished work.",
      "Giving synthesis more turns cannot create missing primary evidence when upstream search and document analysis never retrieved recycling-regulation sources."
    ],
    "correct": 2,
    "answer": "Having the coordinator audit synthesis coverage and issue targeted follow-up subagent queries for recycling regulations closes the exact evidence gap without repeating completed work. Restarting the full pipeline wastes already-gathered subtopics, asking report generation to extrapolate fabricates unsupported claims, and adding synthesis turns cannot invent missing primary sources."
  },
  {
    "id": 510,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.4",
    "question": "Your research pipeline passes outputs from web search to document analysis and then to synthesis. Production traces show synthesis intermittently dropping source attribution because search emits `link` keys while document analysis outputs `source_ref` and omits confidence flags. How should you stabilize these inter-agent handoffs?",
    "options": [
      "Enforce a shared typed handoff schema with uniform source, claim, and confidence fields validated between every stage.",
      "Instruct the synthesis subagent's system prompt to reconcile mismatched field names heuristically whenever upstream payloads vary in key structure.",
      "Route web-search payloads directly into report generation so document analysis no longer transforms or renames intermediate citation keys.",
      "Convert every subagent's handoff output into markdown bullet lists so downstream agents read natural prose instead of rigid JSON fields."
    ],
    "optionNotes": [
      "Correct. Enforcing a single typed handoff schema across search, analysis, and synthesis guarantees consistent keys and required metadata at every stage boundary.",
      "Heuristic prompt-level reconciliation still fails unpredictably when upstream subagents omit fields or invent new key names across runs.",
      "Bypassing document analysis discards deep extraction work and leaves synthesis and report generation with raw, unanalyzed search results.",
      "Flattening structured payloads into markdown bullets removes field-level guarantees and makes citation parsing more brittle, not less."
    ],
    "correct": 0,
    "answer": "Defining and validating a shared typed handoff schema ensures web search, document analysis, and synthesis exchange uniform source identifiers, claims, and confidence fields. Relying on heuristic prompt reconciliation remains brittle, bypassing document analysis sacrifices deep extraction, and reverting to markdown bullets strips structural guarantees from inter-agent communication."
  },
  {
    "id": 511,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.5",
    "question": "Your web-search subagent queries three search backends that return dates in mixed formats (`\"Mar 4, 2025\"`, `\"2025/03/04\"`, Unix epochs) and URLs containing tracking parameters. Synthesis regularly duplicates citations because identical articles look distinct. Where should you enforce canonical formatting before synthesis sees those results?",
    "options": [
      "Add a system prompt instruction asking the web-search subagent to convert every date to ISO-8601 and strip tracking parameters manually.",
      "Attach a `PreToolUse` hook that rewrites outgoing search queries so external backends return only articles with canonical ISO-8601 metadata.",
      "Instruct the report-generation subagent to deduplicate citations at the end by matching article titles after synthesis finishes.",
      "Attach a `PostToolUse` hook on the search tools that deterministically normalizes dates to ISO-8601 and strips tracking parameters from URLs."
    ],
    "optionNotes": [
      "Prompt-only formatting instructions are probabilistic and still allow occasional unnormalized dates or leftover query parameters to slip into synthesis.",
      "A `PreToolUse` hook runs before the search tool executes and cannot control the date formats or tracking URLs returned by third-party backends.",
      "Title-based deduplication at the very end misses near-duplicate titles and leaves synthesis reasoning over duplicated source entries.",
      "Correct. A `PostToolUse` hook transforms tool outputs deterministically right after execution, guaranteeing canonical dates and clean URLs before synthesis."
    ],
    "correct": 3,
    "answer": "A `PostToolUse` hook on the search tools intercepts raw results immediately after execution and deterministically converts dates to ISO-8601 while stripping URL tracking parameters. Prompt instructions alone remain probabilistic, `PreToolUse` hooks cannot alter third-party response formats, and late title matching still exposes synthesis to duplicate sources."
  },
  {
    "id": 512,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.6",
    "question": "Your coordinator receives a broad research request comparing grid-scale storage technologies across policy, cost trajectories, and safety incidents. Currently it splits every request into a fixed two-step sequence and waits for each subagent to finish before launching the next, causing high latency and uneven coverage. Which TWO changes best address both problems? (Select TWO.)",
    "options": [
      "Hard-code a static four-branch decomposition template so every incoming research topic spawns the same fixed number of subagents.",
      "Have the coordinator decompose each request adaptively into distinct subtopics matched to the query's actual dimensions and scope.",
      "Share one mutable conversation thread across all search subagents so they coordinate queries directly without coordinator oversight.",
      "Launch independent subtopic workers concurrently by emitting multiple `Task` invocations within a single coordinator turn.",
      "Route every subtopic sequentially through one generalist subagent to avoid overhead from coordinating parallel research branches."
    ],
    "optionNotes": [
      "A rigid four-branch template still mismatches simple or unusually broad topics, causing either unnecessary work or missed dimensions.",
      "Correct. Adaptive decomposition lets the coordinator tailor the number and boundaries of subtopics to the specific dimensions of the user's request.",
      "A shared mutable thread breaks hub-and-spoke observability and causes subagents to interfere with each other's context and scope.",
      "Correct. Emitting multiple `Task` calls in one coordinator turn runs independent subtopic workers in parallel, cutting end-to-end latency.",
      "Sequential execution through one generalist subagent preserves the latency bottleneck and loses the benefits of specialized parallel research."
    ],
    "correct": [
      1,
      3
    ],
    "answer": "Adaptive decomposition ensures the coordinator partitions broad topics into distinct subtopics matched to the actual request, while emitting multiple `Task` calls in a single turn runs independent branches concurrently to reduce latency. Static templates mismatch query scope, shared mutable threads break hub-and-spoke control, and sequential execution keeps latency high. Naming note: Claude Code and the Agent SDK now call the subagent tool Agent (it was Task); the exam guide still says Task."
  },
  {
    "id": 513,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.1",
    "question": "Your research subagents frequently pass local PDF paths to `extract_web_results` and raw search-result URLs to `analyze_document`. Inspecting your MCP server shows both tools carry terse descriptions like `\"Extract insights from content\"` and accept a generic `input` string parameter. How should you fix these tool contracts?",
    "options": [
      "Merge `extract_web_results` and `analyze_document` into one unified tool that guesses whether the string is a URL or a local path.",
      "Rewrite each tool's description and parameter schema to specify exact input formats, output boundaries, and when to prefer the sibling tool.",
      "Remove parameter descriptions from both schemas so the subagents rely strictly on the tool names when choosing which one to invoke.",
      "Add a coordinator retry layer that catches failed tool calls and automatically forwards the same `input` string to the other tool."
    ],
    "optionNotes": [
      "Merging distinct operations into an overloaded tool with heuristic type detection creates ambiguous contracts and harder-to-debug parameter errors.",
      "Correct. Explicit descriptions, typed parameter names (`url` vs. `file_path`), and clear boundary notes eliminate routing confusion between sibling tools.",
      "Removing descriptions strips the primary signal the model uses to distinguish tool capabilities and edge cases.",
      "Catching and rerouting failures after the fact masks broken tool contracts while doubling latency and wasted tool calls."
    ],
    "correct": 1,
    "answer": "Rewriting each tool's description and parameter schema to define exact input formats, boundaries, and when to choose the sibling tool gives subagents unambiguous selection signals. Merging both tools muddies contracts, stripping descriptions removes routing cues, and post-failure rerouting adds wasted latency without fixing the root specification flaw."
  },
  {
    "id": 514,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.1",
    "question": "To keep the MCP manifest short, a teammate combined web search, page fetching, and claim verification into one `research_tool` with a `mode` enum (`\"search\" | \"fetch\" | \"verify\"`) and 14 optional parameters. In testing, subagents often pass `verify` arguments under `search` mode or omit required `fetch` fields. What is the recommended redesign?",
    "options": [
      "Keep `research_tool` consolidated, leave all 14 parameters optional, and fill missing arguments with server-side default values.",
      "Document every valid `mode` and parameter combination inside the coordinator's global system prompt while keeping the single tool.",
      "Split `research_tool` into separate search, fetch, and verification tools, each declaring its own minimal parameter schema.",
      "Add a companion `validate_research_params` tool that subagents must call before every `research_tool` invocation to check arguments."
    ],
    "optionNotes": [
      "Silent server-side defaults hide misconfigured calls and produce misleading search or verification results rather than fixing schema ambiguity.",
      "Stuffing complex cross-parameter matrices into a global prompt bloats context and still lets models emit mismatched arguments for an overloaded schema.",
      "Correct. Splitting into focused single-purpose tools lets each schema declare only its own required parameters, preventing cross-mode argument errors.",
      "Adding a pre-validation tool doubles round trips and complexity while leaving the underlying overloaded `research_tool` contract broken."
    ],
    "correct": 2,
    "answer": "Splitting the overloaded `research_tool` into dedicated search, fetch, and verification tools gives each operation a tight, self-contained schema with clear required fields. Server-side defaults mask bad calls, documenting parameter matrices in the system prompt bloats context without enforcing structure, and a pre-validation tool adds unnecessary round trips."
  },
  {
    "id": 515,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.2",
    "question": "Your MCP search server currently wraps upstream quota throttling and backend timeouts into `{\"results\": []}` with `isError: false`, identical to a niche query that legitimately matches zero articles. As a result, the web-search subagent abandons throttled queries without retrying and reports covered topics as absent. How should the MCP server structure these responses?",
    "options": [
      "Return `isError: true` with `transient` category and retryable metadata for throttling or outages, keeping `isError: false` for empty matches.",
      "Return `isError: true` whenever the results array is empty so the subagent retries both upstream throttling and genuine zero-match queries with backoff.",
      "Keep `isError: false` on every response and prepend a plain-text warning string inside the results array whenever the upstream backend is throttled.",
      "Suppress upstream throttling errors inside the MCP server and return cached results from the prior query so the subagent always gets non-empty output."
    ],
    "optionNotes": [
      "Correct. Separating `isError: true` transient failures (with structured metadata) from `isError: false` empty results lets subagents retry outages without retrying valid empty queries.",
      "Marking valid zero-match queries as errors triggers pointless retries and confuses normal search misses with service failures.",
      "Hiding error text inside a normal results array with `isError: false` breaks structured handling and risks synthesis citing the warning as a finding.",
      "Returning stale results from an unrelated prior query corrupts research accuracy and fabricates evidence for the current topic."
    ],
    "correct": 0,
    "answer": "Returning `isError: true` with a `transient` error category and retryable flag separates backend throttling and outages from genuine zero-match queries (`isError: false`, empty list). Flagging all empty results as errors causes pointless retries, placing warning prose in the results array risks citation corruption, and returning prior-query results fabricates evidence."
  },
  {
    "id": 516,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.3",
    "question": "You are refining `AgentDefinition` tool permissions for your four research subagents in the Claude Agent SDK. Currently, synthesis and report generation trigger full web-crawl tools mid-draft, causing scope drift, yet synthesis still needs to confirm occasional dates or entity spellings without routing every lookup back through the coordinator. How should you configure tool access?",
    "options": [
      "Keep the full MCP tool catalog enabled in every `AgentDefinition` and rely on role instructions in each system prompt to discourage cross-role calls.",
      "Remove all lookup tools from synthesis and grant full web-crawl tools to report generation so final drafts can verify dates during formatting.",
      "Assign one identical unrestricted `AgentDefinition` to search, analysis, and synthesis so any worker can cover for another during failures.",
      "Scope each worker's `AgentDefinition` to role-specific capabilities, while giving synthesis a narrow single-fact lookup instead of open-ended crawling."
    ],
    "optionNotes": [
      "Prompt instructions alone do not reliably prevent tool misuse when an agent has access to a large catalog outside its specialization.",
      "Moving web-crawl tools to report generation shifts scope drift to the final stage and still leaves synthesis unable to run quick fact checks.",
      "Identical unrestricted definitions erase role boundaries and encourage every subagent to invoke tools meant for other stages.",
      "Correct. Least-privilege `AgentDefinition` tool lists prevent scope drift while a narrow fact-lookup tool handles synthesis's frequent simple checks efficiently."
    ],
    "correct": 3,
    "answer": "Scoping each `AgentDefinition` to role-specific tools enforces clean separation of concerns, while giving synthesis a narrow fact-lookup tool avoids unnecessary coordinator round trips for quick verifications without enabling open-ended crawling. Prompt-only restrictions still leak misuse, shifting crawl tools to report generation relocates drift, and unrestricted definitions blur roles."
  },
  {
    "id": 517,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.4",
    "question": "Traces of your document-analysis subagent show it burning four to six sequential tool turns at the start of every run calling `list_collections`, `describe_archive`, and `get_taxonomy` before reading a single source report. This discovery overhead inflates latency and clutters context. What MCP capability eliminates these exploratory calls?",
    "options": [
      "Merge `list_collections`, `describe_archive`, and `get_taxonomy` into one interactive tool that asks the user to pick a collection before analysis.",
      "Expose the archive directory, collection catalog, and taxonomy index as read-only MCP resources that the client loads directly into context.",
      "Hard-code every document ID from the archive into the coordinator's static system prompt and redeploy whenever new reports are ingested.",
      "Increase the document-analysis subagent's tool-call concurrency so all six discovery calls execute in parallel at the start of every job."
    ],
    "optionNotes": [
      "Prompting the user mid-pipeline breaks autonomous subagent execution and still requires a discovery round trip.",
      "Correct. Exposing static or semi-static catalogs and indexes as MCP resources lets the subagent inspect available collections immediately without exploratory tool calls.",
      "Hard-coding dynamic document IDs in a static prompt goes stale as soon as the archive updates and bloats the coordinator's instructions.",
      "Running discovery tools in parallel still wastes tool turns and fills the context window with repeated metadata on every single run."
    ],
    "correct": 1,
    "answer": "Exposing the archive directory, collection catalog, and taxonomy index as MCP resources provides direct read-only visibility into available content, eliminating repetitive discovery tool calls. Interactive user prompts break automation, hard-coding IDs in the system prompt goes stale on ingestion, and parallelizing discovery calls still wastes turns and context."
  },
  {
    "id": 518,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 3,
    "task": "3.1",
    "question": "Your multi-agent research repository contains four subagent directories (`agents/search/`, `agents/analysis/`, `agents/synthesis/`, `agents/report/`). Every contributor needs shared SDK architecture and citation standards, while search-API backoff rules matter only inside `agents/search/` and PDF parsing rules matter only inside `agents/analysis/`. Putting everything in the root `CLAUDE.md` has made it noisy. How should you organize these instructions?",
    "options": [
      "Keep repository-wide SDK and citation standards in the root `CLAUDE.md`, and place subagent-specific conventions in subdirectory `CLAUDE.md` or path-scoped `.claude/rules/` files.",
      "Move all shared and subagent-specific conventions into each developer's personal `~/.claude/CLAUDE.md` so the repository root stays minimal.",
      "Split the conventions into four unlinked markdown files at the repository root and remind developers to mention the right file each session.",
      "Delete the root `CLAUDE.md` and duplicate the shared SDK architecture and citation standards inside every subagent subdirectory."
    ],
    "optionNotes": [
      "Correct. Keeping shared rules in root `CLAUDE.md` and scoping agent-specific rules to subdirectories or `.claude/rules/` loads only relevant context for each area.",
      "Personal `~/.claude/CLAUDE.md` files are not version-controlled in the repository, so team standards drift and new contributors miss them.",
      "Unlinked markdown files at the root are not auto-loaded by Claude Code and depend on developers remembering to reference them manually.",
      "Duplicating shared standards across four subdirectories creates maintenance drift whenever architecture or citation rules change."
    ],
    "correct": 0,
    "answer": "Keeping shared SDK architecture and citation rules in the root `CLAUDE.md` while placing agent-specific conventions in subdirectory `CLAUDE.md` or path-scoped `.claude/rules/` files keeps instructions version-controlled and context-focused. Personal `~/.claude/CLAUDE.md` files are not shared via git, unlinked files are not auto-loaded, and duplicating shared rules causes drift."
  },
  {
    "id": 519,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 3,
    "task": "3.6",
    "question": "Your team wants pull requests touching the synthesis or report-generation prompts to trigger an automated CI job that checks sample research outputs for broken citation formatting and returns machine-readable pass/fail findings to the pipeline script. How should you invoke Claude Code in CI?",
    "options": [
      "Launch an interactive Claude Code terminal session inside the CI runner and scrape the ANSI output stream for failure keywords.",
      "Run Claude Code with `-p` and default prose output, then apply a regular expression to infer whether the text flags citation errors.",
      "Run Claude Code in headless mode with `-p` and `--output-format json` (optionally with `--json-schema`) so CI parses structured pass/fail findings deterministically.",
      "Trigger the `/compact` slash command from a CI shell script so Claude Code emits a condensed report of every pull request diff."
    ],
    "optionNotes": [
      "Interactive sessions block on terminal input in CI runners and scraping ANSI transcripts is brittle and error-prone.",
      "Parsing free-form prose with regex breaks whenever wording changes and cannot reliably distinguish passing remarks from actual citation failures.",
      "Correct. Headless `-p` mode with `--output-format json` (and optional `--json-schema`) produces deterministic, machine-readable output suitable for CI gating.",
      "`/compact` summarizes conversation context inside an interactive session and is not a headless CI evaluation or schema-enforced output mode."
    ],
    "correct": 2,
    "answer": "Invoking Claude Code non-interactively with `-p` and `--output-format json` (optionally paired with `--json-schema`) gives CI scripts deterministic, machine-readable pass/fail findings for citation regression checks. Interactive sessions hang in CI, regex parsing over prose breaks on wording shifts, and `/compact` only summarizes interactive conversation context."
  },
  {
    "id": 520,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 3,
    "task": "4.1",
    "question": "Reviewers report that your research system regularly cites anonymous opinion blogs and SEO content farms alongside peer-reviewed studies and official regulatory filings. The web-search subagent's prompt currently states only `\"prioritize high-quality, trustworthy sources.\"` Which prompt change most reliably reduces low-signal citations?",
    "options": [
      "Instruct the report-generation subagent to discard half of the citations returned by synthesis so fewer low-signal links appear in the output.",
      "Add a general reminder at the top of the prompt noting that accurate, authoritative journalism is essential for executive readers.",
      "Lower the coordinator's sampling temperature to zero so the web-search subagent stops selecting opinion blogs during source ranking.",
      "Replace the vague quality instruction with explicit source-credibility criteria defining acceptable primary sources, attribution requirements, and excluded site types."
    ],
    "optionNotes": [
      "Arbitrarily cutting half of the citations drops valid primary sources along with weak ones and does not fix upstream source selection.",
      "Adding another abstract reminder about authority is still vague and gives the subagent no concrete decision boundary for filtering sources.",
      "Lowering sampling temperature reduces randomness but cannot define what counts as an acceptable or excluded source domain.",
      "Correct. Explicit credibility criteria give the subagent concrete rules for preferring primary/peer-reviewed sources and filtering out anonymous blogs and content farms."
    ],
    "correct": 3,
    "answer": "Replacing vague quality adjectives with explicit source-credibility criteria gives the web-search subagent concrete rules for selecting primary studies and filings while excluding anonymous blogs and content farms. Arbitrary citation cuts drop good sources, abstract reminders stay ambiguous, and temperature zero controls randomness rather than editorial standards."
  },
  {
    "id": 521,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 3,
    "task": "4.3",
    "question": "Your document-analysis subagent extracts claims with supporting URLs and publication dates for downstream synthesis. Two failures recur: occasional prose preambles break `JSON.parse`, and when an undated webpage omits a publication date, the subagent fabricates a plausible year to satisfy the required string field. How should you eliminate both issues?",
    "options": [
      "Keep free-text JSON prompting, strip markdown fences with a regex, and populate missing dates with a fixed `\"2025-01-01\"` fallback string.",
      "Enforce extraction via a `tool_use` JSON schema with `tool_choice` targeting that tool, defining `publication_date` as nullable (`[\"string\", \"null\"]`) for undated sources.",
      "Switch the subagent to emit YAML blocks in prose and instruct it to estimate the publication year from context clues whenever a date is missing.",
      "Enforce a strict `tool_use` schema where `publication_date` is a required non-nullable ISO date string so every record carries a valid timestamp."
    ],
    "optionNotes": [
      "Regex stripping still fails on unexpected prose wrappers, and inserting a fake fallback date corrupts temporal accuracy downstream.",
      "Correct. Enforcing `tool_use` via `tool_choice` eliminates syntax/preamble failures, and making `publication_date` nullable lets the model return `null` instead of fabricating dates.",
      "YAML in prose still risks parsing errors, and estimating missing years intentionally introduces fabricated metadata into cited reports.",
      "A non-nullable required date field forces the model to hallucinate a plausible date whenever an undated source appears."
    ],
    "correct": 1,
    "answer": "Enforcing extraction through a `tool_use` JSON schema with `tool_choice` guarantees structured output without prose wrappers, while defining `publication_date` as nullable (`[\"string\", \"null\"]`) lets the subagent report `null` instead of fabricating dates. Regex parsing remains fragile, YAML estimates invent metadata, and non-nullable fields force hallucinated timestamps. Current API note (Dec 2026 docs): forced tool_choice (\"any\" or a named tool) returns a 400 error on Claude Opus 5.5, Sonnet 5.5, Fable 5.1/5.2 and Mythos 5.1/5.2, and fails with manual extended thinking. On those models use tool_choice \"auto\" with strict: true tools, or output_config.format when the whole response must be fixed JSON. For the exam, keep the answer above: it follows the exam guide. Source: platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"
  },
  {
    "id": 522,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 3,
    "task": "4.5",
    "question": "Your research platform runs two distinct workloads: live user queries that need cited reports within two minutes, and an overnight job that re-analyzes 12,000 archived industry documents whenever your taxonomy changes. Both currently call the synchronous Messages API. How should you assign these workloads across APIs?",
    "options": [
      "Keep live queries on the synchronous Messages API, and move the overnight 12,000-document archive re-analysis to the Message Batches API.",
      "Move both live user queries and the overnight archive re-analysis to the Message Batches API so every research job shares one asynchronous queue.",
      "Keep the overnight 12,000-document re-analysis on the synchronous Messages API because the Message Batches API does not support structured `tool_use` outputs.",
      "Route the live synthesis step through the Message Batches API while keeping the overnight document archive on synchronous single-turn calls."
    ],
    "optionNotes": [
      "Correct. Synchronous calls meet interactive two-minute latency SLAs, while the Message Batches API fits high-volume, latency-tolerant overnight corpus re-analysis.",
      "The Message Batches API is asynchronous with up to a 24-hour processing window, making it unsuitable for two-minute interactive user queries.",
      "The Message Batches API supports the same Messages API features, including structured `tool_use` schemas, so this premise is incorrect.",
      "This reverses the workload match: interactive synthesis needs low-latency synchronous execution, whereas overnight bulk re-analysis fits batch processing."
    ],
    "correct": 0,
    "answer": "Interactive user queries require the synchronous Messages API to meet two-minute latency targets, whereas the latency-tolerant overnight re-analysis of 12,000 archived documents fits the asynchronous Message Batches API (up to 24-hour window, 50% cost reduction). Batching live queries breaks latency SLAs, and Batches fully supports structured `tool_use` outputs."
  },
  {
    "id": 523,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.3",
    "question": "While examining eight regulatory filings, your document-analysis subagent hits a transient connection reset while fetching the sixth filing. Currently, any network error immediately aborts the subagent and discards all five already-parsed filings, forcing the coordinator to restart the assignment. What recovery protocol should the subagent follow?",
    "options": [
      "Catch the connection reset silently, drop the sixth filing from the payload, and return a clean success so the coordinator continues uninterrupted.",
      "Abort the subagent immediately on the first connection reset so the coordinator can re-dispatch all eight filings to a brand-new worker.",
      "Retry the fetch locally with bounded attempts; if it still fails, return the five completed extractions with structured failure metadata.",
      "Keep retrying the sixth filing in an unbounded local loop until the remote host recovers, withholding the first five extractions until all eight succeed."
    ],
    "optionNotes": [
      "Silently dropping a failed filing hides a coverage gap and misleads the coordinator into thinking all eight filings were analyzed.",
      "Aborting immediately wastes five completed extractions and fails to give a transient network blip a chance to recover locally.",
      "Correct. Bounded local retry resolves transient blips cheaply, and propagating partial extractions with failure metadata preserves completed work when recovery fails.",
      "An unbounded retry loop can stall the entire research job during a prolonged remote outage while locking up completed findings."
    ],
    "correct": 2,
    "answer": "Attempting bounded local retries first handles transient network resets without coordinator overhead; if retries fail, returning the five completed extractions alongside structured failure metadata for the sixth filing preserves progress and enables informed recovery. Silent drops hide gaps, immediate aborts waste completed work, and unbounded loops risk stalling the pipeline."
  },
  {
    "id": 524,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.3",
    "question": "Midway through a multi-source technology assessment, the patent-database MCP server goes offline for an hour while the web-search and academic-paper subagents have already completed their assignments. Your coordinator needs to deliver a trustworthy interim report instead of failing the entire job. Which TWO practices ensure reliable degraded operation? (Select TWO.)",
    "options": [
      "Retain and synthesize the completed findings from the web-search and academic-paper subagents rather than discarding the entire run.",
      "Instruct the synthesis subagent to infer likely patent filings from academic abstracts so the patent section appears complete.",
      "Omit the patent section silently from the final report so readers are not distracted by temporary backend outages.",
      "Block the entire research pipeline in a waiting loop until the patent-database MCP server returns online.",
      "Annotate the patent landscape section with explicit coverage gaps stating that the patent source backend was unavailable during collection."
    ],
    "optionNotes": [
      "Correct. Preserving completed upstream findings delivers immediate value from healthy sources instead of throwing away finished research.",
      "Inferring unverified patent filings from academic abstracts fabricates claims and violates citation integrity.",
      "Silently omitting the missing section misleads readers into assuming patent activity was checked or does not exist.",
      "Blocking the entire job for an hour-long outage violates degraded-operation goals when substantial verified findings are already ready.",
      "Correct. Explicit coverage gap annotations tell readers exactly which area lacked source access so they can calibrate trust in the interim report."
    ],
    "correct": [
      0,
      4
    ],
    "answer": "Preserving completed web and academic findings while adding explicit coverage gap annotations for the unavailable patent backend lets the system degrade gracefully without misleading readers. Inferring patents from abstracts fabricates evidence, silently dropping the section conceals blind spots, and blocking the pipeline delays delivery of already-verified results."
  },
  {
    "id": 525,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.4",
    "question": "Your research workflow runs a broad Phase 1 landscape scan followed by specialized Phase 2 deep-dive subagents for each shortlisted subtopic. Because newly spawned subagents start with an empty context, passing nothing causes duplicate searches, while pasting the full raw Phase 1 search transcripts crowds out deep-dive reasoning. How should the coordinator bridge both phases?",
    "options": [
      "Rely on the Claude Agent SDK's shared session memory so Phase 2 subagents automatically read Phase 1 tool outputs without extra prompt input.",
      "Paste every raw HTML snippet and intermediate reasoning trace from Phase 1 into every Phase 2 subagent so no detail can be lost.",
      "Skip Phase 1 summarization and tell each Phase 2 subagent to repeat the initial landscape scan before digging into its assigned subtopic.",
      "Distill Phase 1 into a compact structured brief of entities, leads, and open questions, injecting it into each Phase 2 prompt."
    ],
    "optionNotes": [
      "Subagents in the Claude Agent SDK do not automatically inherit the coordinator's or prior subagents' conversation history.",
      "Forwarding raw HTML and full transcripts floods the Phase 2 context window with noise and degrades deep-dive reasoning.",
      "Repeating the landscape scan in every Phase 2 worker wastes tool calls, increases latency, and duplicates Phase 1 work.",
      "Correct. Passing a compact structured brief gives each Phase 2 subagent the exact leads and open questions it needs while preserving context budget for deep analysis."
    ],
    "correct": 3,
    "answer": "Because subagents do not inherit prior conversation history, the coordinator must bridge phases by distilling Phase 1 into a compact structured brief of confirmed entities, leads, and open questions and injecting it into each Phase 2 prompt. Relying on implicit shared memory fails, pasting raw transcripts crowds context, and repeating scans duplicates work."
  },
  {
    "id": 526,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.6",
    "question": "Your report-generation subagent repeatedly inserts \"Conflicting Statistics\" callouts for figures that actually reflect normal growth over time, such as flagging a Q1 2023 federal registry count and a Q4 2025 industry census of public EV chargers as contradictory. Inspecting the synthesis input shows extracted records contain only the metric name, value, and publisher. What schema addition prevents these false conflict flags?",
    "options": [
      "Instruct the synthesis subagent to average differing numeric values for the same metric whenever two publishers report different totals.",
      "Require a publication or collection date on every statistic so synthesis tracks chronological trends instead of flagging false conflicts.",
      "Configure the web-search subagent to discard any statistic that differs by more than ten percent from the first figure retrieved.",
      "Strip publisher names from the synthesis payload so the model compares only raw numeric magnitudes across retrieved documents."
    ],
    "optionNotes": [
      "Averaging a 2023 count with a 2025 count produces a fabricated number that matches neither period and hides real growth.",
      "Correct. Attaching publication or collection dates lets synthesis distinguish older measurements from newer ones rather than misreporting normal change over time as a contradiction.",
      "Discarding figures that diverge from the first retrieved number suppresses up-to-date measurements and biases reports toward whichever source appeared first.",
      "Removing publisher names destroys source attribution without providing the temporal context needed to explain why two measurements differ."
    ],
    "correct": 1,
    "answer": "Requiring a publication or collection date on every extracted statistic lets synthesis order measurements chronologically and recognize growth over time rather than flagging false contradictions. Averaging figures invents bogus numbers, discarding divergent statistics drops newer data, and stripping publisher names destroys provenance without adding temporal context."
  },
  {
    "id": 527,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.6",
    "question": "During an audit of your research system's healthcare policy reports, reviewers uncover two recurring integrity issues: several claims lose their exact source URLs during multi-step summarization, and when two credible clinical panels disagree on screening thresholds, the report quietly adopts one panel's recommendation as settled consensus. Which TWO changes fix these issues? (Select TWO.)",
    "options": [
      "Instruct the report-generation subagent to reconstruct missing URLs from memory using the organization names mentioned in the text.",
      "Resolve expert disagreements automatically by keeping whichever clinical panel's paper ranked higher in the web-search results.",
      "Carry structured claim-to-URL provenance records through synthesis and report generation rather than flattening citations into free-form prose.",
      "Remove contested claims from the final report altogether so every remaining paragraph reflects unanimous agreement across sources.",
      "Present genuine expert disagreements transparently, attributing each position and its supporting evidence to the respective credible source."
    ],
    "optionNotes": [
      "Reconstructing URLs from memory leads to broken or hallucinated links rather than verified source provenance.",
      "Search-engine rank reflects indexing heuristics, not clinical authority, and silently hides a real expert disagreement.",
      "Correct. Preserving structured claim-to-URL provenance objects across pipeline stages prevents intermediate summarization from stripping exact citations.",
      "Deleting contested findings omits critical policy nuance and gives readers an incomplete picture of the evidence.",
      "Correct. Explicitly presenting both positions with source attribution respects evidentiary uncertainty and lets readers weigh credible disagreements."
    ],
    "correct": [
      2,
      4
    ],
    "answer": "Carrying structured claim-to-URL provenance records across synthesis and report generation stops intermediate summarization from stripping links, while presenting genuine expert disagreements transparently with attribution avoids false consensus. Reconstructing URLs from memory hallucinates links, picking by search rank hides conflict, and deleting contested claims omits key nuance."
  },
  {
    "id": 528,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.2",
    "question": "Your developer-productivity agent analyzes pull-request impact across a 12-service legacy monorepo. Running dependency tracing and test discovery sequentially in one loop takes 14 minutes and fills the main context with raw build-graph dumps. How should you structure the multi-agent workflow?",
    "options": [
      "Keep a single monolithic agent with an expanded system prompt that alternates between tracing cross-service imports and locating affected test suites within one shared conversation thread.",
      "Have a coordinator spawn specialized dependency-tracing and test-discovery subagents with scoped toolsets, then synthesize their concise reports into a unified impact summary.",
      "Chain the dependency-tracing subagent directly into the test-discovery subagent over a peer message bus so neither worker returns intermediate findings to a central coordinator.",
      "Pre-compute a static call graph once per sprint and embed the full repository JSON dump directly into the coordinator's system prompt for every engineer query."
    ],
    "optionNotes": [
      "Keeping both tasks in one monolithic thread preserves the sequential latency bottleneck and lets raw build-graph output crowd out reasoning context.",
      "Correct. A hub-and-spoke coordinator delegates focused tracing and test-discovery work to specialized subagents in parallel and merges only their structured summaries.",
      "Direct peer-to-peer chaining removes central oversight, makes error recovery harder, and forces sequential execution instead of parallel discovery.",
      "A sprint-old static dump goes stale after every merge and wastes context budget on unrelated services for every single pull request."
    ],
    "correct": 1,
    "answer": "A coordinator-subagent architecture isolates verbose dependency tracing and test discovery in parallel workers with scoped tools, returning concise summaries for synthesis. A single monolithic thread keeps the 14-minute bottleneck and context bloat, peer-to-peer chaining sacrifices central orchestration and parallelism, and a sprint-old static dump becomes stale immediately after new commits."
  },
  {
    "id": 529,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.4",
    "question": "Your developer-productivity agent automates schema cleanup and dead-branch deletion in legacy repositories. Even after adding a system-prompt rule telling Claude to ask before destructive operations, it twice dropped staging tables mid-loop without waiting. What enforces this safeguard reliably?",
    "options": [
      "Move the confirmation rule to the end of the system prompt and add three few-shot transcripts showing the assistant pausing for engineer sign-off before cleanup calls.",
      "Lower the sampling temperature to zero and instruct the assistant to print a dry-run summary block prior to invoking any schema cleanup or branch deletion tool.",
      "Intercept destructive tool invocations in a programmatic hook or harness gate that pauses execution and requires explicit engineer approval before running the command.",
      "Add a secondary reviewer subagent that inspects the coordinator's reasoning trace and advises whether the proposed cleanup command appears safe to execute."
    ],
    "optionNotes": [
      "Prompt positioning and few-shot examples improve compliance probabilistically, but they still cannot provide a hard guarantee against destructive tool calls.",
      "Zero temperature and dry-run instructions reduce variance, yet the model can still emit the destructive tool call in the same turn without waiting.",
      "Correct. Enforcing the gate programmatically in a hook or harness guarantees that destructive tools cannot execute until an engineer explicitly approves.",
      "An LLM reviewer subagent is also probabilistic and does not provide deterministic human-in-the-loop authorization for irreversible operations."
    ],
    "correct": 2,
    "answer": "Destructive operations require deterministic enforcement outside the model: a programmatic hook or harness gate blocks execution until an engineer explicitly approves. Prompt placement, few-shot examples, zero temperature, dry-run prose, and an LLM reviewer subagent are all probabilistic controls that can still let an irreversible cleanup command execute unapproved."
  },
  {
    "id": 530,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.5",
    "question": "Your engineering team uses a Claude Agent SDK assistant to run diagnostic Bash scripts and SQL inspection queries against legacy services. Several commands emit 80,000-character stack dumps that bloat conversation history and degrade later reasoning. Which hook mechanism prevents this context pollution?",
    "options": [
      "Register a PostToolUse hook that checks result size and replaces oversized Bash or SQL outputs with a bounded excerpt before context ingestion.",
      "Register a PreToolUse hook that rewrites every Bash command by appending a fixed head-20 pipe before the shell executes the diagnostic script or query.",
      "Instruct Claude in the system prompt to mentally discard verbose command logs after reading them so only the root-cause lines remain in working memory.",
      "Configure the agent loop to wipe conversation history automatically whenever any single Bash or SQL tool call returns more than ten kilobytes of output."
    ],
    "optionNotes": [
      "Correct. A PostToolUse hook intercepts oversized tool results right after execution and trims or summarizes them before they pollute the conversation context.",
      "Blindly piping every command through head -n 20 breaks interactive or structured commands and often cuts off the actual error at the bottom of a trace.",
      "System-prompt instructions cannot remove text that has already been appended to the conversation history; those tokens still occupy context.",
      "Wiping the entire conversation history discards prior discoveries and forces the agent to restart the investigation from scratch."
    ],
    "correct": 0,
    "answer": "A PostToolUse hook inspects completed tool outputs before they enter conversation history, letting you truncate or summarize 80,000-character Bash and SQL dumps reliably. Piping every command through head -n 20 risks cutting off trailing errors, prompt instructions cannot evict tokens already in history, and wiping history destroys prior investigation state."
  },
  {
    "id": 531,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.7",
    "question": "Your developer-productivity agent just spent 40 minutes mapping an undocumented legacy billing engine's state transitions. Your team wants to prototype both an event-sourced rewrite and a strangler-facade refactor to compare testability without cross-contaminating edits or assumptions. What session workflow fits best?",
    "options": [
      "Open the same session identifier with --resume in two parallel terminals so both refactor prototypes share the analysis while writing to separate workspace folders.",
      "Prototype the event-sourced rewrite first in the main session, then ask Claude to set aside those edits and design the strangler-facade refactor in the same thread.",
      "Launch two brand-new empty sessions from scratch and ask each one to re-analyze the billing engine independently so neither prototype carries shared state.",
      "Use fork_session from the completed analysis checkpoint to create two isolated branches that prototype each refactor strategy independently on the same baseline."
    ],
    "optionNotes": [
      "Resuming the same session ID in two terminals appends both prototypes to one shared thread, causing context and assumptions to bleed together.",
      "Prototyping sequentially in one thread leaves the first design's code and assumptions in context, biasing the second prototype.",
      "Starting two empty sessions avoids contamination but wastes another 80 minutes repeating the exact same codebase discovery.",
      "Correct. fork_session branches off the completed analysis checkpoint so both prototypes inherit the shared baseline while evolving in complete isolation."
    ],
    "correct": 3,
    "answer": "fork_session creates independent branches from the completed billing-engine analysis, reusing the 40-minute baseline while keeping both refactor prototypes isolated. Using --resume in parallel or prototyping sequentially in one thread mixes competing designs in context, while starting two empty sessions wastes time repeating the initial codebase discovery."
  },
  {
    "id": 532,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.1",
    "question": "Your developer-productivity agent exposes a single repo_action tool with an operation enum (blame, diff, create_branch, open_pr, scaffold_test) and 14 optional parameters. Traces show Claude routinely passes target_branch to blame calls and omits required fields for open_pr. How should you redesign this tool surface?",
    "options": [
      "Keep the unified repo_action tool and expand its top-level description with a markdown matrix listing which optional parameters apply to each enum value.",
      "Split repo_action into distinct, purpose-specific tools with focused schemas so each operation declares only its own required parameters and return contract.",
      "Make all 14 parameters required on repo_action and instruct Claude to pass empty strings or null placeholders for fields unused by the chosen operation.",
      "Remove the operation enum and replace it with a free-form command_text string that the backend server parses using regular expressions at runtime."
    ],
    "optionNotes": [
      "A markdown matrix inside one overloaded tool still leaves all 14 optional fields in the schema, inviting cross-parameter confusion and omitted required fields.",
      "Correct. Dedicated tools give each operation a tight, self-documenting schema with exact required parameters, eliminating invalid field combinations.",
      "Requiring dummy placeholders for irrelevant parameters bloats calls, obscures real requirements, and increases formatting errors.",
      "Free-form command strings remove structured schema validation altogether and make runtime parsing brittle."
    ],
    "correct": 1,
    "answer": "Splitting an overloaded multiplexer tool into purpose-specific tools lets each operation define its exact required parameters and return contract, preventing invalid combinations like target_branch on blame. A larger markdown table still leaves 14 optional fields exposed, dummy placeholders add noise, and free-form strings abandon schema validation."
  },
  {
    "id": 533,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.1",
    "question": "Your engineering team built a custom generate_service_scaffold tool whose description only says \"Creates boilerplate files for a service.\" In practice, Claude passes camelCase names when kebab-case is required, guesses output directories, and re-reads the workspace because it does not know which files were created. What fixes these errors?",
    "options": [
      "Expand the tool description and parameter schemas to specify exact input formats, naming rules, directory constraints, and the structured file list returned on success.",
      "Add a post-generation Bash linter step to the agent loop so Claude discovers invalid naming conventions from build failures and renames the generated files.",
      "Keep the terse tool description to save context space and document the kebab-case naming rules on an internal team wiki page referenced in user prompts.",
      "Expose the generator script's file path to Claude so the agent reads the script's implementation code before deciding which arguments to pass."
    ],
    "optionNotes": [
      "Correct. Explicit tool descriptions and parameter schemas define naming rules, input constraints, and output contracts upfront, preventing guesswork and redundant workspace scans.",
      "Relying on downstream build failures turns preventable parameter errors into costly multi-turn rework.",
      "Hiding required parameter formats on an external wiki leaves the tool schema ambiguous at call time.",
      "Forcing the agent to read generator source code on every run wastes turns and context that a clear tool contract eliminates."
    ],
    "correct": 0,
    "answer": "Clear tool descriptions and schemas that specify parameter formats (kebab-case), directory rules, and the returned file list eliminate guesswork and follow-up workspace scans. Relying on downstream lint failures wastes turns on preventable errors, external wiki pages are absent at tool-selection time, and reading generator source code adds unnecessary overhead."
  },
  {
    "id": 534,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.2",
    "question": "Your developer-productivity agent calls an internal issue-tracker MCP server to link commits to tickets. Currently, the server returns plain strings like \"Request failed\" for network timeouts, missing ticket IDs, and permission denials alike, causing the agent to retry permission errors and abandon brief timeouts. How should the server structure its errors?",
    "options": [
      "Return minimal JSON payloads containing a generic status error field so the agent uniformly backs off for five seconds and retries every failed call twice.",
      "Catch all issue-tracker exceptions inside the MCP server and return an empty ticket list with a success flag so the agent continues linking other commits.",
      "Return structured error payloads with an errorCategory, isRetryable set to false for missing tickets or permission denials, and actionable guidance for recovery.",
      "Include the full raw backend stack trace in the tool response so Claude can infer from internal exception class names whether a retry might succeed."
    ],
    "optionNotes": [
      "Uniform blind retries still waste turns on permanent permission or missing-ticket errors instead of distinguishing them from transient failures.",
      "Masking errors as empty success responses hides real permission problems and causes silent data corruption in commit-ticket links.",
      "Correct. Structured errorCategory and isRetryable metadata let the agent retry transient timeouts while immediately surfacing permanent ticket or permission errors.",
      "Raw stack traces bloat context with internal implementation noise and force brittle guesswork instead of an explicit retry contract."
    ],
    "correct": 2,
    "answer": "Structured MCP error responses carrying errorCategory, isRetryable (false for nonexistent tickets and permission denials, true for transient timeouts), and clear recovery guidance let the agent handle each failure appropriately. Uniform retries waste turns, masking errors as empty success hides failures, and raw stack traces add noisy guesswork."
  },
  {
    "id": 535,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.4",
    "question": "Your engineering team is rolling out a shared Claude Agent SDK setup across 40 developers that needs GitHub pull-request access, Jira issue lookups, and integration with one proprietary internal deployment registry. Which TWO integration practices should the team adopt? (Select TWO.)",
    "options": [
      "Build custom MCP servers from scratch for GitHub and Jira so all three integrations share an identical internal codebase and release pipeline.",
      "Adopt maintained community MCP servers for standard GitHub and Jira integrations while reserving custom server development for the proprietary deployment registry.",
      "Commit shared team API tokens directly inside .mcp.json in the repository root so new engineers can authenticate immediately after cloning the project.",
      "Configure shared servers in project-scoped .mcp.json using environment variable references such as ${GITHUB_TOKEN} and ${JIRA_TOKEN} for credentials.",
      "Wrap GitHub, Jira, and the deployment registry inside one local shell script called via Bash to avoid maintaining any MCP server configurations."
    ],
    "optionNotes": [
      "Rebuilding standard GitHub and Jira integrations from scratch adds unnecessary maintenance burden when mature community MCP servers already exist.",
      "Correct. Adopting maintained community MCP servers for standard tools saves engineering effort and focuses custom development on proprietary systems.",
      "Hardcoding API tokens in a version-controlled .mcp.json file leaks secrets into git history and violates credential hygiene.",
      "Correct. Project-scoped .mcp.json shares server definitions across all 40 developers while ${TOKEN} expansion keeps personal or team secrets out of git.",
      "Ad-hoc Bash wrappers forfeit standardized MCP tool discovery, typed schemas, and clean credential isolation."
    ],
    "correct": [
      1,
      3
    ],
    "answer": "Use maintained community MCP servers for standard platforms like GitHub and Jira while reserving custom builds for the proprietary deployment registry, and share definitions in project-scoped .mcp.json with ${TOKEN} environment-variable expansion. Rebuilding standard servers wastes effort, committing tokens leaks secrets, and Bash wrappers lose typed MCP schemas."
  },
  {
    "id": 536,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.5",
    "question": "Your developer-productivity agent must patch a deprecated crypto helper inside an unfamiliar 600-file repository, where one target file contains duplicate helper stubs that cause Edit anchor matching to fail. Which built-in tool sequence handles both discovery and modification reliably?",
    "options": [
      "Use Glob to load every source file in the repository into context, inspect the call graph in one pass, and run a Bash sed command to rewrite matching blocks.",
      "Use Read sequentially across every file in src/ until the helper appears, then retry Edit with shorter single-line anchors until the duplicate stub stops conflicting.",
      "Use Bash with find and cat to print all matching modules to stdout, then invoke Write directly on each file path without inspecting surrounding code first.",
      "Locate call sites with Grep, inspect dependent modules incrementally via Read, and patch with Edit—switching to a full Read-and-Write replacement whenever anchor matches collide."
    ],
    "optionNotes": [
      "Glob only matches file paths rather than contents, and blind sed replacements risk corrupting duplicate stubs or unrelated code.",
      "Sequentially reading 600 files exhausts context, and shorter Edit anchors become even less unique rather than resolving ambiguity.",
      "Dumping files through cat and calling Write blindly risks overwriting unrelated sections and defeats targeted inspection.",
      "Correct. Grep locates references, selective Read traces imports without wasting context, and full Read plus Write cleanly resolves non-unique Edit anchors."
    ],
    "correct": 3,
    "answer": "Grep finds references to the deprecated helper efficiently, selective Read traces imports without flooding context, and Edit handles unique replacements with a full Read-then-Write fallback when duplicate stubs break anchor uniqueness. Loading every file exhausts context, shorter anchors worsen collisions, and blind sed or Write calls risk corrupting code. Docs note: when Edit's anchor isn't unique, the first fix in practice is a longer old_string with enough surrounding context to be unique (or replace_all if every copy should change). Read then Write is the exam guide's fallback, so pick it when it is offered."
  },
  {
    "id": 537,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.1",
    "question": "Your engineering team uses Claude Code on a legacy monorepo that requires specific make targets, database seed flags, and lint rules. Meanwhile, individual developers want Claude to use terse explanations and personal diff-formatting preferences across all repositories they touch. Where should you place these instructions?",
    "options": [
      "Commit shared build targets, seed flags, and lint rules in project CLAUDE.md, and keep personal formatting rules in ~/.claude/CLAUDE.md.",
      "Place both the legacy build targets and personal formatting preferences in ~/.claude/CLAUDE.md so each developer can adjust repository commands locally.",
      "Store personal formatting preferences in the repository's CLAUDE.md under engineer-named headings and share legacy build targets through onboarding documentation.",
      "Merge all repository build commands and individual style preferences into one machine-wide configuration file managed by workstation provisioning scripts."
    ],
    "optionNotes": [
      "Correct. Project CLAUDE.md versions shared team conventions with the repository, while ~/.claude/CLAUDE.md applies personal preferences across projects without affecting teammates.",
      "Keeping repository build commands in personal home directories causes drift across engineers and breaks onboarding for new contributors.",
      "Putting individual style preferences in shared project CLAUDE.md creates noisy conflicts and forces every teammate to load everyone else's preferences.",
      "Machine-wide provisioning mixes repo-specific rules with personal habits and cannot evolve cleanly alongside repository branches."
    ],
    "correct": 0,
    "answer": "Project-level CLAUDE.md belongs in version control so every engineer and CI run shares the exact legacy build targets, seed flags, and lint rules, while ~/.claude/CLAUDE.md holds personal preferences that follow a developer across projects. Reversing scopes or merging everything globally causes config drift, merge conflicts, and wasted context."
  },
  {
    "id": 538,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.3",
    "question": "Your monorepo houses modern TypeScript services alongside a fragile legacy/ subtree with strict backward-compatibility and XML serialization constraints. Keeping all legacy constraints in the root CLAUDE.md clutters modern-service sessions and causes Claude to apply outdated patterns to new code. What configuration resolves this?",
    "options": [
      "Move the legacy constraints into ~/.claude/CLAUDE.md and ask engineers to comment out that section whenever they switch back to modern TypeScript services.",
      "Keep the legacy constraints in the root CLAUDE.md and add a prominent header instructing Claude to apply those rules only when editing older directories.",
      "Place the legacy constraints in a Markdown file under .claude/rules/ with path-scoped glob frontmatter targeting legacy/** so they load only when touching those files.",
      "Expose the legacy constraints through a standalone MCP server resource and require engineers to invoke a manual slash command before editing any file in legacy/."
    ],
    "optionNotes": [
      "Manual commenting in a personal home file is error-prone, unshared in git, and easily forgotten when switching tasks.",
      "Leaving the rules in root CLAUDE.md still consumes context on every modern-service session and relies on the model to self-filter.",
      "Correct. Path-scoped rules under .claude/rules/ with a legacy/** glob load automatically only when Claude works inside the legacy subtree.",
      "Requiring a manual slash command and custom MCP server adds unnecessary operational friction and fails whenever an engineer forgets to invoke it."
    ],
    "correct": 2,
    "answer": "Storing legacy constraints in .claude/rules/ with path-scoped glob frontmatter (legacy/**) loads those instructions automatically only when editing legacy files, keeping modern-service sessions clean. Root CLAUDE.md still bloats every session, manual edits to ~/.claude/CLAUDE.md are fragile and unshared, and manual slash commands are easily forgotten."
  },
  {
    "id": 539,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.4",
    "question": "Your engineering team must upgrade a legacy session-token API across 35 microservices with conflicting auth middleware. Earlier attempts using direct execution produced partial edits that broke downstream callers and flooded the main session with thousands of lines of search output. Which Claude Code workflow prevents both issues?",
    "options": [
      "Run direct execution on one microservice at a time without mapping downstream callers first, using CI test failures to identify which dependent services broke.",
      "Start in plan mode while assigning cross-repository code scanning to the Explore subagent, reviewing its compact dependency brief before approving any microservice edits.",
      "Stay in direct execution and run Grep across all 35 microservices inside the main conversation so every raw match remains visible while writing code changes.",
      "Enter plan mode and generate complete diffs for all 35 microservices in one turn without delegating discovery, then apply every patch through a shell script."
    ],
    "optionNotes": [
      "Editing one service blindly without mapping transitive callers repeats the exact downstream breakage the team already hit.",
      "Correct. Combining plan mode with the Explore subagent isolates verbose discovery from the main context and lets the team validate a cross-service design before any edits occur.",
      "Running all discovery in direct execution still floods the main session with raw search output and skips upfront architectural alignment.",
      "Generating 35-service diffs in one turn without structured discovery risks hallucinated interfaces and misses conflicting middleware patterns."
    ],
    "correct": 1,
    "answer": "Combining plan mode with the Explore subagent keeps thousands of lines of discovery output out of the main thread and lets engineers review a coherent cross-service upgrade plan before touching code. Blind service-by-service edits break downstream callers, in-thread Grep floods context, and one-shot diffs without discovery miss middleware conflicts."
  },
  {
    "id": 540,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.6",
    "question": "Your platform team wants a scheduled CI job to audit every legacy repository each Sunday for deprecated dependencies and missing test coverage, then ingest the structured findings directly into an internal dashboard with no interactive prompts. How should you invoke Claude Code in this pipeline?",
    "options": [
      "Launch an interactive Claude Code terminal session inside CI using expect scripts to type prompts and parse the rendered markdown transcript with regular expressions.",
      "Invoke Claude Code with --resume weekly-audit and scrape its plain-text output into CSV rows so each Sunday's run appends onto the previous week's history.",
      "Run Claude Code in plan mode inside the CI container and pipe its raw stdout directly into the dashboard's relational database with no schema enforcement.",
      "Run Claude Code headlessly with -p, --output-format json, and --json-schema so the audit emits validated machine-readable JSON for the dashboard pipeline."
    ],
    "optionNotes": [
      "Driving an interactive TTY with expect scripts and regex parsing is brittle and unnecessary when Claude Code supports native headless output.",
      "Resuming one session week after week accumulates stale repository state and plain-text scraping breaks whenever phrasing shifts.",
      "Plan mode is designed for interactive human review, and unvalidated stdout cannot be safely ingested into a structured database.",
      "Correct. Headless mode (-p) paired with --output-format json and --json-schema delivers deterministic, schema-validated JSON ready for automated ingestion."
    ],
    "correct": 3,
    "answer": "Using Claude Code headlessly with -p, --output-format json, and --json-schema runs non-interactively in CI and guarantees structured, schema-validated output for the dashboard. Expect-script scraping is brittle, --resume accumulates stale history across weeks, and piping unvalidated plan-mode stdout breaks automated ingestion."
  },
  {
    "id": 541,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 4,
    "task": "4.3",
    "question": "Your developer-productivity agent generates JSON dependency maps for legacy repositories, but prose-only JSON instructions occasionally return malformed syntax or invent fake owner names and deprecation dates for undocumented modules. How should you enforce reliable structured output?",
    "options": [
      "Enforce the dependency map through a tool_use output schema with strict types while marking owner and deprecation_date optional or nullable so Claude omits unknown metadata.",
      "Keep free-form text generation with stricter prose rules demanding valid JSON, then strip markdown code fences with a regular expression before parsing.",
      "Define a tool_use schema where every metadata field including owner and deprecation_date is required and non-nullable so every module record looks complete.",
      "Ask Claude to emit YAML tables instead of JSON and run a post-processing script that populates missing owner fields with the repository's latest git committer."
    ],
    "optionNotes": [
      "Correct. tool_use enforces valid JSON structure while optional or nullable fields prevent the model from fabricating owners or dates for undocumented modules.",
      "Prose-only JSON instructions still allow syntax errors and do not stop the model from guessing missing metadata.",
      "Making unknown metadata required forces the model to hallucinate placeholder owners and dates just to satisfy schema constraints.",
      "Switching to YAML does not enforce schema structure, and guessing owners from the latest committer injects inaccurate provenance."
    ],
    "correct": 0,
    "answer": "Using tool_use enforces syntactically valid structured output, and making uncertain fields like owner and deprecation_date optional or nullable prevents Claude from fabricating values for undocumented modules. Prose instructions still risk malformed JSON, required non-nullable fields force hallucination, and YAML plus git-committer heuristics corrupt accuracy. Precision point: a tool schema removes JSON syntax errors and prose, but only strict: true (or output_config.format) guarantees the values match the schema, and neither catches semantic errors such as totals that don't add up. Source: platform.claude.com/docs/en/build-with-claude/structured-outputs"
  },
  {
    "id": 542,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 4,
    "task": "4.4",
    "question": "Your boilerplate-generator agent produces Kubernetes deployment manifests checked by a local JSON Schema validator. Roughly 8% of generated configs fail validation due to mismatched port types or missing resource keys. What retry architecture fixes these failures most reliably?",
    "options": [
      "Re-run the identical generation prompt from scratch with higher temperature up to five times until one candidate happens to pass the JSON Schema validator.",
      "Send only the schema error message back to Claude in a fresh stateless call without the invalid manifest or service source so the retry prompt stays short.",
      "Run a bounded validation-retry loop that passes the service source context, the invalid manifest, and the exact schema validation error back to Claude for targeted correction.",
      "Downgrade the JSON Schema validator to emit warnings instead of errors so generated manifests pass automation and engineers repair them during pull-request review."
    ],
    "optionNotes": [
      "Blindly resampling from scratch with higher temperature wastes tokens and gives Claude no diagnostic signal about what failed validation.",
      "Sending only the error string without the invalid manifest or source context leaves Claude unable to see which fields need fixing.",
      "Correct. Providing the original context, invalid config, and exact validation error gives Claude everything needed to repair the specific defect on retry.",
      "Weakening validation pushes broken boilerplate onto engineers and defeats the purpose of automated schema enforcement."
    ],
    "correct": 2,
    "answer": "A bounded validation-retry loop that supplies the source context, the failed manifest, and the exact schema error gives Claude concrete feedback to fix mismatched types or missing keys accurately. Blind resampling wastes turns, error-only stateless calls lack the broken artifact, and relaxing validation leaks invalid configs to engineers. Docs note: mismatched types and missing required keys are what structured outputs prevent at the source (output_config.format, or tools with strict: true), so on current models you would add that first and keep the retry loop for checks a schema cannot express. For the exam, the retry-loop answer above follows the exam guide. Source: platform.claude.com/docs/en/build-with-claude/structured-outputs"
  },
  {
    "id": 543,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 4,
    "task": "4.6",
    "question": "Your engineering team asks your developer-productivity agent to audit a 250-file legacy order-processing system in a single prompt. The resulting report gives shallow, uneven notes on individual modules and misses subtle contract mismatches between the payment and inventory packages. Which TWO review-architecture changes address both issues? (Select TWO.)",
    "options": [
      "Split the audit into dedicated per-module passes so each package receives focused inspection within a manageable context window.",
      "Concatenate all 250 files into one alphabetically sorted prompt and instruct Claude to double-check every finding at the end of its response.",
      "Sample ten percent of the files at random on each audit run so the single-pass prompt remains small enough for detailed inspection.",
      "Have the agent inspect directory listings and filenames only, skipping file-level reading to reserve attention for cross-package checks.",
      "Follow the per-module passes with a dedicated cross-module integration pass that verifies interfaces, shared types, and data flow across package boundaries."
    ],
    "optionNotes": [
      "Correct. Per-module passes eliminate attention dilution so every package gets thorough, consistent file-level analysis.",
      "Combining all 250 files into one prompt reproduces the exact context overload that caused shallow notes and missed mismatches.",
      "Random sampling leaves 90% of the legacy codebase uninspected and cannot catch cross-package interface bugs reliably.",
      "Skipping file-level code inspection prevents the agent from verifying actual contract implementations or hidden side effects.",
      "Correct. A dedicated cross-module integration pass synthesizes per-module findings to catch contract and data-flow mismatches between payment and inventory."
    ],
    "correct": [
      0,
      4
    ],
    "answer": "Splitting a 250-file audit into focused per-module passes eliminates attention dilution and yields consistent depth, while a follow-up cross-module integration pass specifically catches contract mismatches across package boundaries. Single-pass concatenation repeats the overload, random sampling misses 90% of code, and directory-only inspection cannot verify contracts."
  },
  {
    "id": 544,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 4,
    "task": "5.1",
    "question": "During two-hour legacy debugging sessions, your developer-productivity agent accumulates hundreds of kilobytes of verbose Grep dumps, test logs, and raw stack traces. By hour two, Claude forgets confirmed environment variables, port numbers, and file paths found earlier and contradicts prior conclusions. What architectural change best preserves accuracy?",
    "options": [
      "Keep every raw Grep dump and full test log verbatim in conversation history so Claude can scan earlier turns whenever it needs a forgotten detail.",
      "Trim verbose tool outputs to essential fields before appending them and maintain a compact structured facts block of verified ports, paths, and root causes.",
      "Instruct Claude at session start to repeat every discovered environment variable and file path at the top of every subsequent assistant message.",
      "Restart the debugging session automatically every fifteen minutes with an empty history so stale verbose logs never accumulate in context."
    ],
    "optionNotes": [
      "Retaining hundreds of kilobytes of raw logs verbatim causes the exact lost-in-the-middle degradation and crowding already observed.",
      "Correct. Trimming noisy tool outputs and isolating verified transactional facts keeps high-signal debugging details prominent across long sessions.",
      "Relying on the model to manually copy-paste a growing preamble every turn is error-prone and still leaves noisy raw tool outputs in history.",
      "Wiping history every fifteen minutes destroys hard-won investigation state and forces repeated rediscovery."
    ],
    "correct": 1,
    "answer": "Trimming verbose tool results to relevant fields and maintaining an isolated block of verified transactional facts (ports, environment variables, file paths) prevents high-signal discoveries from getting buried in noisy logs. Keeping raw logs verbatim worsens degradation, manual model echoing is unreliable, and 15-minute resets discard progress."
  },
  {
    "id": 545,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 4,
    "task": "5.3",
    "question": "Your developer-productivity coordinator fans out four audit subagents to scan four legacy repositories in parallel. One subagent fails because its repository requires a rotated SSH key, while the other three finish cleanly. Currently, the coordinator catches the error and aborts the whole run with \"Scan failed.\" What error-propagation pattern should replace this?",
    "options": [
      "Suppress the SSH failure silently and present the three completed repository reports as a full four-repository audit so engineers are not distracted by partial errors.",
      "Retry the blocked repository subagent in a continuous loop until the SSH key is rotated, holding the three completed reports back until all four succeed.",
      "Translate the SSH failure into a clean no-issues-found record for that repository so the coordinator's final aggregation table stays structurally uniform.",
      "Return the partial findings from the three completed repositories alongside structured failure metadata naming the inaccessible repo, error cause, and coverage gap."
    ],
    "optionNotes": [
      "Silently omitting the failed repository misleads engineers into believing all four repositories were audited cleanly.",
      "Looping continuously on a permanent credential error withholds valid findings from the three completed repositories.",
      "Reporting an unscanned repository as having no issues fabricates a clean bill of health and hides real risk.",
      "Correct. Propagating completed partial results with explicit structured failure details preserves useful work while keeping the coverage gap transparent."
    ],
    "correct": 3,
    "answer": "When one parallel subagent hits an inaccessible repository, the coordinator should return the three completed reports along with structured failure metadata identifying the blocked repo, SSH error cause, and coverage gap. Silently hiding the failure or marking it clean misleads engineers, while retrying until key rotation withholds valid results."
  },
  {
    "id": 546,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 4,
    "task": "5.4",
    "question": "During a four-hour investigation of a sprawling legacy ERP codebase, your developer-productivity agent loses track of verified class-to-table mappings and re-reads the same 30 files repeatedly as conversation history compacts. What persistence pattern keeps verified findings reliable throughout the investigation?",
    "options": [
      "Write verified file paths, class-to-table mappings, and open questions to a durable scratchpad file in the workspace and re-read it at key milestones.",
      "Depend on automatic conversation compaction alone to preserve exact class-to-table mappings, since generated summaries keep every symbol name intact.",
      "Concatenate every inspected source file into one growing system-prompt appendix so no file contents are ever evicted from the active message list.",
      "Configure the agent to block re-reading any file once visited, forcing it to rely on its initial conversational notes for the remainder of the session."
    ],
    "optionNotes": [
      "Correct. A durable scratchpad file externalizes verified class-to-table mappings outside volatile chat history so the agent can reload exact facts after compaction.",
      "Automatic compaction condenses long histories and routinely drops granular symbol-to-table details.",
      "Appending every inspected file into the system prompt rapidly overflows context and degrades reasoning quality.",
      "Blocking file re-reads prevents verification when memory degrades and encourages hallucinated code details."
    ],
    "correct": 0,
    "answer": "Persisting verified file paths, class-to-table mappings, and open questions to a durable scratchpad file lets the agent re-read ground truth after compaction without re-scanning 30 source files. Automatic compaction drops granular symbol details, stuffing every file into the prompt overflows context, and blocking re-reads invites hallucination."
  },
  {
    "id": 547,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 4,
    "task": "5.4",
    "question": "Your engineering team runs a multi-agent audit across 80 legacy repositories that takes over two hours. Two problems recur: verbose file-by-file search output overwhelms the coordinator's context, and a runner crash at repository 60 forces the audit to restart from repository 1. Which TWO architectural mechanisms resolve both problems? (Select TWO.)",
    "options": [
      "Execute all 80 repository scans sequentially inside the coordinator's main conversation so every intermediate file match stays in one unified transcript.",
      "Track audit progress solely in volatile in-memory variables inside the coordinator process so state updates avoid disk write latency.",
      "Delegate verbose file-by-file searches to isolated subagents that return only concise structured findings to the coordinator.",
      "Disable checkpointing and re-scan completed repositories on every restart to guarantee that all 80 reports come from one uninterrupted run.",
      "Persist a durable manifest file recording completed repositories, pending work, and checkpointed findings so a restarted coordinator resumes at repository 61."
    ],
    "optionNotes": [
      "Running all 80 scans in the coordinator's main transcript directly causes the context overflow the team is trying to eliminate.",
      "In-memory variables vanish when the runner crashes at repository 60, forcing a full restart from repository 1.",
      "Correct. Isolating verbose file-by-file searches inside subagents keeps the coordinator's context lean and focused on structured summaries.",
      "Re-scanning all 60 completed repositories after every crash wastes hours of compute and prevents reliable completion.",
      "Correct. A persisted manifest tracking completed repos and checkpointed results enables crash-resumable execution from repository 61."
    ],
    "correct": [
      2,
      4
    ],
    "answer": "Delegating verbose file-by-file searches to isolated subagents keeps the coordinator's context lean, while persisting a durable manifest of completed repositories and checkpointed findings enables crash recovery from repository 61. Single-thread scanning worsens overflow, in-memory state disappears on crash, and disabling checkpoints wastes hours."
  },
  {
    "id": 548,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 4,
    "task": "5.6",
    "question": "Engineers report that your developer-productivity agent's architecture explanations for a legacy payments system sound plausible but cannot be verified in design reviews: it states \"the settlement service retries failed transfers after 24 hours\" without indicating where that logic lives or whether it reflects current main. How should you improve provenance?",
    "options": [
      "Instruct the agent to attach a self-reported confidence percentage from 0 to 100 beside each paragraph so reviewers can gauge which claims seem reliable.",
      "Have the agent explain legacy behavior in high-level prose omitting code identifiers so cross-functional reviewers can skim the architecture summary faster.",
      "Require the agent to cite exact file paths, symbol or line references, and the inspected commit SHA or timestamp for every architectural claim.",
      "Pass the generated explanation through a second summarization step that strips file paths and git metadata to keep the onboarding document brief."
    ],
    "optionNotes": [
      "Self-reported confidence scores are poorly calibrated and still give engineers no way to verify whether a claim matches the actual code.",
      "Omitting code identifiers makes claims even harder to audit against the repository during design reviews.",
      "Correct. Preserving exact file paths, symbol references, and commit or timestamp provenance lets engineers verify every claim against current main.",
      "Stripping file paths and git metadata destroys the exact traceability needed to distinguish current behavior from stale assumptions."
    ],
    "correct": 2,
    "answer": "Requiring exact file paths, symbol or line references, and the inspected commit SHA or timestamp ties every architectural claim to verifiable repository evidence on current main. Self-reported confidence scores cannot be audited, high-level prose hides code locations, and stripping metadata during summarization destroys provenance."
  },
  {
    "id": 549,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 5,
    "task": "1.1",
    "question": "Your CI review agent currently runs a fixed six-turn loop because early builds occasionally spun forever on circular imports. Now small two-file pull requests waste extra model calls after finishing, while 15-file pull requests terminate mid-review before posting findings. How should you control loop termination?",
    "options": [
      "Raise the fixed iteration cap to 20 turns and break early whenever the model returns a non-empty text block alongside tool calls.",
      "Compute an exact turn budget from the changed file count and terminate the agent loop once that calculated turn limit is reached.",
      "Key loop continuation off stop_reason, executing tools until end_turn arrives while keeping a high turn limit strictly as a runaway circuit breaker.",
      "Keep the fixed six-turn loop and instruct the system prompt to batch all repository reads and inline findings within six turns."
    ],
    "optionNotes": [
      "Models routinely emit explanatory text alongside tool_use blocks, so exiting on non-empty text cuts off active tool calls prematurely.",
      "File count does not predict how many tool hops an investigation needs, so a formula-based turn budget still starves complex diffs or wastes turns.",
      "Correct. Keying loop control off stop_reason lets small PRs finish immediately and large PRs complete naturally, while the ceiling prevents infinite loops.",
      "Prompting cannot guarantee a fixed turn count on complex diffs, so large pull requests will still truncate mid-analysis."
    ],
    "correct": 2,
    "answer": "An agentic loop should use the API's stop_reason as its primary control signal: keep executing tools while stop_reason is tool_use and finish when it becomes end_turn, reserving a generous iteration limit strictly as a runaway circuit breaker. Breaking on non-empty text aborts valid tool turns, file-count budgets misestimate investigation depth, and prompting cannot enforce a six-turn ceiling on large diffs."
  },
  {
    "id": 550,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 5,
    "task": "1.3",
    "question": "Your CI coordinator loads a pull request's diff hunks and service-specific review rules, then spawns billing-reviewer and auth-reviewer subagents with short prompts like \"Review the billing changes.\" Both subagents hallucinate file paths and miss mandatory checks because they cannot see the diff or rules. How should you fix the delegation?",
    "options": [
      "Pass the relevant diff hunks, target file paths, and applicable review rules explicitly inside each subagent's invocation prompt.",
      "Write the diff hunks into a coordinator assistant summary before spawning so each child subagent inherits the parent conversation history.",
      "Invoke the billing and auth subagents sequentially rather than concurrently so later workers can read the coordinator's accumulated tool outputs.",
      "Instruct each subagent in its system prompt to inspect the coordinator's earlier tool results before auditing its assigned service."
    ],
    "optionNotes": [
      "Correct. Subagents start with isolated context, so the coordinator must explicitly pass the diff slices, file paths, and rules each worker needs.",
      "Subagents do not automatically inherit the parent coordinator's message history, so summarizing in the parent turn still leaves them blind.",
      "Running subagents sequentially does not share parent conversation state across isolated subagent contexts and also increases CI latency.",
      "A system prompt cannot grant a subagent visibility into the parent coordinator's prior tool outputs when contexts are isolated."
    ],
    "correct": 0,
    "answer": "Subagents execute in isolated contexts and do not inherit the coordinator's conversation history or earlier tool outputs. Explicitly passing each service's diff hunks, file paths, and review rules in the subagent invocation prompt gives every worker the exact evidence it needs. Parent summaries, sequential execution, and system-prompt instructions cannot bridge isolated subagent contexts."
  },
  {
    "id": 551,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 5,
    "task": "1.5",
    "question": "Your CI review agent calls a diff tool and a static-analysis tool whose raw outputs include thousands of lines of generated protobuf stubs and ANSI color codes, causing Claude to miss defects in handwritten files. Adding prompt reminders to skip generated files still leaves the noisy text in context. What is the cleanest fix?",
    "options": [
      "Add a PreToolUse hook that rewrites the agent's system prompt whenever a pull request contains generated protobuf files.",
      "Instruct the agent in CLAUDE.md to call a second cleanup tool after every diff fetch to summarize the raw output.",
      "Parse the final review output in a CI post-processing script to remove any findings that reference generated protobuf paths.",
      "Configure a PostToolUse hook that strips ANSI escape codes and filters generated file hunks before tool outputs enter model context."
    ],
    "optionNotes": [
      "Rewriting the system prompt in PreToolUse still allows thousands of lines of noisy protobuf stubs and ANSI codes to flood the context window.",
      "Relying on the model to call a cleanup tool after raw output already landed in context wastes turns and fails to prevent context pollution.",
      "Filtering findings after the review hides comments on generated files, but the noisy diff already degraded defect detection on handwritten code.",
      "Correct. A PostToolUse hook deterministically normalizes and trims raw tool outputs before Claude sees them, keeping context focused on handwritten code."
    ],
    "correct": 3,
    "answer": "A PostToolUse hook intercepts raw tool results before they enter the model's context, deterministically stripping ANSI escape codes and generated protobuf hunks. Rewriting the system prompt or calling a follow-up cleanup tool still lets noisy output pollute context, and post-processing final findings cannot recover handwritten-code bugs that were missed due to context bloat."
  },
  {
    "id": 552,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 5,
    "task": "1.6",
    "question": "Your CI/CD pipeline must complete automated reviews of 45-file release pull requests within a four-minute merge-queue SLA. A sequential file-by-file chain takes 14 minutes, while stuffing all 45 files into one prompt misses subtle bugs and cross-module regressions. Which decomposition pattern meets both speed and thoroughness goals?",
    "options": [
      "Run a single sequential prompt chain that reviews each file in alphabetical order and appends notes to a rolling summary.",
      "Fan out parallel per-file review workers for local defect analysis, then run a dedicated cross-file integration pass over interfaces and findings.",
      "Partition the 45 files into three fixed 15-file chunks and concatenate their raw comment lists without a cross-file synthesis pass.",
      "Use a lightweight router prompt to select the five largest changed files for deep review and skip automated analysis on smaller files."
    ],
    "optionNotes": [
      "A sequential chain over 45 files violates the four-minute merge-queue SLA even though it gives each file individual attention.",
      "Correct. Parallel per-file workers stay within the SLA while preventing attention dilution, and the integration pass catches cross-module regressions.",
      "15-file chunks still risk attention dilution, and concatenating raw lists misses contract mismatches spanning files in different chunks.",
      "Reviewing only the five largest files leaves smaller security-critical or config edits unchecked, sacrificing thoroughness."
    ],
    "correct": 1,
    "answer": "Fanning out parallel per-file review workers meets the four-minute SLA while giving every file focused local analysis, and a dedicated cross-file integration pass catches interface and data-flow regressions across modules. Sequential chains are too slow, fixed 15-file chunks without synthesis miss cross-chunk bugs, and reviewing only the five largest files leaves critical smaller edits unchecked."
  },
  {
    "id": 553,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 5,
    "task": "2.1",
    "question": "Your CI review agent has three custom GitHub tools (fetch_pr_diff, post_inline_comment, and update_pr_status) whose descriptions all read \"Interact with the pull request on GitHub.\" During runs, the agent frequently calls update_pr_status to leave line-level suggestions or invokes post_inline_comment with empty payloads to refresh diff state. What resolves this misrouting most reliably?",
    "options": [
      "Merge all three operations into one manage_pull_request tool with an optional action string so the agent selects a single endpoint.",
      "Add a CI wrapper that catches failed GitHub tool calls and retries the same arguments against the remaining tools in order.",
      "Rewrite each tool description to state its exact purpose, required inputs, side effects, and clear boundaries against the other two tools.",
      "Keep the short tool descriptions and append a numbered list of tool-selection reminders to the end of every pull request diff."
    ],
    "optionNotes": [
      "Collapsing distinct read, comment, and status-mutation operations into one generic tool blurs parameter schemas and worsens selection ambiguity.",
      "Retrying failed arguments against other tools can trigger unintended write side effects such as updating PR status with comment payloads.",
      "Correct. Tool descriptions are the primary mechanism Claude uses to select tools; clear purposes, inputs, and boundaries stop misrouting.",
      "Appending reminders to every diff bloats user prompts and leaves the underlying ambiguous tool definitions intact."
    ],
    "correct": 2,
    "answer": "Tool descriptions are the primary signal Claude uses to choose between tools. Rewriting fetch_pr_diff, post_inline_comment, and update_pr_status with distinct purposes, input formats, side effects, and boundaries eliminates misrouting at the source. Merging them into a generic tool, retrying across endpoints, or stuffing reminders into diffs leaves the ambiguous interfaces unresolved."
  },
  {
    "id": 554,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 5,
    "task": "2.4",
    "question": "Your team wants every CI runner and local developer checkout to use the same repository-scoped GitHub MCP server in .mcp.json so Claude Code can inspect pull request metadata and post review comments. Security policy forbids committing personal access tokens or runner secrets to version control. How should you configure authentication?",
    "options": [
      "Commit .mcp.json using ${GITHUB_TOKEN} environment-variable expansion and supply the token via CI runner secrets and local environments.",
      "Omit .mcp.json from version control and require each developer and CI job to register the GitHub MCP server interactively at startup.",
      "Commit a scoped service token directly inside .mcp.json and add a .claude/rules/ instruction forbidding Claude from displaying the file.",
      "Define the GitHub MCP server in ~/.claude.json on one build runner and sync that home directory across ephemeral CI containers."
    ],
    "optionNotes": [
      "Correct. Project-scoped .mcp.json supports ${ENV_VAR} expansion, letting teams share one server definition while injecting secrets safely at runtime.",
      "Interactive registration breaks non-interactive CI automation and causes local developer configurations to drift from the pipeline.",
      "Committing credentials violates security policy, and prompt rules cannot protect secrets already stored in git history.",
      "Syncing user-level ~/.claude.json across ephemeral runners is brittle and bypasses version-controlled project configuration."
    ],
    "correct": 0,
    "answer": "Committing a project-scoped .mcp.json with ${GITHUB_TOKEN} environment-variable expansion shares one consistent MCP configuration across CI runners and local checkouts while keeping secrets out of version control. Interactive setup breaks automation, committing tokens with prompt guardrails violates security policy, and syncing user-level ~/.claude.json across ephemeral containers is fragile."
  },
  {
    "id": 555,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.2",
    "question": "Your CI pipeline and developers both need a reusable pull-request pre-review workflow that inspects diffs, checks migration safety, and outputs a markdown checklist while guaranteeing it can never edit source files or execute shell commands. How should you package this capability in the repository?",
    "options": [
      "Install the checklist under ~/.claude/skills/ on the CI runner image and remind developers in repository documentation not to modify files.",
      "Place the entire pre-review checklist in the root CLAUDE.md so it loads on every coding task and instruct Claude to avoid edits.",
      "Attach a PostToolUse hook that runs git checkout to discard workspace edits whenever Claude modifies files during a pre-review run.",
      "Create a project skill in .claude/skills/ whose SKILL.md frontmatter restricts allowed-tools to read-only inspection tools."
    ],
    "optionNotes": [
      "User-level ~/.claude/skills/ is not shared via git with developers, and prose reminders do not enforce read-only execution.",
      "Loading a specialized checklist in root CLAUDE.md adds noise to unrelated coding tasks and relies on prose rather than tool restrictions.",
      "Reverting edits after the fact does not block shell commands with external side effects and wastes turns undoing unauthorized writes.",
      "Correct. A project skill in .claude/skills/ is shared through version control, invoked on demand, and enforces read-only guardrails via allowed-tools."
    ],
    "correct": 3,
    "answer": "Packaging the checklist as a project skill in .claude/skills/ shares one version-controlled workflow across CI and local checkouts while loading it on demand, and setting allowed-tools in SKILL.md frontmatter enforces read-only access programmatically. User-level skills do not travel with the repo, root CLAUDE.md bloats every task, and reverting edits after execution cannot block shell side effects. Current Claude Code note (Dec 2026 docs): a skill's allowed-tools field pre-approves the listed tools so they run without a permission prompt. It does not block other tools, which stay available under your normal permission settings. To remove a tool while the skill runs, use the disallowed-tools field (or a permissions deny rule). The exam guide describes allowed-tools as restricting tool access, so keep the answer above for the exam. Source: code.claude.com/docs/en/skills"
  },
  {
    "id": 556,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.3",
    "question": "Your monorepo's CI review job enforces strict IAM least-privilege and token-validation checks on infra/terraform/** and services/auth/**, but loading those 400 lines of guidelines on every pull request causes unrelated React and CSS changes to trigger security false positives. How should you scope these review rules?",
    "options": [
      "Keep all guidelines in the root CLAUDE.md and add a markdown heading stating the security section applies to auth and infra files.",
      "Move the auth and infrastructure guidelines into .claude/rules/ files with YAML frontmatter paths globs matching those directories.",
      "Duplicate the full repository CLAUDE.md inside every subdirectory under services/auth/ and remove the root configuration file.",
      "Configure a CI shell script to append the security guidelines to the prompt whenever the pull request branch name contains auth or infra."
    ],
    "optionNotes": [
      "Keeping the 400 lines in root CLAUDE.md still loads them into context on every frontend PR, where they continue causing noise and false positives.",
      "Correct. Path-scoped .claude/rules/ files with YAML frontmatter paths globs load automatically only when matching auth or Terraform files are read.",
      "Duplicating the full root file creates maintenance drift and breaks global instructions for all other directories in the monorepo.",
      "Branch-name heuristics fail whenever a developer modifies Terraform or auth files on a feature branch named after a ticket or product area."
    ],
    "correct": 1,
    "answer": "Placing the security guidelines in .claude/rules/ with YAML frontmatter paths globs (such as infra/terraform/** and services/auth/**) loads them only when matching files are reviewed, keeping frontend PR contexts clean. Leaving them in root CLAUDE.md still pollutes unrelated PRs, duplicating configs causes drift, and branch-name checks miss auth or infra edits on differently named branches."
  },
  {
    "id": 557,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.4",
    "question": "Your CI/CD pipeline runs a fast, well-scoped check on every pull request to verify that newly added REST endpoints include OpenAPI annotations and unit tests. A teammate proposes enabling Claude Code's interactive plan mode for this pipeline job so Claude pauses to confirm its review plan before inspecting the diff. How should you structure the job instead?",
    "options": [
      "Enable plan mode and pipe a repeated yes stream into standard input so the runner auto-approves every planning pause.",
      "Run interactive plan mode for pull requests over 100 lines and switch to direct execution only for documentation-only changes.",
      "Execute the check in direct headless mode because the verification scope is well-defined and CI runners cannot interactively approve plans.",
      "Start the job in plan mode with a two-minute timeout, then parse the partial plan output as the final pull-request check result."
    ],
    "optionNotes": [
      "Piping automated approvals into interactive plan mode defeats the purpose of human plan review and creates a brittle terminal workaround.",
      "Non-interactive CI runners cannot interactively review plans on larger PRs either, causing those builds to hang.",
      "Correct. Plan mode is meant for complex, ambiguous tasks where a human aligns on architecture first; well-scoped automated CI checks belong in direct headless execution.",
      "Timing out during planning produces an unexecuted plan rather than actual verification of OpenAPI annotations and tests."
    ],
    "correct": 2,
    "answer": "Interactive plan mode is designed for complex, ambiguous changes where a human reviews the approach before execution. A well-defined CI check verifying OpenAPI annotations and unit tests should run directly in headless mode so it executes deterministically without blocking on human approval. Piping yes, gating by PR size, or parsing timed-out plans breaks reliability or skips actual verification."
  },
  {
    "id": 558,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.5",
    "question": "Your CI test-generation job drafts unit tests for newly added payment-rounding functions, then executes pytest to verify them. Two generated tests fail with an AssertionError showing Decimal('10.05') != Decimal('10.06') alongside a mock fixture error. Telling Claude \"some tests failed, please fix them\" produces unrelated rewrites. What iterative feedback improves the next pass?",
    "options": [
      "Feed the exact pytest failure trace, failing test names, and expected half-even rounding behavior back to Claude Code for targeted repair.",
      "Delete the generated test file and re-run the original generation prompt repeatedly until a fresh draft happens to pass pytest.",
      "Instruct Claude Code to wrap the failing assertions in try-except blocks so the CI pipeline stays green while engineers investigate later.",
      "Attach the full passing test suite logs alongside the generic failure notice so Claude can infer which assertions broke."
    ],
    "optionNotes": [
      "Correct. Concrete test-runner traces, failing test identifiers, and explicit expected behavior let Claude diagnose and fix the exact assertion and fixture bugs.",
      "Regenerating from scratch throws away working tests and repeats the same misunderstanding of the rounding spec and fixture setup.",
      "Catching assertion failures hides broken tests and turns a failing verification gate into a false green signal.",
      "Dumping passing logs buries the actual failure signal in noise instead of giving Claude the concrete assertion diff."
    ],
    "correct": 0,
    "answer": "Iterative refinement works best when Claude receives concrete, verifiable failure signals. Passing the exact pytest assertion trace, failing test names, and expected half-even rounding rule lets Claude repair the specific assertion and fixture bugs directly. Blindly regenerating wastes working tests, swallowing exceptions fakes a green build, and flooding context with passing logs hides the failure."
  },
  {
    "id": 559,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.6",
    "question": "Your GitHub Actions workflow runs claude -p --output-format json to review pull requests, yet the downstream script that posts inline annotations still breaks because the result payload alternates between markdown bullets and inconsistent JSON field names. Which CLI invocation establishes a reliable machine-readable contract in CI?",
    "options": [
      "Replace --output-format json with --output-format text and extract file paths and line numbers using regular expressions.",
      "Keep -p --output-format json and add a CI retry loop that re-invokes Claude until jq locates the expected annotation keys.",
      "Remove the -p flag so Claude runs interactively inside a pseudo-terminal and writes a JSON file directly into the workspace.",
      "Combine -p and --output-format json with --json-schema defining the required path, line, severity, and message fields."
    ],
    "optionNotes": [
      "Regular expressions over free-form text break whenever phrasing, formatting, or code snippets inside findings vary.",
      "Retrying without schema enforcement still allows inconsistent keys and wastes CI runtime and API calls.",
      "Removing -p switches Claude Code into interactive mode, which stalls non-interactive CI runners.",
      "Correct. Pairing -p and --output-format json with --json-schema runs non-interactively and constrains the output to the exact fields the posting script expects."
    ],
    "correct": 3,
    "answer": "Using -p with --output-format json wraps the run in a non-interactive JSON envelope, and adding --json-schema enforces the exact structure (path, line, severity, message) required by downstream CI scripts. Regex parsing over text is fragile, retry loops without a schema still produce inconsistent keys, and removing -p causes interactive hangs on CI runners."
  },
  {
    "id": 560,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.6",
    "question": "Your CI coverage bot opens follow-up test pull requests whenever branch coverage drops below 80%. Currently the job supplies only git diff of the production module to Claude Code, and 60% of the proposed tests duplicate assertions already present in orders.spec.ts while missing the uncovered error branch. What context change resolves this?",
    "options": [
      "Pass only the exported function signatures of the changed module and ask Claude to maximize branch coverage across edge cases.",
      "Include the module's existing test files alongside the diff and coverage gap so Claude targets only uncovered behavior.",
      "Run a post-generation script that deletes any newly generated test whose title matches an existing test description string.",
      "Supply the repository's package.json and CI workflow YAML so Claude understands which test runner executes the suite."
    ],
    "optionNotes": [
      "Function signatures alone hide both existing coverage and implementation branches, leading to even more duplicate or mismatched tests.",
      "Correct. Providing existing test files with the diff and coverage gap shows Claude what is already verified so it generates non-duplicate tests for missing branches.",
      "String matching on test titles misses semantically identical tests worded differently and does nothing to help Claude cover the missing branch.",
      "Runner configuration in package.json and CI YAML tells Claude how tests execute, not which scenarios are already tested."
    ],
    "correct": 1,
    "answer": "Without seeing existing tests, Claude naturally proposes standard happy-path and edge-case tests that overlap with orders.spec.ts. Including the existing test files alongside the production diff and uncovered branch report lets Claude avoid duplicates and focus directly on missing coverage. Function signatures, title-string filters, and runner config files do not reveal existing test semantics."
  },
  {
    "id": 561,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.6",
    "question": "Your team is moving from ad-hoc local Claude Code runs to an automated CI pull-request review pipeline. Today, developers ask the same coding session that wrote a patch to review it, and CI prints unstructured prose into build logs. Which TWO pipeline practices address both weaknesses? (Select TWO.)",
    "options": [
      "Launch the CI review in a fresh, independent Claude Code session that has no access to the author's generation reasoning.",
      "Resume the author's named Claude Code session in CI via --resume so the reviewer remembers every implementation trade-off.",
      "Emit plain-text review summaries to stdout and archive them as downloadable CI build artifacts for manual inspection.",
      "Run Claude Code headlessly with structured JSON schema output so CI scripts can post deterministic inline PR annotations.",
      "Restrict CI reviews to pull requests that fail unit tests so passing builds avoid automated inspection overhead."
    ],
    "optionNotes": [
      "Correct. An independent review session lacks the generator's confirmation bias and catches assumptions the authoring session overlooks.",
      "Resuming the authoring session carries over the exact generation reasoning that makes self-review blind to its own mistakes.",
      "Archiving plain-text logs as artifacts still forces engineers to dig through unstructured prose instead of seeing inline PR comments.",
      "Correct. Headless execution with structured JSON schema output lets CI parse findings reliably and post actionable inline comments.",
      "Passing unit tests do not catch security flaws, race conditions, or missing edge-case coverage that code review is meant to find."
    ],
    "correct": [
      0,
      3
    ],
    "answer": "Running the CI review in a fresh, independent Claude Code session eliminates the self-review blind spot caused by retaining generation reasoning, and invoking Claude headlessly with structured JSON schema output enables deterministic inline PR annotations instead of unstructured build logs. Resuming the authoring session preserves bias, plain-text artifacts stay manual, and skipping passing builds misses defects."
  },
  {
    "id": 562,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.1",
    "question": "Engineers report that 55% of comments from your CI review bot are naming nitpicks and import-ordering suggestions already enforced by Prettier, burying genuine null-dereference bugs. Your prompt currently says \"Focus on important code quality issues.\" Which prompt revision best raises review precision?",
    "options": [
      "Append a cap instructing the reviewer to emit at most three comments per pull request so only top observations appear.",
      "Raise the minimum severity label from medium to critical while leaving defect category definitions unchanged in the prompt.",
      "Enumerate explicit reportable defect classes such as null safety and auth bypasses while explicitly excluding formatting and naming preferences.",
      "Ask the reviewer to inspect every diff line twice and keep only comments that appear in both internal drafts."
    ],
    "optionNotes": [
      "An arbitrary comment cap can drop real bugs on large diffs while still allowing style nitpicks to occupy slots on clean diffs.",
      "Changing a severity threshold without defining what qualifies leaves the model guessing which issues count as critical.",
      "Correct. Explicit inclusion and exclusion criteria give the model concrete boundaries, cutting style noise while preserving real defect detection.",
      "Self-consistency across two drafts with the same vague rubric still reproduces the same naming and formatting nitpicks."
    ],
    "correct": 2,
    "answer": "Vague instructions like \"focus on important issues\" do not define actionable boundaries. Explicitly enumerating reportable defect classes (such as null-dereference bugs and auth bypasses) alongside non-reportable categories (formatting and naming preferences) directly raises precision. Arbitrary comment caps, undefined severity thresholds, and repeated passes under a vague rubric do not eliminate style noise."
  },
  {
    "id": 563,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.1",
    "question": "Your CI reviewer tracks four defect categories. SQL-injection and race-condition checks maintain 92% precision, but the new \"N+1 query\" category has a 68% false-positive rate on ORM batch loaders, causing engineers to mute the bot entirely. Which TWO actions best protect team trust while fixing the check? (Select TWO.)",
    "options": [
      "Pause the entire automated CI reviewer across all four categories until every category exceeds 90% precision.",
      "Temporarily turn off the N+1 query category in CI so developers continue trusting the accurate security and concurrency alerts.",
      "Downgrade all N+1 query findings to info severity while leaving them posted as inline comments on every pull request.",
      "Instruct the reviewer to report N+1 queries only when it feels highly confident, keeping the existing rubric intact.",
      "Refine the N+1 query rubric with concrete ORM batch-loader counterexamples and validate precision offline before re-enabling it."
    ],
    "optionNotes": [
      "Shutting down the entire bot forfeits high-precision SQL-injection and race-condition protection while only one category is broken.",
      "Correct. Disabling the single noisy category immediately stops alert fatigue and preserves developer trust in the accurate checks.",
      "Posting high-noise info comments on every PR still clutters diffs and erodes trust in the reviewer.",
      "Adding a vague confidence plea without concrete ORM batch-loader criteria rarely improves false-positive rates.",
      "Correct. Tightening the category's criteria with realistic batch-loader counterexamples and verifying precision offline fixes the root cause before rollout."
    ],
    "correct": [
      1,
      4
    ],
    "answer": "One noisy category can destroy developer trust in an entire CI reviewer. Temporarily disabling only the N+1 query category preserves high-precision security and concurrency coverage, while refining its criteria with concrete ORM batch-loader counterexamples and validating precision offline fixes the root cause. Pausing all checks, leaving noisy info comments, or adding vague confidence pleas fails to protect trust or fix precision."
  },
  {
    "id": 564,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.2",
    "question": "Your CI reviewer's prose rubric already excludes style nitpicks and targets concurrency defects, yet it still flags benign Go mutex-naming conventions while missing subtle check-then-act races in HTTP handlers. What prompt addition most effectively calibrates this boundary?",
    "options": [
      "Include two to four contrasting PR diff examples pairing real check-then-act race conditions with benign Go style variations and brief rationales.",
      "Expand the prose rubric with two pages of Go concurrency theory and a reference glossary of synchronization primitives.",
      "Add 25 historical pull-request diffs containing confirmed race conditions while omitting any non-reportable negative examples.",
      "Require the model to assign a numeric concurrency-risk score from 1 to 100 for every Go function modified in the diff."
    ],
    "optionNotes": [
      "Correct. Targeted contrasting few-shot examples with brief rationales demonstrate the exact boundary between reportable races and benign style.",
      "Lengthy concurrency theory adds context overhead without showing the model how to distinguish this team's benign idioms from defects.",
      "Supplying 25 positive-only examples bloats the prompt and biases the model toward over-flagging because it never sees acceptable patterns.",
      "An uncalibrated 1-to-100 score does not teach the model which Go patterns represent genuine check-then-act races."
    ],
    "correct": 0,
    "answer": "When prose rules leave an ambiguous edge case, two to four targeted few-shot PR diff examples contrasting genuine check-then-act race conditions against benign Go naming styles—with brief rationales—calibrate the decision boundary effectively. Long theory sections, 25 positive-only diffs, and uncalibrated numeric scores fail to show what should be skipped versus flagged."
  },
  {
    "id": 565,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.3",
    "question": "Your CI annotation schema defines suggested_fix as a required non-empty string for every finding. When Claude identifies an architectural issue such as a missing database transaction boundary spanning multiple files, it fabricates syntactically broken one-line patches to satisfy the schema. How should you update the schema?",
    "options": [
      "Remove suggested_fix from the JSON schema completely so developers never receive automated patch suggestions for single-line bugs.",
      "Keep suggested_fix required and instruct Claude in the prompt to output TBD whenever a fix spans multiple files.",
      "Drop strict JSON schema validation and let Claude freely omit any fields whenever an inline patch feels uncertain.",
      "Make suggested_fix nullable in the JSON schema so Claude returns null when no safe local inline patch exists."
    ],
    "optionNotes": [
      "Removing the field altogether throws away high-value inline fixes for localized bugs that are easy to patch safely.",
      "Sentinel strings like TBD still force downstream CI scripts to special-case fake patches and risk posting broken suggestion blocks.",
      "Dropping strict schema validation reintroduces malformed JSON and missing required fields like file path or line number.",
      "Correct. Making suggested_fix nullable preserves strict validation while giving Claude an explicit, valid way to abstain from inventing broken patches."
    ],
    "correct": 3,
    "answer": "Forcing a non-empty suggested_fix string pressures the model to hallucinate broken patches when a defect requires multi-file refactoring. Making suggested_fix nullable in the JSON schema preserves strict structural validation while allowing Claude to return null cleanly. Removing the field sacrifices valid local patches, sentinel strings complicate parsing, and dropping schema validation breaks CI automation."
  },
  {
    "id": 566,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.5",
    "question": "Your platform team runs three Claude-powered CI workflows: a blocking pull-request security gate targeting under 90 seconds, a weekly repository-wide deprecated-API audit across 400 services, and a nightly test-gap report delivered before morning standup. How should you route these workloads across APIs?",
    "options": [
      "Route all three workflows through the Message Batches API and have the PR merge queue poll batch status until completion.",
      "Send the weekly deprecated-API audit and nightly test-gap report to the Message Batches API while keeping PR gates synchronous.",
      "Keep all three workflows on synchronous real-time calls because the Message Batches API does not support structured JSON outputs.",
      "Move only the blocking PR gate to the Message Batches API during peak afternoon traffic while running nightly jobs synchronously."
    ],
    "optionNotes": [
      "The Message Batches API has up to a 24-hour processing window with no real-time SLA, so routing the 90-second PR gate through it stalls merges.",
      "Correct. Non-blocking, latency-tolerant weekly audits and nightly reports fit batch processing's 50% cost reduction, while blocking PR gates require synchronous calls.",
      "The Message Batches API supports the same Messages parameters, including structured output tools and schemas, so synchronous calls are unnecessary for overnight jobs.",
      "Batching the latency-sensitive PR gate during peak traffic creates unpredictable merge delays while leaving batch-friendly nightly jobs at full real-time cost."
    ],
    "correct": 1,
    "answer": "The Message Batches API offers a 50% cost reduction for asynchronous workloads tolerant of up to 24-hour turnaround, making it ideal for the weekly deprecated-API audit and nightly test-gap report. Blocking pre-merge gates targeting 90 seconds must remain synchronous because batches carry no latency SLA. Routing PR gates to batches stalls merges, and keeping overnight jobs real-time wastes budget."
  },
  {
    "id": 567,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.6",
    "question": "On release-branch pull requests, your CI pipeline surfaces 35 candidate findings across security, performance, and reliability, but the on-call staff engineer has only 15 minutes to triage before deployment. All findings currently render in file-path order with identical weight. Which review enhancement best directs triage effort?",
    "options": [
      "Truncate the review output to the first ten findings in alphabetical file order so the on-call engineer always reviews a fixed list.",
      "Sort findings strictly by explanation word count, assuming longer commentary indicates higher production deployment risk.",
      "Run a secondary verification pass that re-checks each candidate against the diff, assigns a calibrated confidence tier, and ranks top-likelihood issues first.",
      "Collapse all 35 findings into a single summary paragraph without file locations so triage finishes in under five minutes."
    ],
    "optionNotes": [
      "Alphabetical truncation randomly drops critical defects located in files later in the directory tree.",
      "Explanation length does not correlate with defect validity or severity and often rewards verbose false positives.",
      "Correct. A confidence-ranked verification pass filters weak candidates and surfaces the highest-likelihood defects first for scarce senior-engineer time.",
      "Removing file locations and collapsing 35 findings into one paragraph makes actionable triage harder rather than faster."
    ],
    "correct": 2,
    "answer": "Adding a secondary verification pass that re-checks each candidate against the diff and assigns a confidence tier lets CI rank high-likelihood defects at the top, focusing scarce senior-engineer triage time where it matters most. Alphabetical truncation misses bugs in later files, word-count sorting rewards verbose false positives, and collapsing findings into a paragraph strips actionable locations."
  },
  {
    "id": 568,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 5,
    "task": "5.1",
    "question": "A pull request updates two dependencies and changes 30 lines of TypeScript business logic, yet the raw git diff passed to your CI review job is 18,000 lines long because of package-lock.json, minified dist/ bundles, and vendored assets. Claude misses a bug in the 30-line logic change. What context-management step prevents this?",
    "options": [
      "Exclude lockfiles, compiled build artifacts, and vendored directories from the diff payload before sending it into the review context.",
      "Keep the full 18,000-line diff intact and instruct Claude in the system prompt to mentally skip lockfiles and minified bundles.",
      "Truncate the raw git diff after the first 2,000 lines from the top of the patch so the review payload always stays compact.",
      "Pass only the commit message and list of modified filenames to Claude whenever a pull request exceeds 5,000 diff lines."
    ],
    "optionNotes": [
      "Correct. Trimming verbose, low-signal generated files before model input preserves attention and context budget for the 30-line TypeScript change.",
      "Leaving 18,000 lines of noise in the prompt still degrades model focus even when the system prompt tells Claude to skip those sections.",
      "Head truncation can slice off the handwritten TypeScript file completely if package-lock.json or dist/ appears earlier in the diff.",
      "Commit messages and filenames omit the actual code diff, making line-level defect detection impossible."
    ],
    "correct": 0,
    "answer": "High-volume generated diffs like package-lock.json, minified dist/ bundles, and vendored assets crowd out small handwritten changes and degrade review accuracy. Filtering those paths out before constructing the review payload keeps context focused on the 30-line logic edit. Prompt-only skipping still pollutes context, arbitrary head truncation can drop the source file, and filenames alone cannot reveal code bugs."
  },
  {
    "id": 569,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 5,
    "task": "5.4",
    "question": "A pull request in your 2,000-file monorepo changes the return type of parseInvoiceTotal() from number to Money | null. Your CI reviewer needs to check whether downstream callers handle null safely, but loading entire service directories into the main review context degrades accuracy on the diff itself. How should the reviewer gather caller context?",
    "options": [
      "Concatenate every file from services that import the billing package into the main review prompt before analyzing the diff.",
      "Restrict the CI reviewer to the changed diff hunks alone and ask human reviewers to search for broken callers manually.",
      "Have the main review agent read every file under src/ sequentially until it locates all references to parseInvoiceTotal().",
      "Use targeted Grep and Read lookups or an Explore subagent to inspect only matching call sites and return concise findings."
    ],
    "optionNotes": [
      "Dumping whole service directories into the main prompt bloats context with unrelated files and worsens defect detection on the diff.",
      "Stopping at diff hunks misses real null-handling regressions in untouched caller files across the monorepo.",
      "Reading every file under src/ sequentially wastes turns and saturates the main agent's context window with irrelevant code.",
      "Correct. Targeted Grep/Read lookups or an isolated Explore subagent locate exact callers without polluting the primary review context."
    ],
    "correct": 3,
    "answer": "In a large monorepo, targeted Grep and Read queries—or delegating caller discovery to an isolated Explore subagent—let the reviewer inspect only the exact call sites of parseInvoiceTotal() while keeping the main review context lean and accurate. Dumping entire directories or scanning all of src/ floods context, while inspecting only diff hunks misses downstream null-safety regressions."
  },
  {
    "id": 570,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 5,
    "task": "5.5",
    "question": "Your engineering director wants to make your CI review bot a required auto-blocking merge gate because its overall precision across all findings is 91%. Before enabling auto-blocking, you inspect historical dismissal logs and suspect performance varies widely by defect type. What metric validation is required before turning on blocking?",
    "options": [
      "Track total comments posted per week and enable auto-blocking once average comments per pull request drop below five.",
      "Measure precision and false-positive rates per finding category so a noisy check cannot hide behind a high aggregate average.",
      "Measure aggregate precision over the last 1,000 pull requests and auto-block whenever overall accuracy stays above 90%.",
      "Compare average CI job runtime before and after enabling the bot to confirm the merge queue stays within its latency budget."
    ],
    "optionNotes": [
      "Comment volume alone does not distinguish accurate blockers from low-volume false positives that still stall merges.",
      "Correct. Aggregate accuracy can mask a high-false-positive category; per-category precision and false-positive rates are required before enabling auto-blocking.",
      "Expanding the sample window for an aggregate average still conceals severe precision gaps in lower-volume defect categories.",
      "Latency metrics verify runner performance but provide no evidence about false-positive blocking risk."
    ],
    "correct": 1,
    "answer": "Aggregate precision can easily hide a weak defect category behind high-volume, accurate ones, causing unfair merge blocks when auto-blocking is enabled. Measuring precision and false-positive rates separately per finding category verifies which checks are reliable enough to block merges. Weekly comment volume, larger aggregate averages, and runtime benchmarks do not reveal per-category accuracy."
  },
  {
    "id": 571,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 5,
    "task": "5.5",
    "question": "Your CI review pipeline auto-approves low-risk pull requests when Claude reports high confidence and zero critical findings, while routing higher-risk changes to engineers. After two months, you want to verify that the automation is neither missing silent regressions nor hiding uncertain security alerts. Which TWO reliability practices should you implement? (Select TWO.)",
    "options": [
      "Auto-approve every pull request whose unit tests pass and reserve human review strictly for builds with compilation errors.",
      "Lower the confidence threshold for security findings so uncertain alerts are silently dropped instead of slowing down merges.",
      "Escalate low-confidence security findings to mandatory human review rather than letting ambiguous alerts auto-pass.",
      "Audit only pull requests that already triggered production incidents since clean deployments prove the reviewer is well calibrated.",
      "Perform periodic human audits on a stratified sample of auto-approved pull requests to detect silent false negatives and drift."
    ],
    "optionNotes": [
      "Passing unit tests do not catch missing test coverage, authorization flaws, or subtle regressions that human review is needed to detect.",
      "Silently dropping uncertain security alerts creates dangerous false negatives in the highest-risk defect category.",
      "Correct. Routing low-confidence security findings to mandatory human review ensures ambiguous high-impact risks are never auto-approved.",
      "Reviewing only incident-causing PRs misses latent security bugs and slow quality drift that have not yet triggered an outage.",
      "Correct. Auditing a stratified sample of auto-approved PRs provides ongoing ground truth for calibration, false-negative rates, and model drift."
    ],
    "correct": [
      2,
      4
    ],
    "answer": "Safe CI auto-approval requires both calibrated escalation and ongoing ground-truth verification. Escalating low-confidence security findings to mandatory human review prevents ambiguous high-impact risks from auto-passing, while auditing a stratified sample of auto-approved PRs uncovers silent false negatives and calibration drift. Dropping uncertain security alerts, trusting unit tests alone, or auditing only incidents leaves blind spots."
  },
  {
    "id": 572,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.2",
    "question": "Your extraction system currently uses a single agent prompt holding the schemas, extraction rules, and validation tools for contracts, invoices, and receipts together. In production, the agent applies receipt tax rules to vendor contracts and drops invoice line-item fields. How should you restructure the agent architecture?",
    "options": [
      "Merge the three document schemas into one unified JSON structure so the single agent populates whichever subset of fields applies to each file.",
      "Introduce a coordinator agent that classifies each incoming document and routes it to a dedicated contract, invoice, or receipt extraction subagent.",
      "Chain all three extraction prompts sequentially on every document so each stage overwrites only the fields belonging to its document category.",
      "Expand the single agent's system prompt with separate rule sections and additional worked examples covering every cross-document edge case."
    ],
    "optionNotes": [
      "A unified schema still leaves all three rule sets and tool definitions competing in one context, so cross-document confusion persists.",
      "Correct. A coordinator routing documents to specialized subagents isolates each document type's prompt, schema, and tools, preventing rule cross-contamination.",
      "Running all three stages on every document wastes tokens and risks later stages overwriting or corrupting valid fields from earlier stages.",
      "Adding more rules and examples to an already overloaded prompt increases context interference instead of isolating document-specific responsibilities."
    ],
    "correct": 1,
    "answer": "A coordinator-subagent architecture lets a lightweight router classify each incoming file and delegate it to a specialist subagent with scoped rules, schemas, and tools. Keeping all three document types in one unified schema or a longer prompt preserves context interference, while chaining all three specialists on every file wastes compute and risks later stages corrupting earlier extractions."
  },
  {
    "id": 573,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.4",
    "question": "Your extraction pipeline posts approved vendor invoices into an ERP through a post_erp_invoice tool. Although the system prompt instructs Claude to verify that line items plus tax equal the grand total before calling the tool, 2% of multi-currency invoices still reach the ERP with mismatched totals. What architectural control prevents invalid writes?",
    "options": [
      "Add a second prompt instruction requiring Claude to print its arithmetic derivation in a reasoning block before invoking post_erp_invoice.",
      "Lower the model sampling temperature to zero and include five multi-currency invoice reconciliation examples in the system prompt.",
      "Insert a programmatic validation gate in the orchestration layer that reconciles totals in code and blocks post_erp_invoice on mismatch.",
      "Run an asynchronous post-write audit job that queries newly created ERP invoices every hour and flags mismatched records for reversal."
    ],
    "optionNotes": [
      "Prompted self-checks remain probabilistic and cannot guarantee that the agent will always compute or verify totals accurately before writing.",
      "Lower temperature and extra examples improve average accuracy, but they do not create a deterministic barrier against invalid ERP writes.",
      "Correct. A programmatic gate enforces arithmetic reconciliation deterministically in code and physically blocks invalid payloads from reaching the ERP.",
      "Post-write auditing detects errors only after corrupt accounting entries have already landed in the ERP, still requiring manual reversals."
    ],
    "correct": 2,
    "answer": "Deterministic business invariants like invoice reconciliation must be enforced by a programmatic validation gate rather than prompt instructions. Checking the sum of line items and tax in code before permitting post_erp_invoice guarantees zero mismatched writes. Prompted reasoning or lower temperature still fail probabilistically, and post-write audits catch bad records only after ERP corruption."
  },
  {
    "id": 574,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.5",
    "question": "Your extraction pipeline emits raw currency strings like \"EUR 1.250,50\" and dates like \"14-Mar-26\" from its extraction tool. Downstream warehouse loaders reject records whenever Claude occasionally misses a prompt normalization rule and leaves a locale-specific format intact. How should you enforce canonical ISO dates and decimal currencies deterministically?",
    "options": [
      "Register a PostToolUse hook on the extraction tool that parses currency strings into standard decimals and dates into ISO 8601 format.",
      "Add a secondary LLM formatting pass after every extraction tool call to rewrite dates and currency amounts into canonical strings.",
      "Expand the extraction tool description with explicit regex patterns and locale conversion tables for every supported regional format.",
      "Configure the warehouse loader to accept raw locale strings as text columns and run nightly SQL cleanup queries to reformat values."
    ],
    "optionNotes": [
      "Correct. A PostToolUse hook executes deterministic code immediately after the extraction tool runs, guaranteeing canonical formats every time.",
      "A second LLM pass adds latency and cost while remaining probabilistic, so occasional formatting slips can still reach the warehouse.",
      "Tool descriptions guide the model but cannot deterministically enforce locale parsing when source documents mix regional conventions.",
      "Deferring normalization to nightly SQL breaks real-time downstream consumers and leaks unvalidated formatting errors into warehouse tables."
    ],
    "correct": 0,
    "answer": "A PostToolUse hook intercepts the extraction tool's output and runs deterministic parsing code to convert locale-formatted currencies into standard decimals and dates into ISO 8601 before the payload moves downstream. A second LLM pass or richer tool descriptions remain probabilistic, while deferring cleanup to nightly SQL lets malformed values break intermediate consumers."
  },
  {
    "id": 575,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.7",
    "question": "Your extraction system runs a four-stage workflow—classify, extract, reconcile, and export—across a 1,200-document audit packet. When a container restarts at document 840, the workflow restarts from document 1, burning hours of compute and writing duplicate rows into the export target. What session-resilience design solves this?",
    "options": [
      "Increase the container memory limit and idle timeout so long-running audit packets finish within a single uninterrupted process lifecycle.",
      "Store the full multi-turn agent conversation transcript in an in-memory cache and replay the message array from turn zero after a restart.",
      "Split the 1,200 documents into 12 separate cron jobs that run sequentially on fixed hourly intervals without sharing completion state.",
      "Persist each document's completed stage, extracted payload, and status to a structured manifest so restarted runs resume from incomplete items."
    ],
    "optionNotes": [
      "Raising memory and timeouts reduces crashes slightly but provides no recovery path when a restart, deployment, or network drop still occurs.",
      "An in-memory transcript is lost on container restart, and replaying full conversation history from turn zero still reprocesses finished work.",
      "Fixed hourly cron shards waste idle time between runs and still reprocess an entire 100-document shard if a failure happens partway through.",
      "Correct. Persisting structured per-document state and a progress manifest lets a restarted worker skip finished items and resume cleanly."
    ],
    "correct": 3,
    "answer": "Persisting structured state and an exported progress manifest after each document stage gives restarted workers an exact checkpoint of completed payloads and pending work, preventing both redundant processing and duplicate exports. Raising container limits avoids recovery design, in-memory transcripts vanish on restart, and uncoordinated cron shards still reprocess failed batches."
  },
  {
    "id": 576,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 6,
    "task": "2.2",
    "question": "Your OCR and PDF-parser MCP server already sets isError: true when parsing fails, but its response body only says \"parse failed\". Consequently, your extraction agent retries password-locked or corrupt PDFs until it hits the retry cap while escalating transient OCR timeouts on the first attempt. How should the MCP tool report errors?",
    "options": [
      "Set isError to false on transient timeouts and return an empty text string instead so the agent treats timeouts as retryable empty pages.",
      "Return structured metadata alongside isError: true—including errorCategory and isRetryable—so transient timeouts retry while corrupt PDFs escalate.",
      "Retry every failure five times inside the MCP server itself and return isError: true only after all five internal attempts have failed.",
      "Encode an HTTP status code inside the plain-text error string and instruct the agent in the system prompt to parse the numeric prefix."
    ],
    "optionNotes": [
      "Clearing isError on timeouts hides a real tool failure and tricks the agent into recording an empty page as valid extracted content.",
      "Correct. Structured error fields like errorCategory and isRetryable let the agent distinguish transient timeouts from permanent document corruption.",
      "Blindly retrying corrupt or password-locked PDFs five times inside the server wastes latency and still gives the agent no failure reason.",
      "Encoding status codes in unstructured strings is brittle and forces prompt-level text parsing instead of clean, machine-readable MCP error metadata."
    ],
    "correct": 1,
    "answer": "Returning structured error metadata alongside isError: true—specifically fields like errorCategory and isRetryable—lets the extraction agent make accurate recovery decisions: retrying transient OCR timeouts while immediately escalating corrupt or password-protected PDFs. Clearing isError masks failures as empty data, blind server retries waste time on permanent errors, and string-encoded codes are brittle."
  },
  {
    "id": 577,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 6,
    "task": "2.3",
    "question": "Your extraction pipeline runs in two phases: first, every uploaded file must pass through extract_metadata to record its language and page count; second, Claude must call whichever of four document-type extraction tools fits the content without ever returning plain prose. Which tool_choice configuration enforces both phases?",
    "options": [
      "Keep tool_choice set to \"auto\" on both phases and instruct Claude in the system prompt to call extract_metadata before any extractor.",
      "Set tool_choice to \"any\" on the first phase so metadata runs first, then switch to \"auto\" on the second phase for document selection.",
      "Force extract_metadata by name on the first phase, then set tool_choice to \"any\" on the second phase to guarantee a document-type tool call.",
      "Force all five tools in a single parallel tool_choice array on the first turn and discard results from the four non-matching extractors."
    ],
    "optionNotes": [
      "\"auto\" allows the model to skip tools or reply in plain prose, so neither the mandatory first step nor the prose-free second step is enforced.",
      "\"any\" on phase one does not guarantee extract_metadata is chosen, and \"auto\" on phase two permits plain-text responses instead of a tool call.",
      "Correct. Forcing a named tool guarantees extract_metadata runs first, and \"any\" guarantees one of the four document extractors runs without prose.",
      "tool_choice cannot force an array of five tools simultaneously, and running all extractors on every file wastes compute and violates ordering."
    ],
    "correct": 2,
    "answer": "Forcing tool_choice to the specific tool extract_metadata guarantees the prerequisite metadata step executes first. Switching tool_choice to \"any\" on the second turn guarantees Claude invokes one of the four document-type extraction tools while letting the model choose the right schema. Using \"auto\" allows prose replies, and \"any\" on phase one cannot enforce a specific prerequisite tool. Current API note (Dec 2026 docs): forced tool_choice (\"any\" or a named tool) returns a 400 error on Claude Opus 5.5, Sonnet 5.5, Fable 5.1/5.2 and Mythos 5.1/5.2, and fails with manual extended thinking. On those models use tool_choice \"auto\" with strict: true tools, or output_config.format when the whole response must be fixed JSON. For the exam, keep the answer above: it follows the exam guide. Source: platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"
  },
  {
    "id": 578,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 6,
    "task": "3.1",
    "question": "Six engineers use Claude Code to maintain your extraction system, and every new session forgets the repository's naming rules for nullable schema fields, the command that regenerates golden fixtures, and the required pytest validation suite. Where should you capture these universal repository conventions?",
    "options": [
      "Document the schema naming conventions, fixture command, and pytest validation step in the repository root CLAUDE.md file.",
      "Create an on-demand skill in .claude/skills/ containing the conventions and ask engineers to invoke it before editing any schema file.",
      "Store the conventions in each engineer's personal ~/.claude/CLAUDE.md file so every local machine applies the same team rules.",
      "Add the conventions as a multi-line header comment at the top of the main extraction entrypoint script so Claude reads it on open."
    ],
    "optionNotes": [
      "Correct. A project-root CLAUDE.md is version-controlled and loaded automatically at the start of every Claude Code session for the whole team.",
      "Skills are designed for occasional, on-demand workflows rather than universal conventions that must apply to every session automatically.",
      "Personal user-level CLAUDE.md files are not shared via git, so conventions drift across engineers and new teammates miss them.",
      "Header comments in one script are only seen when Claude opens that specific file, leaving other schema and validator edits uncovered."
    ],
    "correct": 0,
    "answer": "Universal conventions that apply to every session in the repository—such as nullable field naming, fixture regeneration commands, and mandatory test suites—belong in the version-controlled root CLAUDE.md file. On-demand skills suit occasional procedures, personal user configs drift across teammates, and file-header comments are missed whenever sessions edit other modules."
  },
  {
    "id": 579,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 6,
    "task": "3.4",
    "question": "Your extraction system needs to split a shared address string in its core JSON schema into structured street, city, postal_code, and country fields, impacting 34 downstream validators, normalizers, and golden test fixtures. Previous direct-edit Claude Code sessions left broken imports and half-migrated validators. What workflow prevents partial refactors?",
    "options": [
      "Run Claude Code in auto-accept edit mode with a higher turn limit so it can finish modifying all 34 files without pausing.",
      "Ask Claude Code to edit the core schema file first, commit the breaking change, and fix failing validators one by one in follow-up prompts.",
      "Open four parallel Claude Code sessions and assign each session a different subdirectory to refactor simultaneously without a shared spec.",
      "Start Claude Code in plan mode to inspect all 34 affected files, review the migration sequence and test impact, and approve before editing."
    ],
    "optionNotes": [
      "Auto-accepting edits across 34 files accelerates unreviewed changes and increases the risk of inconsistent field mappings and missed dependencies.",
      "Committing a breaking schema change first leaves the codebase broken and encourages ad-hoc fixes rather than a coherent cross-file migration.",
      "Independent parallel sessions without a unified plan often introduce conflicting field names, helper signatures, and fixture formats.",
      "Correct. Plan mode lets Claude explore the entire blast radius read-only and align on a safe, ordered migration plan before touching any file."
    ],
    "correct": 3,
    "answer": "Plan mode is designed for multi-file refactors with wide blast radius: Claude Code inspects all 34 affected validators, normalizers, and fixtures read-only, proposes a sequenced migration plan, and waits for approval before editing. Auto-accepting edits or splitting uncoordinated sessions risks mismatched interfaces, and committing a breaking schema first leaves downstream modules broken."
  },
  {
    "id": 580,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 6,
    "task": "3.6",
    "question": "Whenever engineers modify an extraction prompt in a pull request, regressions on edge-case invoices slip into production. You want your CI pipeline to run Claude Code non-interactively against a 50-document golden eval set and fail the build automatically when structured accuracy metrics drop. How should CI invoke Claude Code?",
    "options": [
      "Launch an interactive Claude Code terminal session inside CI using a pseudo-TTY wrapper and grep the console output for the word \"pass\".",
      "Run Claude Code headlessly with -p and --output-format json so CI parses structured evaluation metrics deterministically to gate the build.",
      "Configure a local git pre-commit hook that opens Claude Code interactively and asks the developer to visually confirm the eval summary.",
      "Export the eval results as markdown prose via -p without structured formatting and use a shell regex to extract percentages from sentences."
    ],
    "optionNotes": [
      "Pseudo-TTY wrappers around interactive sessions are fragile, hang on prompts, and grepping for \"pass\" produces false positives.",
      "Correct. Headless -p mode with --output-format json produces machine-readable output that CI pipelines can parse reliably to pass or fail builds.",
      "Local interactive pre-commit hooks can be bypassed, vary by workstation, and do not provide enforced, automated CI gating on pull requests.",
      "Parsing free-form markdown prose with shell regexes breaks whenever phrasing shifts, defeating the goal of deterministic CI gating."
    ],
    "correct": 1,
    "answer": "Running Claude Code headlessly with -p and --output-format json (optionally paired with --json-schema) enables non-interactive CI execution that returns structured, machine-parseable accuracy metrics for deterministic pass/fail gating. Pseudo-TTY scraping and regexes over markdown prose are brittle, and local interactive pre-commit hooks neither scale nor enforce PR gates in CI."
  },
  {
    "id": 582,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "Your extraction system parses international bills of lading using a strict tool schema where broker_license_id is a required string and cargo_class is a five-value enum. Audits show Claude invents license numbers for direct shipments with no broker and forces specialized lithium-battery cargo into \"general_freight\". Which TWO schema updates resolve these failure modes? (Select TWO.)",
    "options": [
      "Change broker_license_id to a nullable or optional field so direct shipments can legitimately return null instead of fabricated IDs.",
      "Keep broker_license_id required but add a regex pattern requiring ten digits so invented license numbers match real formatting rules.",
      "Remove the cargo_class enum completely and accept an unconstrained free-text string for every shipment to prevent misclassification.",
      "Add an \"other\" value to the cargo_class enum paired with a nullable cargo_class_detail string to capture uncategorized cargo.",
      "Set a default value of \"general_freight\" on cargo_class and \"0000000000\" on broker_license_id whenever the model is uncertain."
    ],
    "optionNotes": [
      "Correct. Making source-absent fields nullable gives the model an honest representation for absence instead of forcing fabrication.",
      "Tightening a regex on a required field still forces the model to invent a ten-digit fake ID whenever a shipment has no broker.",
      "Dropping the enum entirely destroys standardized categorization for the five common cargo types that downstream systems depend on.",
      "Correct. An \"other\" enum value plus a nullable detail string preserves structured categorization while capturing novel cargo types cleanly.",
      "Hardcoded placeholder defaults masquerade as real extracted data and silently pollute downstream customs records."
    ],
    "correct": [
      0,
      3
    ],
    "answer": "Making broker_license_id nullable lets Claude return null when a shipment uses no broker rather than fabricating a string to satisfy a required field. Adding an \"other\" value to cargo_class with a nullable detail string preserves enum structure while capturing novel cargo accurately. Tighter regexes still force fabrication, dropping the enum loses standardization, and defaults pollute data."
  },
  {
    "id": 583,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.4",
    "question": "Your extraction validator catches two failure types on insurance claim forms: malformed policy numbers missing a required prefix hyphen, and missing adjuster names on newly filed unassigned claims. Currently, both trigger three identical retries of the original prompt, wasting tokens on unassigned claims while repeating the formatting error. Which retry policy handles both cases effectively?",
    "options": [
      "Retry formatting failures with the source form, failed extraction, and exact validation error, while skipping retries for source-absent fields.",
      "Increase the maximum retry count to six for both failure types and raise sampling temperature on each retry to encourage varied outputs.",
      "Skip retries for both failure types and route every schema validation error directly to a human data-entry queue for manual keying.",
      "Send only the validation error message back on retry without the source document so the model fixes the JSON payload in isolation."
    ],
    "optionNotes": [
      "Correct. Error-guided retries fix recoverable formatting mistakes, while skipping retries on source-absent fields avoids futile token loops.",
      "More retries at higher temperature still cannot conjure an unassigned adjuster's name and increase hallucination risk on formatting fixes.",
      "Routing easily fixable hyphen formatting errors directly to humans overwhelms reviewers and forfeits automated self-correction.",
      "Omitting the source document during retry prevents the model from verifying the true policy number against the original claim text."
    ],
    "correct": 0,
    "answer": "Validation-retry loops succeed on recoverable formatting errors when the follow-up includes the original source document, the failed output, and the exact validation error so Claude can self-correct. However, no retry can recover information absent from the source (like an unassigned adjuster), so those cases must bypass retries. Higher temperature or omitting source text invites hallucinations."
  },
  {
    "id": 584,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.4",
    "question": "Your expense-report extraction pipeline uses strict tool schemas, so 100% of records pass JSON validation. However, quarterly audits uncover reimbursement reports where itemized meals and lodging sum to $1,420 while the extracted stated_total reads $1,920 due to a blurry receipt scan. What extraction and validation design catches these semantic mismatches?",
    "options": [
      "Tighten the JSON schema numeric constraints on stated_total to reject any expense report whose total exceeds a fixed dollar threshold.",
      "Switch the tool_choice parameter from \"any\" to a named extraction tool so schema enforcement validates arithmetic relationships automatically.",
      "Add a plain-text prompt instruction reminding Claude to double-check addition before returning the tool payload without changing the schema.",
      "Extract a calculated_total derived from the itemized entries alongside stated_total and flag any record where the two totals disagree."
    ],
    "optionNotes": [
      "A fixed dollar threshold misses smaller arithmetic mismatches and falsely rejects legitimate high-value expense reports.",
      "JSON schema enforcement via tool_choice guarantees syntactic structure and types, not cross-field arithmetic consistency.",
      "A prompt reminder without explicit reconciliation fields still lets silent OCR or addition discrepancies pass downstream unchecked.",
      "Correct. Capturing calculated_total alongside stated_total surfaces semantic discrepancies in syntactically valid JSON for review."
    ],
    "correct": 3,
    "answer": "Strict tool schemas eliminate syntax and type errors, not semantic inconsistencies like line items disagreeing with a printed total. Extracting calculated_total alongside stated_total and flagging mismatches makes arithmetic errors visible automatically. Fixed dollar caps miss smaller errors, named tool_choice cannot verify math, and unverified prompt reminders still let bad totals slip through."
  },
  {
    "id": 585,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.5",
    "question": "Your extraction system submits 8,000 archival lease agreements to the Message Batches API each month. Last run, 18 multi-annex leases failed for exceeding the request size limit, and several completed extractions were saved to the wrong property rows in the database. Which TWO changes make the batch pipeline reliable? (Select TWO.)",
    "options": [
      "Sort the input JSONL file alphabetically by lease ID before submission so the returned results file aligns row-for-row with database keys.",
      "Correlate every completed batch result to its lease record using custom_id rather than relying on output file line order.",
      "Resubmit the entire 8,000-lease batch after truncating every document to its first ten pages so no single request fails.",
      "Switch the 8,000 archival leases from Message Batches to synchronous sequential API calls so responses arrive in guaranteed submission order.",
      "Locate the 18 failed requests by custom_id, split those oversized leases into smaller sections, and resubmit only the failed subset."
    ],
    "optionNotes": [
      "Batch API results are not guaranteed to match input line order, so sorting the input file does not prevent misaligned database writes.",
      "Correct. Matching on custom_id reliably binds each asynchronous batch response to the exact lease record even when completion order varies.",
      "Resubmitting all 8,000 leases wastes compute on 7,982 succeeded items, and truncating to ten pages drops critical annex clauses.",
      "Moving an archival batch workload to synchronous sequential calls forfeits batch cost savings and dramatically slows throughput.",
      "Correct. Identifying failed items by custom_id and resubmitting only those split into smaller sections recovers failures without redoing succeeded leases."
    ],
    "correct": [
      1,
      4
    ],
    "answer": "Message Batches results can return out of order, so correlating every record by custom_id prevents cross-property database corruption. When oversized documents fail, identifying them via custom_id, splitting only those leases into smaller sections, and resubmitting the failed subset avoids wasting cost on succeeded items. Sorting inputs, truncating pages, or abandoning batch processing all break reliability or cost efficiency."
  },
  {
    "id": 586,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.2",
    "question": "Your extraction system processes scanned medical claims where handwritten edits occasionally cross out a billed amount without initials or list two conflicting diagnosis codes side by side. Currently, the agent guesses the more frequent value to keep automation rates high, causing compliance audit findings. What escalation design fixes this?",
    "options": [
      "Instruct the agent to choose the lower billed amount on every conflicting claim so financial overpayments never occur during automation.",
      "Define explicit escalation criteria for illegible edits and contradictory source values, routing those claims to humans with the conflicting excerpts.",
      "Run the same claim through Claude three times and accept whichever diagnosis code and billed amount appear in two of the three runs.",
      "Automatically reject every claim that contains any handwritten annotation and email the provider to resubmit a typed digital form."
    ],
    "optionNotes": [
      "Arbitrarily picking the lower amount still fabricates a resolution to an ambiguous source document and violates medical billing compliance.",
      "Correct. Explicit escalation criteria route genuinely ambiguous or contradictory claims to human reviewers with full context instead of guessing.",
      "Majority voting across repeated runs cannot resolve genuine ambiguity in the source document; it only masks uncertainty behind consensus.",
      "Blanket-rejecting all handwritten claims blocks valid, unambiguous signed forms instead of escalating only genuinely ambiguous or conflicting cases."
    ],
    "correct": 1,
    "answer": "When source documents are genuinely ambiguous or contradictory, the agent should escalate under explicit criteria rather than guess. Routing illegible edits and conflicting diagnosis codes to human reviewers with the competing excerpts protects compliance. Picking lower amounts, majority-voting guesses, or blanket-rejecting all handwritten forms either corrupts records or creates unnecessary friction."
  },
  {
    "id": 587,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.3",
    "question": "Your multi-format extraction job processes loan packets containing PDF bank statements, Excel amortization schedules, and scanned tax returns. Midway through a packet, the spreadsheet parser service fails; the pipeline currently aborts the whole packet and discards the already-extracted PDF and tax fields, forcing full re-runs. What error-propagation behavior is better?",
    "options": [
      "Return an empty array for the spreadsheet fields and mark the entire loan packet as completed so downstream underwriting stays unblocked.",
      "Pause the packet worker in a blocking loop until the spreadsheet parser service recovers, holding open all upstream job connections.",
      "Preserve the completed PDF and tax extractions, report partial progress, and annotate the spreadsheet segment as failed with error details.",
      "Fall back to passing the raw binary Excel bytes directly into Claude's text prompt so the model attempts to decode the spreadsheet itself."
    ],
    "optionNotes": [
      "Returning an empty array marked as complete silently falsifies the loan packet, making missing schedules look like zero obligations.",
      "Blocking continuously on a downed service exhausts worker pools and stalls unrelated packets that do not depend on the spreadsheet parser.",
      "Correct. Preserving completed extractions while annotating the failed segment enables transparent partial progress and targeted recovery.",
      "Raw binary spreadsheet bytes are unreadable as text and produce garbled or hallucinated financial numbers instead of reliable extraction."
    ],
    "correct": 2,
    "answer": "Structured error propagation should preserve completed work from healthy parsers, report partial packet progress, and explicitly annotate the failed spreadsheet segment with its error details so only that component needs recovery. Returning empty arrays as success hides missing data, blocking workers stalls the pipeline, and feeding raw binary bytes to the model produces garbage."
  },
  {
    "id": 588,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.5",
    "question": "Your extraction system reports 97.4% overall field accuracy on a 4,000-document evaluation set spanning domestic invoices, credit memos, and international customs declarations. Leadership wants to remove human review across all three document classes immediately. What evaluation step must happen before automating approval?",
    "options": [
      "Break down accuracy by document class and individual field to verify the average does not mask a failing segment.",
      "Expand the evaluation set to 10,000 domestic invoices so the overall aggregate accuracy metric achieves a narrower statistical confidence interval.",
      "Raise the model's self-reported document confidence cutoff to 0.99 across all three classes without inspecting per-field error rates.",
      "Confirm that the 97.4% aggregate average exceeds the team's 95% target threshold and disable human review across all document classes."
    ],
    "optionNotes": [
      "Correct. Disaggregating metrics by document type and field exposes weak performance on rare layouts or critical fields hidden by easy fields.",
      "Adding thousands more domestic invoices skews the aggregate even further and hides poor accuracy on lower-volume customs declarations.",
      "Raw confidence scores are often miscalibrated and still fail to reveal which specific fields or document classes perform poorly.",
      "Acting on a single aggregate average risks automating a document class or numeric field whose real accuracy is far below 95%."
    ],
    "correct": 0,
    "answer": "An aggregate accuracy figure like 97.4% can easily hide serious failures on low-volume document classes (such as customs declarations) or difficult schema fields (such as tax IDs or discount lines) because easy, high-frequency fields dominate the average. Disaggregating accuracy by document type and field must precede reducing human review; larger skewed sets or uncalibrated thresholds mask the same blind spot."
  },
  {
    "id": 589,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.5",
    "question": "Six months after automating high-confidence supplier invoices in your extraction pipeline, the low-confidence review queue stays quiet. Finance then discovers that a major supplier redesigned its invoice layout three weeks ago, causing Claude to misread subtotal discounts while still reporting 0.96 confidence. What ongoing QA practice detects this silent drift?",
    "options": [
      "Monitor the daily volume of the low-confidence review queue and trigger alerts only when the exception rate rises above baseline.",
      "Re-run the original pre-launch golden evaluation set every week to confirm that prompt accuracy on historical templates has not changed.",
      "Lower the automated approval threshold from 0.95 to 0.90 so fewer invoices bypass review when minor layout variations occur.",
      "Route a stratified random sample of extractions—including high-confidence automated outputs across vendors—to human reviewers continuously."
    ],
    "optionNotes": [
      "Watching only low-confidence queue volume misses confident errors, because the redesigned template produced wrong values at 0.96 confidence.",
      "Static pre-launch golden sets cannot detect new production templates or real-world input drift that never existed when the benchmark was built.",
      "Lowering the approval threshold actually sends more invoices through automated approval, worsening rather than catching silent errors.",
      "Correct. Continuous stratified random sampling of high-confidence production outputs surfaces silent template drift and novel error modes."
    ],
    "correct": 3,
    "answer": "High-confidence errors are invisible to exception queues and static pre-launch benchmarks because template changes in live traffic can trigger confident misreadings. Continuously routing a stratified random sample of production extractions—including high-confidence automated outputs across vendors and document types—to human auditors measures the true live error rate and catches silent drift early."
  },
  {
    "id": 590,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.6",
    "question": "Your extraction system pulls financial covenant metrics from 120-page quarterly filings for downstream risk models. External auditors require end-to-end traceability back to the filing text, and some filings omit optional ratios or state conflicting figures between the executive summary and footnotes. Which TWO output-design practices satisfy these provenance requirements? (Select TWO.)",
    "options": [
      "Attach field-level provenance metadata—including the verbatim source quote and page reference—to every extracted covenant metric.",
      "Store only the final normalized numeric values in the output JSON and keep the raw filing PDF archived separately for manual lookup.",
      "Emit explicit null values for omitted ratios and record structured conflict markers with both figures rather than silently picking one.",
      "Average conflicting figures from the executive summary and footnotes into one reconciled metric so downstream risk models stay clean.",
      "Compute omitted optional ratios from other balance-sheet line items automatically and write them into the same extracted ratio fields."
    ],
    "optionNotes": [
      "Correct. Preserving verbatim source quotes and page numbers per field gives auditors direct traceability for every extracted figure.",
      "Separating numbers from their exact quotes and page locations forces auditors to manually hunt through 120-page filings to verify claims.",
      "Correct. Explicit null markers for absent data and structured conflict records prevent silent fabrication and preserve audit integrity.",
      "Averaging conflicting figures invents a number that appears nowhere in the filing and hides a material reporting discrepancy from auditors.",
      "Writing derived estimates directly into extracted ratio fields blurs the line between reported source facts and model-calculated values."
    ],
    "correct": [
      0,
      2
    ],
    "answer": "Audit-grade extraction preserves field-level provenance—verbatim quotes and page references—so every metric traces directly to its source passage. Equally, emitting explicit null values for absent ratios and structured conflict markers holding both competing figures prevents fabrication. Dropping locations forces manual hunts, while averaging conflicts or backfilling omitted ratios invents unverified numbers."
  },
  {
    "id": 9001,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "Your project CLAUDE.md says \"Never read .env files or anything under secrets/.\" During a debugging session Claude still read .env. The team wants this to be impossible for everyone who clones the repo. What should you change?",
    "options": [
      "Add deny rules Read(./.env) and Read(./secrets/**) under permissions in the committed .claude/settings.json.",
      "Move the instruction to the top of CLAUDE.md in bold capitals so it gets more attention.",
      "Create a .claude/rules/secrets.md file with paths: [\".env\", \"secrets/**\"] that restates the rule.",
      "Ask each developer to add the same instruction to their own ~/.claude/CLAUDE.md."
    ],
    "optionNotes": [
      "Correct. Permission deny rules are enforced by the client whatever Claude decides, and deny rules in a committed project settings file apply right away for every teammate.",
      "Formatting changes how much attention the line gets, but CLAUDE.md is context, not enforced configuration.",
      "A path-scoped rule is still loaded as guidance. It controls when the text loads, not what Claude is allowed to do.",
      "User-level CLAUDE.md is still guidance, and it depends on every developer remembering to add it."
    ],
    "correct": 0,
    "answer": "CLAUDE.md and .claude/rules are context that shapes behavior; they are not an enforcement layer. Anything that must never happen belongs in settings permissions (a deny rule) or a hook. The docs' own example blocks .env with Read(./.env) deny rules. Sources: code.claude.com/docs/en/memory (\"context, not enforced configuration\") and code.claude.com/docs/en/settings."
  },
  {
    "id": 9002,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "You are cleaning up a long CLAUDE.md. Which TWO items should move out of CLAUDE.md into settings permissions or hooks? (Select TWO.)",
    "options": [
      "Never run git push --force from a Claude session.",
      "Run Prettier on every file Claude edits.",
      "Prefer named exports over default exports in new modules.",
      "The test command is pnpm test --filter api.",
      "Commit messages should explain why the change was made."
    ],
    "optionNotes": [
      "Correct. A must-never rule needs enforcement: a deny rule such as Bash(git push --force *) or a PreToolUse hook.",
      "Correct. Something that must happen after every edit is a PostToolUse hook, which runs regardless of what Claude decides.",
      "A coding style preference is guidance and fits CLAUDE.md or a path-scoped rule.",
      "Project commands are exactly what CLAUDE.md is for: context Claude needs in every session.",
      "A writing convention is guidance; CLAUDE.md is the right home."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Sort each line by one question: must it be guaranteed? Prohibitions go to permission deny rules or PreToolUse hooks, and actions that must always run go to hooks such as PostToolUse. Preferences, conventions and commands stay in CLAUDE.md. The memory docs say: if an instruction must run at a specific point, such as after each file edit, write it as a hook. Source: code.claude.com/docs/en/memory."
  },
  {
    "id": 9003,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "A developer's ~/.claude/settings.json allows Bash(npm publish *). The project's committed .claude/settings.json denies Bash(npm publish *). What happens when Claude tries to run npm publish in that project?",
    "options": [
      "It is blocked, because deny rules from every scope are checked before any allow rule.",
      "It runs, because the developer's own user settings take priority over the project's.",
      "It runs after a prompt, because conflicting rules fall back to ask.",
      "It runs, because the more specific allow rule wins over the deny rule."
    ],
    "optionNotes": [
      "Correct. Rules are evaluated deny, then ask, then allow, across all scopes, so a deny anywhere blocks the call.",
      "Scope precedence matters for single-value keys, but permission rules merge, and deny always wins.",
      "There is no fallback to ask; a matching deny rule ends the evaluation.",
      "Specificity doesn't change the order. An allow rule can't carve an exception out of a deny rule."
    ],
    "correct": 0,
    "answer": "Permission rules merge across user, project, local and managed settings, and they are evaluated in a fixed order: deny, then ask, then allow. The docs give this exact case: if user settings allow a permission and project settings deny it, the deny rule blocks it. Source: code.claude.com/docs/en/permissions."
  },
  {
    "id": 9004,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "Your security team requires that no developer's Claude Code session can ever read ~/.aws/credentials, and developers must not be able to override this. Where should the rule live?",
    "options": [
      "In managed settings, as a permissions.deny rule for that path.",
      "In a managed CLAUDE.md that every machine loads.",
      "In the root CLAUDE.md of every repository.",
      "In each developer's ~/.claude/settings.json, set during onboarding."
    ],
    "optionNotes": [
      "Correct. Managed settings sit at the top of the precedence stack, nothing in user or project files overrides them, and permissions.deny is enforced by the client.",
      "A managed CLAUDE.md is guidance. The docs say to use it for behavior and to enforce rules with managed settings such as permissions.deny.",
      "Repository CLAUDE.md is guidance, and developers can edit it.",
      "Developers control their own user settings, so this can be removed."
    ],
    "correct": 0,
    "answer": "Two questions decide placement: does it need enforcement (settings or hooks, not CLAUDE.md), and who must be unable to change it (managed scope). The memory docs' table puts \"Block specific tools, commands, or file paths\" under managed settings: permissions.deny, and says settings rules are enforced by the client while CLAUDE.md is not a hard enforcement layer. Sources: code.claude.com/docs/en/memory, code.claude.com/docs/en/settings."
  },
  {
    "id": 9005,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "Your 600-line CLAUDE.md mixes four things: (1) never edit files in migrations/, (2) run make lint after every edit, (3) naming conventions for React components under src/components/, (4) the build and test commands. How should you restructure it?",
    "options": [
      "(1) a deny rule such as Edit(./migrations/**) or a PreToolUse hook, (2) a PostToolUse hook, (3) a .claude/rules/ file with paths: [\"src/components/**\"], (4) stays in CLAUDE.md.",
      "Keep all four in CLAUDE.md but rewrite them as short, numbered rules near the top.",
      "Move all four into hooks so every instruction is enforced deterministically.",
      "Move all four into .claude/rules/ files so none of them load until a matching file is opened."
    ],
    "optionNotes": [
      "Correct. Each item goes to the mechanism that matches its guidance type: enforcement for (1) and (2), file-scoped guidance for (3), always-needed context for (4).",
      "Shorter text helps adherence, but (1) and (2) still aren't enforced.",
      "Hooks can't express a naming convention or teach build commands; those are guidance.",
      "Build commands are needed in every session, and rules files don't enforce anything."
    ],
    "correct": 0,
    "answer": "Match the mechanism to the guidance type: hard rules go to permissions or PreToolUse hooks, must-run actions go to PostToolUse hooks, file-type conventions go to path-scoped .claude/rules files, and always-needed project context stays in CLAUDE.md. Sources: code.claude.com/docs/en/memory, code.claude.com/docs/en/hooks-guide."
  },
  {
    "id": 9006,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.1",
    "question": "To avoid prompts, your project settings allow every shell command with \"allow\": [\"Bash\"]. You must make sure Claude never runs terraform destroy. Which TWO mechanisms guarantee that? (Select TWO.)",
    "options": [
      "Add a deny rule Bash(terraform destroy *) to the project settings.",
      "Add a PreToolUse hook on Bash that exits with code 2 when the command is terraform destroy.",
      "Add \"Never run terraform destroy\" to the root CLAUDE.md.",
      "Add an ask rule Bash(terraform destroy *) so each run needs a confirmation.",
      "Create a .claude/rules/terraform.md with paths: [\"**/*.tf\"] forbidding destroy."
    ],
    "optionNotes": [
      "Correct. Deny is evaluated before allow, so the broad allow can't override it.",
      "Correct. A hook that exits with code 2 stops the tool call before permission rules are even checked; the docs suggest exactly this for \"allow all Bash except a few\".",
      "CLAUDE.md is guidance and gives no guarantee.",
      "An ask rule still lets someone approve the command, so it isn't a guarantee of never.",
      "Rules files are guidance that load with matching files; they don't block commands."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Deterministic enforcement in Claude Code comes from permission rules and hooks. A deny rule beats any allow rule, and a blocking PreToolUse hook (exit code 2) stops the call before permissions are evaluated. Source: code.claude.com/docs/en/permissions."
  },
  {
    "id": 9007,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 6,
    "task": "2.3",
    "question": "To make extract_metadata run first, you send turn 1 with tool_choice {\"type\": \"tool\", \"name\": \"extract_metadata\"}. Your harness reuses the same request settings on turn 2, and Claude calls extract_metadata again instead of an enrichment tool. Why, and what is the fix?",
    "options": [
      "tool_choice applies to each request, so turn 2 forced the same tool again; switch to \"auto\" or \"any\" once the prerequisite has run.",
      "Claude didn't receive the first tool_result, so it retried; the forcing itself is fine on every turn.",
      "A forced tool stays locked for the whole conversation, so you must start a new conversation for enrichment.",
      "Enrichment tools can't be called after a forced call; merge them into extract_metadata."
    ],
    "optionNotes": [
      "Correct. Forcing pins the call for that request only. Force the prerequisite on the first call, then relax tool_choice for the dependent steps.",
      "A missing tool_result causes other problems, but here the request itself forced the same tool.",
      "There is no conversation-wide lock; each request carries its own tool_choice.",
      "Merging tools blurs responsibilities and isn't needed; change tool_choice per turn."
    ],
    "correct": 0,
    "answer": "tool_choice is a per-request setting. The sequencing pattern is: force the prerequisite tool by name on the first call, then use \"any\" (must call some tool) or \"auto\" for later steps. The same idea appears in the exam guide: force extract_metadata first, then process later steps. Current API note: on Opus 5.5, Sonnet 5.5, Fable 5.x and Mythos 5.x forced tool_choice returns 400, so the harness calls the prerequisite itself or a hook blocks dependent tools until it has run. Source: platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"
  },
  {
    "id": 9008,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "Rank these ways of getting JSON from Claude by how strongly they enforce your schema, strongest first.",
    "options": [
      "Tool use with a JSON schema (or structured outputs), then a prefilled response starting with {, then a prompt instruction alone.",
      "A prefilled response starting with {, then tool use with a JSON schema, then a prompt instruction alone.",
      "A detailed prompt instruction with an example, then tool use with a JSON schema, then a prefilled response.",
      "All three are equivalent once temperature is set to 0."
    ],
    "optionNotes": [
      "Correct. A schema-bound tool call constrains the structure; a prefill only fixes how the reply starts; an instruction only asks.",
      "A prefill forces the first characters but nothing after them, so fields can still be missing or wrong.",
      "An instruction is the weakest option because nothing constrains the output.",
      "Temperature changes randomness, not whether a schema is enforced."
    ],
    "correct": 0,
    "answer": "Choose the method by how strict compliance must be. Prompt-only formatting is fine when an occasional miss is acceptable. A prefill (older models only) starts the reply in the right shape but doesn't enforce fields. Tool use with a JSON schema, or structured outputs with strict: true or output_config.format, is the reliable choice when downstream code must parse every response. Note: Claude 4.6 and later models reject prefill with a 400 error. Sources: platform.claude.com/docs/en/build-with-claude/structured-outputs, platform.claude.com/docs/en/build-with-claude/working-with-messages"
  },
  {
    "id": 9009,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "Your pipeline on Claude Sonnet 4.5 prefills the assistant turn with \"{\" to get JSON. After moving to Claude Opus 5.5, every request fails with 400: \"This model does not support assistant message prefill.\" What should replace the prefill so the importer still gets schema-valid JSON?",
    "options": [
      "Structured outputs: set output_config.format to a json_schema describing the record.",
      "Move the \"{\" to the end of the last user message so the model continues from it.",
      "Prefill with \"```json\" instead, which newer models accept.",
      "Keep the prefill and retry the request until it succeeds."
    ],
    "optionNotes": [
      "Correct. The errors page recommends structured outputs, system prompt instructions or output_config.format instead of a prefill, and output_config.format guarantees schema-valid JSON.",
      "Text at the end of a user message is not a prefill and doesn't constrain the output.",
      "Any prefill is rejected on these models, whatever its content.",
      "The 400 is deterministic; retrying never succeeds."
    ],
    "correct": 0,
    "answer": "Claude 4.6 and later models don't support prefilling the last assistant message; the API returns a 400 invalid_request_error. The replacement for format control is structured outputs (output_config.format with a JSON schema, or strict tool use), which guarantees parseable, schema-compliant output. Prefill is also incompatible with output_config.format on older models. Sources: platform.claude.com/docs/en/api/errors, platform.claude.com/docs/en/build-with-claude/structured-outputs"
  },
  {
    "id": 9010,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "On Claude Opus 5.5, your extraction request with tool_choice {\"type\": \"any\"} returns a 400 error. Every response must still be one JSON object matching a schema, with no prose. Which change meets that requirement?",
    "options": [
      "Drop the forced tool_choice and set output_config.format to a json_schema for the record.",
      "Keep the extraction tool with strict: true and tool_choice \"auto\"; strict guarantees a tool call every time.",
      "Switch to tool_choice {\"type\": \"tool\", \"name\": \"extract_record\"}, which these models accept.",
      "Prefill the assistant turn with \"{\" so the reply must be JSON."
    ],
    "optionNotes": [
      "Correct. JSON outputs constrain the response itself to the schema, and they work on all current models.",
      "strict: true guarantees valid inputs when Claude calls the tool, but with \"auto\" Claude may still answer in text.",
      "Named forcing returns the same 400 on these models.",
      "Prefill returns a 400 on Claude 4.6 and later."
    ],
    "correct": 0,
    "answer": "Know both answers. The exam guide's answer for \"guarantee a tool call\" is tool_choice \"any\" or a forced tool. On models that reject forcing (Opus 5.5, Sonnet 5.5, Fable 5.x, Mythos 5.x), the docs say to use auto with strict tool use for schema-valid tool inputs, or structured outputs when you need the response in a fixed JSON shape. Sources: platform.claude.com/docs/en/api/errors, platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"
  },
  {
    "id": 9011,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.5",
    "question": "You must explain how payment webhooks are processed in an unfamiliar 3,000-file monorepo, and the session's context must last for the follow-up work. A first Grep for \"webhook\" returns 400 matches. What is the best next step?",
    "options": [
      "Narrow the search: Glob for likely handler files and Grep for the route or handler registration, then Read only the entry point and follow its imports one hop at a time, noting findings as you go.",
      "Read every file that matched \"webhook\" so nothing is missed.",
      "Use Bash to cat every file under services/payments into the conversation.",
      "Read the repository's files in alphabetical order until the webhook code turns up."
    ],
    "optionNotes": [
      "Correct. Find entry points with targeted searches, then build understanding incrementally by tracing imports, reading only what the next question needs.",
      "400 full reads would fill the context with mostly irrelevant code.",
      "Dumping a whole directory has the same context cost and skips the search tools.",
      "Sequential reading wastes turns and context and ignores the search tools."
    ],
    "correct": 0,
    "answer": "Systematic exploration means: locate with Glob (file paths) and Grep (contents), start from entry points, then Read selectively and follow the trail, keeping notes so findings survive. Broad matches are a signal to refine the search, not to read everything. For very broad discovery, an Explore subagent keeps the noise out of the main context. Sources: code.claude.com/docs/en/best-practices, code.claude.com/docs/en/sub-agents"
  }
];
