const EXAM_QUESTIONS = [
  {
    "id": 6,
    "category": "Prompt Engineering & Formatting",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.1",
    "question": "Your coordinator sends the document-analysis subagent a 10,000-word industry report, with a one-sentence instruction placed above it: \"List every regulatory risk this report mentions.\" In testing, the subagent returns a general summary of the report about half the time and ignores the instruction. The report itself is fine. What should change in how the coordinator builds that prompt?",
    "options": [
      "Move the instruction to the very end of the prompt, after the 10,000-word report.",
      "Keep the instruction at the top of the prompt, and format it as a bold top-level Markdown heading.",
      "Put the instruction in the middle of the report, between two of its major sections.",
      "Repeat the instruction at the start of each major section inside the report."
    ],
    "optionNotes": [
      "Correct. With long documents, the query works best at the end.",
      "Formatting doesn't fix an instruction buried under 10,000 words.",
      "The middle of a long input is where things get lost most.",
      "That breaks up the document and still leaves no clear final question."
    ],
    "correct": 0,
    "answer": "For long inputs, put the documents first and the task instruction at the end, right before the model writes. The docs say queries at the end can improve response quality noticeably. Bold formatting doesn't rescue an instruction buried above the document, the middle is the weakest position, and repeating it inside the report fragments the input.",
    "doc": {
      "label": "Prompting best practices: Long context prompting",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#long-context-prompting"
    }
  },
  {
    "id": 8,
    "category": "Prompt Engineering & Formatting",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "Your extraction system sometimes receives empty or nearly empty uploads, such as a scanned cover page or a blank page. For these, Claude returns a fully filled invoice record with a plausible vendor name, date and total, none of which appear in the document. Last month, two such records were paid before anyone noticed. How can this be prevented?",
    "options": [
      "Filter every upload in application code by file size or page count before sending documents to Claude.",
      "Tell Claude explicitly to output a marker value, such as \"NO_DATA_FOUND\", when a document has no extractable fields.",
      "Set the temperature to zero, so the model stays strictly grounded in whatever text is on the page.",
      "Add more few-shot examples of complete, well-formatted invoices, so Claude only outputs fields that match full documents."
    ],
    "optionNotes": [
      "A cover page can be a normal size and still have no invoice data.",
      "Correct. Giving Claude a valid \"nothing here\" answer removes the pressure to invent one.",
      "Zero temperature doesn't give the model an honest empty answer.",
      "More full examples reinforce filling every field."
    ],
    "correct": 1,
    "answer": "Giving Claude an explicit fallback, such as returning \"NO_DATA_FOUND\" when the required fields are absent, prevents invented records on blank or cover-only uploads. Size filters miss pages that aren't empty but have no invoice data, zero temperature doesn't provide a valid empty answer, and more complete examples push toward filling everything.",
    "doc": {
      "label": "Reduce hallucinations: Basic hallucination minimization strategies",
      "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations#basic-hallucination-minimization-strategies"
    }
  },
  {
    "id": 11,
    "category": "Prompt Engineering & Formatting",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.6",
    "question": "Your company's support inbox pipeline sends each incoming email to Claude with one prompt that asks it to decide whether the email is spam, assign it to one of eight categories, and draft a reply. The outputs are free text. About one email in fifteen comes back with a spam verdict and a draft reply but no category, and the routing system then drops it into a default queue. What is the best fix?",
    "options": [
      "Break the prompt into numbered steps, with a required template field for spam, category and reply.",
      "Raise the temperature slightly, so the model explores each subtask more fully instead of jumping straight to the reply.",
      "Add more full email examples, so the model sees the whole sequence of spam check, category and reply more often.",
      "Use three separate smaller models, one each for spam, categorization and drafting, instead of one prompt."
    ],
    "optionNotes": [
      "Correct. Explicit steps and a required template make every subtask appear in the output.",
      "More randomness makes skipped steps more likely, not less.",
      "Examples help, but without a required structure a step can still be skipped.",
      "That's a lot of extra machinery for a task one clearly structured prompt can handle."
    ],
    "correct": 0,
    "answer": "Breaking the request into numbered steps with a required output template makes every subtask, spam verdict, category and reply, appear explicitly, so a missing category is easy to spot and rare. Higher temperature adds randomness, extra examples don't enforce structure, and three separate models add cost and integration work for a light task.",
    "doc": {
      "label": "Prompting best practices: Be clear and direct",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#be-clear-and-direct"
    }
  },
  {
    "id": 13,
    "category": "API Parameters & Orchestration",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.5",
    "question": "Your nightly job sends 5,000 contracts to the Message Batches API, each request with a custom_id set to the contract's ID. When the job later writes the extracted fields back to your database, some contracts get another contract's data. The legal team found two renewal dates that belong to different clients. How should the job retrieve and store the results?",
    "options": [
      "Poll the batch until processing has ended, then match each result to its contract by custom_id, not by its position.",
      "Read the results file in order, and give each result to the request sent in the same position.",
      "Register a webhook for the batch, and write each contract's result to the database as the API sends it on completion.",
      "Resubmit any contract whose result hasn't arrived within an hour as a synchronous request, so the nightly job finishes on time."
    ],
    "optionNotes": [
      "Correct. Results can come back in any order.",
      "Results aren't guaranteed to come back in the order they were sent.",
      "Batch results aren't pushed to a webhook. The job has to poll.",
      "A batch can take up to 24 hours, so this sends many contracts twice."
    ],
    "correct": 0,
    "answer": "Poll the batch until its processing has ended, then download the results and match each one to its contract by custom_id. Results aren't guaranteed to come back in the order the requests were sent, so assigning them by position writes one contract's data onto another. Batch results aren't pushed to a webhook, and a batch can take up to 24 hours.",
    "doc": {
      "label": "Message Batches: Retrieving batch results",
      "url": "https://platform.claude.com/docs/en/build-with-claude/batch-processing#retrieving-batch-results"
    }
  },
  {
    "id": 15,
    "category": "Tool Use & Function Calling",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.1",
    "question": "Your support agent runs on a harness you wrote directly against the Messages API, with custom MCP tools for get_customer, lookup_order and process_refund. A customer writes \"My package never came, order 48213.\" The response comes back with stop_reason \"tool_use\" and one tool_use block asking for lookup_order with order_id \"48213\". A new engineer on the team suggests simply sending the next request and letting Claude carry on from there. What must your code do next?",
    "options": [
      "Run lookup_order yourself with order_id \"48213\", then send a new user message that holds a tool_result block for that call.",
      "Run lookup_order yourself, then add its output to a new assistant message that sits right after the one that asked for the tool.",
      "Send the next request without running anything, because the Messages API runs lookup_order on the server and adds the result for you.",
      "Send the next request with tool_choice set to none, so Claude stops asking for tools and answers the customer with what it already knows."
    ],
    "optionNotes": [
      "Correct. Claude only asks for custom tools. Your code runs them and returns the result as a tool_result in a user message.",
      "Tool output never goes in an assistant message. Results go back in the user role, paired to the tool_use id.",
      "Only Anthropic's server tools run on the API side. A custom MCP tool like lookup_order runs in your code.",
      "That skips the lookup Claude asked for, so the answer would be a guess about an order it never saw."
    ],
    "correct": 0,
    "answer": "When stop_reason is \"tool_use\", your harness has work to do: read the tool_use block, run lookup_order with the arguments Claude chose, and send the output back as a tool_result block in a new user message, carrying the tool_use id. Putting the output in an assistant message breaks the turn structure. Waiting for the API to run it assumes server-side execution that custom tools don't get. Setting tool_choice to none throws away the lookup Claude needed.",
    "doc": {
      "label": "Handle tool calls: Handling results from client tools",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-results-from-client-tools"
    }
  },
  {
    "id": 17,
    "category": "Tool Use & Function Calling",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.1",
    "question": "A customer writes to your support agent: \"Where are my two orders, #48213 and #48977? Both were due last week.\" The agent has one lookup_order tool that takes a single order_id, and the team doesn't want to change its schema. Traces from an earlier build show the agent making one lookup, waiting a full turn, then making the second, which doubles the wait for every multi-order question. How should the agent loop handle this request?",
    "options": [
      "Tell Claude to look up one order per turn, since each response can carry only one tool_use block for a given tool.",
      "Let Claude return two lookup_order tool_use blocks in one response, run both lookups at once, and send both results back together.",
      "Register a copy of the tool named lookup_order_alt so that Claude can call two different tool names inside the same response.",
      "Set tool_choice to any on that turn, because the default auto setting only lets Claude make one tool call per response."
    ],
    "optionNotes": [
      "That's not a limit. Claude can return several tool_use blocks in one response, even for the same tool.",
      "Correct. Parallel tool use lets one response ask for both lookups, and your harness can run them side by side.",
      "A duplicate tool only adds a confusing choice. The same tool can already be called twice in one response.",
      "tool_choice controls whether a tool must be called, not how many calls a response may hold."
    ],
    "correct": 1,
    "answer": "Claude supports parallel tool use: one response can hold several tool_use blocks, including two calls to the same lookup_order tool with different order IDs. Your harness runs them, concurrently if it likes, and returns one tool_result per call in the next user message. One lookup per turn wastes a loop iteration, a duplicate tool adds clutter and confusion, and tool_choice has nothing to do with how many calls a response may contain.",
    "doc": {
      "label": "Parallel tool use: Execution semantics",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use#execution-semantics"
    }
  },
  {
    "id": 18,
    "category": "Tool Use & Function Calling",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.2",
    "question": "Your support agent calls lookup_order, and the order service behind it returns an HTTP 500 error during a brief outage. The customer is still waiting in the chat. Right now your harness raises an exception and ends the session, and the customer sees a generic error page. The team wants the agent to handle the failure gracefully. How should your harness report this failure back to Claude?",
    "options": [
      "Raise an exception in the harness and end the session at once, so the customer never gets an answer built on missing data.",
      "Return a tool_result block with is_error set to true, and put structured details of the failure in its content.",
      "Add a plain user message saying the order service crashed, and ask Claude to write the customer an apology.",
      "Retry the order service quietly inside the harness, and hold back any tool_result until a call succeeds."
    ],
    "optionNotes": [
      "That's today's behavior. It removes any chance of recovery or a helpful reply.",
      "Correct. Claude sees the failure and can retry, explain or escalate.",
      "That leaves the tool_use unanswered, and the request is rejected.",
      "During a real outage, that leaves the customer waiting with no reply."
    ],
    "correct": 1,
    "answer": "Return a tool_result block with is_error set to true and a clear description of the failure. Claude can then decide to retry, tell the customer, or escalate. Ending the session removes graceful handling, a plain user message leaves the tool_use id unanswered, and retrying silently forever stalls the conversation during a real outage.",
    "doc": {
      "label": "Build a tool-using agent: Ring 4: Error handling",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/build-a-tool-using-agent#ring-4-error-handling"
    }
  },
  {
    "id": 19,
    "category": "Tool Use & Function Calling",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.3",
    "question": "Your support agent has a calculate_prorated_refund tool. It should only be used when a customer's request actually needs a refund amount worked out, which is about one conversation in ten. Most conversations are about order status or account changes and need a plain text reply, or a different tool. A teammate wants to make sure the tool is never forgotten. Which tool_choice setting fits?",
    "options": [
      "tool_choice set to {\"type\": \"tool\", \"name\": \"calculate_prorated_refund\"}, so the refund math always runs.",
      "tool_choice set to {\"type\": \"auto\"}, so Claude calls the tool only when a request needs it.",
      "tool_choice set to {\"type\": \"none\"}, so Claude only uses the tool when the customer asks for it by name.",
      "tool_choice set to {\"type\": \"any\"}, so Claude must call some tool on every turn of the conversation."
    ],
    "optionNotes": [
      "That runs refund math on every turn, including order status questions.",
      "Correct. auto lets Claude decide when the tool is needed and reply in text otherwise.",
      "none blocks tool use entirely, so the tool would never be called.",
      "That forces a tool call even when a plain answer is right."
    ],
    "correct": 1,
    "answer": "auto lets Claude call calculate_prorated_refund only when a request needs refund math, and reply in text for routine questions. Forcing the specific tool runs it on unrelated requests, none turns off tool use completely, and any forces some tool call on every turn.",
    "doc": {
      "label": "Define tools: Forcing tool use",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#forcing-tool-use"
    }
  },
  {
    "id": 20,
    "category": "Tool Use & Function Calling",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.1",
    "question": "Your support agent's lookup_order tool has a since_date parameter for filtering recent orders. Claude keeps passing values like \"03/14\" or \"last Tuesday\", and the order service rejects them because it needs YYYY-MM-DD. About 12% of lookups fail this way, and the engineering team can't change the order service's code this quarter. How can you fix this without changing application code?",
    "options": [
      "Change the parameter's JSON Schema type from string to date-time, so Claude works out the exact date syntax by itself.",
      "Update the parameter's description in the tool schema to state the required YYYY-MM-DD format, with an example.",
      "Add several full customer transcripts to the system prompt that show relative dates being turned into timestamps.",
      "Set the since_date default value to today's date in the schema, so Claude copies that format when it fills the field."
    ],
    "optionNotes": [
      "The type alone still leaves the exact format unclear.",
      "Correct. Claude reads parameter descriptions closely when it builds arguments.",
      "That bloats the prompt and puts the guidance far from the parameter.",
      "A default isn't an instruction, and copying today's date would be wrong for most lookups."
    ],
    "correct": 1,
    "answer": "Stating the exact YYYY-MM-DD format, with an example, in the since_date parameter's description fixes the problem without touching application code, because Claude reads tool schemas closely when building arguments. Changing only the type leaves the format unclear, transcripts in the system prompt are bulky and indirect, and a default value doesn't tell Claude how to format other dates.",
    "doc": {
      "label": "Define tools: Best practices for tool definitions",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#best-practices-for-tool-definitions"
    }
  },
  {
    "id": 23,
    "category": "Tool Use & Function Calling",
    "domain": "Context Management & Reliability",
    "scenario": 4,
    "task": "5.1",
    "question": "Your developer-productivity agent has a run_sql_query MCP tool. An engineer's question led it to run a query that returned 50,000 rows of JSON. The next request failed because the tool result overflowed the context window, and the engineer lost the whole conversation. The team wants a fix that holds no matter what query the agent decides to run. What is the best mitigation?",
    "options": [
      "Switch the agent to a model with a larger context window, so 50,000-row results fit beside the code context.",
      "Catch oversized results in the harness or tool, and return a summary, a page or a file reference.",
      "Add a system-prompt rule telling Claude to include LIMIT 100 on every run_sql_query call.",
      "Configure run_sql_query to return rows as compact CSV instead of JSON, to cut the tokens per row."
    ],
    "optionNotes": [
      "A bigger query would overflow that one too.",
      "Correct. A limit in code holds for every query.",
      "A prompt rule can be missed, so it doesn't hold for every query.",
      "Smaller rows still overflow at 50,000 of them."
    ],
    "correct": 1,
    "answer": "Preventing tool-result overflow needs a firm limit in the harness or MCP server: catch large payloads, store or page them, and return a bounded summary or a reference instead. A bigger context window just moves the limit, a prompt rule can be skipped, and a compact format only shrinks each row.",
    "doc": {
      "label": "Claude Code MCP: MCP output limits and warnings",
      "url": "https://code.claude.com/docs/en/mcp#mcp-output-limits-and-warnings"
    }
  },
  {
    "id": 26,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.1",
    "question": "Your company is building an internal IT helpdesk assistant on the Claude API. It has one custom tool, reset_password, that calls your identity provider. During a design review, a security engineer asks where the password reset actually happens when Claude decides to use the tool, because the answer decides which system needs the identity provider credentials and which logs will show the reset. What actually happens when Claude uses this custom tool?",
    "options": [
      "Anthropic's servers call your identity provider with the arguments, so they need the credentials and their logs show the reset.",
      "Claude returns a tool_use block with the JSON arguments, and your application runs the reset and sends the result back.",
      "Claude performs the reset itself during generation and reports the outcome in the same response it uses to answer the user.",
      "The work is split: Claude handles read-only steps itself, and your application handles any step that changes data, like the reset."
    ],
    "optionNotes": [
      "Custom tools are never run by Anthropic. Only server tools like web search run on the API side.",
      "Correct. Claude only produces the call and its arguments. Your code holds the credentials and does the action.",
      "Claude can't reach your systems. It describes the call, and your code has to make it.",
      "There's no such split. Every custom tool call, read or write, is run by your application."
    ],
    "correct": 1,
    "answer": "For a custom (client) tool, Claude only generates a tool_use block with structured JSON arguments. Your application runs the action, here the identity provider call, and returns the outcome in a tool_result. So the credentials live with your code and the reset shows in your logs. Anthropic's servers run only their own server tools, Claude can't act on your systems directly, and there's no read versus write split.",
    "doc": {
      "label": "How tool use works: The tool-use contract",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works#the-tool-use-contract"
    }
  },
  {
    "id": 27,
    "category": "Context Management & Cost Optimization",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.1",
    "question": "Your support agent's longest conversations, billing disputes that run over several days, now go beyond the model's context limit, and the API rejects the request. The customer then has to start over with a new agent, and complaints about repeating themselves have doubled. The team needs these conversations to continue without losing the dispute's key facts. What is the standard pattern for this?",
    "options": [
      "Start a fresh session when the limit is reached, and ask the customer to summarize their issue again.",
      "Combine a sliding window of recent messages with periodic summaries that compress older turns into a compact memory block.",
      "Drop the system prompt and tool definitions from later requests once a conversation is long, using the space for history.",
      "Move these conversations to a model with a larger context window, and keep sending the complete history on every turn."
    ],
    "optionNotes": [
      "That's the experience customers are complaining about.",
      "Correct. Recent turns stay whole, and older facts stay in the summary.",
      "The agent would lose its instructions and its tools.",
      "Long enough disputes overflow that too, and costs grow every turn."
    ],
    "correct": 1,
    "answer": "Long support conversations stay within context limits by pairing a sliding window, which drops the oldest raw turns, with summaries that keep key account details, earlier decisions and dispute facts in a compact memory block. Starting over loses continuity, removing the system prompt or tools breaks the agent, and a bigger window only delays the problem.",
    "doc": {
      "label": "Compaction: Choose how to compact",
      "url": "https://platform.claude.com/docs/en/build-with-claude/compaction#choose-how-to-compact"
    }
  },
  {
    "id": 29,
    "category": "MCP, Agentic Workflows & Advanced Architecture",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.4",
    "question": "Your developer-productivity agent needs to read from the team's local Postgres database and its Jira board. Today each integration is a hand-written REST wrapper registered as a custom tool, and the team has spent two sprints maintaining them as the APIs change. Next quarter they want to add GitHub and the internal wiki too, and nobody wants to write two more wrappers. What should the team adopt instead?",
    "options": [
      "A shared internal SDK that wraps both REST APIs in one client library, which the agent's custom tools then call.",
      "MCP servers for Postgres and Jira, so the agent discovers and calls their tools through one standard protocol.",
      "A nightly export of the Postgres tables and Jira issues into files that the agent reads with the built-in Read tool.",
      "Bash access with the psql and Jira command-line tools installed, and their commands described in the system prompt."
    ],
    "optionNotes": [
      "That's still custom code for every system you add.",
      "Correct. MCP gives every integration the same connection pattern, without new glue code.",
      "That trades live access for copies that are up to a day old.",
      "That gives the agent broad shell access and no structured tool definitions."
    ],
    "correct": 1,
    "answer": "Adopt MCP servers for Postgres and Jira. MCP is an open standard for connecting models to external data and tools, so the agent discovers and calls each system's tools the same way, and new systems can be added the same way. A shared SDK still needs custom code per system, nightly exports go stale, and command-line access through Bash is broad and unstructured.",
    "doc": {
      "label": "Agent SDK MCP: Connect to external tools with MCP",
      "url": "https://code.claude.com/docs/en/agent-sdk/mcp"
    }
  },
  {
    "id": 30,
    "category": "MCP, Agentic Workflows & Advanced Architecture",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.4",
    "question": "Your team is building an MCP server so your developer-productivity agent can consult the application's rotating log files while it investigates incidents. The logs should be available as context the agent can read, but the agent must never be able to change, rotate or delete them through this server. A teammate has drafted a read_logs tool. Which MCP primitive should expose the logs instead?",
    "options": [
      "An MCP tool, which the agent calls with a path whenever it decides it needs a log file.",
      "An MCP resource, which exposes the log files as read-only content the agent can consult.",
      "An MCP prompt, which packages the logs into a reusable template the user selects.",
      "An MCP root, which points the server at the folder where the log files are kept."
    ],
    "optionNotes": [
      "Tools are actions the model invokes. Here you only need data to read.",
      "Correct. Resources expose data as context without granting any action.",
      "Prompts are reusable workflow templates for users, not a way to serve data.",
      "Roots declare filesystem boundaries from client to server. They don't serve content."
    ],
    "correct": 1,
    "answer": "MCP resources expose read-only data, such as logs, files or schemas, as context without giving the model an action to execute. Tools are operations the model invokes, prompts are reusable templates for users, and roots tell the server which filesystem locations it may use rather than serving file contents.",
    "doc": {
      "label": "Claude Code MCP: Use MCP resources",
      "url": "https://code.claude.com/docs/en/mcp#use-mcp-resources"
    }
  },
  {
    "id": 34,
    "category": "MCP, Agentic Workflows & Advanced Architecture",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.3",
    "question": "Your company's document service receives resumes, invoices and NDAs through one upload endpoint. Each type needs its own specialized prompt and output schema, and a document is only ever one type. An engineer has drafted a design that runs one large prompt covering all three, and output quality is poor for all of them. A reviewer suggests picking a standard workflow pattern instead. Which pattern fits, and why?",
    "options": [
      "Prompt chaining, because every document goes through the same fixed steps: detect the type, extract the fields, then validate.",
      "Routing, because each document is one distinct type that needs its own prompt and schema.",
      "Parallelization, running all three specialized prompts on every document and then merging the outputs.",
      "Evaluator-optimizer, where a second model reviews each extraction and sends it back until it passes review."
    ],
    "optionNotes": [
      "Chaining fits fixed sequences. Here the key choice is which specialized path a document takes.",
      "Correct. Routing sends each input category to the prompt built for it.",
      "Running all three wastes two-thirds of the work and invites fields from the wrong schema.",
      "A review loop can come later. It doesn't solve the choice of prompt and schema."
    ],
    "correct": 1,
    "answer": "Routing fits when inputs fall into distinct categories that are best handled by separate, specialized prompts or models. Here a classifier picks resume, invoice or NDA, and the document goes to that prompt and schema. Prompt chaining is for a fixed sequence of dependent steps, parallelization would run the wrong prompts too, and an evaluator loop doesn't decide which prompt to use.",
    "doc": {
      "label": "Customer support guide: Scale your chatbot",
      "url": "https://platform.claude.com/docs/en/about-claude/use-case-guides/customer-support-chat#scale-your-chatbot"
    }
  },
  {
    "id": 35,
    "category": "MCP, Agentic Workflows & Advanced Architecture",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "You are deciding what goes into your project's CLAUDE.md and what should be a skill. New team members' sessions keep running the wrong test command, npm test instead of pnpm test:unit, which takes ten minutes and fails. Separately, a 300-line review checklist is only used during release weeks. Which of these belongs in CLAUDE.md?",
    "options": [
      "The 300-line pull request review checklist that reviewers only need in release weeks, so it is always on hand when they do.",
      "Project-wide constraints, compiler settings and test commands that Claude must know in every session.",
      "Setup scripts that must run automatically before Claude makes any tool call, so each session starts from a known state.",
      "A rule that restricts Claude to read-only commands whenever someone works on the deployment configuration."
    ],
    "optionNotes": [
      "That's task-specific content. As a skill, it loads only when needed.",
      "Correct. CLAUDE.md loads every session, so it's for what every session needs.",
      "CLAUDE.md is instructions, not code that runs. That's a hook's job.",
      "A hard restriction needs permissions or hooks, not CLAUDE.md text."
    ],
    "correct": 1,
    "answer": "CLAUDE.md loads automatically at the start of every session, so it's for instructions every session needs, like the correct test command, compiler rules and coding style. Task-specific procedures, like a release checklist, fit better as skills. Scripts that must run are hooks, and hard restrictions belong in permissions or hooks.",
    "doc": {
      "label": "Memory and CLAUDE.md: When to add to CLAUDE.md",
      "url": "https://code.claude.com/docs/en/memory#when-to-add-to-claude-md"
    }
  },
  {
    "id": 37,
    "category": "MCP, Agentic Workflows & Advanced Architecture",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.2",
    "question": "While debugging a Python service, you ask Claude Code to fix one print statement, and it loads your team's document-api project skill, which adds a long API documentation procedure to the context. This happens several times a day, on all kinds of unrelated requests. The skill's description reads \"Helps with code, APIs and documentation.\" What is the right way to fix this matching problem?",
    "options": [
      "Add the skill's folder to .gitignore, so it's only picked up in sessions where someone checked it out on purpose.",
      "Make the description in the SKILL.md frontmatter specific and narrow, removing vague keywords.",
      "Rename the skill's folder from document-api to something more unusual, so that it matches less often.",
      "Move the skill's helper scripts out of its scripts/ folder, since bundled scripts make it more likely to be chosen."
    ],
    "optionNotes": [
      "That stops sharing the skill instead of fixing why it matches.",
      "Correct. Claude matches skills against their descriptions.",
      "The description drives matching, not the folder name.",
      "Scripts don't affect when a skill is selected."
    ],
    "correct": 1,
    "answer": "Claude Code decides when to use a skill by matching the request against the description in the SKILL.md frontmatter. A description like \"helps with code, APIs and documentation\" matches almost anything, so narrow it to what the skill really does and when it applies. Ignoring the folder, renaming it or moving scripts don't change matching.",
    "doc": {
      "label": "Skills: Skill triggers too often",
      "url": "https://code.claude.com/docs/en/skills#skill-triggers-too-often"
    }
  },
  {
    "id": 39,
    "category": "Building with API: Module 2 — Conversations & Message Formatting",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.1",
    "question": "Your support agent's harness sends only the customer's newest message on each API request, to keep requests small. Customers complain that the agent keeps asking for the order number they gave two messages earlier, and some give up and call the phone line instead. The engineer who built it assumed the API remembers earlier turns. How is conversation context supposed to be kept between turns?",
    "options": [
      "Turn on server-side conversation storage for the API key, so earlier customer turns load automatically.",
      "Send the whole conversation so far, both user and assistant turns, on every Messages API request.",
      "Pass the previous response's ID as a session parameter, so the API links the turns together.",
      "Send only the latest message, and rely on the API key to keep recent customer facts between requests."
    ],
    "optionNotes": [
      "The API has no such storage. It keeps nothing between requests.",
      "Correct. The API is stateless, so the history has to be sent each time.",
      "There's no session parameter that links turns.",
      "That's the current setup, and it's why the agent forgets."
    ],
    "correct": 1,
    "answer": "The Messages API is stateless, so the harness has to keep the messages list and send the whole conversation on every turn. There's no server-side turn storage tied to the API key, no session parameter that links earlier responses, and no hidden memory across calls.",
    "doc": {
      "label": "Working with messages: Multiple conversational turns",
      "url": "https://platform.claude.com/docs/en/build-with-claude/working-with-messages#multiple-conversational-turns"
    }
  },
  {
    "id": 41,
    "category": "Building with API: Module 5 — Prompt Engineering Techniques",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 4,
    "task": "4.1",
    "question": "Your developer-productivity agent wraps every engineer's request in a prompt that only says \"Be helpful with the following task.\" Asked twice to \"clean up utils.py\", it once reformatted the file and once rewrote half its functions, which broke two callers. The team wants \"clean up\" to mean the same thing every time. What is the most likely fix?",
    "options": [
      "Have the agent read neighboring modules first, so it works out the team's cleanup conventions from existing code.",
      "Replace the vague prompt with explicit criteria for allowed edits and behavior that must not change.",
      "Set the temperature to zero, so repeated \"clean up\" requests make the same edits every time.",
      "Switch the agent to a smaller model, which reads open-ended engineering requests more narrowly and literally."
    ],
    "optionNotes": [
      "Reading nearby code doesn't say how far a cleanup may go.",
      "Correct. Clear criteria define what \"clean up\" means.",
      "Zero temperature can't supply rules that were never written.",
      "Model size doesn't define the task's scope."
    ],
    "correct": 1,
    "answer": "The inconsistency comes from an underspecified prompt: \"be helpful\" leaves formatting versus refactoring undefined. Replacing it with explicit criteria, such as which kinds of edits are allowed and that behavior must not change, fixes it. Reading neighbors doesn't set limits, zero temperature can't add missing rules, and model size doesn't change scope.",
    "doc": {
      "label": "Claude Code best practices: Write a specific prompt",
      "url": "https://code.claude.com/docs/en/best-practices#write-a-specific-prompt"
    }
  },
  {
    "id": 42,
    "category": "Building with API: Module 6 — Tool Use, Batch Operations, Web Search",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.6",
    "question": "Your team processes 80-page loan files with one large prompt that extracts the borrower's details, validates them against lending rules, and writes a summary for the underwriter. Errors are hard to trace, because when the summary is wrong nobody can tell whether extraction or validation failed. The team plans to split the work into three sequential calls. What is the main advantage they should expect?",
    "options": [
      "Lower total token use, because each call in the sequence only processes a narrower slice of the loan file.",
      "Each step gets focused attention, and you can check its output before the next step uses it.",
      "No more need for system prompts, because each single-purpose message explains itself completely.",
      "A way around per-request context limits, because three chained calls share one combined context budget."
    ],
    "optionNotes": [
      "Chaining usually uses more tokens in total, since each step resends what it needs.",
      "Correct. Focused steps plus checkpoints make each stage better and errors easier to trace.",
      "Each step still needs clear instructions. Chaining doesn't remove that.",
      "Each call has its own context. Chaining doesn't pool them."
    ],
    "correct": 1,
    "answer": "Splitting extraction, validation and summarization into sequential calls gives each step the model's focused attention and creates checkpoints where you can check intermediate output before the next stage uses it. That also makes errors traceable to one stage. Chaining usually uses more tokens, still needs clear prompts, and doesn't combine context windows.",
    "doc": {
      "label": "Prompting best practices: Chain complex prompts",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#chain-complex-prompts"
    }
  },
  {
    "id": 43,
    "category": "Building with API: Module 6 — Tool Use, Batch Operations, Web Search",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.3",
    "question": "In testing, your support agent sometimes answers \"Where is my order?\" from the conversation alone, saying something vague like \"Orders usually arrive in 5 to 7 days\", without calling lookup_order, even though the tool is included in every request. A teammate asks what actually decides whether Claude calls a tool, so they can fix the right thing. What does?",
    "options": [
      "Claude decides itself, based on the user's message and each tool's name, schema and description.",
      "The API runs every tool in the tools array automatically, so missing lookups mean silent execution failures.",
      "The harness calls the defined tools in array order whenever words in the question match parameter names.",
      "tool_choice alone turns calls on, so without explicit forcing Claude is limited to text replies."
    ],
    "optionNotes": [
      "Correct. With auto, the choice is the model's, so clearer descriptions or forcing can fix it.",
      "The API never runs your tools by itself.",
      "There's no keyword matching or array-order trigger.",
      "With the default auto, Claude can and often does call tools."
    ],
    "correct": 0,
    "answer": "With the default tool_choice of auto, calling a tool is the model's decision: Claude weighs the message against each tool's name, schema and description. So a better description, or forcing the call when it must happen, fixes missed lookups. The API doesn't run tools automatically, there's no array-order trigger, and auto allows tool calls.",
    "doc": {
      "label": "Tool use overview: When Claude uses tools",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview#when-claude-uses-tools"
    }
  },
  {
    "id": 44,
    "category": "Building with API: Module 6 — Tool Use, Batch Operations, Web Search",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.1",
    "question": "Your research coordinator is built on the Messages API. For a report on battery recycling, it returns one response that holds three tool_use blocks, each a web_search call for a different subtopic: regulation in the EU, recycling costs, and new chemistry. Your harness was written when the agent only ever asked for one tool at a time, and someone suggests running only the first search to keep the code simple. What should your code do with this response?",
    "options": [
      "Run only the first web_search and return its result, and let Claude ask again for the other two in later turns.",
      "Run all three searches and send all three matching tool_result blocks back together in the next user message.",
      "Send the next request without running anything, since the API settles client tool_use blocks between turns by itself.",
      "Return errors for the second and third blocks, because an agent loop allows only one tool_use block in each turn."
    ],
    "optionNotes": [
      "The other two tool_use blocks would have no results, and the request that follows is rejected.",
      "Correct. Every tool_use block needs its own tool_result, and they all go back in one user message.",
      "Client tools never run on their own. Nothing happens until your code runs them.",
      "There is no one-per-turn rule. Rejecting valid calls throws away work Claude planned on purpose."
    ],
    "correct": 1,
    "answer": "When a response holds several tool_use blocks, your harness must run every one, at the same time or in sequence, and send a tool_result for each tool_use id in the next user message. Running only the first leaves calls unanswered, and the API rejects a history with unpaired tool_use blocks. Client tools never run by themselves, and there is no one-tool-per-turn limit to enforce.",
    "doc": {
      "label": "Parallel tool use: Execution semantics",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use#execution-semantics"
    }
  },
  {
    "id": 45,
    "category": "Building with API: Module 6 — Tool Use, Batch Operations, Web Search",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.5",
    "question": "Your extraction system has two workloads. One is an intake form that extracts fields from a single uploaded document while the user waits on the screen. The other is a backlog of 40,000 archived contracts that has to be processed by the end of the week. Finance wants to cut costs where it can without hurting users. Which is the right use of the Message Batches API?",
    "options": [
      "Send both workloads through Message Batches, since batching makes every request faster.",
      "Use Message Batches for the archive, and keep the intake form on synchronous requests.",
      "Use Message Batches for the intake form, so each user's document is processed with priority.",
      "Keep both synchronous, since Message Batches can't be used for extraction with tools."
    ],
    "optionNotes": [
      "Batching lowers cost, not latency. Individual results can take hours.",
      "Correct. The archive can wait, and the user can't.",
      "Batches have no priority, and the user would wait for hours.",
      "Batches support tool use like any other request."
    ],
    "correct": 1,
    "answer": "Message Batches suit large workloads that can wait: requests are processed asynchronously and results can take hours, in exchange for lower cost and high throughput. The 40,000-contract archive has days to spare, so it fits. The intake form has a user waiting on each document, so it stays synchronous. Batching doesn't make requests faster, and it supports tool use.",
    "doc": {
      "label": "Message Batches: How the Message Batches API works",
      "url": "https://platform.claude.com/docs/en/build-with-claude/batch-processing#how-the-message-batches-api-works"
    }
  },
  {
    "id": 47,
    "category": "Building with API: Module 11 — Anthropic Apps: Claude Code & Computer Use",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.6",
    "question": "Your team wants the Claude Code step in your CI pipeline to read the linked ticket from your issue tracker before reviewing a pull request, so reviews can check that the change does what the ticket asked. The tracker requires authentication, and reviewers often find that a pull request misses half of what the ticket described. How should Claude Code connect to the issue tracker in CI?",
    "options": [
      "Configure an MCP server for the issue tracker in CI, so Claude Code can query linked tickets directly.",
      "Add the tracker's ticket URLs to CLAUDE.md, so Claude Code's built-in Read tool can fetch the remote tickets.",
      "Send the review through the Message Batches API, so the batch runner queries the tracker during CI.",
      "Configure a Stop hook in .claude/settings.json to fetch the ticket after Claude Code finishes the review."
    ],
    "optionNotes": [
      "Correct. MCP gives authenticated, structured access to external systems.",
      "Read opens local files. It can't fetch authenticated remote tickets.",
      "The Batches API doesn't connect to external systems.",
      "A Stop hook runs after the review, too late to inform it."
    ],
    "correct": 0,
    "answer": "Claude Code connects to external systems such as issue trackers through MCP servers, which give the CI review structured, authenticated access to ticket details before it analyzes the diff. Read can't fetch remote tickets, the Batches API doesn't provide integrations, and a Stop hook runs after the review is done.",
    "doc": {
      "label": "Claude Code MCP: What you can do with MCP",
      "url": "https://code.claude.com/docs/en/mcp#what-you-can-do-with-mcp"
    }
  },
  {
    "id": 50,
    "category": "Building with API: Module 12 — Agent Architectures: Parallelization, Chaining, Routing",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.6",
    "question": "Your extraction pipeline is a chain of three calls: classify the document, extract the fields for that type, then normalize the values. When a purchase order is misclassified as an invoice, it flows through every step and comes out as a clean-looking invoice record with confident but wrong fields. Nobody notices until a payment run fails a week later. What is the key benefit of validating output between each link in the chain?",
    "options": [
      "Later steps can skip parts of their own instructions, since earlier steps have already fixed the format.",
      "Errors are caught at the step where they happen, before they build up through the later steps.",
      "Validated steps can be merged into one request, which reduces the number of API calls the pipeline makes.",
      "Final records no longer need any human review, because every intermediate output has already been checked."
    ],
    "optionNotes": [
      "Each step still needs its own instructions. Validation doesn't change that.",
      "Correct. A check after classification stops the wrong type before extraction runs.",
      "Validation doesn't merge the steps. They stay separate calls.",
      "Checks between steps reduce errors. They don't remove the need for review on risky cases."
    ],
    "correct": 1,
    "answer": "Validating outputs between links catches errors at the step where they happen, before a bad classification corrupts extraction and normalization, and lets you diagnose each link on its own. It doesn't let later steps drop instructions, merge calls, or remove the need for human review where the stakes call for it.",
    "doc": {
      "label": "Prompting best practices: Chain complex prompts",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#chain-complex-prompts"
    }
  },
  {
    "id": 51,
    "category": "Building with API: Module 12 — Agent Architectures: Parallelization, Chaining, Routing",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.2",
    "question": "Your team is debating whether the research system really needs a coordinator with subagents, or whether one agent with tools would do. Most requests are quick factual checks, but about a fifth are open questions like \"How are cities paying for flood defenses?\", where the needed searches only become clear after the first results come in. The coordinator design costs more and is harder to debug. For which requests does the coordinator-and-subagents pattern earn its extra complexity?",
    "options": [
      "Simple single-fact lookups, where a coordinator can send one subagent and return its answer quickly.",
      "Complex requests whose subtasks can't be known in advance, and must be worked out and handed off as the research unfolds.",
      "Requests where every step is known in advance and always runs in the same order, so each step gets a dedicated worker.",
      "Fixed two-step requests that always run one broad search and then write one combined summary of the results."
    ],
    "optionNotes": [
      "One agent answers these more cheaply. The coordination adds cost without adding anything.",
      "Correct. Dynamic delegation pays off when the subtasks only appear as findings come in.",
      "A fixed known sequence is prompt chaining. It doesn't need a coordinator deciding as it goes.",
      "That's a fixed pipeline too. Nothing has to be decided while it runs."
    ],
    "correct": 1,
    "answer": "The coordinator-and-subagents pattern earns its overhead when a complex task's subtasks can't be predicted and must be found and delegated as findings come in, like the flood defense question. Single-fact lookups are cheaper in one agent, and requests with known, fixed steps fit prompt chaining rather than dynamic orchestration.",
    "doc": {
      "label": "Multiagent orchestration: What to delegate",
      "url": "https://platform.claude.com/docs/en/managed-agents/multiagent-orchestration#what-to-delegate"
    }
  },
  {
    "id": 52,
    "category": "Building with API: Module 12 — Agent Architectures: Parallelization, Chaining, Routing",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.3",
    "question": "Your document-analysis subagent misreads a table in an annual report and records a competitor's revenue as ten times its real value. The synthesis agent uses that figure to rank the market, and the report agent builds its headline on the ranking. The client's executive summary says the competitor dominates the market, which is false. What failure mode is this?",
    "options": [
      "Cascading errors: an early extraction mistake passes downstream and grows into the headline conclusion.",
      "Context degradation: the synthesis agent lost track of the correct figure as its context window grew.",
      "Synthesis hallucination: subagent contexts are isolated, so the report agent made up the figure on its own.",
      "Attribution loss: the number became separated from its source table during an intermediate summary."
    ],
    "optionNotes": [
      "Correct. Each step trusted and built on the bad figure.",
      "The correct figure never existed downstream. The first step got it wrong.",
      "The figure came from the subagent and was passed along explicitly.",
      "The source was kept. The value itself was wrong."
    ],
    "correct": 0,
    "answer": "This is cascading error propagation: an upstream subagent produced a wrong value without verification, and downstream agents built on it until it became the final conclusion. Context degradation is when long histories crowd out earlier facts, isolated contexts don't block values passed in explicitly, and the attribution wasn't what went wrong.",
    "doc": null
  },
  {
    "id": 54,
    "category": "Building with API: Module 12 — Agent Architectures: Parallelization, Chaining, Routing",
    "domain": "Context Management & Reliability",
    "task": "5.1",
    "question": "A user of your support chat asks \"What is quantum computing?\" and gets a definition. They immediately follow up: \"Can you summarize that in one sentence?\" In testing, Claude answers the follow-up with a confused question about what \"that\" means. Your middleware currently sends each user message as its own request. How must the middleware handle the follow-up so Claude understands \"that\"?",
    "options": [
      "Send the follow-up with the previous response's message ID, so the API links it to the earlier exchange.",
      "Keep an ordered message list, and send the whole history, Claude's answer included, in the second call.",
      "Summarize the first exchange into the second call's system prompt, so Claude knows what \"that\" means without the history.",
      "Send only the follow-up, since the SDK client keeps the session open and passes earlier turns to the model."
    ],
    "optionNotes": [
      "The API doesn't link requests by ID.",
      "Correct. Claude only knows what's in the request.",
      "That can work, but it's a workaround that loses detail, not the standard method.",
      "The SDK doesn't keep conversation state for you."
    ],
    "correct": 1,
    "answer": "The Claude API is stateless. For a conversation to continue, the application has to keep the history as an alternating list of user and assistant messages and send the complete history with every call. Message IDs and the SDK don't carry state, and a summary in the system prompt loses detail.",
    "doc": {
      "label": "Working with messages: Multiple conversational turns",
      "url": "https://platform.claude.com/docs/en/build-with-claude/working-with-messages#multiple-conversational-turns"
    }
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
    "answer": "When a specific tool sequence is required for critical business logic — verifying customer identity before processing a refund — programmatic enforcement gives a deterministic guarantee that prompt-based approaches cannot. Restating the requirement in the system prompt and adding few-shot examples both rely on probabilistic compliance, which is insufficient when errors have financial consequences. A routing classifier that enables a subset of tools addresses tool availability rather than tool ordering, which is not the actual problem.",
    "doc": {
      "label": "Claude Code best practices: Deterministic and non-deterministic instructions",
      "url": "https://code.claude.com/docs/en/best-practices#deterministic-and-non-deterministic-instructions"
    }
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
    "answer": "Tool descriptions are the primary mechanism the model uses for tool selection; when they are minimal, it lacks the context to tell similar tools apart. Expanding them addresses that root cause with a low-effort, high-leverage fix. Few-shot examples add token overhead without repairing the underlying descriptions. A pre-turn routing layer is over-engineered and bypasses the model's natural language understanding. Consolidating both tools into one generic lookup is a defensible architecture but far more effort than a \"first step\" warrants when inadequate descriptions are the immediate cause.",
    "doc": {
      "label": "Define tools: Best practices for tool definitions",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#best-practices-for-tool-definitions"
    }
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
    "answer": "Explicit escalation criteria with few-shot examples address the root cause directly: unclear decision boundaries. That is the proportionate first response before adding infrastructure. Self-reported confidence scores fail because model confidence is poorly calibrated — the agent is already confidently wrong on hard cases. A separately trained classifier is over-engineered, requiring labeled data and ML infrastructure before prompt optimization has been tried. Sentiment analysis solves a different problem entirely; frustration does not correlate with case complexity, which is the actual issue.",
    "doc": {
      "label": "Ticket routing guide: Account specifically for expected edge cases",
      "url": "https://platform.claude.com/docs/en/about-claude/use-case-guides/ticket-routing#account-specifically-for-expected-edge-cases"
    }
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
    "answer": "Project-scoped slash commands belong in the repository's `.claude/commands/` directory, where they are version-controlled and available to every developer on clone or pull. The home-directory location holds personal commands that are deliberately not shared. `CLAUDE.md` carries project instructions and context, not command definitions. And a `.claude/config.json` with a commands array describes a mechanism that does not exist in Claude Code. Current Claude Code note (Dec 2026 docs): custom commands have been merged into skills. Files in .claude/commands/ keep working, but new commands are usually written as skills (.claude/skills/<name>/SKILL.md for the project, ~/.claude/skills/<name>/SKILL.md for personal use), which can also be typed as /name. The exam guide still uses .claude/commands/, so keep the answer above for the exam. Source: code.claude.com/docs/en/skills",
    "doc": {
      "label": "Skills: Choose where skills load",
      "url": "https://code.claude.com/docs/en/skills#where-skills-live",
      "note": "Custom commands are now part of skills. .claude/commands/ still works, and .claude/skills/ is the preferred place."
    }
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
    "answer": "Plan mode is designed for exactly this: large-scale change, multiple valid approaches, and architectural decisions, explored safely before anything is committed. Making changes incrementally and letting the implementation reveal dependencies risks costly rework when those dependencies surface late. Writing comprehensive upfront instructions assumes the right structure is already known without exploring the code. And waiting to switch to plan mode only if complexity appears ignores that the complexity is stated in the requirements, not something that might emerge later.",
    "doc": {
      "label": "Manage costs: Work efficiently on complex tasks",
      "url": "https://code.claude.com/docs/en/costs#work-efficiently-on-complex-tasks"
    }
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
    "answer": "Rule files under `.claude/rules/` with glob patterns in YAML frontmatter apply conventions by file path regardless of directory, which is what test files scattered across a codebase require. Consolidating everything in the root `CLAUDE.md` under per-area headers relies on the model inferring which section applies, rather than matching explicitly. Skills require invocation or a decision to load them, contradicting the need for automatic application by path. And a `CLAUDE.md` per subdirectory is directory-bound, so it cannot cover files spread across many folders.",
    "doc": {
      "label": "Memory and CLAUDE.md: Path-specific rules",
      "url": "https://code.claude.com/docs/en/memory#path-specific-rules"
    }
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
    "answer": "The coordinator's logs show the root cause directly: it decomposed \"creative industries\" into visual-arts subtasks only — digital art, graphic design, photography — omitting music, writing and film entirely. Each subagent executed its assignment correctly; the defect is in what they were assigned. Blaming the synthesis agent's gap detection, the breadth of the search agent's queries, or filtering by the document analysis agent all point at downstream agents that were working correctly within the scope they were given.",
    "doc": {
      "label": "Subagents: Run parallel research",
      "url": "https://code.claude.com/docs/en/sub-agents#run-parallel-research"
    }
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
    "answer": "Structured error context gives the coordinator what it needs to choose a recovery: retry with a modified query, try an alternative approach, or proceed with partial results. Retrying internally and returning a generic status hides that context and prevents an informed decision. Returning an empty result set marked successful suppresses the failure entirely, which prevents recovery and risks silently incomplete research. Propagating the exception to a top-level handler terminates the whole workflow when recovery strategies were still available.",
    "doc": {
      "label": "Handle tool calls: Handling errors with is\\_error",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-errors-with-is-error"
    }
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
    "answer": "A narrowly scoped `verify_fact` tool applies least privilege: the synthesis agent gets exactly what the common case needs, while complex verification still routes through the coordinator. Batching verification needs and returning them together creates blocking dependencies, since later synthesis steps may depend on facts verified earlier. Granting full web-search access over-provisions the agent and breaks separation of concerns. Proactive caching during initial research relies on predicting what synthesis will later need to check.",
    "doc": {
      "label": "Agent SDK subagents: Tool restrictions",
      "url": "https://code.claude.com/docs/en/agent-sdk/subagents#tool-restrictions"
    }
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
    "answer": "The `-p` (or `--print`) flag is the documented way to run Claude Code in non-interactive mode. It processes the prompt, outputs the result to stdout, and exits without waiting for user input—exactly what CI/CD pipelines require. The other options reference non-existent features (`CLAUDE_HEADLESS` environment variable, `--batch` flag) or use Unix workarounds that don't properly address Claude Code's command syntax.",
    "doc": {
      "label": "Run Claude Code programmatically: Basic usage",
      "url": "https://code.claude.com/docs/en/headless#basic-usage"
    }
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
    "answer": "The Message Batches API offers 50% cost savings but processes over a window of up to 24 hours with no guaranteed latency SLA, which makes it unsuitable for a blocking pre-merge check developers wait on and well suited to overnight technical debt reports. Moving both workflows to batches and polling relies on batches \"often\" finishing quickly, which is not an acceptable basis for a blocking check. Keeping both real-time to avoid ordering problems rests on a misconception — `custom_id` correlates batch responses with their requests. And a batch-with-timeout-fallback adds complexity when matching each API to its appropriate workload is simpler.",
    "doc": {
      "label": "Message Batches: Batch limitations",
      "url": "https://platform.claude.com/docs/en/build-with-claude/batch-processing#batch-limitations"
    }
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
    "answer": "Splitting the review addresses the root cause, attention dilution across many files at once: per-file passes give each file consistent depth, and a separate integration pass catches the cross-file issues no single-file view can see. Requiring developers to break up large pull requests shifts the burden to humans without improving the system. A larger context window does not fix attention quality. And flagging only issues that recur across three independent passes would suppress real bugs that are detected intermittently.",
    "doc": {
      "label": "Increase output consistency: Chain prompts for complex tasks",
      "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/increase-consistency#chain-prompts-for-complex-tasks"
    }
  },
  {
    "id": 67,
    "category": "Building with API: Module 12 — Agent Architectures: Parallelization, Chaining, Routing",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.5",
    "question": "Your support agent's MCP tools front three backends. The order system returns Unix timestamps as integers, the billing system returns ISO 8601 strings, and a legacy mainframe returns its own Julian date objects. Given these raw, Claude sometimes miscalculates whether an order is inside the 30-day refund window. Last week it refused a valid refund because it read a Julian date as a year. What is the most robust way to normalize the dates?",
    "options": [
      "Add few-shot examples that show Claude converting each of the three formats to ISO 8601 before it computes any refund window.",
      "Use a PostToolUse hook that converts every tool result to ISO 8601 in code before the result enters the conversation.",
      "Set temperature to 0.0, so that the model parses the date formats the same way every time it reads them.",
      "Add a conversion subagent that receives every tool result, rewrites its dates to ISO 8601, and passes it on."
    ],
    "optionNotes": [
      "Conversion still happens in the model's reasoning, so it can still go wrong.",
      "Correct. The model only ever sees one date format, converted deterministically.",
      "Consistent sampling doesn't make a wrong conversion right.",
      "That's another model doing the conversion, with more cost and the same risk of error."
    ],
    "correct": 1,
    "answer": "A PostToolUse hook normalizes the formats in code before the agent sees them, so the model only reasons over one consistent date format. Few-shot conversion and a conversion subagent both rely on probabilistic model output for a mechanical task, and temperature doesn't fix wrong reasoning.",
    "doc": {
      "label": "Agent SDK hooks: Outputs",
      "url": "https://code.claude.com/docs/en/agent-sdk/hooks#outputs"
    }
  },
  {
    "id": 70,
    "category": "Course: Agent Skills — Skills vs Features",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.2",
    "question": "A teammate pasted a 400-line database-migration procedure into your project's CLAUDE.md. It's only needed a few times a month, but sessions since then feel more cluttered, and Claude occasionally mentions migration steps during unrelated work. The teammate asks whether it should be a skill instead. What is the basic difference in how CLAUDE.md and skills are loaded into context?",
    "options": [
      "CLAUDE.md loads only when it's relevant, while skills load into every conversation automatically.",
      "CLAUDE.md loads into every conversation, while a skill's instructions load only when a request matches it.",
      "Both load into every conversation, but CLAUDE.md wins whenever a skill's instructions conflict with it.",
      "Neither loads automatically: CLAUDE.md loads when the user runs /memory, and a skill loads when its name is typed."
    ],
    "optionNotes": [
      "That's the reverse of how they work.",
      "Correct. That's why a rarely used procedure fits better as a skill.",
      "Skills don't load in full every time. Only their short metadata does.",
      "CLAUDE.md loads automatically, and skills can be picked by Claude from their description."
    ],
    "correct": 1,
    "answer": "CLAUDE.md loads automatically into every conversation, so a rarely needed 400-line procedure there takes up context in unrelated work. Skills keep only light metadata up front and load their full instructions when a request matches the description, or when invoked directly. That's why the migration procedure fits better as a skill.",
    "doc": {
      "label": "Extend Claude Code: Compare similar features",
      "url": "https://code.claude.com/docs/en/features-overview#compare-similar-features"
    }
  },
  {
    "id": 74,
    "category": "Course: Agent Skills — Skills vs Features",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.2",
    "question": "Your team wants two things from Claude Code: create tickets in the company's issue tracker, and follow the team's house style when writing release notes. A teammate proposes building both as skills, and another proposes building both as MCP servers. You're asked to settle what each mechanism is for. What role do MCP servers play compared with skills here?",
    "options": [
      "MCP servers are the newer, more capable replacement for skills, so both needs should move to MCP.",
      "MCP servers provide external tools and connections to other systems, while skills add knowledge and procedures.",
      "MCP servers and skills are interchangeable for most uses, so pick whichever is easier to maintain for both.",
      "MCP servers only work with enterprise-managed settings, while skills are for individual developers."
    ],
    "optionNotes": [
      "MCP doesn't replace skills. They solve different problems.",
      "Correct. Ticket creation needs MCP, and release-note style fits a skill.",
      "A skill can't call the tracker's API the way an MCP tool does.",
      "MCP servers work at user and project scope too."
    ],
    "correct": 1,
    "answer": "MCP servers and skills solve different problems. MCP servers expose external tools and system connections, such as creating tickets in an issue tracker. Skills package reusable knowledge, procedures and style conventions, such as how to write release notes. MCP doesn't replace skills, they aren't interchangeable, and MCP isn't limited to managed settings.",
    "doc": {
      "label": "Extend Claude Code: Compare similar features",
      "url": "https://code.claude.com/docs/en/features-overview#compare-similar-features"
    }
  },
  {
    "id": 76,
    "category": "Course: Agent Skills — Skills vs Features",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "While setting up Claude Code for a new team, a teammate proposes putting everything into skills: the coding standards every session needs, a lint step that must run before every commit, and the connection to the team's issue tracker. Their reasoning is that one mechanism is simpler to learn. You think this will cause problems. Which anti-pattern does the proposal show?",
    "options": [
      "Connecting too many MCP servers to one project, which the issue-tracker integration would add to without need.",
      "Forcing everything into one feature, here skills, instead of using the right feature for each need.",
      "Loading more than three skills at once, which makes skill matching worse once the session is under way.",
      "Using both CLAUDE.md and skills in the same project, which creates two competing sources of instructions."
    ],
    "optionNotes": [
      "One integration isn't too many. The problem is the choice of mechanism.",
      "Correct. Always-on rules, required steps and integrations each have their own feature.",
      "There's no such limit. The issue is what kind of feature each item needs.",
      "Using both together is normal and recommended."
    ],
    "correct": 1,
    "answer": "Don't force everything into one feature. Each has its own job: CLAUDE.md for always-on rules like coding standards, hooks for steps that must run, like linting before commits, skills for on-demand expertise, subagents for isolation, and MCP for external tools like the issue tracker. Combine them instead.",
    "doc": {
      "label": "Extend Claude Code: Combine features",
      "url": "https://code.claude.com/docs/en/features-overview#combine-features"
    }
  },
  {
    "id": 78,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.1",
    "question": "Your support agent calls lookup_order and gets back the order's status: shipped on March 3, delivered on March 6. To keep requests small, the harness's next API call sends only the customer's original message and the system prompt. Claude then replies, \"Could you share your order number so I can look into this?\" The customer is annoyed, because they already gave it, and the logs show the lookup succeeded. What is the root cause?",
    "options": [
      "lookup_order's error handling is set up badly, so a lookup that worked is reaching the harness as an empty result.",
      "The system prompt doesn't tell Claude to remember tool outputs from earlier turns, so it forgets them between calls.",
      "The tool_use block and its tool_result were never added to the conversation history before the next request was sent.",
      "The response's stop_reason was end_turn instead of tool_use, so the harness treated the lookup as finished and dropped its output."
    ],
    "optionNotes": [
      "The logs show the lookup worked. The data was lost after that, when the next request was built.",
      "No instruction can make Claude remember what isn't in the request. The API keeps no history for you.",
      "Correct. The API is stateless. If the result isn't in the messages, Claude has no sign the lookup happened.",
      "The trace shows a tool call ran. The bug is in what the next request contained, not in how it stopped."
    ],
    "correct": 2,
    "answer": "The Messages API is stateless. Your harness must add both the assistant's tool_use block and the matching tool_result to the messages before the next call. Without them, Claude has no evidence the lookup ran and asks again. The lookup itself worked, a prompt rule can't bring back data that was never sent, and the stop_reason is not the cause.",
    "doc": {
      "label": "Build a tool-using agent: Ring 2: The agentic loop",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/build-a-tool-using-agent#ring-2-the-agentic-loop"
    }
  },
  {
    "id": 80,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.3",
    "question": "Reviewing your research system's traces, you find that the coordinator calls all four subagents, web search, document analysis, synthesis and report generation, for every query. A request like \"What year was the company founded?\" still triggers the whole pipeline, takes about three minutes, and produces a two-page report for a one-line answer. Users have started asking colleagues instead. What should change?",
    "options": [
      "Run all four subagents in parallel instead of in sequence, so even a simple query takes only as long as the slowest one.",
      "Have the coordinator decide per query which subagents it needs, based on how complex the query is.",
      "Cache each subagent's output by query, so repeated simple questions skip the pipeline after the first time.",
      "Cut the number of available subagents to two, so every query runs through a shorter fixed pipeline."
    ],
    "optionNotes": [
      "Faster, but it still pays for three subagents the question never needed.",
      "Correct. A founding year needs one quick search, not the full pipeline.",
      "Caching only helps exact repeats. Each new simple question still runs everything.",
      "A shorter fixed pipeline is still fixed, and complex queries lose the subagents they need."
    ],
    "correct": 1,
    "answer": "The coordinator should analyze each query and call only the subagents it needs, rather than routing everything through the full pipeline. Parallelism hides some of the time but keeps the cost, caching helps only repeats, and removing subagents hurts the complex queries that need them.",
    "doc": {
      "label": "Prompting best practices: Subagent orchestration",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#subagent-orchestration"
    }
  },
  {
    "id": 87,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 5,
    "task": "1.6",
    "question": "Your CI review job must check every file in a pull request against the same fixed checklist: style first, then test coverage, then security, in that order every time, whatever earlier steps find. Compliance needs the three results reported separately for each file. An engineer suggests letting an agent decide which checks each file needs. Which decomposition approach fits best?",
    "options": [
      "One undivided review pass that checks style, tests and security together in a single prompt for each file.",
      "Prompt chaining across fixed steps, running style, tests and security in a set order for each file.",
      "Dynamic adaptive decomposition that creates new review subtasks based on what each earlier step finds.",
      "A coordinator with worker subagents that decides at runtime which of the checks each file needs."
    ],
    "optionNotes": [
      "That mixes the checks, loses the required order, and makes separate results harder to report.",
      "Correct. The steps and their order are known in advance, which is what chaining is for.",
      "Adaptive decomposition is for open-ended investigation. This checklist never changes.",
      "That adds variation the compliance requirement doesn't allow."
    ],
    "correct": 1,
    "answer": "Prompt chaining fits because the stages and their order are fixed and known in advance. A single undivided pass mixes the checks and loses the order, adaptive decomposition adds overhead meant for unpredictable work, and a runtime coordinator adds variation where every file must get the same three checks.",
    "doc": {
      "label": "Prompting best practices: Chain complex prompts",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#chain-complex-prompts"
    }
  },
  {
    "id": 93,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.1",
    "question": "A developer at a logistics company is adding a get_shipment_eta tool to an internal dispatch assistant. After running the tool, their code appends its raw JSON output as a plain text block in a new user message, rather than as a tool_result block tied to the original call. The next API request fails with a 400 error that points at the assistant's tool_use block. They try a few variations of the text, and every one fails the same way. What is the fix?",
    "options": [
      "Wrap the raw output in XML tags inside the user message, so Claude can tell that the text came from a tool.",
      "Move the tool output into the system prompt for the next request, where it won't interfere with the message history.",
      "Ask Claude in the system prompt to summarize each tool output in an extra turn before it continues the task.",
      "Send each result as a tool_result block that carries the tool_use id of the call it answers."
    ],
    "optionNotes": [
      "Tags help Claude read text, but the API still sees a tool_use with no paired result and rejects it.",
      "The tool_use block is still left without a result, so the request still fails.",
      "An extra turn doesn't pair the original tool_use with a result. The 400 stays.",
      "Correct. The API pairs results to calls by id. A tool_result block with that id is what it expects."
    ],
    "correct": 3,
    "answer": "Tool results must go back as tool_result content blocks carrying the id of the tool_use they answer. That pairing is what the API checks, and a tool_use block with no matching result causes the 400. XML tags, the system prompt, or an extra summary turn all leave the call unpaired, so the error stays.",
    "doc": {
      "label": "Handle tool calls: Handling results from client tools",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-results-from-client-tools"
    }
  },
  {
    "id": 95,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.1",
    "question": "Your company's internal reporting agent decides it is finished when a response looks like plain prose: if it can't find anything that looks like a tool call, the loop assumes the task is done and shows the text to the user. In testing, runs keep ending early. The traces show that Claude often writes a sentence such as \"First I'll pull last quarter's numbers\" and then makes a tool call in the same response, and those are exactly the runs that stop. What should the loop use to decide whether to continue?",
    "options": [
      "Tell Claude never to write prose in the same response as a tool call, so that any prose means the task is finished.",
      "Require tool calls to come before any text, and check only the first content block of each response.",
      "The response's stop_reason field, rather than the shape or wording of any text that the response happens to contain.",
      "A stricter regular expression that finds tool-call syntax anywhere in the response, including after a block of prose."
    ],
    "optionNotes": [
      "That fights normal model behavior with a rule Claude can still break, and the loop still guesses from text.",
      "Block order isn't the signal. This is still a guess about intent from the shape of the response.",
      "Correct. stop_reason says tool_use when Claude wants a tool and end_turn when it's done.",
      "A better pattern still reads text to guess intent. The API already reports it directly."
    ],
    "correct": 2,
    "answer": "stop_reason is the API's own signal: \"tool_use\" means Claude wants a tool run, and \"end_turn\" means it has finished. A response can hold both text and a tool call, so any rule based on what the text looks like will misfire. Telling Claude not to explain itself, checking block order, or writing a better pattern are all still guesses.",
    "doc": {
      "label": "How tool use works: The agentic loop (client tools)",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works#the-agentic-loop-client-tools"
    }
  },
  {
    "id": 96,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.1",
    "question": "Your support team debates two designs. One is a hard-coded decision tree: if the message mentions \"refund\", call process_refund; if it mentions \"order status\", call lookup_order. The other gives Claude the tools and lets it choose from the full conversation. A test message reads: \"I want to cancel my order because it hasn't shipped yet, and I'd like my money back.\" Handling it needs lookup_order, a shipment check, and then process_refund. Why does the model-driven design handle this message better?",
    "options": [
      "Neither design handles it as written. The message should first be split into one request per intent before any tool is picked.",
      "It doesn't need to. Adding an \"and\" branch for messages that mention both refunds and order status covers this case.",
      "Claude should choose only the single most important tool, since one tool per message keeps the agent's actions simple and predictable.",
      "A decision tree follows one preset branch, while Claude can see that several tools are needed, and in what order."
    ],
    "optionNotes": [
      "Splitting first is another fixed step. The loop can find both needs in one message on its own.",
      "Every new combination then needs another branch. That's the brittleness the model-driven loop avoids.",
      "This message needs several tools in order. Picking one leaves the request half done.",
      "Correct. Claude reasons over the whole message and the results so far, then picks each next tool."
    ],
    "correct": 3,
    "answer": "A decision tree matches trigger words and follows one preset path, so a message that mixes intents falls between branches. In a model-driven loop, Claude reads the whole context, sees that it must check the order, confirm it hasn't shipped, and then refund, and calls each tool in turn. Pre-splitting or adding \"and\" branches only adds more hand-written rules, and limiting Claude to one tool leaves the request unresolved.",
    "doc": {
      "label": "How tool use works: The tool-use contract",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works#the-tool-use-contract"
    }
  },
  {
    "id": 99,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.2",
    "question": "Your research coordinator runs the pipeline once, gets a draft from the synthesis subagent, and returns it to the user right away. Users report that some reports have obvious gaps. One asked for a comparison of three vendors and got only two, and another on the European market left out Germany entirely. Someone reading the draft for a minute would have caught both. The team wants the system to catch these gaps itself before a user sees the report. What should the coordinator do?",
    "options": [
      "Have the synthesis subagent rate its own draft for confidence, and return the report once the score passes a set threshold.",
      "Check the synthesis draft against the request for gaps, send targeted follow-up work to search and analysis, then synthesize again.",
      "Always run a fixed second sweep across all search subagents after the first synthesis, and then return the report.",
      "Start more search subagents in parallel on the first pass, so the topic is covered more widely from the start."
    ],
    "optionNotes": [
      "A model's own confidence doesn't show what it missed. A draft can be confident and still skip Germany.",
      "Correct. An iterative refinement loop finds the specific gaps and fills only those.",
      "A blind second pass repeats work everywhere and still doesn't aim at the gap that exists.",
      "Wider fan-out costs more and still never checks whether the draft answers what was asked."
    ],
    "correct": 1,
    "answer": "The coordinator should run an iterative refinement loop: read the synthesis output, compare it with what was asked, send targeted follow-up queries for the missing vendor or region, and synthesize again until coverage is enough. Self-reported confidence can't reveal blind spots, a fixed second sweep repeats work without aiming at the gap, and a wider first pass still never checks the result.",
    "doc": {
      "label": "Prompting best practices: Chain complex prompts",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#chain-complex-prompts"
    }
  },
  {
    "id": 100,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.2",
    "question": "For a competitive landscape report on project management software, your coordinator gives the same instruction, \"Research the competitive landscape,\" to two web-search subagents running in parallel. When the outputs are combined, most sources and findings appear twice, and the run costs nearly double the budget. Meanwhile, nobody looked at newer AI-first tools, which the client cares about most. How should the coordinator have assigned this work?",
    "options": [
      "Let both subagents research the whole landscape, then merge the outputs and have Claude remove the duplicate findings.",
      "Have the two subagents message each other at the start and agree on how to split the landscape between them.",
      "Run a single subagent on the whole competitive landscape, so that no two searches can ever overlap.",
      "Split the scope up front, giving each subagent its own set of competitors or its own type of source."
    ],
    "optionNotes": [
      "That pays for the duplication, then pays again to clean it up, and the missing area stays missing.",
      "Subagents shouldn't coordinate sideways. Dividing the work is the coordinator's job.",
      "That removes overlap but gives up parallel speed, and one broad pass still risks missing areas.",
      "Correct. Partitioning the scope cuts duplication and makes sure each area gets searched."
    ],
    "correct": 3,
    "answer": "The coordinator should partition the research scope, for example established suites to one subagent and newer AI-first tools to the other, or vendor sites to one and analyst reports to the other. Identical broad instructions guarantee overlap. Deduplicating afterwards pays twice, sideways negotiation between subagents bypasses the coordinator, and a single subagent gives up parallelism.",
    "doc": {
      "label": "Agent teams: Run a parallel code review",
      "url": "https://code.claude.com/docs/en/agent-teams#run-a-parallel-code-review"
    }
  },
  {
    "id": 101,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.2",
    "question": "Your research coordinator always calls the same three subagents, search, analysis and synthesis, for every request, because the team thought identical behavior would be easier to maintain. A batch of simple questions such as \"Who is the CEO of Acme Corp?\" now takes as long and costs as much as a five-part market study. Finance flags the spend, and users complain about waiting four minutes for one name. What principle is being broken?",
    "options": [
      "Simple questions should never reach the research system. They belong in a separate FAQ tool before the coordinator sees them.",
      "Repeated questions should come from a cache, so the same simple question skips the subagents after its first run.",
      "The three subagents should be merged into fewer, more general agents, so each request makes fewer handoffs.",
      "The coordinator should decide which subagents to call based on how complex each request really is."
    ],
    "optionNotes": [
      "That adds another system to maintain, and the coordinator still wastes work on any simple question that gets through.",
      "Caching only helps exact repeats. A new simple question still runs the full pipeline.",
      "Fewer general agents lose their focus, and every request would still be treated the same way.",
      "Correct. A coordinator chooses its subagents per query instead of always running the full pipeline."
    ],
    "correct": 3,
    "answer": "The coordinator's job includes looking at each query and deciding which subagents it needs. Running the full set every time trades away real cost and latency savings for a sameness nobody needs. A separate FAQ system or a cache only treats part of the symptom, and merging the subagents removes their focus while keeping the one-size-fits-all routing.",
    "doc": {
      "label": "Prompting best practices: Subagent orchestration",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#subagent-orchestration"
    }
  },
  {
    "id": 102,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.2",
    "question": "Your research system has subagents that call each other directly. When the document-analysis subagent hits a parsing error halfway through a 200-page report, it can't see what the web-search subagent found, doesn't know whether to retry, skip or stop, and reports failures in a different format each time. Last week one error stopped the whole run, while a similar one was silently ignored. What architectural principle fixes this?",
    "options": [
      "Let each subagent handle its own errors without involving the coordinator, so failures never slow the rest of the run.",
      "Restart the whole pipeline whenever any single subagent reports an error, so that every run ends in a known state.",
      "Give the document-analysis subagent direct access to the web-search subagent's raw output, so it has the missing context.",
      "Use a hub-and-spoke design, where the coordinator manages all communication and handles errors in one place."
    ],
    "optionNotes": [
      "Each subagent then makes its own call with no view of the whole task, which is how the results became inconsistent.",
      "One parsing error shouldn't throw away every other result. That's the other failure the team already saw.",
      "More direct links make the tangle worse. The issue is that no one owns recovery decisions.",
      "Correct. The coordinator has the full picture, so it can decide to retry, skip or stop consistently."
    ],
    "correct": 3,
    "answer": "In a hub-and-spoke architecture, the coordinator manages all communication between subagents, error handling and information routing. It sees the whole task, so it can make consistent recovery decisions, for example retrying a source, skipping it with a note, or stopping. Leaving each subagent to decide on its own, restarting on every error, or adding more direct links all make the behavior less predictable.",
    "doc": {
      "label": "Agent teams: Compare with subagents",
      "url": "https://code.claude.com/docs/en/agent-teams#compare-with-subagents"
    }
  },
  {
    "id": 103,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.2",
    "question": "To keep the coordinator simple, you made the report-writing subagent responsible for merging and reconciling the outputs of the search and analysis subagents before it writes. Now, when two subagents return conflicting figures, such as two different market sizes for the same year, each report settles the conflict differently, and nobody can trace why one number won. Your manager wants consistent, explainable results. What is the fix?",
    "options": [
      "Have the search and analysis subagents agree on a shared output format before finishing, so their findings can't conflict.",
      "Make the coordinator own the aggregation of results, instead of handing that job to one of the subagents.",
      "Give the report-writing subagent read access to the coordinator's full history, so it can reconcile conflicts more consistently.",
      "Skip reconciliation, and have the final report include every subagent's raw output so readers can judge the conflicts."
    ],
    "optionNotes": [
      "A shared format doesn't stop two sources from giving different figures. Someone still has to decide.",
      "Correct. The coordinator ran the delegation, so it should merge and reconcile the results it gets back.",
      "That floods the writer with context and still leaves a key decision hidden inside one subagent.",
      "That hands the work to readers and produces a report nobody can use as a single answer."
    ],
    "correct": 1,
    "answer": "Result aggregation is the coordinator's job. It sent out the work, it sees every result, and it can apply one consistent rule to conflicts, record which source it chose and why, and only then pass clean input to the writer. A shared format doesn't remove real disagreements, a bigger context for the writer keeps the decision hidden, and dumping raw outputs into the report avoids the decision altogether.",
    "doc": {
      "label": "Subagents: Run parallel research",
      "url": "https://code.claude.com/docs/en/sub-agents#run-parallel-research"
    }
  },
  {
    "id": 104,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.2",
    "question": "A team is debugging why their research pipeline sometimes produces reports with a missing section. Because every subagent's input and output passes through the coordinator, they can line up exactly which subagent got which instructions and what it returned. Within an hour they trace the gap to one subagent whose prompt never mentioned pricing. A team with a peer-to-peer design spent two weeks on a similar bug. What design choice made this fast fix possible?",
    "options": [
      "Using a larger model for the coordinator than for the subagents, so the coordinator's decisions were easier to read.",
      "Running all the subagents in sequence rather than in parallel, so each step happened in an order that was easy to follow.",
      "The team's logging framework, which captured events no matter how the agents were connected to each other.",
      "Routing all subagent communication through the coordinator, which gives one place to observe every exchange."
    ],
    "optionNotes": [
      "Model size doesn't give you a record of who received what. The routing does.",
      "Order helps a little, but parallel runs through a coordinator are just as traceable.",
      "Logging can only show the messages that pass through somewhere it can see. Direct peer links hide them.",
      "Correct. Hub-and-spoke routing means every instruction and result passes one observable point."
    ],
    "correct": 3,
    "answer": "Routing all subagent communication through the coordinator, the hub-and-spoke pattern, gives full observability: every instruction sent and every result returned passes one point you can inspect. In a design where subagents talk directly, those exchanges are spread out and harder to trace. Model size and sequential order don't create that visibility, and logging only helps when the messages pass somewhere it can capture them.",
    "doc": {
      "label": "Agent teams: Compare with subagents",
      "url": "https://code.claude.com/docs/en/agent-teams#compare-with-subagents"
    }
  },
  {
    "id": 105,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.3",
    "question": "Your research coordinator starts web-search, document-analysis and synthesis subagents. All three share one system prompt and the same full tool list, and differ only in the task text passed when they start. Traces show the web-search subagent regularly calling parse_pdf and extract_tables, which belong to document analysis, and it often returns half-parsed PDFs instead of search results. What is the fix?",
    "options": [
      "Shorten the shared system prompt, because a long prompt that covers all three roles is what confuses the search subagent.",
      "Merge all three subagent types into one general agent with one prompt, so there are no roles left to confuse.",
      "Give each subagent type its own AgentDefinition, with its own description, its own prompt and its own tool restrictions.",
      "Add stronger instructions to the task text at runtime, spelling out which tools each subagent may and may not use."
    ],
    "optionNotes": [
      "A shorter shared prompt still gives every role the same tools and the same unclear identity.",
      "That removes the specialization the system was built on.",
      "Correct. A role-specific definition tells each subagent its job and gives it only the tools for that job.",
      "Prompt rules about tools are guidance. The tools stay available, so misuse continues."
    ],
    "correct": 2,
    "answer": "Each subagent type should have its own AgentDefinition: a description, a system prompt and a tool list for its role. The web-search subagent then never sees parse_pdf at all. Shortening the shared prompt or adding runtime instructions leaves every tool available, and merging the roles discards the specialization.",
    "doc": {
      "label": "Agent SDK subagents: AgentDefinition configuration",
      "url": "https://code.claude.com/docs/en/agent-sdk/subagents#agentdefinition-configuration"
    }
  },
  {
    "id": 107,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.4",
    "question": "Your web-search subagent returns its findings to the synthesis subagent as one long block of prose, with source URLs and publication dates mentioned inline, sometimes in brackets, sometimes at the end of a sentence, sometimes not at all. The final reports have garbled or missing citations, and a client recently found a 2019 statistic attributed to a 2024 article. What should the search subagent's output look like instead?",
    "options": [
      "Structured data with separate fields for each claim and its metadata, such as URL, title and publication date.",
      "No hand-off at all: the search subagent writes the final report itself instead of passing findings to synthesis.",
      "The same prose, with the synthesis subagent told to rebuild each citation by searching for every claim again.",
      "A shorter list of sources, so the synthesis subagent has fewer citations to keep track of when it writes."
    ],
    "optionNotes": [
      "Correct. Keeping content and metadata apart lets synthesis keep each claim tied to its source.",
      "That merges two roles and still leaves citations buried in prose.",
      "That repeats the search work and can attach a claim to a different source.",
      "Fewer sources reduce coverage and don't fix how the remaining citations are passed."
    ],
    "correct": 0,
    "answer": "The search subagent should return structured data that keeps content separate from metadata: the claim, the source URL, the document title and the publication date as distinct fields. Then synthesis can carry attribution through reliably. Writing the report directly, re-searching each claim, or returning fewer sources all leave attribution fragile.",
    "doc": {
      "label": "Agent SDK structured outputs: Why structured outputs?",
      "url": "https://code.claude.com/docs/en/agent-sdk/structured-outputs#why-structured-outputs"
    }
  },
  {
    "id": 110,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.3",
    "question": "Your developer-productivity coordinator starts a subagent with the prompt \"Fix the failing test.\" It doesn't say which test is failing, what the error output was, or which files are involved, because the coordinator assumed the subagent would see what it had already found. The subagent spends 15 minutes running the whole suite and reading files to rediscover what the coordinator knew. What is the right practice?",
    "options": [
      "Run the subagent on a more capable model, so it can work out which test is failing from the state of the repository.",
      "Put the failing test's name, the error output and the relevant file paths directly in the subagent's prompt.",
      "Raise the subagent's turn limit, so it has enough turns to run the suite and rediscover the relevant files.",
      "Set subagents to receive the coordinator's full conversation history by default, so nothing the coordinator saw is missing."
    ],
    "optionNotes": [
      "A stronger model still can't see information that was never passed to it.",
      "Correct. Subagents start with a fresh context, so the coordinator has to pass what it knows.",
      "That pays for the rediscovery instead of preventing it.",
      "Subagents don't inherit history, and passing all of it adds noise. Pass the specific facts."
    ],
    "correct": 1,
    "answer": "Subagents start with their own isolated context and don't inherit the coordinator's conversation or tool results. The coordinator must pass the failing test, the error output and the file paths in the subagent's prompt. A stronger model can't guess unseen facts, more turns just fund rediscovery, and dumping the whole history is noisy compared with passing exactly what the task needs.",
    "doc": {
      "label": "Agent SDK subagents: What subagents inherit",
      "url": "https://code.claude.com/docs/en/agent-sdk/subagents#what-subagents-inherit",
      "note": "The docs now call this tool Agent; the exam guide calls it Task."
    }
  },
  {
    "id": 116,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.4",
    "question": "Your extraction system must validate each record before writing it to the finance database. Today, validation is a line in the system prompt: \"Always validate the record before calling write_record.\" On simple single-document requests this works, but on complex multi-document requests the agent sometimes writes a record without validating it first. Last month, eleven records with bad totals reached the database. What is the distinction at play, and what is the fix?",
    "options": [
      "Prompt order matters most: move the validation instruction to the top and restate it as the single most important rule.",
      "Prompt guidance versus enforcement in code: add a hook or gate that blocks write_record until validation has passed.",
      "Model capability: move the agent to a more capable model, which is far less likely to skip a step on complex requests.",
      "Recency: add a validation reminder right before the write step in every prompt, so the rule is fresh when it matters."
    ],
    "optionNotes": [
      "Placement can lower the failure rate, but a prompt is still guidance with a non-zero failure rate.",
      "Correct. A programmatic gate makes the skipped step impossible rather than unlikely.",
      "A stronger model skips less often, but never-ever needs enforcement, not a better guess.",
      "Repeating guidance still leaves the outcome up to the model each time."
    ],
    "correct": 1,
    "answer": "This is the difference between prompt-based guidance and programmatic enforcement. A hook or prerequisite gate that blocks write_record until validation has finished gives a deterministic guarantee that no instruction can, however clear or well placed. Reordering the prompt, a stronger model, or reminders all lower the failure rate without removing it.",
    "doc": {
      "label": "Claude Code best practices: Enforce the rules that can't have exceptions",
      "url": "https://code.claude.com/docs/en/best-practices#enforce-the-rules-that-cant-have-exceptions"
    }
  },
  {
    "id": 120,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.5",
    "question": "Your developer-productivity agent has a delete_file tool that it needs for legitimate cleanup, such as removing build artifacts and old test fixtures. You must guarantee that delete_file is never called on anything under config/production/, no matter how the agent's reasoning leads there. An engineer has already proposed a system-prompt warning. What mechanism provides the guarantee?",
    "options": [
      "Remove delete_file from the agent's tools entirely, and have engineers do every cleanup deletion by hand.",
      "A hook that intercepts delete_file calls and blocks any call whose path matches the protected pattern.",
      "Require the agent to ask an engineer for confirmation before every delete_file call, whatever the target path.",
      "Add a clear warning to the system prompt listing the protected production paths that must never be deleted."
    ],
    "optionNotes": [
      "That protects production but throws away the cleanup work the tool exists for.",
      "Correct. The hook checks every call in code, before it runs, whatever the agent's reasoning.",
      "That depends on people catching the dangerous call among many safe ones.",
      "A warning is guidance, and guidance can't promise \"never\"."
    ],
    "correct": 1,
    "answer": "A tool-call interception hook inspects each outgoing delete_file call and blocks any target under config/production/ before the tool runs. That holds regardless of how the agent reasoned its way there. Removing the tool loses legitimate work, confirming every call shifts the burden to people, and a prompt warning is only guidance.",
    "doc": {
      "label": "Agent SDK hooks: Add context and block a tool",
      "url": "https://code.claude.com/docs/en/agent-sdk/hooks#add-context-and-block-a-tool"
    }
  },
  {
    "id": 123,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.5",
    "question": "Your team wrote one hook that runs after a tool has executed, and uses it for two jobs: blocking refunds that break policy, and normalizing the data tools return. Normalization works well. But some refunds above the $500 limit still go through, and the hook only reports them after the money has moved. The team suspects a bug in the hook's code. What is the real issue?",
    "options": [
      "The hook is registered on the subagent. Moving it to the coordinator would let it see each refund before the subagent acts.",
      "The refund tool needs a hard-coded maximum on its amount, since a hook can't enforce a numeric limit on its own.",
      "The hook needs a higher priority, so it runs before the tool's own internal logic has finished processing the refund.",
      "Blocking must happen before the call runs, in a pre-call hook. Normalization is a separate PostToolUse step."
    ],
    "optionNotes": [
      "Where the hook is registered isn't the problem. When it runs is.",
      "A hook can enforce numeric limits. This one just runs too late to block anything.",
      "A hook that runs after the tool never runs before it, whatever its priority.",
      "Correct. These are two interception points. A hook after execution can't stop what already ran."
    ],
    "correct": 3,
    "answer": "Blocking a policy-violating call must happen before the tool runs, in a hook that intercepts the outgoing call. Normalizing results happens after the tool runs, in PostToolUse. They are two separate interception points, and a hook that runs after execution can't undo a refund that's already been paid. The registration location, a hard-coded maximum and hook priority aren't the issue.",
    "doc": {
      "label": "Agent SDK loop: Hooks",
      "url": "https://code.claude.com/docs/en/agent-sdk/agent-loop#hooks"
    }
  },
  {
    "id": 124,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.3",
    "question": "Your on-call assistant, built with the Agent SDK, investigates production incidents by working through a fixed five-step checklist in order, whatever it finds along the way. During last night's outage, step two showed the root cause at once: an expired TLS certificate. The agent still spent twenty minutes on steps three to five, checking databases and queues that had nothing to do with it, while the on-call engineer waited. What approach would have avoided this?",
    "options": [
      "Run all five checklist steps at the same time, so the unrelated checks finish sooner without waiting on earlier ones.",
      "Use a shorter three-step checklist that drops the lower-priority checks but keeps a set order.",
      "Use an adaptive plan that picks each next step based on what the previous steps found.",
      "Keep the five-step checklist, and add a prompt rule telling the agent to stop early once it finds a root cause."
    ],
    "optionNotes": [
      "That still runs checks the evidence already ruled out. It only hides part of the delay.",
      "A shorter fixed list may drop a check the next incident needs, and still can't react to findings.",
      "Correct. Open-ended investigations need decomposition that adapts to intermediate findings.",
      "That bolts adaptivity onto a fixed plan with a rule the agent may not follow reliably."
    ],
    "correct": 2,
    "answer": "Incident investigation is open-ended, so it needs adaptive decomposition: the agent chooses its next step from what it has found and stops or changes direction as soon as the cause is clear. Running all steps in parallel still wastes calls, a shorter fixed list can miss what the next incident needs, and an early-exit rule only patches a fixed checklist.",
    "doc": {
      "label": "Agent SDK loop: The loop at a glance",
      "url": "https://code.claude.com/docs/en/agent-sdk/agent-loop#the-loop-at-a-glance"
    }
  },
  {
    "id": 125,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.6",
    "question": "Your extraction system must check every incoming legal contract for the same fixed set of concerns: indemnification clauses, termination terms and liability caps. What gets checked never varies between contracts, although the contracts themselves differ a lot in layout and length, from 4 to 120 pages. You are choosing between a fixed prompt chain and dynamic adaptive decomposition. Which fits better, and why?",
    "options": [
      "Prompt chaining, but only for contracts under a certain page count. Longer contracts need dynamic decomposition.",
      "Neither approach. A single-pass review is enough when the criteria are fixed and known.",
      "Prompt chaining, because the checks are fixed and the same for every contract.",
      "Dynamic decomposition, because legal contracts differ a lot in structure and length."
    ],
    "optionNotes": [
      "Length doesn't change what's checked. The set of checks is what decides the pattern.",
      "One pass over three distinct concerns on long contracts invites missed items.",
      "Correct. Predictable, repeated steps are what prompt chaining is for.",
      "Layout varies, but the checks don't. Adaptive decomposition is for unknown subtasks."
    ],
    "correct": 2,
    "answer": "Prompt chaining fits because the review criteria are fixed, predictable and identical for every contract. Varied layouts don't change which checks run. Dynamic adaptive decomposition is for open-ended tasks where the right subtasks can't be known in advance, which isn't the case here. A single pass risks missing one of the three concerns on long documents.",
    "doc": {
      "label": "Prompting best practices: Chain complex prompts",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#chain-complex-prompts"
    }
  },
  {
    "id": 126,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.6",
    "question": "Your company's analytics agent is asked: \"Find out why our checkout conversion rate dropped 18% last week.\" The cause could be anything: a bug on the pricing page, a change to a marketing campaign, a payment processor outage, or a new browser release. Nobody knows at the start which area matters. A teammate proposes a fixed checklist that tests every possible cause in a set order. Which decomposition approach fits, and why?",
    "options": [
      "Neither approach. A task this open-ended should go to a human analyst instead of an agent.",
      "Prompt chaining with a complete fixed checklist covering every possible cause, run in order.",
      "Dynamic adaptive decomposition, because the right subtasks can't be known before the investigation starts.",
      "Dynamic decomposition, but only after a fixed prompt chain has first ruled out the common causes."
    ],
    "optionNotes": [
      "Open-ended investigation is exactly what an adaptive agent can do well.",
      "No fixed list can cover every cause, and it wastes effort once the cause is found.",
      "Correct. Each finding decides what to look at next.",
      "A fixed first pass still spends time on checks the evidence may already rule out."
    ],
    "correct": 2,
    "answer": "Dynamic adaptive decomposition fits because the subtasks depend on what the investigation finds. If the first look shows payment errors spiking, the next step is the processor, not the pricing page. A fixed chain needs the right sequence of checks in advance, which isn't possible for an open-ended diagnosis like this.",
    "doc": {
      "label": "Prompting best practices: Research and information gathering",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#research-and-information-gathering"
    }
  },
  {
    "id": 127,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.6",
    "question": "A platform team defends its fixed 12-step investigation checklist because it is predictable and easy to test. They point out that an adaptive agent that creates its own subtasks is harder to review. Last quarter, though, the checklist missed a DNS issue it had no step for, and on another incident it ran nine unneeded steps after step three found the cause. What is the best argument for adaptive plans on open-ended tasks?",
    "options": [
      "Adaptive plans remove the need for any decomposition at all, which keeps the agent's work simple.",
      "Fixed checklists miss cases nobody planned for, or keep working after the cause is found.",
      "Adaptive plans are always faster than fixed checklists, whatever kind of task the agent is given.",
      "Adaptive plans mainly earn their place because they always use fewer tool calls than fixed checklists."
    ],
    "optionNotes": [
      "Adaptive plans still decompose the work. They just do it as findings come in.",
      "Correct. Both failures from last quarter come from fixing the steps before the evidence exists.",
      "Not always. On predictable work, a fixed chain is often just as fast or faster.",
      "Sometimes they use more. The point is relevance, not a guaranteed lower count."
    ],
    "correct": 1,
    "answer": "For open-ended tasks, the right subtasks can't be fully known in advance. A rigid checklist either misses situations it wasn't designed for, like the DNS issue, or keeps working through irrelevant steps after the cause is found. An adaptive plan stays relevant to what is actually discovered. It still decomposes the work, and it isn't automatically faster or cheaper.",
    "doc": {
      "label": "Agent SDK loop: The loop at a glance",
      "url": "https://code.claude.com/docs/en/agent-sdk/agent-loop#the-loop-at-a-glance"
    }
  },
  {
    "id": 131,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.7",
    "question": "Yesterday you used a named session to analyze a feature branch, and Claude built a good picture of the payment module. Overnight, a teammate merged changes into two of the files Claude had analyzed, and you resume without mentioning it. Claude keeps reasoning about those two files as they were yesterday, and its suggested edits don't apply cleanly. What is the right practice when resuming?",
    "options": [
      "Tell the resumed session exactly which files changed, so Claude re-reads and re-analyzes just those files.",
      "Avoid resuming sessions on shared branches entirely, since teammates' merges will always leave the session out of date.",
      "Use fork_session instead of resuming, since a fork detects which files changed and re-reads them automatically.",
      "Ask Claude to re-read the whole repository before continuing, so every file it reasons about reflects the merge."
    ],
    "optionNotes": [
      "Correct. Naming the changed files gives Claude the signal it lacks and keeps the rest of its work.",
      "That gives up a useful technique to avoid a problem one sentence can fix.",
      "Forking doesn't detect file changes. It branches the conversation.",
      "That repeats a lot of work when only two files changed."
    ],
    "correct": 0,
    "answer": "When you resume, tell the session which files changed since last time so Claude re-analyzes just those, instead of trusting its stale picture. A resumed session can't know that files changed under it. Avoiding resumption throws away good context, forking doesn't detect changes, and re-reading the whole repository wastes effort when two files moved.",
    "doc": {
      "label": "Manage sessions: What a resumed session restores",
      "url": "https://code.claude.com/docs/en/sessions#what-a-resumed-session-restores"
    }
  },
  {
    "id": 132,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 2,
    "task": "1.7",
    "question": "Your team uses Claude Code on a long-running feature that spans several weeks. At the start of each work session, developers must decide whether to resume yesterday's Claude Code session or start a new one with a short summary injected. Some days nothing has changed overnight. Other days, half the files Claude read were rewritten in a big merge. What should drive the choice?",
    "options": [
      "Always start fresh, since an injected summary is strictly more reliable than any resumed context.",
      "Whether the earlier context is still mostly valid, or has gone stale since the last session.",
      "Whichever of the two approaches uses fewer tokens for that particular session.",
      "Always resume if the session is less than 24 hours old, and always start fresh if it is older."
    ],
    "optionNotes": [
      "That throws away valid context on the days when nothing changed.",
      "Correct. Resume when it's still true; start fresh with a summary when the tool results are stale.",
      "Token cost doesn't tell you whether the context is still accurate.",
      "Age is a proxy. A big merge can make a one-hour-old session stale."
    ],
    "correct": 1,
    "answer": "Resume when the earlier context, including tool results and file contents, is still mostly valid. Start fresh with an injected structured summary when those tool results have gone stale, for example after a big merge rewrote the files. Always starting fresh wastes valid context, and token counts or a fixed age rule don't measure staleness.",
    "doc": {
      "label": "Manage sessions: What a resumed session restores",
      "url": "https://code.claude.com/docs/en/sessions#what-a-resumed-session-restores"
    }
  },
  {
    "id": 133,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.7",
    "question": "Engineers on your team have been treating --resume <session-name> and fork_session as if they were the same. One engineer resumed the same investigation in two terminals to try two different fixes, and the context of each fix leaked into the other, so both fixes ended up mixing ideas. You're writing a short team guide on when to use each. How should the two actually differ in use?",
    "options": [
      "fork_session is a faster version of --resume with less overhead, so prefer it whenever you pick up an existing session.",
      "--resume continues one named thread of work, while fork_session branches from a shared starting point to try different directions.",
      "--resume needs a session name, while fork_session needs an AgentDefinition, so forking only works for Agent SDK subagents.",
      "--resume is for your own sessions, while fork_session shares one session with teammates so several people can work in it."
    ],
    "optionNotes": [
      "Forking isn't a faster resume. It creates a separate branch of the conversation.",
      "Correct. One continues a single line of work, the other creates independent branches.",
      "Forking has nothing to do with AgentDefinition, and it isn't limited to subagents.",
      "A fork is a new independent session, not a shared one."
    ],
    "correct": 1,
    "answer": "--resume continues a specific named conversation as one ongoing thread. fork_session creates a new, independent branch from a shared starting point, so different approaches can be explored without affecting each other. Resuming one session in two terminals is how the two fixes' context got mixed. Forking isn't a faster resume, isn't tied to AgentDefinition, and doesn't share a session between people.",
    "doc": {
      "label": "Manage sessions: Branch a session",
      "url": "https://code.claude.com/docs/en/sessions#branch-a-session"
    }
  },
  {
    "id": 134,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.7",
    "question": "You need to try three different approaches to a complex data-migration script. All three build on the same analysis of the codebase, which took a two-hour session to complete: schema relationships, data volumes and the edge cases found in old records. Running that analysis three times, once per approach, would waste most of a day. How does fork_session help here specifically?",
    "options": [
      "It lowers the token cost of each request in the forked sessions, which makes three separate analyses affordable.",
      "It runs the three approaches in parallel by itself and merges their results back into the original session at the end.",
      "It's required before --resume can be used on a session more than once, which is what lets the analysis be reused.",
      "Each approach branches from the same finished analysis, so the expensive investigation isn't repeated for every one of them."
    ],
    "optionNotes": [
      "Forking doesn't change per-request pricing. It avoids repeating the analysis.",
      "Forks don't merge back. Each branch stays independent.",
      "Forking isn't a prerequisite for resuming. They do different jobs.",
      "Correct. All three start from the shared baseline and stay separate after that."
    ],
    "correct": 3,
    "answer": "fork_session lets each approach branch from the one completed analysis, so the two-hour baseline is reused instead of redone, while each approach's later work stays isolated from the others. It doesn't change pricing, doesn't run or merge branches for you, and isn't a requirement for resuming.",
    "doc": {
      "label": "Agent SDK sessions: Fork to explore alternatives",
      "url": "https://code.claude.com/docs/en/agent-sdk/sessions#fork-to-explore-alternatives"
    }
  },
  {
    "id": 135,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.7",
    "question": "Engineers on your developer-productivity team want to avoid stale context, so they start a completely new session with no prior context every time they come back to a task, even after a lunch break. One engineer notices they spend the first 20 minutes of each session watching the agent re-read the same files and rediscover the same architecture. What is the cost of always doing this instead of using --resume when it fits?",
    "options": [
      "It throws away codebase understanding and progress that are still valid, so the agent repeats expensive discovery each time.",
      "It turns off automatic loading of the project's CLAUDE.md and rules, so they have to be added again at the start of each task.",
      "It blocks fork_session for later subtasks, because branching a session is only supported inside resumed threads.",
      "It removes the git branch state and local file edits from the earlier session, resetting the workspace to how it started."
    ],
    "optionNotes": [
      "Correct. Resuming keeps context that's still true and saves that rediscovery.",
      "New sessions still load CLAUDE.md automatically.",
      "A new session can be forked later just like any other.",
      "Starting a new session doesn't touch files or git state on disk."
    ],
    "correct": 0,
    "answer": "Always starting fresh when the earlier context is still valid throws away useful codebase understanding and forces the agent to explore the same files again. Use --resume when the context still holds, or a short summary when part of it is stale. New sessions still load CLAUDE.md, can still be forked, and never undo file edits or git state.",
    "doc": {
      "label": "Common workflows: Resume previous conversations",
      "url": "https://code.claude.com/docs/en/common-workflows#resume-previous-conversations"
    }
  },
  {
    "id": 136,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.1",
    "question": "Your support agent has two tools: check_status, described as \"Gets status\", and get_details, described as \"Gets details\". Both take an order_id. Production logs show the agent calling the wrong one for about a third of requests, switching between them even for nearly identical customer phrasing. The team's first guess is that sampling randomness is to blame. What is the most likely explanation?",
    "options": [
      "Tool descriptions are how Claude chooses tools, and these are too thin to tell the two apart.",
      "The agent's temperature is too high for tool selection, so it samples differently between two plausible tools.",
      "The two tools should be merged into one tool right away, since their names suggest they do the same thing.",
      "The system prompt lacks a routing table that maps customer phrasings to check_status or get_details."
    ],
    "optionNotes": [
      "Correct. With two-word descriptions, there's no basis for a consistent choice.",
      "Randomness shows up when the choice is unclear. Fix the descriptions that make it unclear.",
      "They may do different things. Merging hides the difference instead of explaining it.",
      "A phrase table is brittle. The tool descriptions are where the difference should be explained."
    ],
    "correct": 0,
    "answer": "Tool descriptions are the main way Claude decides which tool to use. \"Gets status\" and \"Gets details\" say almost nothing about what each returns or when to use it, so the choice is close to arbitrary. Write descriptions that explain each tool's purpose, inputs, outputs and when to use it instead of the other. Temperature, merging or a phrase table don't fix the missing information.",
    "doc": {
      "label": "Define tools: Best practices for tool definitions",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#best-practices-for-tool-definitions"
    }
  },
  {
    "id": 138,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 6,
    "task": "2.1",
    "question": "Your extraction system exposes two tools: summarize_document, described as \"Summarizes a document\", and extract_key_points, described as \"Extracts key points from a document\". Downstream teams need different outputs: legal wants a short prose summary, while the finance dashboard needs a bulleted list of figures. The agent picks between the two tools almost at random for requests that could fit either. What change most directly fixes this?",
    "options": [
      "Remove one of the two tools, so that only a single general document-condensing tool is left for the agent.",
      "Tell the agent in the system prompt to call both tools on every request and merge their outputs later.",
      "Convert every incoming document to one plain-text format first, so formatting differences stop affecting tool choice.",
      "Expand both descriptions with what each returns, example requests, and clear rules on when to use each one."
    ],
    "optionNotes": [
      "Both outputs are needed by different teams. Removing one loses a capability.",
      "That doubles the calls and still doesn't decide which output each team gets.",
      "Document formatting isn't what drives the choice. The descriptions are.",
      "Correct. Descriptions are how Claude chooses, so they need to tell the two tools apart."
    ],
    "correct": 3,
    "answer": "Tool descriptions are the main way Claude selects tools, and two vague, overlapping descriptions make the choice erratic. Expanding each with its output format, example requests and clear boundaries fixes the cause directly. Removing a tool loses needed output, calling both wastes work, and normalizing documents doesn't touch the descriptions.",
    "doc": {
      "label": "Troubleshooting tool use: Claude calls the wrong tool",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/troubleshooting-tool-use#claude-calls-the-wrong-tool"
    }
  },
  {
    "id": 142,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 6,
    "task": "2.1",
    "question": "Your extraction system has one analyze_document tool that does three jobs: pulling data points, writing summaries, and checking claims against a source. A mode parameter chooses the job, and the agent often sets it wrong, for example summarizing a contract when the coordinator asked whether a clause supports a claim. Mode errors appear in about one call in seven. What is the recommended fix?",
    "options": [
      "Split the generic tool into several purpose-specific tools, each one with its own clearly defined inputs and its own outputs.",
      "Reduce the mode parameter to two values by folding summarization into extraction, so there are fewer modes to mix up.",
      "Document the mode parameter's valid values and when to use each one in the tool's description, keeping the single tool.",
      "Make the most common mode the default, so the agent only has to set the parameter for the rarer cases."
    ],
    "optionNotes": [
      "Correct. Separate tools with clear contracts make the right choice obvious.",
      "Fewer modes still hide the job inside one parameter, and two jobs get blurred together.",
      "Better documentation helps a little, but one tool still hides three different contracts.",
      "That makes the rare jobs even easier to get wrong silently."
    ],
    "correct": 0,
    "answer": "Split the generic tool into purpose-specific tools with clear input and output contracts, for example extract_data_points, summarize_content and verify_claim_against_source. Each has one obvious role, so Claude chooses by tool rather than by a mode value. Fewer modes, better mode documentation or a default all keep three jobs behind one door.",
    "doc": {
      "label": "Define tools: Best practices for tool definitions",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#best-practices-for-tool-definitions",
      "note": "The docs now suggest grouping related actions in one tool with an action parameter. The exam guide expects purpose-specific tools."
    }
  },
  {
    "id": 144,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 6,
    "task": "2.2",
    "question": "When your MCP extraction tool fails to parse a scanned document, it returns the failure exactly the way it returns a success: a normal result whose text says something like \"Could not read page 3, image too blurry.\" The agent sometimes treats that sentence as extracted content, and one record ended up with \"image too blurry\" in its vendor name field. Which MCP mechanism should the tool use instead?",
    "options": [
      "A standard text prefix, such as \"ParseError:\", at the start of the returned content block.",
      "The MCP isError flag on the tool result, which marks the response as a failure.",
      "An HTTP 500 status code returned to the MCP client, instead of a tool result.",
      "An unhandled exception in the server, which stops the tool call and the agent loop."
    ],
    "optionNotes": [
      "A prefix is still text the model has to interpret, and it can be misread as content.",
      "Correct. isError makes the failure a structured fact, not something to infer.",
      "Transport errors break the call instead of letting the agent recover.",
      "Crashing removes the agent's chance to handle the failure."
    ],
    "correct": 1,
    "answer": "MCP tools should signal execution failures with the protocol's isError flag on the tool result, so the agent doesn't have to guess from the text. A text prefix can still be read as document content, and HTTP errors or unhandled exceptions break the loop instead of letting the agent recover.",
    "doc": {
      "label": "Agent SDK custom tools: Handle errors",
      "url": "https://code.claude.com/docs/en/agent-sdk/custom-tools#handle-errors"
    }
  },
  {
    "id": 147,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.2",
    "question": "Your developer-productivity agent retries every failed tool call exactly three times before giving up. That includes calls to your issue-tracker MCP server that failed because the requested ticket doesn't exist and never will, such as a typo in the ticket number. Logs show thousands of these pointless retries a week, each adding a few seconds. What should the tool's error response include to prevent this waste?",
    "options": [
      "A suggested retry limit, telling the agent to try the call at most once more before it stops.",
      "Structured metadata saying what kind of error it was and whether this error can succeed if retried.",
      "A recommended backoff interval in milliseconds, telling the agent how long to wait before trying again.",
      "The name of a fallback tool, telling the agent which other endpoint to try when this one fails."
    ],
    "optionNotes": [
      "Even one more retry is wasted on a ticket that doesn't exist.",
      "Correct. A not-retryable flag lets the agent skip retries that can't work.",
      "Waiting longer doesn't make a missing ticket appear.",
      "Another endpoint won't find a ticket that doesn't exist either."
    ],
    "correct": 1,
    "answer": "Error responses should include structured metadata that separates retryable transient failures from permanent ones, like a ticket ID that doesn't exist. Then the agent stops at once instead of retrying. A lower retry limit still wastes calls, a backoff interval only delays them, and a fallback tool can't find what isn't there.",
    "doc": {
      "label": "Handle tool calls: Handling errors with is\\_error",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-errors-with-is-error"
    }
  },
  {
    "id": 148,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "task": "2.2",
    "question": "A developer at a logistics company is designing the error format for a new MCP tool, book_pickup, used by an internal dispatch agent. The tool can fail because the carrier's API timed out, the address is invalid, the account lacks permission for that region, or the pickup window has passed. The developer wants the agent to make good recovery decisions on its own. What should the structured error response include?",
    "options": [
      "A stack trace from the tool's internal code, so the agent has full diagnostic detail about what went wrong.",
      "A single free-text error message with no other structure, written so that a person can read it easily.",
      "An errorCategory field, an isRetryable boolean, and a description a person can read and act on.",
      "Only an HTTP-style numeric status code, since that's a standard most systems already understand."
    ],
    "optionNotes": [
      "A stack trace doesn't say whether to retry or what to tell the user.",
      "The agent would have to guess the kind of error from prose.",
      "Correct. That gives the agent a category to act on and words it can pass along.",
      "A bare code loses the detail the agent needs, like whether a retry could work."
    ],
    "correct": 2,
    "answer": "Include an errorCategory field, such as transient, validation or permission, an isRetryable boolean, and a human-readable description. The agent then knows whether to retry, fix its input, or report the problem, and has words to explain it. Stack traces, free text alone, or a bare status code don't give it those decisions.",
    "doc": {
      "label": "Handle tool calls: Handling errors with is\\_error",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-errors-with-is-error"
    }
  },
  {
    "id": 150,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.2",
    "question": "Your research system's web-search subagent hits a timeout on one source during a long run. It immediately reports the failure to the coordinator, which stops the whole research run and returns an error to the user. When the team tried the same source a minute later, it worked on the first try. This has now happened four times this week. What is the better pattern?",
    "options": [
      "Have the coordinator check subagent health constantly, so it can spot stalled searches and restart them early.",
      "Let the subagent recover locally first, and pass up only errors it can't resolve, with partial results.",
      "Pass every tool failure straight to the coordinator, so retry rules and recovery decisions stay in one central place.",
      "Hide transient timeouts inside the subagent, and build the results only from the searches that succeeded."
    ],
    "optionNotes": [
      "That adds overhead without fixing who handles a simple transient failure.",
      "Correct. Transient failures are handled where they happen, and the coordinator sees only real problems.",
      "That's today's design. It interrupts the whole run over failures a retry would fix.",
      "Silently dropping a source hides a gap the coordinator should know about."
    ],
    "correct": 1,
    "answer": "A subagent should first try local recovery, such as retrying a transient timeout, and only pass up errors it can't resolve, along with its partial results and what it tried. Constant health checks add overhead, sending every failure up stops the run needlessly, and silently dropping failures hides gaps.",
    "doc": {
      "label": "Build a tool-using agent: Ring 4: Error handling",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/build-a-tool-using-agent#ring-4-error-handling"
    }
  },
  {
    "id": 151,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.2",
    "question": "Your research system's web-search tool returns the same response, an empty list, whether a query truly found no matches or the search backend was unreachable. During last week's outage, several reports told users \"no sources were found\" on topics with plenty of coverage, and one client made a decision based on that. What should the tool's error handling distinguish?",
    "options": [
      "Whether a query returned fewer results than a set minimum, so thin coverage is flagged as a failure.",
      "Access failures, which need a retry decision, from valid empty results, which are successful queries with no matches.",
      "Whether a query took longer than a fixed timeout, so slow responses are flagged separately from fast ones.",
      "Whether a query used syntax the search backend supports, so malformed queries are rejected early."
    ],
    "optionNotes": [
      "A few results can be a valid answer. Thin isn't the same as failed.",
      "Correct. Confusing the two turns an outage into a false \"nothing found\".",
      "Speed doesn't tell you whether the backend actually answered.",
      "Useful in general, but it doesn't separate an outage from a real empty result."
    ],
    "correct": 1,
    "answer": "The tool must tell access failures, like an unreachable backend that may be worth retrying, apart from valid empty results, where the query worked and legitimately found nothing. Treating them the same is how an outage became \"no sources were found\". Result counts, response time and query syntax don't make that distinction.",
    "doc": {
      "label": "Agent SDK custom tools: Handle errors",
      "url": "https://code.claude.com/docs/en/agent-sdk/custom-tools#handle-errors"
    }
  },
  {
    "id": 152,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.3",
    "question": "Your developer-productivity agent was given 18 tools from several MCP servers \"just in case they're useful\", though any given task needs three or four. Since the expansion, it picks the wrong tool noticeably more often than the earlier version with seven tools. For example, it called a deployment tool during a code review. The descriptions are all reasonable. What principle explains this?",
    "options": [
      "The tools need consistent name prefixes for each MCP server, so the model can group related tools together.",
      "Each tool needs a longer, more detailed description to make up for the larger number of tools.",
      "Too many available tools increases the difficulty of each decision and makes tool selection less reliable.",
      "The agent's context window is too small to hold descriptions for 18 tools at the same time."
    ],
    "optionNotes": [
      "Prefixes help organization but don't reduce the number of choices.",
      "Better descriptions help, but the root cause is how many options there are.",
      "Correct. More irrelevant options mean more ways to choose wrong.",
      "18 descriptions fit easily. Capacity isn't the issue."
    ],
    "correct": 2,
    "answer": "Giving an agent too many tools makes tool selection less reliable, because each decision has more options and most of them are irrelevant to the task at hand. Give each agent the few tools its role needs. Prefixes or longer descriptions can't remove the extra choices, and context size isn't the problem.",
    "doc": {
      "label": "Agent SDK tool search",
      "url": "https://code.claude.com/docs/en/agent-sdk/tool-search"
    }
  },
  {
    "id": 153,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.3",
    "question": "Your research system's synthesis subagent is meant to combine and write up what the other subagents found. It was also given a web-search tool \"in case it needs it.\" Now it sometimes runs its own searches in the middle of writing, and its results conflict with what the dedicated search subagent found, so reports contain two different figures for the same fact. What is the issue?",
    "options": [
      "The web-search tool's description needs to say that it's meant only for the search subagent.",
      "The synthesis subagent's model should be upgraded to handle the additional search responsibility.",
      "Agents given tools outside their specialty tend to misuse them.",
      "Web search results should be cached, so the synthesis subagent doesn't repeat searches the search subagent ran."
    ],
    "optionNotes": [
      "Descriptions don't stop an agent from using a tool it has. Remove the tool.",
      "The issue isn't capability. It's giving the role a tool outside its job.",
      "Correct. A synthesis agent with search access starts doing search work.",
      "Caching doesn't stop off-role searches that produce conflicting facts."
    ],
    "correct": 2,
    "answer": "Agents given tools outside their specialty tend to misuse them. With web search available, the synthesis agent drifts into searching, which undermines the separation of roles the design depends on. Remove the tool, or give synthesis only a narrow verification tool if quick checks are needed. A description note, a bigger model or a cache don't fix the role overlap.",
    "doc": {
      "label": "Agent SDK subagents: Benefits of using subagents",
      "url": "https://code.claude.com/docs/en/agent-sdk/subagents#benefits-of-using-subagents"
    }
  },
  {
    "id": 154,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "task": "2.3",
    "question": "A team is designing tool access for a five-agent data pipeline: ingestion, cleaning, analysis, charting and reporting. Some engineers want to give every agent every tool, for flexibility. Others want each agent's tools limited to its role. The reporting agent does sometimes need to look up a single figure quickly. Which approach does best practice favor, and why?",
    "options": [
      "Broad access at first, narrowed later only if a specific problem shows up in production.",
      "Scoped access, but only for agents built on smaller models, which are more easily confused.",
      "Broad access for every agent, since flexibility is worth more than the cost to selection reliability.",
      "Scoped access per role, with a few limited cross-role tools for specific, frequent needs."
    ],
    "optionNotes": [
      "That waits for misuse to happen before preventing it.",
      "Larger models also choose less reliably with too many tools.",
      "Extra tools cause misuse and wrong choices, which outweigh the flexibility.",
      "Correct. Role-scoped tools, plus a narrow lookup for the reporting agent's quick checks."
    ],
    "correct": 3,
    "answer": "Best practice is scoped tool access: each agent gets only the tools its role needs, with limited cross-role tools for specific frequent needs, like a narrow figure lookup for the reporting agent. Broad access raises the risk of misuse and selection errors, whatever the model size, and waiting for production problems lets them happen first.",
    "doc": {
      "label": "Agent SDK subagents: Benefits of using subagents",
      "url": "https://code.claude.com/docs/en/agent-sdk/subagents#benefits-of-using-subagents"
    }
  },
  {
    "id": 156,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.3",
    "question": "Your research system's document-analysis subagent was given several tools meant for the web-search subagent, such as search_web and fetch_url, added \"in case the roles overlap\". Traces now show it fetching new web pages in the middle of analyzing uploaded reports, which slows runs and pulls unvetted sources into the analysis. How should this be corrected?",
    "options": [
      "Limit each subagent's tools to only what its own role needs.",
      "Merge the document-analysis and web-search subagents into one combined agent with all the tools.",
      "Leave the overlapping tools in place, but document which agent should prefer which tool.",
      "Add a check in the coordinator that rejects any tool call made by the wrong subagent after it happens."
    ],
    "optionNotes": [
      "Correct. Remove the web tools from document analysis.",
      "That gives up the role separation the system depends on.",
      "Tools that remain available still get used off-role.",
      "That catches misuse after the fact instead of preventing it."
    ],
    "correct": 0,
    "answer": "Each subagent should have only the tools its role requires. Giving document analysis web tools \"just in case\" invites off-role calls and blurs the specialization. Merging the agents loses role isolation, documented preferences still leave the tools available, and an after-the-fact veto adds overhead without preventing the calls.",
    "doc": {
      "label": "Agent SDK subagents: Tool restrictions",
      "url": "https://code.claude.com/docs/en/agent-sdk/subagents#tool-restrictions"
    }
  },
  {
    "id": 167,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.4",
    "question": "Your team connected an MCP server that offers code search well beyond the built-in Grep tool: it understands symbols and can return call graphs. Traces show the agent still uses Grep for every search and has never called the MCP tool, even for questions like \"what calls this function?\" The MCP tool's description reads \"Searches code.\" What is the likely fix?",
    "options": [
      "Expand the MCP tool's description to explain what it can do and what it returns, in detail.",
      "Turn off the built-in Grep tool for the agent, so the only way left to search code is through the MCP server.",
      "Make the MCP server respond faster, since the model learns during a session to prefer tools that answer quickly.",
      "Add a system prompt line naming the MCP tool as the preferred way to search, without changing its description."
    ],
    "optionNotes": [
      "Correct. A vague description loses to a familiar built-in tool, however capable the MCP tool is.",
      "Grep is still the right tool for plain text searches. The MCP tool just needs a real description.",
      "The model chooses from descriptions, not from response times.",
      "That forces a preference without explaining when the MCP tool is actually better."
    ],
    "correct": 0,
    "answer": "Expand the MCP tool's description to explain its capabilities and outputs, for example symbol-aware search and call graphs. A vague MCP tool loses to a familiar built-in like Grep if its description doesn't make its advantage clear. Disabling Grep removes a useful tool, speed doesn't drive selection, and a blanket prompt preference doesn't explain when each tool fits.",
    "doc": {
      "label": "Define tools: Best practices for tool definitions",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#best-practices-for-tool-definitions"
    }
  },
  {
    "id": 168,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.4",
    "question": "Your developer-productivity agent needs a Jira integration so it can read and update issues. The team is debating whether to build a custom MCP server from scratch, which would take about three weeks, or adopt a well-maintained community MCP server for Jira that already covers issues, comments and transitions. Nothing about the team's Jira usage is unusual. What is the recommended default for a standard integration like this?",
    "options": [
      "Adopt the existing community server, and save custom builds for workflows that are truly specific to the team.",
      "Adopt the community server only as a short-term prototype, while building a custom Jira server in parallel.",
      "Build a minimal custom server around Jira's REST API, so only the endpoints your team actually uses exist.",
      "Build a custom server from scratch, so the team controls authentication, rate limits and error formats end to end."
    ],
    "optionNotes": [
      "Correct. Standard integrations are already well served. Custom work goes where nothing exists.",
      "That spends the three weeks anyway, for no clear benefit.",
      "That rebuilds maintained work to save a few unused endpoints.",
      "Control over standard plumbing rarely justifies maintaining your own server."
    ],
    "correct": 0,
    "answer": "For standard integrations like Jira, adopt an existing, well-maintained community MCP server and reserve custom builds for workflows specific to your team. Treating the community server as temporary, rebuilding a minimal version, or writing your own for control all duplicate maintained work.",
    "doc": {
      "label": "Claude Code MCP: Find and build MCP servers",
      "url": "https://code.claude.com/docs/en/mcp#find-and-build-mcp-servers"
    }
  },
  {
    "id": 169,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.4",
    "question": "Your developer agent uses an internal documentation MCP server that exposes 40 tools, one per document category, such as get_billing_docs and get_auth_docs. Traces show the agent guessing which category covers a topic, often calling two or three tools before it finds the right document, and sometimes giving up. Where a topic sits in the docs isn't obvious from its name. What design would reduce this friction?",
    "options": [
      "Reduce the number of document categories, so there are fewer tools for the agent to guess between.",
      "Expose the documentation hierarchy as an MCP resource the agent can read directly.",
      "Add a list_categories tool that must be called before any other documentation tool.",
      "Combine all the category tools into one tool with a category parameter the agent must fill in."
    ],
    "optionNotes": [
      "That loses documentation structure, and the agent still has to guess.",
      "Correct. A visible catalog lets the agent find the right place without guessing.",
      "That adds a round trip to every lookup and still doesn't show where topics live.",
      "The agent still has to guess the category, now as a parameter."
    ],
    "correct": 1,
    "answer": "Exposing the documentation hierarchy as an MCP resource gives the agent a catalog it can read, so it finds the right document directly instead of trying tools one by one. Fewer categories lose structure, a mandatory listing tool adds round trips, and one tool with a category parameter just moves the guess.",
    "doc": {
      "label": "Claude Code MCP: Use MCP resources",
      "url": "https://code.claude.com/docs/en/mcp#use-mcp-resources"
    }
  },
  {
    "id": 173,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 2,
    "task": "2.5",
    "question": "Your team uses Claude Code for refactoring. One task needs a single line changed in a 3,000-line configuration file, a timeout value from 30 to 60, while every other line stays exactly as it is, including comments and unusual spacing. The last time someone rewrote this file with a tool, it silently changed line endings and broke a deploy. Which built-in tool fits this targeted change best?",
    "options": [
      "Bash, running a shell text-replacement command such as sed directly on the file.",
      "Edit, which changes only the text it matches, using a unique snippet.",
      "Grep, searching for the exact configuration line inside the file.",
      "Read followed by Write, rewriting the whole file so the unchanged lines stay identical."
    ],
    "optionNotes": [
      "Shell replacements are easy to get wrong and bypass the built-in edit checks.",
      "Correct. Edit is built for targeted changes and leaves the rest untouched.",
      "Grep finds the line but can't change it.",
      "Rewriting 3,000 lines to change one is the risky approach that broke the last deploy."
    ],
    "correct": 1,
    "answer": "Edit is built for targeted changes: it matches a unique snippet and replaces only that, leaving the rest of the file alone. Shell replacements are easy to get wrong, Grep only searches, and Read plus Write rewrites the whole file, which is unnecessary and risky for a one-line change.",
    "doc": {
      "label": "Tools reference: Edit tool behavior",
      "url": "https://code.claude.com/docs/en/tools-reference#edit-tool-behavior"
    }
  },
  {
    "id": 175,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 2,
    "task": "2.5",
    "question": "A bug report pastes an error message exactly as users see it: \"Unable to reconcile ledger entry: missing posting date.\" You ask Claude Code to find where that message comes from in a large accounting codebase. The code is split across many domain modules, and error messages aren't kept in one central file. Which built-in tool is the right starting point?",
    "options": [
      "Read, opening files whose names suggest error handling, such as errors.ts and handlers.ts.",
      "Glob, using the error message text as a pattern for file names.",
      "Read, opening files one at a time starting from the project root.",
      "Grep, searching file contents across the codebase for the exact error text."
    ],
    "optionNotes": [
      "The message may live in a domain module, not a file named for errors.",
      "Glob matches file paths, not the text inside files.",
      "That's slow and fills the context with irrelevant files.",
      "Correct. Grep finds exact strings inside files, wherever they are."
    ],
    "correct": 3,
    "answer": "Grep searches file contents for exact strings or patterns, so it finds where the error message is defined wherever it lives. Guessing from file names can miss messages in domain modules, Glob matches paths rather than contents, and reading files one by one wastes time and context.",
    "doc": {
      "label": "Tools reference: Grep tool behavior",
      "url": "https://code.claude.com/docs/en/tools-reference#grep-tool-behavior",
      "note": "On macOS, Linux and WSL, Claude Code now leaves Glob and Grep out by default and searches with find and grep through Bash."
    }
  },
  {
    "id": 176,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.5",
    "question": "Your developer-productivity agent needs to find every configuration file in a large monorepo. The files are named inconsistently, such as app.config.json, payments-prod.config.json and legacy_v2.config.json, but all of them end in .config.json, wherever they sit in the folder tree. Their contents vary a lot, and many don't contain the word \"config\" at all. Which tool fits?",
    "options": [
      "Bash, checking a list of expected configuration paths that the team maintains to see which of them exist.",
      "Grep, searching every file's contents for the word \"config\", since configuration files describe themselves that way.",
      "Read, scanning the whole project and picking out the matching files by hand.",
      "Glob, because this is a file-name pattern match, not a search of file contents."
    ],
    "optionNotes": [
      "A maintained list goes stale and misses files nobody added to it.",
      "Many of these files don't contain that word, and many other files do.",
      "That's slow and floods the context.",
      "Correct. **/*.config.json finds them all by name."
    ],
    "correct": 3,
    "answer": "Glob fits because the task is matching file names by pattern, such as **/*.config.json, not searching contents. Grep would search for text that many of these files don't contain, a maintained list goes stale, and reading the whole project wastes context.",
    "doc": {
      "label": "Tools reference: Glob tool behavior",
      "url": "https://code.claude.com/docs/en/tools-reference#glob-tool-behavior",
      "note": "On macOS, Linux and WSL, Claude Code now leaves Glob and Grep out by default and searches with find and grep through Bash."
    }
  },
  {
    "id": 179,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.5",
    "question": "Your developer-productivity agent is asked to find every place the legacy function formatCurrency is used before it's replaced. It discovers that the function is re-exported under different names in several wrapper modules, such as fmtMoney in utils/index.ts and toCurrencyString in legacy/compat.ts. Many callers use only those aliases. What approach finds all of the real usages?",
    "options": [
      "Rename all the wrapper exports to match the original name before searching, so one search finds everything.",
      "Find every name the function is re-exported under first, then search for each name across the codebase.",
      "Use Glob to find all the wrapper module files, and read each of them in full.",
      "Search only for the original name, formatCurrency, since re-exports always resolve to it in the end."
    ],
    "optionNotes": [
      "Changing code to make a search easier risks breaking callers.",
      "Correct. Each alias needs its own search, or its callers are missed.",
      "That finds the wrappers, not the code that calls them.",
      "Callers that use an alias never mention the original name."
    ],
    "correct": 1,
    "answer": "First identify every name the function is exported under across the wrapper modules, then search for each of those names across the codebase. A search for the original name alone misses calls that go through an alias. Renaming exports changes code just to search it, and reading the wrapper files doesn't find their callers.",
    "doc": {
      "label": "Tools reference: Grep tool behavior",
      "url": "https://code.claude.com/docs/en/tools-reference#grep-tool-behavior"
    }
  },
  {
    "id": 180,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.5",
    "question": "Before starting a large refactor, your developer-productivity agent needs to run the project's existing test suite and confirm that every test passes, so any later failure can be traced to its own changes. The suite has about 1,200 tests across many folders. A teammate suggests using Glob to find the test files first. Which built-in tool is right for this step?",
    "options": [
      "Glob, matching test files by their *.test.* pattern so the agent knows exactly which tests make up the suite.",
      "Read, opening the test suite's configuration file to check how it is set up.",
      "Bash, because running a test suite is a task of executing a command, not searching.",
      "Grep, searching the output files left by the last CI run for the word \"pass\" next to each test name."
    ],
    "optionNotes": [
      "Finding test files doesn't run them or show whether they pass.",
      "Reading configuration doesn't tell you whether the tests pass.",
      "Correct. Only running the suite shows whether it passes now.",
      "Old output shows past results, not the current state of the code."
    ],
    "correct": 2,
    "answer": "Use Bash, because running the test suite is an execution task. Grep and Glob locate text or files, and Read shows file contents, but none of them runs a command and reports its current result. Old CI output may not match the code as it is now.",
    "doc": {
      "label": "Tools reference",
      "url": "https://code.claude.com/docs/en/tools-reference"
    }
  },
  {
    "id": 186,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "Your Claude Code sessions behave differently depending on where you start them. Started from the repository root, Claude follows the team's API style. Started from packages/payments/, it uses a different error-handling style and ignores one root rule. You suspect different memory files load in each place, but you aren't sure which files are in effect. What should you do to check?",
    "options": [
      "Restart Claude Code from each directory in turn, and compare how it behaves on the same prompt.",
      "Search the filesystem for every CLAUDE.md in the project and its parent folders, and read them all.",
      "Use the /memory command to see exactly which memory files are currently loaded.",
      "Ask Claude directly which instructions it is following, and trust its answer."
    ],
    "optionNotes": [
      "That shows the symptom again but not which files cause it.",
      "That shows which files exist, not which ones loaded in a given session.",
      "Correct. /memory shows what's actually in effect in this session.",
      "Self-reports aren't reliable evidence of what loaded."
    ],
    "correct": 2,
    "answer": "Use the /memory command, which shows exactly which memory files are loaded in the current session. That diagnoses inconsistent behavior by showing what's in effect, instead of guessing from the file hierarchy. Repeating the experiment, listing files on disk, or asking Claude don't show what actually loaded.",
    "doc": {
      "label": "Memory and CLAUDE.md: Claude isn't following my CLAUDE.md",
      "url": "https://code.claude.com/docs/en/memory#claude-isn%E2%80%99t-following-my-claude-md",
      "note": "The docs now point to /context all to see which memory files loaded; /memory lists and opens them."
    }
  },
  {
    "id": 188,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "Your team is setting up a project-level CLAUDE.md for a new repository. One engineer wants it at the repository root, where people will see it. Another wants it inside the .claude/ folder, next to settings.json, to keep configuration together. They ask you whether one of those locations will be ignored by Claude Code. What is accurate?",
    "options": [
      "A project-level CLAUDE.md works either at the repository root or inside .claude/ as .claude/CLAUDE.md.",
      "It must be at the root. A file at .claude/CLAUDE.md is ignored by Claude Code.",
      "It must be inside .claude/. A CLAUDE.md at the repository root is ignored.",
      "The location doesn't matter, as long as the file is named CLAUDE.md, at any depth."
    ],
    "optionNotes": [
      "Correct. Both are valid locations for project-level instructions.",
      "The .claude/ location is also supported.",
      "The root location is supported, and it's the most common one.",
      "Location matters. A deeper CLAUDE.md is directory-level, not project-level."
    ],
    "correct": 0,
    "answer": "Project-level CLAUDE.md can sit at the repository root or at .claude/CLAUDE.md. Both are valid and both are shared through version control. A CLAUDE.md in a subdirectory is directory-level and applies to that part of the tree, while user-level instructions live in ~/.claude/CLAUDE.md.",
    "doc": {
      "label": "Memory and CLAUDE.md: Choose where to put CLAUDE.md files",
      "url": "https://code.claude.com/docs/en/memory#choose-where-to-put-claude-md-files"
    }
  },
  {
    "id": 191,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.2",
    "question": "Your team shares a code-review project skill in .claude/skills/code-review. One developer wants a personal version with slightly different preferences, such as stricter naming checks and shorter comments. They don't want to change the version everyone relies on, and they don't want their version to replace or hide the team's skill for anyone else. What is the recommended approach?",
    "options": [
      "Rename the shared project skill so its name reflects the developer's own preferences.",
      "Edit .claude/skills/code-review directly, and rely on git to treat the changes as personal.",
      "Create a personal variant in ~/.claude/skills/ under a different name.",
      "Ask each teammate to opt out of the shared skill in their own settings."
    ],
    "optionNotes": [
      "That changes the team's skill for everyone.",
      "Edits to the shared folder are shared changes.",
      "Correct. A personal skill with its own name leaves the team's skill untouched.",
      "That breaks the shared skill for everyone else."
    ],
    "correct": 2,
    "answer": "Create a personal variant in ~/.claude/skills/ with a different name from the project skill. That avoids changing the team's version and avoids a name clash between the two. Renaming or editing the shared skill changes it for everyone, and asking teammates to opt out undermines the shared workflow.",
    "doc": {
      "label": "Skills: Resolve skills that share a name",
      "url": "https://code.claude.com/docs/en/skills#resolve-skills-that-share-a-name"
    }
  },
  {
    "id": 195,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.2",
    "question": "Your team is debating whether its detailed database-migration procedure should go into CLAUDE.md or become a skill. The procedure is 300 lines long and only matters on the rare days someone runs a migration, about twice a month. One engineer argues that because migration mistakes are costly, the procedure should be in context in every session. Which fits better, and why?",
    "options": [
      "A skill, because it loads only when it's relevant to the task at hand.",
      "A custom slash command, because it's simpler than a skill and only needs to run when someone types it.",
      "CLAUDE.md, because a migration mistake is costly enough that the procedure should be loaded in every session.",
      "Both, with the full procedure in CLAUDE.md and a skill pointing to it, so it's found however a request is worded."
    ],
    "optionNotes": [
      "Correct. It's there when a migration comes up and costs nothing the rest of the time.",
      "A skill can also be invoked directly, and Claude can load it when a migration comes up.",
      "That spends context on 300 lines in sessions that never touch migrations.",
      "That still loads the whole procedure everywhere."
    ],
    "correct": 0,
    "answer": "A skill fits, because it loads on demand when relevant. CLAUDE.md loads into every conversation regardless of relevance, so 300 migration lines would take up context in sessions that have nothing to do with migrations. A skill still gets used whenever a migration task comes up, so nothing is lost.",
    "doc": {
      "label": "Claude Code best practices: Put team procedures in skills",
      "url": "https://code.claude.com/docs/en/best-practices#put-team-procedures-in-skills"
    }
  },
  {
    "id": 198,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.3",
    "question": "Your team moved conventions for several file types, such as tests, SQL migrations and React components, out of one large CLAUDE.md and into path-specific rules under .claude/rules/. Afterwards, context usage in typical sessions dropped noticeably, especially for developers who only work on one part of the codebase. A manager asks why. What explains the drop?",
    "options": [
      "Path-specific rules are automatically compressed into shorter instructions before they enter the context.",
      "Path-specific rules wait until a developer imports them into the session with an @ mention.",
      "Path-specific rules only load into context when Claude reads or works on a matching file.",
      "Path-specific rules move enforcement out of the context and into lint checks on the client side."
    ],
    "optionNotes": [
      "Rules aren't compressed. They load as written.",
      "They load automatically when they match. No manual step is needed.",
      "Correct. Sessions that never touch those files never load the rules.",
      "They're still instructions in context, not lint checks."
    ],
    "correct": 2,
    "answer": "Path-specific rules enter context only when Claude works on a file matching their path patterns, instead of loading at session start like CLAUDE.md. Developers who never touch migrations never load the migration rules. Rules aren't compressed, don't need manual imports, and remain instructions rather than lint checks.",
    "doc": {
      "label": "Memory and CLAUDE.md: Organize rules with .claude/rules/",
      "url": "https://code.claude.com/docs/en/memory#organize-rules-with-claude/rules/"
    }
  },
  {
    "id": 199,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.3",
    "question": "Your team uses Claude Code to generate tests and wants every test file to follow the same conventions: one describe block per component, shared fixtures from test/fixtures, and no snapshot tests. The test files sit next to the code they test, spread across about 60 folders, not in one test folder. Someone proposes a CLAUDE.md in each folder. What is the better fit?",
    "options": [
      "One project-level CLAUDE.md that lists every test file by name, with the conventions underneath.",
      "A path-specific rule with a glob like **/*.test.tsx, wherever the files are.",
      "Directory-level CLAUDE.md files, one added to each of the 60 folders that hold tests.",
      "A custom slash command that developers run by hand before writing any test."
    ],
    "optionNotes": [
      "That loads in every session and breaks every time a test file is added.",
      "Correct. A glob follows the file type, not the folder.",
      "Sixty copies drift apart and miss folders added later.",
      "That makes standard conventions optional and easy to forget."
    ],
    "correct": 1,
    "answer": "Directory-level CLAUDE.md files are tied to directories, but these test files aren't in one directory. A path-specific rule with a glob such as **/*.test.tsx applies consistently by file name, wherever the file lives, and loads only when a test file is worked on. Listing files by name, copying a CLAUDE.md into each folder, or a manual command are all harder to maintain.",
    "doc": {
      "label": "Large codebases: Choose between per-directory CLAUDE.md and path-scoped rules",
      "url": "https://code.claude.com/docs/en/large-codebases#choose-between-per-directory-claude-md-and-path-scoped-rules"
    }
  },
  {
    "id": 205,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "task": "3.4",
    "question": "Your team needs to add caching to a slow product-search API endpoint. There are several genuinely different ways to do it: in-memory caching in each server, a shared caching layer such as Redis, or HTTP response caching at the CDN. Each has different infrastructure costs and invalidation trade-offs, and the platform team has to agree to whatever new infrastructure is chosen. Which Claude Code approach fits?",
    "options": [
      "Direct execution, since caching is a well-known pattern and Claude can choose a sensible strategy as it builds.",
      "Direct execution, building the simplest option first and switching only if it proves too slow under load.",
      "Plan mode, because the task has several valid approaches with real trade-offs to weigh.",
      "Plan mode, but only if the team can't agree among themselves beforehand on which caching approach to use."
    ],
    "optionNotes": [
      "That commits to one approach before the trade-offs are compared.",
      "That risks rework if the first choice doesn't fit the infrastructure.",
      "Correct. Plan mode lets you compare options before any files change.",
      "The trade-offs need exploring either way, especially with infrastructure involved."
    ],
    "correct": 2,
    "answer": "Plan mode suits this task, because it has several valid approaches with different trade-offs. Its exploration and design phase helps surface and compare the options, and share them with the platform team, before committing to file changes. Direct execution commits to one approach by default and risks rework.",
    "doc": {
      "label": "Manage costs: Work efficiently on complex tasks",
      "url": "https://code.claude.com/docs/en/costs#work-efficiently-on-complex-tasks"
    }
  },
  {
    "id": 207,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.4",
    "question": "Your team is using Claude Code for a large refactor with distinct phases: exploration, planning, implementation and verification. During exploration on a similar project last month, thousands of lines of search output filled the main conversation, and by the implementation phase Claude had lost track of the plan. The team wants the main conversation to stay focused on coordination. What pattern addresses this?",
    "options": [
      "Use a separate Claude Code session for each of the four phases, restarting completely between them.",
      "Delegate exploration to the Explore subagent, which returns a short summary.",
      "Use a model with a larger context window, so the exploration output fits without isolating it.",
      "Merge the refactor into a single phase, so exploration and implementation happen together."
    ],
    "optionNotes": [
      "Restarting loses the shared understanding the later phases need.",
      "Correct. The verbose discovery stays out of the main conversation.",
      "A bigger window delays the problem and still buries the plan.",
      "That doesn't reduce the noise. It mixes it into everything."
    ],
    "correct": 1,
    "answer": "Delegate the verbose exploration phase to the Explore subagent. It isolates the discovery output in its own context and returns a concise summary, keeping the main conversation focused on coordination. Separate sessions lose continuity, a larger window postpones the problem, and merging phases mixes the noise into all of the work.",
    "doc": {
      "label": "Subagents: Built-in subagents",
      "url": "https://code.claude.com/docs/en/sub-agents#built-in-subagents"
    }
  },
  {
    "id": 213,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.2",
    "question": "Your CI code review agent needs to tell an acceptable code pattern apart from a genuine issue in cases that are truly ambiguous. For example, catching a broad exception is fine in the team's retry wrappers but not in payment code. These judgment calls depend on team knowledge that isn't written down anywhere. How can a developer best get this judgment across to Claude?",
    "options": [
      "Tell Claude to flag anything even slightly unusual as a possible issue, to be on the safe side.",
      "Give two to four targeted examples that show the reasoning behind each judgment call.",
      "Turn off review for any pattern that has ever been ambiguous before.",
      "Write a complete rulebook that tries to cover every possible ambiguous case explicitly."
    ],
    "optionNotes": [
      "That floods reviews with false positives.",
      "Correct. Examples with reasoning help Claude apply the judgment to new cases.",
      "That drops real issues along with the ambiguous ones.",
      "No rulebook can list every case, and new patterns slip through."
    ],
    "correct": 1,
    "answer": "Give two to four targeted few-shot examples for the ambiguous cases, showing why one judgment was made over a plausible alternative. That helps Claude generalize the team's underlying reasoning to similar new cases. Flagging everything adds noise, disabling review loses coverage, and an exhaustive rulebook can never be complete.",
    "doc": {
      "label": "Prompting best practices: Use examples effectively",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#use-examples-effectively",
      "note": "The docs suggest 3 to 5 examples; the exam guide says 2 to 4."
    }
  },
  {
    "id": 217,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.5",
    "question": "You wrote a test suite of 14 cases first, then asked Claude Code to implement the date-parsing function it covers. After the first implementation, 13 tests pass, but one case still fails: parsing \"2024-02-29T23:59:60Z\", a leap second. A teammate suggests deleting that test since it's an edge case. What is the recommended next step to drive the implementation toward correct?",
    "options": [
      "Remove the failing test, since 13 of 14 passing is good enough for an edge case like this.",
      "Rewrite the whole implementation from scratch, without mentioning the specific failure.",
      "Ask Claude to explain in prose why the test might fail, without giving it the failure output.",
      "Share the specific test failure with Claude to guide the next change."
    ],
    "optionNotes": [
      "That hides a real defect instead of fixing it.",
      "That throws away 13 passing cases and the clue to the bug.",
      "Without the output, Claude can only guess.",
      "Correct. The failure output shows exactly what to fix."
    ],
    "correct": 3,
    "answer": "Test-driven iteration works by feeding concrete failures back to Claude so it can find and fix the exact gap. Deleting the test hides a real defect, rewriting from scratch discards working code and the clue, and asking for speculation without the output invites guesswork.",
    "doc": {
      "label": "Claude Code best practices: Give Claude a check to run",
      "url": "https://code.claude.com/docs/en/best-practices#give-claude-a-check-to-run"
    }
  },
  {
    "id": 219,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.6",
    "question": "Your CI job uses the same Claude Code session to write a new feature's implementation and then, straight away, review that implementation. The review consistently misses subtle problems, such as an unhandled timeout and a race in cache writes, that a separate reviewer later catches. The team has already tried telling the session to be \"extremely critical\" in its review. Why does this keep happening?",
    "options": [
      "The session wasn't told clearly enough to be critical. A firmer review instruction would let it find the same problems.",
      "The session runs out of context by the time it reviews, so it can't see the whole implementation and skims the rest.",
      "The same session keeps the reasoning from writing the code, so it's less likely to question its own decisions.",
      "Reviewing is harder than writing, so the review needs to run on a more capable model than the one that wrote the code."
    ],
    "optionNotes": [
      "The team already tried that. The issue is the shared context.",
      "The misses are subtle reasoning gaps, not parts it couldn't see.",
      "Correct. An independent review instance doesn't carry that reasoning.",
      "Model choice isn't the cause. The shared reasoning context is."
    ],
    "correct": 2,
    "answer": "The same session keeps its reasoning from writing the code, so it's less likely to question its own earlier decisions. An independent review instance, without that carried-over reasoning, catches subtle issues more reliably. Firmer instructions, context size and model choice don't remove that bias.",
    "doc": {
      "label": "Claude Code best practices: What you can stop doing",
      "url": "https://code.claude.com/docs/en/best-practices#what-you-can-stop-doing"
    }
  },
  {
    "id": 220,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.6",
    "question": "Your CI review job runs again every time new commits are pushed to a pull request. On each re-run, it reviews the whole pull request from scratch with no knowledge of earlier runs, so it posts the same findings again and again. One pull request collected 46 comments, most of them duplicates, and developers have started ignoring the bot. What should the CI setup include to prevent this?",
    "options": [
      "Turn off the review entirely after the first run on any pull request.",
      "Limit each review to only the files changed in the most recent commit.",
      "Delete all previous review comments before each new run, so nothing carries forward.",
      "Include the earlier findings in context, and report only new or still-unaddressed issues."
    ],
    "optionNotes": [
      "That misses problems introduced by later commits.",
      "Earlier issues that are still open would never be mentioned again.",
      "That erases discussion and still repeats the same findings.",
      "Correct. Claude can skip what's already been raised and resolved."
    ],
    "correct": 3,
    "answer": "Include the earlier review findings in context when re-running, and tell Claude to report only new or still-unaddressed issues. That avoids repeating the same findings as duplicate comments. Stopping after one run, narrowing to the last commit, or deleting old comments all lose information or still repeat findings.",
    "doc": {
      "label": "Code Review on pull requests: What a later review covers",
      "url": "https://code.claude.com/docs/en/code-review-pull-requests#what-a-later-review-covers"
    }
  },
  {
    "id": 221,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.6",
    "question": "Your CI job asks Claude Code to generate additional tests for an orders module. Reviewers notice that most suggestions are nearly identical to tests already in the suite, like a second \"creates order with valid items\" test, and they spend about half an hour per pull request rejecting duplicates. The job currently gives Claude only the module's source code. What should be added to the context to fix this?",
    "options": [
      "A request that Claude first summarize the existing test suite in prose before it generates any new tests.",
      "The existing test files, so generation can avoid scenarios that are already covered.",
      "A smaller scope, generating tests for one function at a time.",
      "An instruction to only suggest tests for functions with no existing coverage at all."
    ],
    "optionNotes": [
      "Claude can't summarize tests it hasn't been given, and a summary loses the details.",
      "Correct. Claude can only avoid duplicates it can see.",
      "Smaller scope still can't see which tests exist.",
      "That skips partly covered functions that still have gaps."
    ],
    "correct": 1,
    "answer": "Including the existing test files in context lets Claude see which cases are already covered, so it writes genuinely new tests. A prose summary loses details, narrowing the scope doesn't show existing tests, and targeting only uncovered functions misses gaps in partly covered ones.",
    "doc": {
      "label": "Common workflows: Work with tests",
      "url": "https://code.claude.com/docs/en/common-workflows#work-with-tests"
    }
  },
  {
    "id": 222,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.6",
    "question": "Your CI job generates tests with Claude Code, and the tests technically pass but are often low value: checking trivial getters, for example, instead of meaningful edge cases like refunds on partly shipped orders. The team wants better tests without reviewing every suggestion by hand, and they have shared fixtures that Claude never uses. What is the recommended fix?",
    "options": [
      "Set a minimum code-coverage percentage as the main measure of test quality.",
      "Have people write every test case, and use Claude only to fill in the test bodies.",
      "Document the testing standards, what makes a test valuable, and the available fixtures in CLAUDE.md.",
      "Run test generation twice, and keep only the tests that appear in both runs."
    ],
    "optionNotes": [
      "Coverage numbers reward exactly the trivial tests the team wants to avoid.",
      "That gives up most of the automation the team wants.",
      "Correct. CI-run Claude Code reads CLAUDE.md, so it learns what good looks like.",
      "Agreement between runs doesn't make a trivial test valuable."
    ],
    "correct": 2,
    "answer": "Document the testing standards, what counts as a valuable test, and the available fixtures in CLAUDE.md. CI-invoked Claude Code reads it, so it has the context to write meaningful tests instead of trivial ones. Coverage targets encourage trivial tests, writing every case by hand loses the automation, and agreement between runs doesn't measure value.",
    "doc": {
      "label": "GitHub Actions: Define project standards in CLAUDE.md",
      "url": "https://code.claude.com/docs/en/github-actions#define-project-standards-in-claude-md"
    }
  },
  {
    "id": 223,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.6",
    "question": "Your team's CI code-review integration prints Claude's full response as plain text into the CI logs. Someone has to read through the logs to find anything actionable, and findings are often missed. The team wants structured findings, one per issue, with file, line and severity, that a script can post as inline pull request comments. Which combination of CLI flags does this?",
    "options": [
      "No flag change, but a third-party log parser run afterwards over Claude's plain-text CI output.",
      "--output-format json alone, without -p, since -p only decides whether the pipeline hangs.",
      "-p alone, since running non-interactively is enough to guarantee structured output.",
      "Run claude -p together with --output-format json and --json-schema in the job."
    ],
    "optionNotes": [
      "Parsing prose is fragile and breaks when the wording changes.",
      "Without -p the job runs interactively and can hang.",
      "-p prevents hanging but doesn't structure the output.",
      "Correct. Non-interactive, JSON output, validated against your schema."
    ],
    "correct": 3,
    "answer": "-p runs Claude Code non-interactively in the pipeline, and --output-format json with --json-schema produces machine-readable output that matches the structure you define. Together they let the pipeline run unattended and post findings automatically. A log parser over prose is fragile, and either flag alone solves only half the problem.",
    "doc": {
      "label": "Run Claude Code programmatically: Get structured output",
      "url": "https://code.claude.com/docs/en/headless#get-structured-output"
    }
  },
  {
    "id": 225,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.1",
    "question": "Your CI review agent flags so many false positives that developers have started ignoring it. The team adds \"only report high-confidence findings\" and \"be conservative\" to its prompt. After two weeks, the false-positive rate has barely moved, from 41% to 38%, and developers are still ignoring the bot. The team lead asks why the change didn't work. Why does this kind of instruction usually fail?",
    "options": [
      "General instructions like these don't give the model concrete criteria it can apply to each finding.",
      "The instructions need to be repeated several times in the prompt, so they carry more weight.",
      "\"Conservative\" and \"high-confidence\" need to be written as numeric thresholds instead of words.",
      "The model needs a few examples of what \"conservative\" looks like before the instruction can work."
    ],
    "optionNotes": [
      "Correct. Precision comes from specific, categorical criteria.",
      "Repeating a vague instruction doesn't make it specific.",
      "The model's self-rated confidence is poorly calibrated, so thresholds don't help much.",
      "Examples help, but the core gap is criteria for what to report."
    ],
    "correct": 0,
    "answer": "General instructions like \"be conservative\" or \"only report high-confidence findings\" don't give the model criteria to apply, so precision barely changes. Specific, categorical criteria that say exactly which issues to report and which to skip work much better. Repetition, numeric confidence thresholds, or examples of the vague word don't address that.",
    "doc": {
      "label": "Prompting best practices: Be clear and direct",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#be-clear-and-direct"
    }
  },
  {
    "id": 227,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.1",
    "question": "Your CI review agent should flag genuine bugs and security issues, such as unchecked nulls and SQL built from user input. It should skip minor style preferences and local patterns that are team choices rather than problems, like the team's habit of early returns. Right now it reports all of these with equal weight, and developers complain about noise. How should this distinction be built into the prompt?",
    "options": [
      "Write specific criteria that define which kinds of issues to report and which to skip.",
      "Have the agent report everything it notices, and let a person filter the findings for relevance afterwards.",
      "Restrict the agent's tools, so it has no way of flagging style issues at all.",
      "Rely on the model's self-reported confidence score to decide which findings to report."
    ],
    "optionNotes": [
      "Correct. Explicit categories tell the reviewer exactly what counts.",
      "That moves the noise to people instead of removing it.",
      "Tools don't control which findings the model writes.",
      "Self-reported confidence isn't a reliable filter."
    ],
    "correct": 0,
    "answer": "Write specific review criteria that define which issues to report, such as bugs and security problems, and which to skip, such as minor style and local team patterns, instead of relying on the model's own confidence. Reporting everything shifts the work to people, tool limits don't shape findings, and confidence scores are poorly calibrated.",
    "doc": {
      "label": "Customize Code Review: Choose what to write in REVIEW\\.md",
      "url": "https://code.claude.com/docs/en/code-review-customize#choose-what-to-write-in-review-md"
    }
  },
  {
    "id": 228,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.1",
    "question": "One finding category in your CI review agent, \"comment accuracy\", has a stubbornly high false-positive rate that two rounds of prompt changes haven't fixed. It's now damaging trust in the tool's other categories, which are accurate: developers have started dismissing security findings too. Fixing the category properly will take a few more weeks. What is a reasonable step in the meantime?",
    "options": [
      "Raise the category's flagging threshold to the maximum, without changing its prompt at all.",
      "Turn off the noisy category for now, while you keep improving it.",
      "Remove the category permanently, rather than trying to improve it any further.",
      "Leave the category on, but add a note to each finding saying it may be unreliable."
    ],
    "optionNotes": [
      "That suppresses real catches along with the noise and fixes nothing.",
      "Correct. That protects trust in the accurate categories during the fix.",
      "The category is fixable and has value once its criteria are right.",
      "The noise keeps teaching developers to ignore the bot."
    ],
    "correct": 1,
    "answer": "Temporarily disabling a noisy category protects developer trust in the accurate ones while its criteria are improved offline. Maxing out a threshold suppresses valid findings without fixing anything, removing the category permanently gives up value that can be recovered, and a disclaimer keeps the noise that's eroding trust.",
    "doc": {
      "label": "Customize Code Review: Choose what to write in REVIEW\\.md",
      "url": "https://code.claude.com/docs/en/code-review-customize#choose-what-to-write-in-review-md"
    }
  },
  {
    "id": 229,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.1",
    "question": "Your CI review agent's findings are technically accurate but inconsistently labeled. The same kind of issue, such as a missing input check on an internal admin endpoint, is marked \"critical\" in one pull request and \"minor\" in the next. The team can't find a pattern, and severity is used to decide whether a merge is blocked. What fixes this inconsistency?",
    "options": [
      "Remove severity labels entirely, and report every finding at one flat priority.",
      "Define explicit severity criteria, with concrete code examples for each level.",
      "Add more severity levels, so the model can make finer distinctions between issues.",
      "Have a person re-label every finding by hand after each review run."
    ],
    "optionNotes": [
      "The team uses severity to block merges, so that removes needed information.",
      "Correct. The model gets a consistent reference for each level.",
      "More levels without definitions mean more inconsistency.",
      "That puts the burden on people instead of fixing the cause."
    ],
    "correct": 1,
    "answer": "Define explicit severity criteria with concrete code examples for each level, so the model has a consistent reference for what makes an issue critical or minor instead of making a fresh judgment call each time. Removing severity loses needed information, more levels add ambiguity, and manual re-labeling doesn't fix the cause.",
    "doc": {
      "label": "Customize Code Review: Choose what to write in REVIEW\\.md",
      "url": "https://code.claude.com/docs/en/code-review-customize#choose-what-to-write-in-review-md"
    }
  },
  {
    "id": 230,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 3,
    "task": "4.2",
    "question": "Your research coordinator's prompt describes, in a detailed paragraph, the exact output it wants from the web-search subagent: one entry per source with the claim, URL, publication date and a relevance note. The subagent's results still vary in structure from run to run, sometimes nesting fields and sometimes merging them, which breaks the synthesis step. What works best when detailed instructions alone haven't?",
    "options": [
      "Split the search task into several smaller prompts in sequence, each producing one field, and assemble them afterwards.",
      "Rewrite the instructions to be even more detailed, specifying the order, punctuation and label of every field.",
      "Few-shot examples that show the desired output format, instead of only describing it.",
      "Lower the temperature to zero, so the subagent formats its results the same way every time."
    ],
    "optionNotes": [
      "That adds steps and still leaves each step's format to prose.",
      "More prose is what already failed.",
      "Correct. Showing the format works better than describing it.",
      "Consistent sampling doesn't settle which format is wanted."
    ],
    "correct": 2,
    "answer": "Few-shot examples are the most effective way to get consistently formatted output when detailed prose instructions haven't worked. Showing the desired format works better than describing it. Splitting the task adds steps, more prose repeats what failed, and lower temperature doesn't define the format.",
    "doc": {
      "label": "Increase output consistency: Constrain with examples",
      "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/increase-consistency#constrain-with-examples"
    }
  },
  {
    "id": 231,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 1,
    "task": "4.2",
    "question": "Your support agent handles clear-cut requests well but is inconsistent on genuinely ambiguous ones. For example, \"My order never arrived and I want my money back\" could reasonably start with lookup_order to check shipping, or go straight to process_refund. On about a third of these messages, the agent refunds without checking whether the package is just late. How can you improve consistency on the ambiguous cases specifically?",
    "options": [
      "Add more tools, so ambiguous requests have more precise tools to match against.",
      "Add a fallback rule that always uses the first tool in the list when a request is ambiguous.",
      "Add few-shot examples that show the reasoning for the ambiguous cases specifically.",
      "Remove the ambiguous cases from the agent's scope by narrowing what it handles."
    ],
    "optionNotes": [
      "More tools add more choices, not more clarity.",
      "List order has nothing to do with the right first step.",
      "Correct. Examples with reasoning teach how to handle unclear requests.",
      "That gives up on common requests instead of handling them well."
    ],
    "correct": 2,
    "answer": "Few-shot examples that show how to handle the ambiguous cases, with the reasoning for the chosen first step, such as checking the order before refunding, help the model apply the same judgment to similar requests. More tools add choices, list order is arbitrary, and narrowing scope avoids the problem instead of solving it.",
    "doc": {
      "label": "Ticket routing: Account specifically for expected edge cases",
      "url": "https://platform.claude.com/docs/en/about-claude/use-case-guides/ticket-routing#account-specifically-for-expected-edge-cases"
    }
  },
  {
    "id": 232,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 1,
    "task": "4.2",
    "question": "You're adding few-shot examples to your support agent's prompt to show when to escalate and when to resolve. A teammate worries the agent will latch onto the wording of those specific examples and fail on new situations, such as a complaint type that isn't in any example. You want the examples to teach the agent's judgment, not a set of phrases. How should you design them?",
    "options": [
      "Give bare input and output pairs without any explanation, so the agent doesn't latch onto the wording of the reasoning.",
      "Write examples that show the reasoning behind each escalation decision, so the agent can apply it to unfamiliar cases.",
      "Skip examples for escalation decisions, and rely on broad policy instructions for new kinds of requests.",
      "Provide many similar-looking escalation transcripts, so a consistent format guides how unfamiliar requests are handled."
    ],
    "optionNotes": [
      "Without reasoning, the agent can only match surface features.",
      "Correct. Reasoning is what generalizes to new situations.",
      "That leaves the hard boundary cases unclear.",
      "Many near-identical examples encourage copying rather than judgment."
    ],
    "correct": 1,
    "answer": "Few-shot examples that include the reasoning behind escalating or resolving help the agent generalize the underlying decision rules to new cases instead of matching surface wording. Bare pairs leave out the judgment, avoiding examples leaves the boundary unclear, and many similar transcripts encourage copying.",
    "doc": {
      "label": "Ticket routing: Account specifically for expected edge cases",
      "url": "https://platform.claude.com/docs/en/about-claude/use-case-guides/ticket-routing#account-specifically-for-expected-edge-cases"
    }
  },
  {
    "id": 233,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.2",
    "question": "Your extraction system pulls ingredient quantities from supplier recipe cards. The cards describe amounts informally and inconsistently, such as \"about 2 cups\", \"16 oz\", or just \"a lot\". When the source is genuinely vague, the model sometimes outputs a precise number anyway, like 500 grams for \"a lot\", and the purchasing team orders the wrong amounts. What helps reduce this?",
    "options": [
      "Send the full multi-page supplier packet in one call, so the surrounding recipe text gives more context for each amount.",
      "Tell the model to estimate the standard metric equivalent whenever a card uses informal wording.",
      "Make the schema's quantity fields strictly numeric, so validation retries reject any text that isn't a number.",
      "Add few-shot examples that show how to handle varied and genuinely vague amounts, keeping the vague ones as they are."
    ],
    "optionNotes": [
      "More context doesn't add precision the source never had.",
      "That encourages exactly the guessing you want to stop.",
      "That forces the model to invent a number for vague amounts.",
      "Correct. Examples show when to keep the uncertainty instead of inventing a value."
    ],
    "correct": 3,
    "answer": "Few-shot examples that show both usable informal measurements and genuinely vague phrases teach the model when to keep the uncertainty instead of fabricating a number. More context can't add missing precision, telling it to estimate encourages guessing, and strictly numeric fields force invented values.",
    "doc": {
      "label": "Prompting best practices: Use examples effectively",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#use-examples-effectively"
    }
  },
  {
    "id": 234,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 1,
    "task": "4.2",
    "question": "You're writing few-shot examples for your support agent's ambiguous tool-selection cases, such as whether a \"wrong item received\" message should start with lookup_order or process_refund. The system prompt is already long, and you want the examples to change behavior without bloating it. How many examples should you include, and what should they contain?",
    "options": [
      "Ten to fifteen detailed examples that map every tool and parameter combination to the exact expected call.",
      "Two to four representative examples with only the input ticket and the expected tool call, to keep the prompt short.",
      "A single end-to-end transcript showing every support tool called in order for a complex multi-issue ticket.",
      "Two to four targeted examples that explain why one tool was chosen over the plausible alternatives."
    ],
    "optionNotes": [
      "That bloats the prompt and teaches mapping, not judgment.",
      "Without reasoning, the examples don't teach why one tool was chosen.",
      "One transcript can't show how to decide between close alternatives.",
      "Correct. A few focused examples with reasoning teach the judgment."
    ],
    "correct": 3,
    "answer": "Effective few-shot prompting uses two to four targeted examples at the ambiguous boundaries, each with the reasoning for choosing one action over plausible alternatives. Large exhaustive sets bloat context without teaching judgment, examples without reasoning become simple matching, and one long transcript can't cover the decision points.",
    "doc": {
      "label": "Ticket routing: Account specifically for expected edge cases",
      "url": "https://platform.claude.com/docs/en/about-claude/use-case-guides/ticket-routing#account-specifically-for-expected-edge-cases"
    }
  },
  {
    "id": 235,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.2",
    "question": "Your CI review job's findings must include a file location, an issue description, a severity level and a suggested fix every time, so a script can post them as inline pull request comments. Today about one finding in five leaves out the severity or the fix, and the script silently drops those findings, including some real bugs. What is an effective way to establish this structure through examples?",
    "options": [
      "List the four required fields as a bulleted checklist in the system prompt, without any examples.",
      "Reduce the number of required fields, so the format is easier for the model to follow every time.",
      "Validate the output against a schema, and reject any response missing a field so the model retries.",
      "Few-shot examples that each show the full format, with all four fields together."
    ],
    "optionNotes": [
      "A description alone is what's producing the gaps now.",
      "The script needs all four fields to post useful comments.",
      "Validation catches gaps but doesn't show the model the format.",
      "Correct. Showing complete findings sets the pattern to follow."
    ],
    "correct": 3,
    "answer": "Few-shot examples that show the full desired format, location, issue, severity and suggested fix together, establish the structure more reliably than describing it. A checklist is still a description, removing fields loses information the script needs, and validation with retries catches problems without teaching the pattern.",
    "doc": {
      "label": "Increase output consistency: Constrain with examples",
      "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/increase-consistency#constrain-with-examples"
    }
  },
  {
    "id": 236,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.2",
    "question": "Your CI code review agent keeps flagging one specific pattern as an issue: functions that return early with a null result object instead of throwing. That pattern is an accepted, deliberate convention on this team. But a similar-looking pattern, returning null where callers don't check for it, is a real bug the reviewer should still catch. What is the best way to teach this distinction?",
    "options": [
      "Remove the reviewer's ability to flag this whole category of issue.",
      "Tell the reviewer never to flag this specific pattern under any circumstances.",
      "Few-shot examples that contrast the accepted pattern with similar-looking real issues.",
      "Add a code comment next to every place the accepted pattern is used."
    ],
    "optionNotes": [
      "That would also hide the genuine null bugs.",
      "A blanket ban can suppress the real bug that looks similar.",
      "Correct. Contrasting examples teach exactly where the line is.",
      "That's a lot of noise in the code and doesn't help new code."
    ],
    "correct": 2,
    "answer": "Few-shot examples that put the acceptable pattern next to genuine issues that look similar, showing both the accepted version and a problematic variant, help the model learn the distinction while still catching real bugs. Removing the category or banning the pattern hides real issues, and code comments don't help with new code.",
    "doc": {
      "label": "Prompting best practices: Use examples effectively",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#use-examples-effectively"
    }
  },
  {
    "id": 237,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.2",
    "question": "Your extraction system handles academic papers with a standard bibliography section well. On papers that embed citations inline in the text, such as \"(Smith et al., 2021)\" with no separate reference list, it misses sources or attaches them to the wrong claims. About a third of the papers your users upload are this kind. What helps?",
    "options": [
      "Add more required fields to the extraction schema, to force more thorough parsing of sources.",
      "Few-shot examples that cover both inline-citation and bibliography-style document structures.",
      "Reject any document that doesn't use a standard bibliography format.",
      "Convert every document to a bibliography format before extraction begins."
    ],
    "optionNotes": [
      "More required fields can push the model to invent missing values.",
      "Correct. Examples show how to handle each structure correctly.",
      "That turns away a third of the users' papers.",
      "Converting requires the same citation understanding the extraction lacks."
    ],
    "correct": 1,
    "answer": "Few-shot examples that show correct extraction from documents with different structures, including inline-citation papers alongside bibliography-based ones, let the model see how to handle both. More required fields encourage fabrication, rejecting documents loses users' papers, and conversion needs the same skill that's missing.",
    "doc": {
      "label": "Prompting best practices: Use examples effectively",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#use-examples-effectively"
    }
  },
  {
    "id": 238,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.2",
    "question": "Your extraction pipeline returns invented values for fields that genuinely aren't in some source documents. For example, a services contract with no termination clause comes back with a termination date of December 31, which the legal team then put in a renewal calendar. The schema allows nulls, but the prompt's examples all show fully populated contracts. What kind of few-shot example helps specifically?",
    "options": [
      "Examples that show only successfully filled fields, so the model learns the ideal case thoroughly.",
      "A stricter schema that makes every field required, so the model always has to provide something.",
      "Few-shot examples showing that fields missing from the document should come back empty or null.",
      "A longer system prompt instruction warning against invented values, without any examples."
    ],
    "optionNotes": [
      "That's what the prompt has now, and it teaches the model to always fill fields.",
      "Required fields push the model to invent values.",
      "Correct. Examples of absent fields show that null is the right answer.",
      "A warning helps less than showing what to do when a field is absent."
    ],
    "correct": 2,
    "answer": "Few-shot examples of documents where certain fields are genuinely absent, with null or empty as the correct output, target this failure directly. Examples with every field filled teach the opposite, required fields push the model to invent values, and a warning without examples is weaker than a demonstration.",
    "doc": {
      "label": "Prompting best practices: Use examples effectively",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#use-examples-effectively"
    }
  },
  {
    "id": 247,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "Your extraction schema strictly defines a date field as YYYY-MM-DD, but source documents write dates every which way: \"March 3, 2026\", \"03/03/2026\", \"3.3.26\" and \"2026-03-03\". Some extracted dates come back in the wrong format, and some European dates come back with day and month swapped. The schema alone isn't preventing this. What should go with the strict schema?",
    "options": [
      "Run a separate date-parsing tool after extraction to reformat the field.",
      "Make the date field a free-text string, instead of a strictly formatted one.",
      "Reject any document whose dates aren't already in the schema's exact format.",
      "Normalization rules in the prompt, alongside the strict schema."
    ],
    "optionNotes": [
      "A later parser can't know which day-month order the source meant.",
      "That gives up the consistent format downstream systems need.",
      "That rejects most real documents.",
      "Correct. The prompt explains how to convert each source format."
    ],
    "correct": 3,
    "answer": "Put format normalization rules in the prompt alongside the strict schema, explaining how to convert each source date format, including which day-month order applies, into the format the schema expects. The schema enforces the shape but can't explain the conversion. A later parser lacks the context, free text loses consistency, and rejecting documents is impractical.",
    "doc": {
      "label": "Increase output consistency: Specify the output format",
      "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/increase-consistency#specify-the-desired-output-format"
    }
  },
  {
    "id": 248,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "Your extraction schema labels each customer review's sentiment as either \"positive\" or \"negative\". Many reviews are genuinely neutral or mixed, like \"Fast delivery, but the color was wrong\", and spot checks show the model picking one of the two labels almost at random for them. The product team uses these labels to prioritize fixes, and the random labels are skewing their data. What schema change fixes this?",
    "options": [
      "Remove the sentiment field from the schema entirely, since it's proving unreliable.",
      "Add an enum value such as \"unclear\" to represent genuinely ambiguous reviews.",
      "Keep only the two original options, since sentiment is fundamentally positive or negative.",
      "Require a numeric confidence score next to the two-way choice, instead of adding new categories."
    ],
    "optionNotes": [
      "The field is useful. It just needs an honest option for unclear cases.",
      "Correct. The model can then label mixed reviews truthfully.",
      "Many real reviews aren't. That's what's causing the random labels.",
      "A score doesn't fix being forced into a label that doesn't fit."
    ],
    "correct": 1,
    "answer": "Add an enum value such as \"unclear\", or \"neutral\" or \"mixed\" as fits, to represent genuinely ambiguous cases, instead of forcing the model to choose between two labels that don't fit. Removing the field loses useful data, keeping two options keeps the problem, and a confidence score doesn't give the model a correct label.",
    "doc": {
      "label": "Reduce hallucinations: Basic hallucination minimization strategies",
      "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations#basic-hallucination-minimization-strategies"
    }
  },
  {
    "id": 249,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "One feature of your extraction pipeline only needs Claude to answer a single yes-or-no question about each document, \"Is this contract signed?\", with no other structured data. The rest of the pipeline already uses detailed tool_use schemas for multi-field extraction. An engineer proposes defining a full tool_use schema for this one question as well. How should you evaluate the proposal?",
    "options": [
      "It's probably unnecessary overhead for a case this simple. Schemas matter most for multi-field extraction.",
      "A schema's complexity should always match the complexity of the source document it reads.",
      "A full tool_use schema should always be used for any interaction where the answer has an expected shape.",
      "Structured output should never be used for questions with only a few possible answers."
    ],
    "optionNotes": [
      "Correct. A single yes or no rarely needs schema machinery.",
      "Schema complexity should follow the output's needs, not the document's.",
      "That's not required for every expected answer shape.",
      "It isn't forbidden. It's just usually more than this case needs."
    ],
    "correct": 0,
    "answer": "For a genuinely simple case like one yes-or-no answer with no other structured data, a full tool_use schema is likely unnecessary overhead. Tool use with JSON schemas is most valuable when guaranteed structure matters, such as multi-field extraction feeding other systems. Schema complexity follows the output's needs, it isn't mandatory everywhere, and it isn't forbidden for small answer sets.",
    "doc": {
      "label": "Agent SDK structured outputs: Why structured outputs?",
      "url": "https://code.claude.com/docs/en/agent-sdk/structured-outputs#why-structured-outputs"
    }
  },
  {
    "id": 250,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.4",
    "question": "Your extraction pipeline validates every response with Pydantic. When an extraction fails validation, the pipeline resends the exact same request, unchanged, hoping for a different result. Logs show the retry returns the identical invalid output almost every time, and the failed documents pile up in a manual queue. What is the correct retry pattern?",
    "options": [
      "Append the specific validation error to the prompt on retry, so the model knows what to fix.",
      "Send the retry to a larger, more capable model, keeping the original model for first attempts.",
      "Retry with a simpler schema that drops the fields that failed, then fill them in later by hand.",
      "Raise the temperature on the retry, so the model produces a different extraction this time."
    ],
    "optionNotes": [
      "Correct. The error gives the model something concrete to act on.",
      "A bigger model still doesn't know what was wrong with the first output.",
      "That moves the work to people instead of fixing the extraction.",
      "A different answer isn't a corrected one."
    ],
    "correct": 0,
    "answer": "Append the specific validation error to the prompt on retry, saying what failed and why, so the model has concrete information to guide its correction. Resending the identical request gives the model nothing new to act on, and a bigger model, a simpler schema or more randomness don't tell it what was wrong.",
    "doc": {
      "label": "Handle tool calls: Handling errors with is\\_error",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-errors-with-is-error"
    }
  },
  {
    "id": 251,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.4",
    "question": "Your extraction pipeline retries a failed field with the validation error as feedback, which normally fixes format mistakes in one try. On one batch of supplier contracts, the renewal_notice_days field keeps failing. You check the source: the contracts simply don't mention a notice period anywhere. The pipeline has already retried each one five times. What should happen instead of more retries?",
    "options": [
      "Append the full history of earlier failed outputs to the prompt, so each retry avoids repeating earlier misses.",
      "Switch the retry to a separate pass over each section of the contract to locate the missing value.",
      "Stop retrying once it's clear the value is absent, and leave the field null or flag it for review.",
      "Swap in a relaxed schema that leaves out the failing field, so the rest of the record passes validation quietly."
    ],
    "optionNotes": [
      "More history can't produce a value that isn't in the document.",
      "The value isn't there, so a closer search only invites an invented one.",
      "Correct. Retries fix format mistakes, not missing information.",
      "That hides the gap from everyone downstream."
    ],
    "correct": 2,
    "answer": "Validation retries recover from format or schema mistakes, not from information that is genuinely absent from the source. More retries with error history or section-by-section passes waste calls and invite invented values, while dropping the field hides the gap. Allow null, or flag the record for review.",
    "doc": {
      "label": "Agent SDK structured outputs: Error handling",
      "url": "https://code.claude.com/docs/en/agent-sdk/structured-outputs#error-handling"
    }
  },
  {
    "id": 252,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.4",
    "question": "Developers dismiss many findings from your CI code review agent, saying they aren't real issues. The team wants to improve the review prompt, but has no systematic way to see which kinds of findings get dismissed most often, so every change so far has been based on anecdotes from a few developers. Which addition to the structured findings would help?",
    "options": [
      "Remove any kind of finding that has ever been dismissed, so it never appears in future reviews.",
      "Require developers to write a justification every time they dismiss a finding.",
      "A detected_pattern field that records which code construct triggered each finding.",
      "A confidence score on each finding, added instead of any field about the pattern."
    ],
    "optionNotes": [
      "One dismissal doesn't make a finding wrong, and real bugs would be dropped.",
      "That adds friction but doesn't group findings by what triggered them.",
      "Correct. Dismissals can then be counted by pattern.",
      "A score doesn't show which kinds of findings get dismissed."
    ],
    "correct": 2,
    "answer": "Add a detected_pattern field to each structured finding, recording which code construct triggered it. That makes it possible to analyze which patterns go with dismissals over time, instead of relying on anecdotes. Dropping dismissed findings loses real bugs, written justifications add friction, and a confidence score doesn't group the findings.",
    "doc": {
      "label": "Code Review on pull requests: Severity levels",
      "url": "https://code.claude.com/docs/en/code-review-pull-requests#severity-levels"
    }
  },
  {
    "id": 254,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.4",
    "question": "Your extraction pipeline retries when a record fails validation. You're designing the follow-up request so the model can correct itself. An engineer suggests sending only the error messages, to save tokens. Another suggests sending only the original document again, for a fresh start. Last quarter, neither approach fixed most failures. What should the follow-up request include?",
    "options": [
      "Only the original document, on the idea that a fresh attempt is more reliable than pointing at the failure.",
      "A simpler version of the schema with fewer required fields, to make success more likely.",
      "Only the specific validation errors, without the original document or the failed attempt.",
      "The original document, the failed attempt and the specific validation errors, all together."
    ],
    "optionNotes": [
      "A fresh attempt without the error tends to repeat the same mistake.",
      "That lowers the bar instead of fixing the record.",
      "Without the source, the model has nothing to correct against.",
      "Correct. The model sees what it produced, what was expected and where they differ."
    ],
    "correct": 3,
    "answer": "Send the original source document, the failed extraction and the specific validation errors together. That shows the model what it produced, what was expected and exactly how the two differ, instead of a bare instruction to try again. The document alone repeats the mistake, the errors alone leave nothing to correct against, and a simpler schema lowers the bar.",
    "doc": {
      "label": "Handle tool calls: Handling errors with is\\_error",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-errors-with-is-error"
    }
  },
  {
    "id": 257,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.4",
    "question": "Some quarterly reports your system extracts from contradict themselves. The summary page says one revenue figure, and the financial table on page twelve says another. Your current schema quietly takes one of them, so the finance team never learns that the source was inconsistent, and last quarter they published the wrong number. What schema addition addresses this?",
    "options": [
      "Reject the entire report whenever any internal inconsistency is detected.",
      "Average the two conflicting figures, and return the average as the extracted value.",
      "Keep taking the first value that appears in the document, and quietly discard the rest, as now.",
      "A conflict_detected boolean that marks inconsistent source data explicitly."
    ],
    "optionNotes": [
      "That throws away the rest of a useful report.",
      "An average is a third number that appears nowhere in the report.",
      "That's what hid the problem last quarter.",
      "Correct. The inconsistency becomes visible to the people who need to resolve it."
    ],
    "correct": 3,
    "answer": "Add a conflict_detected boolean field, which the model sets when it finds inconsistent source data, so the inconsistency is surfaced instead of being silently resolved by picking one value. Rejecting the report loses everything, averaging invents a number, and picking the first value hides the problem.",
    "doc": null
  },
  {
    "id": 258,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "task": "4.5",
    "question": "Your team is evaluating the Message Batches API for a new workload: re-extracting fields from 200,000 archived documents for a data migration, with nobody waiting on any one result. The project manager asks you to sum up what the team gains and gives up by using batches instead of normal requests, before the plan goes to finance. What is an accurate summary of the trade-off?",
    "options": [
      "Lower cost and high throughput, with requests processed asynchronously and results that can take up to 24 hours.",
      "Faster responses for each request than synchronous calls, because batched requests are processed with priority in the queue.",
      "A requirement rather than a choice: any job above a few thousand documents has to use batches to be accepted at all.",
      "Guaranteed completion within one hour of sending, in exchange for giving up tool use and structured output."
    ],
    "optionNotes": [
      "Correct. That's the trade-off the batch API offers.",
      "Batches are slower for each request, not faster.",
      "Batches are never required.",
      "There's no one-hour guarantee, and tools still work."
    ],
    "correct": 0,
    "answer": "The Message Batches API suits large workloads that can wait, like this archive: requests are processed asynchronously, at lower cost and high throughput, and results can take up to 24 hours, with no latency guarantee. Batching doesn't make requests faster, is never required, and supports tool use and structured output like normal requests.",
    "doc": {
      "label": "Message Batches: Batch limitations",
      "url": "https://platform.claude.com/docs/en/build-with-claude/batch-processing#batch-limitations"
    }
  },
  {
    "id": 261,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.5",
    "question": "A team sends a batch of 200 document-extraction requests to the Message Batches API. They need a reliable way to match each returned result to the document it came from, because results may not come back in the order they were sent. A junior engineer proposes matching by position in the results file, since that worked in a small test. Which mechanism handles this?",
    "options": [
      "Grouping, since batch results come back automatically grouped by document type rather than by request.",
      "Polling a separate endpoint once for each document, to retrieve that document's result on its own.",
      "The custom_id field, which you set on each request to link it to its result.",
      "Nothing extra is needed, since results always come back in the exact order they were sent."
    ],
    "optionNotes": [
      "Results aren't grouped by document type.",
      "There's no per-document endpoint for batch results.",
      "Correct. Set one per document when sending, and match on it.",
      "Order isn't guaranteed. A small test can be in order by chance."
    ],
    "correct": 2,
    "answer": "Use the custom_id field, which links each batch request to its result. Give each document a unique custom_id when sending, and match results on it, whatever order they arrive in. Results aren't grouped by type, there's no per-document endpoint, and order isn't guaranteed.",
    "doc": {
      "label": "Message Batches: Retrieving batch results",
      "url": "https://platform.claude.com/docs/en/build-with-claude/batch-processing#retrieving-batch-results"
    }
  },
  {
    "id": 263,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "task": "4.5",
    "question": "Your compliance reporting system has to receive batch results within 30 hours of any event it covers. Events arrive all day, and your pipeline collects them and sends them to the Message Batches API, where processing can take up to 24 hours. The compliance officer asks you to set the submission schedule so the 30-hour limit is always met, even in the worst case. How often should the pipeline send new batches?",
    "options": [
      "Every 30 hours, so each batch covers exactly one reporting period and no event waits more than one cycle.",
      "About every 4 hours, which leaves room for the worst case of 24 hours of processing after sending.",
      "Every 24 hours, matching the longest processing time, so each batch finishes as the next one is sent.",
      "It doesn't matter how often, as long as each batch finishes within 24 hours of being sent."
    ],
    "optionNotes": [
      "An event could wait 30 hours for the batch, then 24 more for processing.",
      "Correct. Up to 4 hours waiting plus up to 24 processing fits within 30.",
      "Waiting 24 hours plus processing 24 hours can reach 48.",
      "The waiting time before a batch is sent counts too."
    ],
    "correct": 1,
    "answer": "Send about every 4 hours. An event can wait up to one submission interval before its batch is sent, then up to 24 hours for processing, so the interval has to be at most 30 minus 24, which is 6 hours, and 4 leaves a margin. Every 24 or 30 hours can reach 48 or 54 hours in the worst case.",
    "doc": {
      "label": "Message Batches: Batch limitations",
      "url": "https://platform.claude.com/docs/en/build-with-claude/batch-processing#batch-limitations"
    }
  },
  {
    "id": 264,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.5",
    "question": "Your nightly Message Batches run of 500 extraction requests completes. In the results, 12 documents failed, each because it was larger than the context limit for a single request. The other 488 succeeded and are already written to the ledger. The operations lead asks how to recover the 12 without paying to process the whole batch again. What is the recommended way to handle this?",
    "options": [
      "Mark the 12 failed custom_id entries as skipped in the ledger, since 97.6% of the batch succeeded.",
      "Find the 12 failures by custom_id, split the oversized documents into sections, and resubmit only those.",
      "Resubmit the 12 failed documents unchanged to the synchronous Messages endpoint, assuming batches had stricter limits.",
      "Move future nightly runs from Message Batches to parallel synchronous requests, so oversized inputs fail at once."
    ],
    "optionNotes": [
      "That loses 12 documents' data for good.",
      "Correct. Only the failures are fixed and sent again.",
      "The context limit is the same, so they'd fail again.",
      "That gives up the batch savings without fixing the size problem."
    ],
    "correct": 1,
    "answer": "Every batch request carries a custom_id, so you can isolate the 12 failures and resubmit only those, after changing them, for example by splitting the oversized documents into sections. Skipping them loses data, and synchronous requests have the same context limit and don't suit a nightly job.",
    "doc": {
      "label": "Message Batches: Best practices for effective batching",
      "url": "https://platform.claude.com/docs/en/build-with-claude/batch-processing#best-practices-for-effective-batching"
    }
  },
  {
    "id": 266,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.6",
    "question": "Your CI review job now splits large pull requests into a pass for each file, plus a separate pass that looks across files. Review quality went up noticeably. In the retrospective, a teammate says the split only helps because it's \"more organized\", and suggests going back to one pass with a better-structured prompt. What is the actual reason the split improves review quality?",
    "options": [
      "Splitting reduces the total number of input tokens the model has to read across all changed files.",
      "Splitting prevents attention dilution: each file gets focused attention, plus a pass across files.",
      "Splitting allows a different, cheaper model to be used for each individual file in the pull request.",
      "Splitting produces shorter summaries that are easier for human reviewers to read on long diffs."
    ],
    "optionNotes": [
      "Splitting actually uses more tokens, not fewer.",
      "Correct. A single pass spreads attention thin across everything.",
      "Model choice isn't what improves the review.",
      "Shorter summaries don't make the model find more bugs."
    ],
    "correct": 1,
    "answer": "A single pass across many files spreads the model's attention across all of them at once, which gives uneven depth. Splitting into per-file passes gives each file focused attention, and a separate pass handles issues between files. It uses more tokens, not fewer, and neither model choice nor shorter summaries is the reason.",
    "doc": {
      "label": "Increase output consistency: Chain prompts for complex tasks",
      "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/increase-consistency#chain-prompts-for-complex-tasks"
    }
  },
  {
    "id": 268,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.1",
    "question": "Your support agent progressively summarizes long conversations to stay within context. Reviewing a ten-turn billing case, you find the summary now reads \"customer discussed a billing issue and some dates.\" The disputed amount of $312.40, the two invoice dates and the agent's promise to waive the late fee are all gone, and the next agent had to start over. What risk does this illustrate?",
    "options": [
      "Customers leave out key details in long chats unless the agent regularly asks them to repeat the figures.",
      "Summarization ran too rarely over ten turns, so early billing messages fell out before they were captured.",
      "Ten-turn conversations are beyond what the model can recall reliably, even when the raw turns are kept whole.",
      "Progressive summarization can reduce exact numbers, dates and promises to vague summaries that no one can use."
    ],
    "optionNotes": [
      "The customer gave the details. The summary dropped them.",
      "Summarizing more often would compress the details even faster.",
      "The raw turns weren't kept. The summary is what lost the facts.",
      "Correct. Summaries lose precise facts unless they're kept separately."
    ],
    "correct": 3,
    "answer": "Progressive summarization compresses exact amounts, dates and commitments into vague prose unless those facts are kept in a structured form. The loss came from the summary, not from the customer, from too little summarizing, which would make it worse, or from the model's recall of raw turns.",
    "doc": {
      "label": "Context editing: When to use compaction",
      "url": "https://platform.claude.com/docs/en/build-with-claude/context-editing#when-to-use-compaction"
    }
  },
  {
    "id": 269,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.1",
    "question": "Your document-analysis subagent reads long industry reports and lists the key findings. In testing, it reliably picks up details from the very beginning and the very end of each report, but often misses a critical finding stated clearly in the middle, such as a regulatory change on page 40 of 80. The reports are well under the context limit. What effect does this illustrate?",
    "options": [
      "The \"lost in the middle\" effect, where content in the middle of long inputs gets missed.",
      "Section ambiguity, where findings in the middle are written less directly than the opening and closing conclusions.",
      "Silent truncation of the middle, where oversized reports lose interior paragraphs before the subagent sees them.",
      "Temperature variance, where random sampling makes the subagent skip less prominent details at random."
    ],
    "optionNotes": [
      "Correct. Material in the middle of long inputs is the most likely to be missed.",
      "The finding is stated clearly, so the wording isn't the cause.",
      "The reports fit in context, so nothing was cut.",
      "Random misses wouldn't follow such a consistent pattern."
    ],
    "correct": 0,
    "answer": "The \"lost in the middle\" effect is when models reliably recall details near the beginning and end of long inputs but miss clearly stated findings in the middle. That position effect explains the pattern better than ambiguous wording, truncation, since the full report is present, or randomness, which wouldn't be so consistent.",
    "doc": {
      "label": "Prompting best practices: Long context prompting",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#long-context-prompting"
    }
  },
  {
    "id": 274,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.1",
    "question": "Your synthesis agent runs with a much smaller context budget than the web-search and document-analysis subagents that feed it. Those subagents currently return their full reasoning and raw page content. On broad topics, the synthesis agent runs out of context before it can write the report, and users get an error instead of a report. What should change?",
    "options": [
      "Raise the synthesis agent's context budget to match the subagents that feed it.",
      "Change the subagents to return structured data instead of long reasoning.",
      "Reduce the number of subagents that feed into the synthesis step.",
      "Have the synthesis agent summarize the long input itself before it starts writing."
    ],
    "optionNotes": [
      "Broader topics would outgrow that too, and the input is still mostly noise.",
      "Correct. Key facts and citations take far less room than raw reasoning.",
      "That cuts coverage instead of cutting waste.",
      "It would have to read the whole thing first, which is what overflows."
    ],
    "correct": 1,
    "answer": "Change the subagents to return structured data, such as key facts, citations and relevance scores, instead of long reasoning and raw content, when the agent receiving it has a limited context budget. A bigger budget postpones the problem, fewer subagents lose coverage, and summarizing downstream still needs to read everything first.",
    "doc": {
      "label": "Subagents: Run parallel research",
      "url": "https://code.claude.com/docs/en/sub-agents#run-parallel-research"
    }
  },
  {
    "id": 275,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.2",
    "question": "Your support agent escalates 30% of conversations to humans, far above the 10% target. Yet in some of the conversations it keeps, customers still complain that they couldn't reach a person even after asking. You're rewriting its escalation rules, and the support lead wants a set based on real reasons for a handoff, not just signs that a case is hard. Which set of conditions really warrants escalation?",
    "options": [
      "The agent's self-reported confidence falling below a threshold, lookups that take several tools, and unfamiliar product terms.",
      "A customer asking for a human, a real gap in policy, and being unable to make progress.",
      "Customer messages with negative sentiment, repeated follow-up wording, and requests that touch several separate bills.",
      "Conversations longer than five customer turns, requests that need policies from other departments, and complex accounts."
    ],
    "optionNotes": [
      "These mark harder cases, not cases that need a person.",
      "Correct. These are the real reasons to hand off.",
      "Mood and complexity don't mean the agent can't help.",
      "Length and complexity aren't the same as needing a person."
    ],
    "correct": 1,
    "answer": "Escalation rules should separate real reasons for a handoff from cases that are merely hard: a customer asking for a human, a policy gap the rules don't cover, and being unable to make meaningful progress. Self-reported confidence, sentiment, turn counts and lookup complexity escalate the wrong cases and miss real requests.",
    "doc": null
  },
  {
    "id": 277,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "task": "5.2",
    "question": "A team sets up automatic escalation to humans whenever sentiment analysis detects strong negative language, or whenever the agent's self-reported confidence drops below a threshold. They assume both signals track how complex a case really is. A month later, angry customers with simple problems are waiting in the human queue, while some confidently wrong answers go out unchecked. Which assessment of these two signals is correct?",
    "options": [
      "Sentiment analysis is a reliable signal of complexity, but self-reported confidence isn't.",
      "Self-reported confidence is a reliable signal of complexity, but sentiment analysis isn't.",
      "Both are strong, proven signals of complexity, and should stay the main escalation triggers.",
      "Neither sentiment nor self-reported confidence reliably tracks how complex a case actually is."
    ],
    "optionNotes": [
      "An angry customer can have a very simple problem.",
      "The agent can be confidently wrong on a hard case.",
      "The results from the month show otherwise.",
      "Correct. Both are weak proxies for real complexity."
    ],
    "correct": 3,
    "answer": "Neither signal is reliable. A frustrated customer can have a simple issue, and an agent can be confidently wrong on a hard case, so both sentiment-based escalation and self-reported confidence are poor proxies for real complexity.",
    "doc": {
      "label": "Ticket routing guide: Account specifically for expected edge cases",
      "url": "https://platform.claude.com/docs/en/about-claude/use-case-guides/ticket-routing#account-specifically-for-expected-edge-cases"
    }
  },
  {
    "id": 278,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.2",
    "question": "A customer gives your support agent their name and city, and get_customer returns three accounts that could match. The agent picks the account with the most recent activity, assumes it's the right one, and changes the delivery address on it. The next day, a different customer with the same name reports that their parcel went to a stranger's address. What should the agent have done?",
    "options": [
      "Proceed with all three matching accounts at once, and combine the results into one answer.",
      "Escalate to a human right away, any time more than one match comes back from a lookup.",
      "Ask the customer for another identifier instead of guessing from a rule of thumb.",
      "Pick the account whose details best match the wording of the customer's message."
    ],
    "optionNotes": [
      "That would change two strangers' accounts as well.",
      "The customer can usually settle it with one more detail.",
      "Correct. One question removes the doubt.",
      "That's still a guess about whose account it is."
    ],
    "correct": 2,
    "answer": "When several accounts match, the agent should ask the customer for another identifier, such as an order number or email, instead of guessing by a rule like most recent activity. Guessing risks acting on someone else's account, acting on all three is worse, and escalating is unnecessary when one question settles it.",
    "doc": {
      "label": "Agent SDK user input: Handle clarifying questions",
      "url": "https://code.claude.com/docs/en/agent-sdk/user-input#handle-clarifying-questions"
    }
  },
  {
    "id": 279,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "task": "5.2",
    "question": "A customer asks your support agent to match a competitor's lower price on a television. The company's policy covers price matching against the company's own listings, for example when the same item is cheaper on another page of its site, but says nothing at all about matching a competitor's price. The agent has to decide what to do. How should it handle this?",
    "options": [
      "Approve the request, since saying no might upset the customer more than the price match would cost.",
      "Deny the request outright, since no stated policy explicitly permits it.",
      "Escalate, because the policy says nothing about this specific situation.",
      "Apply the own-site price matching rule by analogy, since it's the closest related rule."
    ],
    "optionNotes": [
      "The agent would be making policy on its own.",
      "Silence in the policy isn't the same as a no.",
      "Correct. A real policy gap is a reason to hand off.",
      "Stretching a rule to a case it doesn't cover is improvising."
    ],
    "correct": 2,
    "answer": "Escalate, because the policy is silent on this situation: it covers matching the company's own listings, not competitors. Escalation is for real policy gaps, not for cases that are complex but covered. Approving, denying or stretching the nearest rule all have the agent make policy on its own.",
    "doc": null
  },
  {
    "id": 282,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.3",
    "question": "Your search subagent returns the same \"no results\" response whether a query really found nothing or the search backend couldn't be reached. Twice this month, your coordinator told users \"no sources were found on this topic\" when the real problem was a 40-minute search outage. The users made decisions based on that. What should the error reporting distinguish?",
    "options": [
      "Whether the search covered internal sources or external ones.",
      "Access failures, which may need a retry, from valid empty results.",
      "Whether the query took longer than a fixed timeout to finish.",
      "Whether the query was sent by the coordinator directly, or by a subagent on its behalf."
    ],
    "optionNotes": [
      "That doesn't tell an outage apart from a real empty result.",
      "Correct. They mean different things and call for different actions.",
      "A slow query isn't the same as a failed one or an empty one.",
      "Who sent it doesn't change what the result means."
    ],
    "correct": 1,
    "answer": "Distinguish access failures, such as an unreachable backend that may warrant a retry, from valid empty results, where the query succeeded and truly found nothing. Mixing the two leads to reporting outages as \"nothing found\". Source type, timing or who sent the query don't make that distinction.",
    "doc": {
      "label": "Handle tool calls: Handling errors with is\\_error",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-errors-with-is-error"
    }
  },
  {
    "id": 284,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.3",
    "question": "Your document-analysis subagent has been given ten documents to process. After finishing seven, it hits a timeout on the eighth, the kind that usually clears on a second attempt. The coordinator needs to decide what to do next, and the team wants to avoid redoing finished work. What is the recommended way for the subagent to handle and report this?",
    "options": [
      "Retry the failed document internally up to a fixed limit, and return an empty error if the retries run out.",
      "Report the timeout to the coordinator immediately and discard the seven results, so the coordinator can rerun everything.",
      "Try to recover locally first, and if that fails, report with the partial results and what was tried.",
      "Report only that the assignment failed, without saying which documents succeeded, so the coordinator isn't misled."
    ],
    "optionNotes": [
      "An empty error throws away the seven finished results.",
      "That wastes finished work and skips an easy local retry.",
      "Correct. The coordinator gets the finished work and the full picture.",
      "Hiding which documents succeeded forces a full rerun."
    ],
    "correct": 2,
    "answer": "Subagents should try local recovery for transient failures first, then report unresolved errors with full context: what was tried, what failed and the seven completed results. Returning an empty error, discarding finished work or hiding what succeeded all force the coordinator to redo work it didn't need to.",
    "doc": {
      "label": "Handle tool calls: Handling errors with is\\_error",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-errors-with-is-error"
    }
  },
  {
    "id": 285,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.3",
    "question": "During a research run, an outage stops your system from searching one of five source categories: patent databases. The other four categories returned good results, so the synthesis goes ahead with partial results. The client will read the final report to decide on an investment. How should the synthesis agent handle the missing category in the report?",
    "options": [
      "Add a general disclaimer that some technical sources were unavailable, without saying which sections are affected.",
      "Hold back the report, and queue the whole research task for a full rerun once the outage clears.",
      "Leave the unsearched topic out of the report's structure, so the output shows only verified findings.",
      "Include explicit coverage notes showing which findings are well supported and which areas have gaps in sources."
    ],
    "optionNotes": [
      "A vague note doesn't show the reader where the gaps are.",
      "That throws away good findings from four healthy sources.",
      "Silently dropping the topic suggests it was covered and had nothing.",
      "Correct. The client can weigh each conclusion knowing what's missing."
    ],
    "correct": 3,
    "answer": "When some sources are unavailable, the synthesis agent should add explicit coverage notes that separate well-supported findings from areas with missing sources. A vague disclaimer hides where the gaps are, holding the report wastes valid findings, and silently dropping the topic gives a false impression of completeness.",
    "doc": {
      "label": "Multiagent orchestration: Tell the agent when to use a run",
      "url": "https://platform.claude.com/docs/en/managed-agents/multiagent-orchestration#tell-the-agent-when-to-use-a-run"
    }
  },
  {
    "id": 287,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 4,
    "task": "5.4",
    "question": "Your agent is several hours into investigating an unfamiliar codebase for an engineer. It has mapped the payment flow, found three services that share a database table, and noted two suspicious retry loops. Now it's starting to lose track of those specific findings, and it asked the engineer about one of them again. What helps keep those findings reliably for the rest of the session?",
    "options": [
      "Narrowing the scope up front, so each session explores only one module of the codebase.",
      "Scratchpad files that record key findings, so the agent can reread them later.",
      "Regular summaries of the conversation that condense earlier exploration turns inside the same thread.",
      "Status checkpoints where the engineer is asked to restate earlier findings in follow-up messages."
    ],
    "optionNotes": [
      "That limits the investigation instead of keeping its findings.",
      "Correct. The findings live outside the conversation and stay exact.",
      "Repeated summaries tend to lose exact details.",
      "That moves the agent's memory work onto the engineer."
    ],
    "correct": 1,
    "answer": "Scratchpad files let the agent keep key findings outside the conversation history and reread exact details when needed during long investigations. Narrowing scope avoids deep exploration, summaries inside the thread lose specifics over repeated compression, and asking the engineer to restate findings shifts the work to them.",
    "doc": {
      "label": "Prompting best practices: State management best practices",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#state-management-best-practices"
    }
  },
  {
    "id": 290,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.4",
    "question": "Your research system runs in two phases. An exploration phase maps a topic and produces substantial findings. Then a second phase starts new subagents to dig deeper into the most promising leads. The second-phase subagents keep re-searching ground the first phase already covered, and they miss the leads it found, so runs take twice as long. What is the fix?",
    "options": [
      "Skip the second phase whenever the first phase's findings seem complete enough on their own.",
      "Summarize the first phase's key findings, and put that summary into each second-phase subagent's starting context.",
      "Merge the two phases into one, so there's no need to pass context between them at all.",
      "Rely on the second-phase subagents to read the first phase's findings from the coordinator's context automatically."
    ],
    "optionNotes": [
      "That gives up the deeper research the second phase is for.",
      "Correct. Subagents only know what they're given.",
      "That loses the benefit of focused second-phase work.",
      "Subagents don't inherit the coordinator's context."
    ],
    "correct": 1,
    "answer": "Second-phase subagents know nothing about the first phase's findings, because subagents don't automatically inherit context. Summarize the key findings and include that summary in each new subagent's starting context. Skipping or merging phases gives up the design, and nothing is inherited automatically.",
    "doc": {
      "label": "Agent SDK subagents: What subagents inherit",
      "url": "https://code.claude.com/docs/en/agent-sdk/subagents#what-subagents-inherit"
    }
  },
  {
    "id": 291,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "task": "5.5",
    "question": "Your team wants a reliable, ongoing measure of the extraction system's real error rate. Today they only learn about errors when users happen to report them, and they suspect many go unnoticed, including new kinds of errors that haven't appeared before. The quality lead asks you to design a sampling approach for regular audits. What sampling approach supports this?",
    "options": [
      "Stratified random sampling across all extractions, including high-confidence ones, audited on an ongoing basis.",
      "Sampling only extractions that users later edited or raised support tickets about, for manual error review.",
      "Regular sampling from the most recent production batch, to check for changes in recent extraction formats.",
      "Sampling focused on extractions with the lowest model confidence scores, to prioritize the likely defects."
    ],
    "optionNotes": [
      "Correct. That measures the real rate and finds unexpected errors.",
      "That only finds errors someone already noticed.",
      "One batch doesn't represent all document types.",
      "That misses the errors the model is confident about."
    ],
    "correct": 0,
    "answer": "Stratified random sampling across all extractions, including high-confidence ones, gives an unbiased ongoing error rate and surfaces new kinds of failure. Sampling only user-reported cases misses silent errors, the latest batch under-represents some document types, and low-confidence sampling misses confident mistakes.",
    "doc": {
      "label": "Ticket routing guide: Establish success criteria",
      "url": "https://platform.claude.com/docs/en/about-claude/use-case-guides/ticket-routing#establish-success-criteria"
    }
  },
  {
    "id": 292,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "task": "5.5",
    "question": "Your extraction model outputs a confidence score for each field, and the team plans to send fields below 0.8 to human review and accept the rest automatically. Nobody has checked whether a confidence of 0.9 actually means about 90% of those fields are right, or whether the numbers are fairly arbitrary. Two errors at 0.95 confidence have already slipped through. What should be done before relying on these scores?",
    "options": [
      "Throw out the confidence scores, and send every extraction to human review as a safer default.",
      "Round all confidence scores to either 0 or 1, to remove any doubt about what they mean.",
      "Calibrate the scores against a labeled validation set before using them to route review.",
      "Trust the raw scores as they are, since models are generally well calibrated by default."
    ],
    "optionNotes": [
      "That gives up a useful signal and overloads reviewers.",
      "Rounding doesn't make the scores more accurate.",
      "Correct. Then a threshold means a known accuracy.",
      "Self-reported confidence often isn't well calibrated."
    ],
    "correct": 2,
    "answer": "Calibrate the field-level confidence scores against a labeled validation set, checking whether stated confidence matches real accuracy, before using them to route review. Throwing them out wastes a useful ranking, rounding changes nothing, and raw scores can't be assumed to be calibrated.",
    "doc": {
      "label": "Define success and build evals: Eval design principles",
      "url": "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#eval-design-principles"
    }
  },
  {
    "id": 296,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.6",
    "question": "Your research system estimates the size of the European heat-pump market. Two credible industry sources report different estimates: one says 9.2 billion euros, the other 11.5 billion. In the final report, the synthesis agent presents the 11.5 billion figure as fact, with no sign that the sources disagree. The client's planning team later finds the other source. What is the recommended approach instead?",
    "options": [
      "Show the conflict, with the source named for each figure.",
      "Average the two figures, and present the average as the reported market size.",
      "Always prefer the larger figure, on the idea that it comes from the more complete source.",
      "Drop both figures, and leave the market size out of the report entirely."
    ],
    "optionNotes": [
      "Correct. The reader sees both figures and where each came from.",
      "The average appears in neither source.",
      "Bigger isn't evidence of more complete.",
      "That throws away useful evidence."
    ],
    "correct": 0,
    "answer": "Show the conflict with the source named for each figure, instead of picking one and presenting it as settled. That keeps the real uncertainty visible and lets the reader weigh both figures and their sources. Averaging invents a number, preferring the larger figure is arbitrary, and dropping both loses evidence.",
    "doc": {
      "label": "Prompting best practices: Research and information gathering",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#research-and-information-gathering"
    }
  },
  {
    "id": 297,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.6",
    "question": "Your research system found two sources that report different figures for the number of public EV chargers in a country. On closer inspection, one source is simply three years older than the other, and the number has really grown since then. Your subagents currently return figures without any publication dates. How would the synthesis agent most likely interpret the two figures?",
    "options": [
      "It may treat the difference as a real contradiction, instead of old data next to current data.",
      "It will correctly work out which figure is out of date from clues inside the extracted quotes.",
      "It will assume the result retrieved later replaces the earlier one, without needing any dates.",
      "It can group both figures under a difference in method using standard conflict tags, without dates."
    ],
    "optionNotes": [
      "Correct. Without dates, change over time looks like disagreement.",
      "Quotes rarely carry reliable dates.",
      "Retrieval order says nothing about how old a document is.",
      "A generic tag can't separate old data from a real disagreement."
    ],
    "correct": 0,
    "answer": "Without dates, the synthesis agent can mistake change over time for a real contradiction. Requiring subagents to return publication or collection dates prevents that. Quotes rarely pin down dates, retrieval order doesn't reflect a document's age, and generic conflict tags can't tell old data from real disagreement.",
    "doc": null
  },
  {
    "id": 299,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.6",
    "question": "Your research system flagged two sources as contradicting each other on the size of a market. On inspection, one figure was from 2021 and the other from 2025, and the market had simply grown in between. The false contradiction made it into a client report. You're now redesigning your subagents' output schema so this can't happen again. Which field should be added?",
    "options": [
      "A publication or data-collection date attached to every claim or figure the subagent reports in its output.",
      "A word count for each source, so synthesis can give more weight to longer, more thorough sources when figures conflict.",
      "The search query that found each source, so the coordinator can check why each figure was retrieved.",
      "A credibility ranking for each source, so synthesis can prefer the more authoritative figure when two sources disagree."
    ],
    "optionNotes": [
      "Correct. Synthesis can then tell growth from disagreement.",
      "Length doesn't explain why two figures differ.",
      "That helps auditing, but not with telling old from new.",
      "Both sources were right for their own year."
    ],
    "correct": 0,
    "answer": "Require subagents to include a publication or data-collection date for every claim or figure in their structured output. Synthesis can then interpret differences over time correctly instead of misreading them as contradictions. Word counts, search queries and credibility rankings don't show when a figure was measured.",
    "doc": null
  },
  {
    "id": 300,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.2",
    "question": "Your process_refund MCP tool returns the string \"Operation failed\" for every failure: when the payment gateway times out, when the order is outside the refund window, and when the agent lacks permission for that store. The agent retries all three the same way, three times each, and customers wait while it retries refunds policy will never allow. Which TWO fields should the error payload include so the agent can decide what to do? (Select TWO.)",
    "options": [
      "An errorCategory field that separates transient, validation, business and permission failures.",
      "An isRetryable boolean that says whether calling the tool again could succeed.",
      "The upstream service's raw stack trace, giving the agent the most diagnostic detail possible.",
      "An attemptCount, which the agent compares against a retry limit before it gives up.",
      "An internalRuleId pointing to the exact backend policy clause or gateway code that caused the failure."
    ],
    "optionNotes": [
      "Correct. The category tells the agent what kind of problem it faces.",
      "Correct. It stops retries on failures that can never succeed.",
      "A stack trace doesn't tell the agent what to do next.",
      "Counting attempts still retries failures that can't succeed.",
      "An internal code means nothing to the agent or the customer."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Uniform error strings give the agent nothing to reason with, so it retries a policy violation as eagerly as a timeout. errorCategory says what kind of failure happened, and isRetryable says whether trying again can help. A stack trace, an attempt counter or an internal rule ID don't change the agent's decision.",
    "doc": {
      "label": "Handle tool calls: Handling errors with is\\_error",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-errors-with-is-error"
    }
  },
  {
    "id": 301,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.5",
    "question": "Company policy requires a human to approve any refund above $500. Your system prompt states this, and the process_refund tool description repeats it. Even so, audit logs show the agent processed refunds above the limit on its own in about 3% of eligible cases, mostly when customers were upset and pushing hard. The compliance team wants zero cases going forward. What change makes compliance reliable?",
    "options": [
      "Add a hook that intercepts process_refund, blocks any amount above $500, and sends the case to the escalate_to_human workflow.",
      "State the $500 limit more forcefully in the system prompt, mark it as critical, and repeat it in every tool description.",
      "Add few-shot examples to the system prompt that show the agent escalating refunds above $500 instead of processing them.",
      "Set temperature to 0, so that the agent follows the stated refund policy the same way every time."
    ],
    "optionNotes": [
      "Correct. The hook enforces the limit in code, and a pushy customer can't talk it out of blocking.",
      "Stronger wording is still guidance. The 3% shows guidance fails under pressure.",
      "Examples help the model, but they can't guarantee zero violations.",
      "Temperature controls randomness, not rule enforcement."
    ],
    "correct": 0,
    "answer": "Prompt guidance, however emphatic, has a non-zero failure rate, and 3% on financial operations is that failure rate showing up. When a rule needs guaranteed compliance, enforce it in code: a tool-call interception hook blocks refunds above $500 and redirects them to human escalation. Stronger wording, examples and temperature only lower the odds.",
    "doc": {
      "label": "Agent SDK hooks: Add context and block a tool",
      "url": "https://code.claude.com/docs/en/agent-sdk/hooks#add-context-and-block-a-tool"
    }
  },
  {
    "id": 302,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.1",
    "question": "A billing dispute with your support agent runs past 40 turns, and the conversation history is progressively summarized to stay within context. Late in the session, the agent tells the customer their refund is \"around $200\", though the customer stated $247.83 at the start, and it has lost the order date entirely. The customer asks for a supervisor. What is the most effective fix?",
    "options": [
      "Keep amounts, dates, order numbers and statuses in a case facts block sent with every prompt, outside the summary.",
      "Summarize more often, so each summary covers fewer turns and is less likely to round off exact figures like $247.83.",
      "Move to a model with a larger context window and stop summarizing, so every figure stays in the history word for word.",
      "Tell the summarizer to preserve all of the important details."
    ],
    "optionNotes": [
      "Correct. Exact values never pass through the lossy summary.",
      "More frequent summaries compress the details faster, not slower.",
      "Long enough disputes outgrow that too, and costs rise every turn.",
      "A vague instruction doesn't stop exact numbers from being rounded off."
    ],
    "correct": 0,
    "answer": "Progressive summarization reliably degrades this kind of information: exact numbers, dates and IDs get turned into vague phrases like \"around $200.\" The fix is to keep those facts out of the summary altogether, in a structured block that is sent again word for word on every turn. Summarizing more often makes it worse, and a bigger window only delays the problem.",
    "doc": {
      "label": "Memory tool: Using with compaction",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool#using-with-compaction"
    }
  },
  {
    "id": 303,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.2",
    "question": "Your support agent's escalation logic is being rewritten after complaints in both directions: some customers were handed to humans too early, and others couldn't get a human at all. The support lead asks for a short list of situations that should always go to a person right away, without further attempts by the agent. Which TWO situations should escalate to a human immediately? (Select TWO.)",
    "options": [
      "The customer explicitly asks to speak to a human.",
      "The policy is silent on the request, for example a competitor price match when policy only covers your own site.",
      "The agent's self-reported confidence in its planned response falls below 0.7.",
      "Sentiment analysis on the customer's messages detects frustration above a set threshold.",
      "The customer's first message raises more than one separate issue in a single turn."
    ],
    "optionNotes": [
      "Correct. An explicit request should be honored right away.",
      "Correct. The agent has no basis to decide.",
      "Self-reported confidence is an unreliable signal.",
      "Frustration doesn't mean the case is beyond the agent.",
      "The agent can handle several issues one at a time."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "An explicit request for a human should be honored immediately, not met with another attempt by the agent. A policy gap is the other clear trigger: the agent has no basis to decide, so improvising is the worst option. Self-reported confidence and sentiment are the two signals the exam guide calls unreliable, and several issues in one message are just more work.",
    "doc": null
  },
  {
    "id": 304,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "A new engineer reports that Claude Code ignores the team's testing conventions and writes tests with the wrong fixture pattern every time. The senior developer who wrote those conventions says they work perfectly on their own machine, and shows a session that follows them exactly. Both engineers are on the same branch with the same repository files. What is the most likely cause?",
    "options": [
      "The conventions are in the senior developer's ~/.claude/CLAUDE.md, which is user-level and never shared through version control.",
      "The new engineer needs to run /memory once, to load the project's configuration for the first time.",
      "CLAUDE.md isn't read on a fresh clone until the repository has at least one commit from that user.",
      "The conventions are longer than the CLAUDE.md size limit, so they are being cut off without warning."
    ],
    "optionNotes": [
      "Correct. Works for the author but nobody else is the sign of user-level configuration.",
      "/memory shows what's loaded. It isn't a step that loads anything.",
      "There's no such rule. CLAUDE.md loads on any clone.",
      "That would affect the senior developer too."
    ],
    "correct": 0,
    "answer": "Works for the author, not for anyone else, is the signature of user-level configuration. Instructions in ~/.claude/CLAUDE.md apply only on that person's machine and aren't in version control, so a teammate's clone gets nothing. Moving them to the project-level CLAUDE.md shares them with everyone. /memory is a diagnostic, not a loader, and the other explanations would affect both developers.",
    "doc": {
      "label": "Memory and CLAUDE.md: Choose where to put CLAUDE.md files",
      "url": "https://code.claude.com/docs/en/memory#choose-where-to-put-claude-md-files"
    }
  },
  {
    "id": 306,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.4",
    "question": "A production bug report includes a clear stack trace pointing at one function: a date field isn't checked for null before it is formatted, so the invoice page crashes for customers with no billing date. You ask Claude Code to fix it, and the fix is a single conditional in one file, plus a test. A teammate says every production change should start in plan mode. Which approach fits?",
    "options": [
      "Direct execution, because the change is simple, the scope is clear, and there's one obvious way to do it.",
      "Plan mode, because any change to production code deserves an explicit plan first.",
      "Plan mode, to explore whether other call sites have the same hidden bug before touching anything.",
      "Direct execution, but only after an Explore subagent has mapped the file's dependencies and confirmed the fix is safe."
    ],
    "optionNotes": [
      "Correct. Direct execution fits small, well-understood fixes.",
      "Plan mode is for complex or uncertain changes, not every change.",
      "That's a separate question. It shouldn't hold up a clear fix.",
      "That's discovery work a one-line null check doesn't need."
    ],
    "correct": 0,
    "answer": "Plan mode is worth its overhead for changes with architectural implications: large-scale changes, several valid approaches, structural decisions, or edits across many files. A one-line null check with a stack trace pointing at the line has none of that, so direct execution fits. Planning every production change turns it into ritual.",
    "doc": {
      "label": "Manage costs: Work efficiently on complex tasks",
      "url": "https://code.claude.com/docs/en/costs#work-efficiently-on-complex-tasks"
    }
  },
  {
    "id": 308,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.3",
    "question": "Your research system's synthesis subagent writes reports that leave out findings the web-search subagent clearly retrieved. You can see the missing findings, with their URLs, in the search subagent's output. The coordinator starts synthesis with the prompt \"Synthesize the research findings.\" Nothing in the synthesis prompt mentions any specific source, and the reports cite only a few well-known sites. What is the root cause?",
    "options": [
      "Subagents don't inherit the coordinator's conversation history, so the search results must be passed in the synthesis prompt.",
      "The synthesis subagent's context window is too small for every finding, so the later results are being cut off without notice.",
      "The search subagent isn't writing its results to the shared memory store that the synthesis subagent reads its inputs from.",
      "The coordinator's system prompt doesn't describe the synthesis role in enough detail for it to know which findings to use."
    ],
    "optionNotes": [
      "Correct. \"The research findings\" names material the synthesis subagent was never given.",
      "Nothing was cut off. The findings were never sent to the synthesis subagent at all.",
      "Subagents have no shared memory by default. Context has to be passed in the prompt.",
      "No description can help a subagent use findings it can't see."
    ],
    "correct": 0,
    "answer": "Subagents run in isolated contexts. They don't inherit the coordinator's history or see what sibling subagents returned. \"Synthesize the research findings\" refers to material the synthesis subagent never received, so it writes from general knowledge. The fix is to include the search results, ideally as structured data with sources, in its prompt. Context size, shared memory and role descriptions aren't the cause.",
    "doc": {
      "label": "Agent SDK subagents: What subagents inherit",
      "url": "https://code.claude.com/docs/en/agent-sdk/subagents#what-subagents-inherit",
      "note": "The docs now call this tool Agent; the exam guide calls it Task."
    }
  },
  {
    "id": 309,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.6",
    "question": "While analyzing sources on the size of a software market, your document-analysis subagent finds two credible reports that give very different figures, 4.1 billion dollars and 6.3 billion. The coordinator, which has the full picture of the research, is responsible for how conflicts appear in the final report. Which TWO actions should the subagent take before passing its results on? (Select TWO.)",
    "options": [
      "Keep both figures with explicit source attribution, so the coordinator can reconcile them.",
      "Attach the publication or collection date to each figure, so change over time isn't misread as a conflict.",
      "Keep the figure from the newer report, and drop the older estimate to avoid passing on conflicting numbers.",
      "Average the two figures and note the spread, so synthesis receives a single reconciled market estimate.",
      "Rank both reports by publisher authority, and pass on only the higher-ranked figure to keep things simple."
    ],
    "optionNotes": [
      "Correct. The decision stays with the coordinator.",
      "Correct. Dates show whether it's a real disagreement.",
      "Newer isn't always right, and the coordinator loses the evidence.",
      "The average appears in neither source.",
      "The subagent shouldn't be the one to resolve it."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Conflicting data from credible sources is information, not noise, and the analysis subagent is the wrong place to resolve it, because it doesn't have the coordinator's full picture. Keep both values with attribution, and add dates, since two figures that look contradictory are often just measured at different times. Picking, averaging or ranking throws evidence away.",
    "doc": {
      "label": "Prompting best practices: Research and information gathering",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#research-and-information-gathering"
    }
  },
  {
    "id": 310,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.5",
    "question": "Your developer-productivity agent must find every caller of a function named computeTax in a large, unfamiliar codebase of about 2,000 files, before changing its signature. The function lives in billing/tax.ts, but callers could be anywhere, including tests and scripts. The agent's context needs to last for the refactor that follows. Which built-in tool is the right place to start?",
    "options": [
      "Grep, to search file contents for the function name across the codebase.",
      "Glob, to find files whose names suggest they deal with tax logic.",
      "Read, applied to every file in the repository to build a complete picture before answering.",
      "Bash, to run the test suite and watch which tests exercise the function."
    ],
    "optionNotes": [
      "Correct. Finding every place a name appears is exactly a content search.",
      "Callers can be in files with any name. Glob only matches paths.",
      "That exhausts the context the refactor needs and doesn't scale.",
      "Tests show some callers, not all of them, and miss untested code."
    ],
    "correct": 0,
    "answer": "Grep searches file contents for a pattern, which is exactly the job of finding every place a name appears. Glob matches file paths, so it only finds files named for tax. Reading every file first is the anti-pattern the guide warns against, because it uses up context and doesn't scale. Start with Grep, then Read the matches selectively.",
    "doc": {
      "label": "Tools reference: Grep tool behavior",
      "url": "https://code.claude.com/docs/en/tools-reference#grep-tool-behavior",
      "note": "On macOS, Linux and WSL, Claude Code now leaves Glob and Grep out by default and searches with find and grep through Bash."
    }
  },
  {
    "id": 312,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.4",
    "question": "Before doing any real work, your developer-productivity agent spends about a dozen tool calls finding out what data exists: listing issue trackers, probing for database schemas, and enumerating available documents. On simple tasks, this discovery takes longer than the task itself. The same catalog of systems rarely changes from week to week. Which MCP capability most directly reduces this overhead?",
    "options": [
      "Expose the content catalog, such as issue summaries, doc hierarchies and schemas, as MCP resources the agent can see without exploring.",
      "Define more fine-grained discovery tools, one per kind of data, so each discovery step takes one call instead of several.",
      "Move the agent to a model with a larger context window, so all the discovery results fit without crowding the task.",
      "Cache the results of the discovery calls between sessions, so the dozen calls only happen the first time."
    ],
    "optionNotes": [
      "Correct. Resources give the agent a map at the start instead of building one call by call.",
      "That speeds up exploration but doesn't remove it.",
      "That makes room for the waste instead of removing it.",
      "The agent still has to make the calls the first time and whenever the cache expires."
    ],
    "correct": 0,
    "answer": "MCP resources exist to give an agent visibility into available data without exploratory calls. Exposing the catalog as resources means the agent starts with a map. More fine-grained tools only speed up exploration, a bigger context window makes room for waste, and caching still needs the discovery calls at some point.",
    "doc": {
      "label": "Claude Code MCP: Use MCP resources",
      "url": "https://code.claude.com/docs/en/mcp#use-mcp-resources"
    }
  },
  {
    "id": 313,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.3",
    "question": "Your developer-productivity agent has grown to 18 tools covering code search, git operations, ticket management, deployment and documentation. Tool selection has become unreliable: last week it reached for a deployment tool during a code review, and it often searches tickets when asked to search code. The team lead asks for the most effective first move. What is it?",
    "options": [
      "Give each agent only the tools its role needs, about four or five, instead of exposing all 18 to every agent.",
      "Expand the system prompt with detailed guidance on which of the 18 tools to use when, including when deployment is off-limits.",
      "Set tool_choice to any, so the model must commit to a tool every turn instead of hesitating between similar options.",
      "Add a routing layer that reads each request and picks the right tool from the 18 before the agent sees it."
    ],
    "optionNotes": [
      "Correct. Fewer relevant tools mean fewer ways to choose wrong.",
      "That tries to compensate in prose for a choice that's simply too large.",
      "That forces a call. It doesn't make the choice any better.",
      "That's a brittle keyword router that bypasses the model's understanding."
    ],
    "correct": 0,
    "answer": "Tool selection gets less reliable as the set of tools grows, since every extra tool is another way to be wrong. Giving each agent only the tools its role requires is the direct fix, and it's why specialized agents do better than one agent holding everything. Prompt guidance, forcing a call, or an outside router don't shrink the choice.",
    "doc": {
      "label": "Agent SDK loop: Keep context efficient",
      "url": "https://code.claude.com/docs/en/agent-sdk/agent-loop#keep-context-efficient"
    }
  },
  {
    "id": 314,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.6",
    "question": "Your CI job runs Claude Code to review pull requests. Sometimes the job hangs until the runner times out after 30 minutes. When it does finish, the output is prose that your posting script can't turn into inline comments, so the findings are dumped into one long comment nobody reads. Which TWO flags address these problems? (Select TWO.)",
    "options": [
      "-p (--print), to run non-interactively so the job never waits for input.",
      "--output-format json, together with --json-schema, to produce structured findings a script can parse.",
      "--resume, to continue the previous review session from one CI run to the next.",
      "--verbose, to show more diagnostic detail in the CI logs.",
      "--continue, to move past interactive prompts automatically without waiting for input."
    ],
    "optionNotes": [
      "Correct. That fixes the hang.",
      "Correct. That fixes the unparseable prose.",
      "That doesn't affect hanging or output format.",
      "More log detail doesn't stop the hang or structure the output.",
      "--continue reopens the latest session. It doesn't skip prompts."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Each symptom needs its own flag. Without -p, Claude Code runs interactively and waits for input a CI runner never provides, which is the hang. --output-format json with --json-schema turns the output into a structure your script can parse and post as inline comments. --resume and --continue are about sessions, and --verbose only adds logs.",
    "doc": {
      "label": "Run Claude Code programmatically: Get structured output",
      "url": "https://code.claude.com/docs/en/headless#get-structured-output"
    }
  },
  {
    "id": 315,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.1",
    "question": "Your automated reviewer's \"comment accuracy\" category produces so many false positives, mostly complaints about wording, that developers now ignore all of the bot's findings, including the security ones that are usually right. A security bug the bot correctly flagged last week was merged anyway. What is the most effective response?",
    "options": [
      "Turn the category off while rewriting it to flag only comments the code contradicts.",
      "Tell the reviewer to be conservative, and only report high-confidence findings in the comment-accuracy category.",
      "Have the model give each finding a confidence score, and drop comment-accuracy findings below a fixed cutoff.",
      "Move the review pipeline to a larger model, so better code understanding reduces false-positive comment findings."
    ],
    "optionNotes": [
      "Correct. That restores trust now and fixes the vague criterion.",
      "Vague instructions like this barely change precision.",
      "Self-reported confidence is poorly calibrated, so the noise remains.",
      "The problem is the undefined criterion, not model capacity."
    ],
    "correct": 0,
    "answer": "The root cause is a vague instruction: \"comment accuracy\" invites style nitpicks. Defining a clear boundary, flagging only when a comment claims behavior the code contradicts, fixes it, and temporarily disabling the category stops it from eroding trust in the accurate security findings meanwhile. Vague caution, confidence cutoffs or a bigger model don't define the boundary.",
    "doc": {
      "label": "Customize Code Review: Choose what to write in REVIEW\\.md",
      "url": "https://code.claude.com/docs/en/code-review-customize#choose-what-to-write-in-review-md"
    }
  },
  {
    "id": 316,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "Your invoice-extraction schema marks vendor_tax_id as a required string. Many invoices from small suppliers simply don't print a tax ID, and for those the model returns plausible-looking but entirely invented values. The finance team discovered this when a tax filing was rejected for an ID that doesn't exist. What is the correct fix?",
    "options": [
      "Make the field optional or nullable, so the model can return null instead of inventing a value to satisfy the schema.",
      "Add a system prompt rule telling the model never to make up a tax ID and to copy it only when it's printed.",
      "Set the temperature to 0, so the model stops generating creative values.",
      "Retry with a reworded prompt whenever the tax ID fails a format check, until a valid-looking one comes back."
    ],
    "optionNotes": [
      "Correct. The model needs an honest way to say the ID isn't there.",
      "A prompt rule fights the schema, which still demands a value.",
      "Zero temperature still has to produce something for a required field.",
      "That rewards a more convincing invented ID."
    ],
    "correct": 0,
    "answer": "A required field is a contract the model will honor: told that vendor_tax_id must be present, it produces something shaped like a tax ID whether or not the document has one. Making the field nullable gives it a truthful way to report absence. A prompt rule fights the schema, temperature doesn't remove the requirement, and format-based retries reward better-looking inventions.",
    "doc": {
      "label": "Agent SDK structured outputs: Example: TODO tracking agent",
      "url": "https://code.claude.com/docs/en/agent-sdk/structured-outputs#example-todo-tracking-agent"
    }
  },
  {
    "id": 317,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.4",
    "question": "Your validation-retry loop resends failed extractions along with the specific validation error. It reliably fixes malformed output. But a subset of shipping documents loops until it hits the retry limit every time, using tokens on each attempt. You inspect them, and the required customs_code field doesn't appear anywhere in those documents. What should you conclude?",
    "options": [
      "Retries can't recover information that isn't in the source. Detect that case and send those documents out of the loop.",
      "The retry prompt needs few-shot examples showing how to find hard-to-spot fields in footers, stamps and attachments.",
      "The schema validation is misconfigured, and is rejecting extractions that are actually valid for these documents.",
      "The retry limit is too low for these documents, and should be raised so the loop has enough tries to succeed."
    ],
    "optionNotes": [
      "Correct. Format mistakes are worth retrying, missing information isn't.",
      "The field isn't hidden. It isn't there at all.",
      "The validator is right. The required value is missing.",
      "More tries can't produce information that doesn't exist."
    ],
    "correct": 0,
    "answer": "Retry with error feedback works when the model had the information and got the output wrong, such as format mismatches or fields in the wrong place. It can't work when the information isn't in the source. Telling those two failures apart is the point: send source-absent cases out of the loop, as null or for review, instead of retrying.",
    "doc": {
      "label": "Agent SDK structured outputs: Error handling",
      "url": "https://code.claude.com/docs/en/agent-sdk/structured-outputs#error-handling"
    }
  },
  {
    "id": 318,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.5",
    "question": "Your extraction system makes real-time Claude calls for every workload. The team wants to move some of them to the Message Batches API to save about half the cost, without slowing anyone down or breaking any workflow. Five workloads are on the list, and you're asked which ones can move safely. Which TWO of these extraction workloads are a good fit for batch processing? (Select TWO.)",
    "options": [
      "A nightly job that extracts fields from the day's 20,000 scanned invoices, so finance has them the next morning.",
      "A weekly re-extraction of the signed-contract archive after a new field was added to the schema.",
      "An intake step that has to extract and check a shipping manifest before the warehouse will accept a delivery at the dock.",
      "An upload form that fills in the extracted fields while the user waits on the page to confirm them.",
      "An extraction where Claude calls a lookup_vendor tool partway through and uses the result before writing the record."
    ],
    "optionNotes": [
      "Correct. Nobody is waiting on any single invoice overnight.",
      "Correct. A weekly background job can wait for the batch window.",
      "A truck is waiting at the dock, so this can't wait hours.",
      "The user is waiting on the page.",
      "A batch request can't run tools partway through and continue."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "The Message Batches API trades latency for about 50% lower cost, with up to 24 hours of processing and no guaranteed latency. That suits work nobody is waiting on, like a nightly invoice run or a weekly archive re-extraction. A dock check and a form with a waiting user can't absorb the delay, and a batch request can't run tools partway through.",
    "doc": {
      "label": "Message Batches: How the Message Batches API works",
      "url": "https://platform.claude.com/docs/en/build-with-claude/batch-processing#how-the-message-batches-api-works"
    }
  },
  {
    "id": 319,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.5",
    "question": "Your extraction pipeline reports 97% overall accuracy against a labeled validation set covering invoices, receipts and customs forms. The operations team wants to cut human review substantially on the strength of that number, starting next month. Customs forms are only 4% of the volume, but errors there are the most expensive. What must you check first?",
    "options": [
      "Break accuracy down by document type and field, since an average can hide weak spots.",
      "Raise the confidence threshold for automatic acceptance until the measured overall accuracy reads above 99%.",
      "Make the validation set larger, so the 97% figure is more statistically reliable.",
      "Measure accuracy again on a larger model, to confirm the 97% isn't specific to the current model."
    ],
    "optionNotes": [
      "Correct. Customs forms could be failing behind the average.",
      "A higher overall figure can still hide one failing segment.",
      "A more precise average is still an average.",
      "That doesn't show how each document type performs."
    ],
    "correct": 0,
    "answer": "A single overall number averages over everything, so it can hide a document type that extracts at 60% or a field that's almost never right, as long as the common cases carry the mean. Before removing human review, confirm accuracy holds in every segment you're about to stop reviewing. A higher threshold, a bigger set or another model don't show that.",
    "doc": {
      "label": "Ticket routing guide: Establish success criteria",
      "url": "https://platform.claude.com/docs/en/about-claude/use-case-guides/ticket-routing#establish-success-criteria"
    }
  },
  {
    "id": 320,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.4",
    "question": "You moved invoice extraction to tool_use with a strict JSON schema, and malformed JSON has disappeared completely. But the accounting system still rejects about 4% of invoices, because the extracted line items don't add up to the extracted total. The team lead asks whether the schema migration failed. What does this tell you, and what addresses it?",
    "options": [
      "Strict schemas fix syntax errors, not wrong values. Extract a calculated_total next to the stated_total, and flag any difference.",
      "The schema is missing a total field, so the model works out a total from the line items and sometimes gets the sum wrong.",
      "tool_choice should be set to \"any\" instead of naming the extraction tool, so the model calls it more carefully.",
      "The model needs a larger context window, to keep the whole invoice in view while it adds up the line items."
    ],
    "optionNotes": [
      "Correct. A check on the values catches what the schema can't.",
      "The total is extracted already. The values disagree.",
      "Tool choice has nothing to do with whether the numbers are right.",
      "Invoices fit in the context already. This is a value check problem."
    ],
    "correct": 0,
    "answer": "A strict schema guarantees the shape of the output, with every required field present and every type correct, which is why the syntax errors are gone. It guarantees nothing about whether the values are right. Line items that don't add up to the total are valid JSON with wrong numbers, and catching them needs a check such as calculated_total beside stated_total.",
    "doc": {
      "label": "Structured outputs: Why use structured outputs",
      "url": "https://platform.claude.com/docs/en/build-with-claude/structured-outputs#why-use-structured-outputs"
    }
  },
  {
    "id": 321,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.1",
    "question": "Your team's coding agent helps engineers with multi-step refactors. Its loop ends as soon as the assistant's text contains a phrase like \"I'm done\" or \"task complete\". Engineers report that it sometimes stops in the middle of a change and leaves the build broken. One trace shows the agent wrote \"The first step is complete, now updating the callers\" alongside a tool call, and the loop ended right there with four call sites still unchanged. What should decide when the loop ends?",
    "options": [
      "Keep looping while stop_reason is tool_use, run the tools each time, and end the loop when stop_reason is end_turn.",
      "Add more completion phrases to the list, and only accept them when they appear at the very end of the message.",
      "Cap the loop at ten iterations and return whatever the agent has produced once it reaches the cap.",
      "Have the model add a JSON field such as {\"done\": true} to its final message, and parse that field to stop the loop."
    ],
    "optionNotes": [
      "Correct. stop_reason is the structured signal for whether Claude wants another tool or has finished.",
      "Still reads text to guess intent. Claude can narrate progress at the end of a message too.",
      "A cap knows nothing about the task, so it truncates long refactors. It's a safety net, not the stop signal.",
      "A self-reported flag can be forgotten or set early. The API already reports this in stop_reason."
    ],
    "correct": 0,
    "answer": "The API tells you whether Claude is finished: stop_reason is \"tool_use\" when it wants another tool and \"end_turn\" when it has nothing left to do. Matching phrases is the named anti-pattern, and the trace shows why: \"the first step is complete\" is progress narration. A longer phrase list or a self-reported JSON flag still depends on what Claude writes, and an iteration cap cuts off real work.",
    "doc": {
      "label": "How tool use works: The agentic loop (client tools)",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works#the-agentic-loop-client-tools"
    }
  },
  {
    "id": 322,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.1",
    "question": "A customer asks your support agent where their order is. Claude's response comes back with stop_reason \"tool_use\" and a request to call lookup_order, which your application runs against the order backend. To save tokens, a teammate proposes sending only the tool result in the next request, on the theory that the API already has the earlier turns. What must the next API request to Claude contain?",
    "options": [
      "The full conversation so far, including the assistant turn with the tool_use block, then a user turn with the matching tool_result.",
      "Only the tool_result block with the matching id, because the API already stored the assistant's tool_use block on its side.",
      "A new conversation that holds only the tool result, to keep the context small and the request cheap.",
      "The customer's original message with lookup_order's output added to it as plain text, so Claude reads both in one user turn."
    ],
    "optionNotes": [
      "Correct. A tool_result only makes sense next to the tool_use it answers, and the API keeps no history for you.",
      "The API stores nothing between requests. Without the tool_use turn, the result has nothing to pair with.",
      "That drops the customer's question and the call it answers, so Claude can't make sense of the data.",
      "That loses the tool_use and tool_result pairing, and the API rejects the unanswered tool call."
    ],
    "correct": 0,
    "answer": "A tool_result is a reply to a specific tool_use, matched by id, and that tool_use lives in the assistant turn. Because the API is stateless, the whole conversation, including that assistant turn, must be sent with the result. Sending only the result, starting fresh, or pasting the output as text all break the pairing or lose the context.",
    "doc": {
      "label": "Handle tool calls: Handling results from client tools",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-results-from-client-tools"
    }
  },
  {
    "id": 323,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.1",
    "question": "Your team capped the developer agent's loop at five iterations after one bad week of runaway costs. Since then, complex tasks return half-finished work with no error. One refactor stopped after editing three of seven files, and the engineer only noticed when the build failed in review. The team lead asks what job the five-iteration cap should actually be doing in the loop. What is the right role for an iteration cap?",
    "options": [
      "stop_reason should decide when work is done. The cap is only a safety backstop against loops that never end.",
      "The cap is the right mechanism, but it's set too low. Raise it to fifty so complex tasks fit while costs stay bounded.",
      "Keep the cap at five, and tell the model in the system prompt to finish all its work within five iterations.",
      "It has no role. Remove the cap entirely, since a well-built agent always reaches end_turn and stops by itself."
    ],
    "optionNotes": [
      "Correct. The cap guards against runaway loops. Completion comes from stop_reason reaching end_turn.",
      "A higher cap still stops work by count, not by completion. Large tasks hit it later instead.",
      "That pushes Claude to rush or skip steps. The task's size doesn't change because of a prompt.",
      "Removing the safety net brings back the runaway risk that caused the cap in the first place."
    ],
    "correct": 0,
    "answer": "An iteration cap as the main stopping rule is an anti-pattern: it fires at five whether the task is finished or halfway done, which is the silent truncation the team sees. Let stop_reason decide completion and keep a cap only as a circuit breaker for loops that never end. Raising the cap moves the problem, a prompt rule can't shrink the task, and removing the cap entirely loses the protection against runaway cost.",
    "doc": {
      "label": "Agent SDK loop: Turns and messages",
      "url": "https://code.claude.com/docs/en/agent-sdk/agent-loop#turns-and-messages"
    }
  },
  {
    "id": 324,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.1",
    "question": "Your support agent routes requests with a hand-written decision tree: if the message contains \"refund\", call process_refund; if it contains \"where is\", call lookup_order. Customers phrase things in many ways, and routing accuracy has stopped improving at about 70%. One failed example reads, \"I still haven't got the jacket I paid for twice.\" The team keeps adding keywords, and each new one breaks an old case. What does a model-driven agentic loop offer instead?",
    "options": [
      "Claude picks each tool by reasoning over the full conversation at every turn, instead of branching on surface keywords.",
      "It calls every tool in parallel on each turn and then lets the model keep the most relevant result, so no phrasing is missed.",
      "It replaces the separate tools with one general support tool, so there is no routing decision left to get wrong.",
      "It guarantees that each tool is called at most once in a conversation, which prevents the duplicate calls a decision tree makes."
    ],
    "optionNotes": [
      "Correct. The model reads meaning, so a message with no trigger words still gets the right tools.",
      "Running every tool wastes calls, and a refund tool must never run just in case.",
      "That hides the choice inside one tool instead of letting Claude make it from the context.",
      "Nothing about the loop limits calls per tool. That isn't what fixes the routing."
    ],
    "correct": 0,
    "answer": "The decision tree matches strings, not meaning, so \"I still haven't got the jacket I paid for twice\" matches neither rule although it needs both an order lookup and probably a refund. In a model-driven loop, Claude reads the whole context and picks the next tool from what it has learned. Calling every tool is wasteful and risky, merging tools hides the decision, and the loop makes no promise about calls per tool.",
    "doc": {
      "label": "How tool use works: The tool-use contract",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works#the-tool-use-contract"
    }
  },
  {
    "id": 325,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.1",
    "question": "You are writing the control loop for your team's developer-productivity agent, which runs Read, Grep, Bash and a test runner to fix failing builds. An early prototype stopped whenever Claude wrote \"done\", and another stopped as soon as the tests passed, even when Claude still planned to clean up a temporary file. You want rules that hold for every kind of developer task. Which TWO practices should govern when the loop continues and when it ends? (Select TWO.)",
    "options": [
      "Scan the assistant's text blocks for words such as \"done\" or \"finished\" to detect that the task is complete.",
      "Use a fixed iteration cap as the main stopping rule, set high enough for typical developer tasks.",
      "Keep looping while stop_reason is tool_use, and end the loop when stop_reason is end_turn.",
      "Add each tool_result to the conversation history, so the model can decide whether more work is needed.",
      "End the loop automatically when a test-runner result reports zero failing tests, without waiting for the model."
    ],
    "optionNotes": [
      "Text can narrate progress mid-task. Parsing it is the anti-pattern the prototype already hit.",
      "A cap stops by count, not by completion. It belongs only as a safety net.",
      "Correct. stop_reason is the API's signal for whether Claude wants another tool.",
      "Correct. Claude needs every result in context to judge what to do next.",
      "Passing tests may not be the whole task. The model decides, after seeing the result."
    ],
    "correct": [
      2,
      3
    ],
    "answer": "A reliable loop uses stop_reason: continue on \"tool_use\", stop on \"end_turn\". Each tool_result goes into the history so Claude can decide whether more work remains. Reading text for completion words mistakes narration for completion, a fixed cap cuts off long tasks, and stopping on green tests takes the decision away from the model when the task may include more steps.",
    "doc": {
      "label": "How tool use works: The agentic loop (client tools)",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works#the-agentic-loop-client-tools"
    }
  },
  {
    "id": 326,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.1",
    "question": "To save tokens, your support agent's loop sends the model only the most recent tool result on each turn, not the conversation built up so far. After the change, average tokens per request fell by a third, but traces show the agent calling lookup_order and get_customer again for data it fetched two turns earlier, and some conversations now take twice as many turns. A teammate thinks the model's context window is too small. Why is the agent repeating calls?",
    "options": [
      "The conversation history is the agent's record of what it already learned. Dropping it erases that record, so Claude asks again.",
      "The model needs a larger context window to hold several tool results, so it quietly drops older ones and asks for them again.",
      "Tool results are only valid in the turn they arrive, so the model rightly fetches fresh data to avoid acting on stale records.",
      "Tool definitions have to be sent again on every request, or the model forgets which tools it has already used."
    ],
    "optionNotes": [
      "Correct. Results stay useful only if they stay in the messages Claude sees on each request.",
      "Nothing is being dropped by the model. The harness stopped sending the results.",
      "Data from two turns ago isn't stale. The model repeats the call because it can't see the old result.",
      "Tool definitions are already sent each time. They don't record which calls were made."
    ],
    "correct": 0,
    "answer": "The agent's memory of its own work is the conversation history. Each tool result is added so the next turn can build on it. Remove it and every turn starts blind, so Claude asks again for data it already had. A bigger context window isn't the issue because the harness stopped sending the data, and fresh tool definitions don't record past calls. Trim tool output instead of dropping history.",
    "doc": {
      "label": "Build a tool-using agent: Ring 2: The agentic loop",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/build-a-tool-using-agent#ring-2-the-agentic-loop"
    }
  },
  {
    "id": 327,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.5",
    "question": "Your support agent reaches three backends through MCP tools. One returns Unix epoch timestamps, one returns ISO 8601 strings, and one returns numeric status codes such as 3 for shipped and 7 for delivered. The agent misreads dates and order statuses. Yesterday it told a customer a delivered order was still on its way. Where should the normalization happen?",
    "options": [
      "In a PostToolUse hook that rewrites each tool's result into one consistent shape before the model sees it.",
      "In the system prompt, with a section that describes each backend's formats so the model can convert values while it reasons.",
      "In each tool's description, documenting the date and status format the tool returns so the model knows what to expect.",
      "In a post-processing step that checks and corrects the agent's final answer before it's shown to the customer."
    ],
    "optionNotes": [
      "Correct. Normalizing once, in code, means the model only sees one format.",
      "That makes conversion an ongoing reasoning task that can still go wrong.",
      "Knowing the format doesn't stop the model from converting it wrongly.",
      "By then the agent has already reasoned from the misread data."
    ],
    "correct": 0,
    "answer": "PostToolUse hooks exist for this: intercept a tool's result and transform it before the model processes it. Normalizing once in code means the model only ever sees one representation and can't misread the others. Describing the formats in the prompt or tool descriptions leaves the conversion to the model, and fixing the final answer comes after the reasoning already went wrong.",
    "doc": {
      "label": "Agent SDK hooks: Outputs",
      "url": "https://code.claude.com/docs/en/agent-sdk/hooks#outputs"
    }
  },
  {
    "id": 328,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.5",
    "question": "Your support agent can call a third-party summarization tool to shorten long ticket histories before escalation. A compliance rule says customer personal data returned by get_customer, such as home address and phone number, must never be sent to that outside tool. Last month an audit found an address inside a summarization request. Where do you enforce this rule?",
    "options": [
      "Intercept the outgoing tool call and block or redact the personal data before the call runs.",
      "Add \"never send personal data to the summarizer\" to the system prompt, with a few examples of correct behavior.",
      "Check the agent's final response and redact any personal data before it's shown to the user.",
      "Remove the summarization tool from the agent entirely, so no data can ever be sent to it."
    ],
    "optionNotes": [
      "Correct. The rule is about what leaves your system, so enforce it at that boundary, in code.",
      "A prompt rule with examples still fails sometimes, which means data eventually leaks.",
      "The leak happens when the call goes out, long before the final response.",
      "That removes a useful tool when a check on the call would solve the problem."
    ],
    "correct": 0,
    "answer": "The rule is about what leaves your system, so it must be enforced where the call goes out. A hook that inspects outgoing tool calls can block or redact the data every time. A system-prompt rule is probabilistic, redacting the final response is too late, and removing the tool gives up its value.",
    "doc": {
      "label": "Agent SDK hooks: How hooks work",
      "url": "https://code.claude.com/docs/en/agent-sdk/hooks#how-hooks-work"
    }
  },
  {
    "id": 329,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.5",
    "question": "Your support agent must meet two requirements: (a) never issue a refund above $500 without human approval, and (b) always see order dates in one consistent format, whichever of three backends returned them. Recent audits found both requirements failing in a small share of sessions, and the team plans to fix both with Agent SDK hooks. Which TWO hook uses address these requirements? (Select TWO.)",
    "options": [
      "Intercept outgoing process_refund calls, block any above $500, and send them to the human escalation workflow.",
      "Use a PostToolUse hook to convert each backend's dates into one format before the model reads the result.",
      "State both rules in the system prompt, and reinforce each one with a few examples of correct behavior.",
      "Set temperature to 0, so the agent follows both rules the same way every time it runs.",
      "Write the $500 limit and the expected ISO 8601 date format into each tool's description and input schema."
    ],
    "optionNotes": [
      "Correct. That enforces requirement (a) before the call runs.",
      "Correct. That enforces requirement (b) on the result path.",
      "That's guidance, not a hook, and it already fails sometimes.",
      "Temperature doesn't enforce rules.",
      "Descriptions tell the model about the rules. They don't enforce them."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "These two hooks show both directions a hook can work in. Blocking the refund intercepts an outgoing call to enforce a business rule before it runs. Normalizing dates uses PostToolUse to transform incoming results before the model reasons over them. Prompts, examples, temperature and tool descriptions are all guidance with a non-zero failure rate.",
    "doc": {
      "label": "Agent SDK hooks: Outputs",
      "url": "https://code.claude.com/docs/en/agent-sdk/hooks#outputs"
    }
  },
  {
    "id": 330,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.5",
    "question": "Your team writes a refund rule into the process_refund tool's description: \"Do not call this tool for amounts over $500.\" The description is short, the rule is the first sentence, and the model clearly reads it, since it often mentions the limit to customers. Audits still find refunds above $500 being processed. A teammate wants to move the rule to the system prompt. Why do the violations continue?",
    "options": [
      "A description is guidance the model weighs, not a limit the system enforces. Only intercepting the call guarantees it.",
      "Tool descriptions are shortened before they reach the model, so a rule placed in a description is often cut off.",
      "Tool descriptions are only read when choosing a tool, never when building the tool's arguments.",
      "The rule must also be in the system prompt, because the model gives system-prompt rules more weight than anything in a tool description."
    ],
    "optionNotes": [
      "Correct. Text in a description or prompt shifts behavior. Code is what blocks the call.",
      "The rule is the first sentence and the model quotes it. Nothing is being cut.",
      "Descriptions inform the whole call. That isn't why the limit gets broken.",
      "Moving or repeating the text keeps it as guidance. Violations would continue."
    ],
    "correct": 0,
    "answer": "Everything written in a description or a prompt is input to a probabilistic decision. It shifts the model's behavior; it doesn't constrain it. A rule that must hold every time belongs in code between the model and the effect, such as a hook that inspects the call and refuses it. The description isn't being cut off, and moving the text to the system prompt keeps it as guidance.",
    "doc": {
      "label": "Claude Code best practices: Deterministic and non-deterministic instructions",
      "url": "https://code.claude.com/docs/en/best-practices#deterministic-and-non-deterministic-instructions"
    }
  },
  {
    "id": 331,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.5",
    "question": "You are reviewing your support agent's business rules to decide which to enforce with Agent SDK hooks and which to leave as system-prompt instructions. The list includes \"greet customers by first name\", \"never refund more than $500 without approval\", \"verify identity before any account change\" and \"keep replies under 150 words\". The team has limited time to write hooks. What principle should decide whether a rule moves into a hook?",
    "options": [
      "Whether the rule must hold every time, because hooks are deterministic and prompt instructions have a non-zero failure rate.",
      "Whether the rule is long or detailed enough that keeping it in the prompt would make the system prompt hard to follow.",
      "Whether the rule is about a write operation such as a refund, because rules about read operations can always stay in the prompt.",
      "Whether you want the agent to be able to explain to the customer why an action was refused."
    ],
    "optionNotes": [
      "Correct. The refund limit and identity check must never fail. The greeting and length can.",
      "Length doesn't matter. A short rule can still need a guarantee.",
      "Some read rules, like data privacy, also need a guarantee. The test is whether a failure is tolerable.",
      "Explaining refusals is useful, but it doesn't decide where enforcement belongs."
    ],
    "correct": 0,
    "answer": "Prompts influence behavior; hooks enforce it. Ask whether an occasional violation is acceptable. For a greeting or reply length, a prompt is fine. For a refund ceiling or identity verification before an account change, it isn't, so the guarantee has to come from code. Length, read versus write, and the wish to explain refusals don't decide this.",
    "doc": {
      "label": "Claude Code best practices: Deterministic and non-deterministic instructions",
      "url": "https://code.claude.com/docs/en/best-practices#deterministic-and-non-deterministic-instructions"
    }
  },
  {
    "id": 332,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.6",
    "question": "Your developer-productivity agent receives four requests from engineers this morning, and you're deciding how to decompose each. Three have steps you can list before starting. One has steps that only become clear as the agent learns about the code. Your team wants to use prompt chains wherever possible, because they are easier to test. Which request calls for dynamic, adaptive decomposition instead of a fixed chain?",
    "options": [
      "\"Add thorough tests to this legacy codebase,\" where the subtasks depend on structure and coverage gaps found along the way.",
      "\"Summarize each file in this package, then write one combined summary,\" where every step is known before the work starts.",
      "\"Translate this design document into French, then proofread it for terminology,\" which is two fixed passes.",
      "\"Extract the fields from these invoices, then validate them against the schema,\" with the same two steps each time."
    ],
    "optionNotes": [
      "Correct. You can't name the steps until the first pass reveals the code's structure and gaps.",
      "Each step is known in advance, so a fixed chain fits.",
      "Two set passes in a set order are a textbook prompt chain.",
      "The same two steps for every document is a fixed chain."
    ],
    "correct": 0,
    "answer": "The deciding question is whether you can name the steps before you start. For the legacy tests you can't: which modules matter, where coverage is thin, and what depends on what are discovered along the way, so the plan must adapt. Summarizing files, translating then proofreading, and extracting then validating all follow fixed steps known in advance.",
    "doc": {
      "label": "Agent SDK loop: The loop at a glance",
      "url": "https://code.claude.com/docs/en/agent-sdk/agent-loop#the-loop-at-a-glance"
    }
  },
  {
    "id": 333,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.6",
    "question": "An engineer asks your developer-productivity agent to \"add thorough tests to this legacy codebase\". It has 400 files, about 8% test coverage, and nobody on the team knows which modules are risky. The engineer has a two-week budget and wants the most valuable tests first. A teammate suggests starting at the top of the file tree and working down. What is the right first move?",
    "options": [
      "Map the codebase's structure and find high-impact untested areas, then build a prioritized plan that adapts as dependencies appear.",
      "Start with the first file in the tree and write tests for every function, moving file by file until coverage is complete.",
      "Ask the model to write the complete test suite in one large request, so all the tests are designed consistently.",
      "Write a fixed number of tests for every file across the repository, so no module is left without coverage."
    ],
    "optionNotes": [
      "Correct. Open-ended work needs to understand the code first, then plan by impact and adjust.",
      "That spends the budget alphabetically instead of where risk is.",
      "One huge request can't do the discovery this task needs.",
      "Equal tests per file ignores that risk is concentrated in a few places."
    ],
    "correct": 0,
    "answer": "Open-ended work needs an orientation phase before a plan exists: understand the shape of the system, find where tests would actually reduce risk, then order the work, adjusting when you learn that one module can't be tested until another is refactored. Working alphabetically or writing a fixed number of tests per file ignores risk, and one giant request skips discovery.",
    "doc": {
      "label": "Common workflows: Work with tests",
      "url": "https://code.claude.com/docs/en/common-workflows#work-with-tests"
    }
  },
  {
    "id": 334,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 5,
    "task": "1.6",
    "question": "Your CI pipeline chains three prompts: summarize the diff, review each changed file, then draft the pull request comment. Last week the summary step misread a renamed function as a new one, and the final comment confidently warned about a missing test for code that already had one. It took the team an hour to trace the mistake back to step one. Why validate output between links instead of only at the end?",
    "options": [
      "Early errors otherwise carry forward through later steps and surface far from their cause.",
      "Validating each stage lets you trim verbose output before passing it on, which lowers the chain's total token use.",
      "The API requires each intermediate output to pass boundary validation before it enters the next request.",
      "Passing checks between links guarantees that later stages can switch to smaller models without losing accuracy."
    ],
    "optionNotes": [
      "Correct. A check after the summary would have caught the misreading at its source.",
      "Trimming may happen too, but it isn't the reason to validate between links.",
      "There's no such API rule. Validation is a design choice for reliability.",
      "Validation doesn't make smaller models safe for later steps."
    ],
    "correct": 0,
    "answer": "In a prompt chain, each link's output becomes the next link's input, so an unchecked early mistake is built upon by every later stage. When the final output breaks, the symptom appears far from the faulty step and is slow to diagnose. Checks between links catch errors where they happen. The API doesn't require them, and they don't guarantee smaller models will be accurate.",
    "doc": {
      "label": "Prompting best practices: Chain complex prompts",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#chain-complex-prompts"
    }
  },
  {
    "id": 335,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 2,
    "task": "1.7",
    "question": "Yesterday you analyzed the billing codebase in a Claude Code session and reached solid conclusions about how invoices are generated. This morning you made substantial changes to three of the files it examined, including the invoice builder. You want to resume that session and continue, because most of its analysis still holds. What should you do?",
    "options": [
      "Resume, and tell Claude which three files changed so it re-analyzes those instead of trusting its stale picture of them.",
      "Resume and carry on as before, since Claude re-reads files from disk whenever it needs them, so its picture updates by itself.",
      "Start a fresh session and explore the whole codebase again from the beginning, to be sure nothing is stale.",
      "Resume, and ask Claude to re-read every file it touched in yesterday's session before it continues, just to be safe."
    ],
    "optionNotes": [
      "Correct. Naming the changed files scopes the re-analysis to what actually moved.",
      "Old tool results stay in the context, and Claude treats them as current unless told otherwise.",
      "That discards a mostly valid analysis to fix three files.",
      "That re-reads dozens of unchanged files. Naming the three is enough."
    ],
    "correct": 0,
    "answer": "A resumed session carries forward yesterday's tool results, and Claude treats them as current. It can't know a file changed underneath it. Naming the changed files gives it exactly the missing signal and limits re-analysis to what moved. Assuming it updates by itself ignores the stale results in context, and a full restart or full re-read wastes valid work.",
    "doc": {
      "label": "Manage sessions: What a resumed session restores",
      "url": "https://code.claude.com/docs/en/sessions#what-a-resumed-session-restores"
    }
  },
  {
    "id": 336,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 2,
    "task": "1.7",
    "question": "You finished a long Claude Code session that mapped how your monolith's order service works, and now you want to compare two refactoring strategies: extracting a separate service, or splitting it into modules in place. Both should start from the same completed analysis, and you don't want the first strategy's reasoning to influence the second. Which mechanism fits?",
    "options": [
      "fork_session, to create two independent lines of work from the shared analysis.",
      "--resume to try the first strategy, then --resume the same session again to try the second.",
      "Two fresh sessions, each one re-analyzing the codebase before it proposes a strategy.",
      "One session, asking for both strategies in a single prompt so they can be compared side by side."
    ],
    "optionNotes": [
      "Correct. Each fork starts from the same analysis and stays separate from the other.",
      "That's one timeline, so the second strategy is shaped by the first.",
      "That pays for the long analysis twice.",
      "Both designs share one context and influence each other."
    ],
    "correct": 0,
    "answer": "Forking fits divergent exploration: one shared piece of completed work, two branches that must not influence each other. Resuming the same session twice keeps one timeline, so the second strategy is proposed by an agent that already reasoned about the first. Two fresh sessions pay for the analysis twice, and one prompt for both mixes them in the same context.",
    "doc": {
      "label": "Agent SDK sessions: Fork to explore alternatives",
      "url": "https://code.claude.com/docs/en/agent-sdk/sessions#fork-to-explore-alternatives"
    }
  },
  {
    "id": 337,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.7",
    "question": "You return to a long codebase-exploration session from two weeks ago. Since then, teammates have rewritten most of the files it describes during a framework upgrade. The session's conclusions about the overall architecture are still useful, but almost every file it read now looks different. How should you continue the work?",
    "options": [
      "Start fresh with a structured summary of the conclusions, since resuming carries stale tool results that Claude treats as current.",
      "Resume, because the session's accumulated context is always worth more than any summary of it, even when parts are out of date.",
      "Resume, then tell Claude to ignore everything it read before and re-read whatever files it needs from now on.",
      "Resume, because starting fresh would lose the reasoning that produced the earlier conclusions."
    ],
    "optionNotes": [
      "Correct. Keep what's still true, the conclusions, and drop the stale file snapshots.",
      "Outdated file contents in context lead Claude to reason about code that no longer exists.",
      "The stale results stay in the context, and an instruction to ignore them is unreliable.",
      "The summary keeps the conclusions. The raw stale reads are what you want to lose."
    ],
    "correct": 0,
    "answer": "Stale tool results are worse than none: Claude can't tell that a file it read no longer says what it remembers, so it reasons confidently about code that has changed. A structured summary of the conclusions keeps what's still true and drops the outdated snapshots. Resuming, even with an instruction to ignore old reads, keeps those snapshots in the context.",
    "doc": {
      "label": "Prompting best practices: Workflows across multiple context windows",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#workflows-across-multiple-context-windows"
    }
  },
  {
    "id": 338,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.7",
    "question": "An engineer is running a security-review investigation with the team's Claude Code setup, alongside two other long-running sessions on performance and a migration. They want to pick up the security review tomorrow morning, separately from the others, with its context intact. They usually use --continue, which worked fine when they only had one session at a time. How do they continue that specific session?",
    "options": [
      "Name the session, and continue it tomorrow with --resume and that session name.",
      "Use --continue, which reopens whichever session was used most recently in this directory.",
      "Use fork_session with the session name, which reopens the named session in place.",
      "Send the original first prompt again, since sessions are matched automatically by their opening message."
    ],
    "optionNotes": [
      "Correct. A named session can be resumed on its own, whatever else ran since.",
      "That picks the most recent session, which may be the performance or migration work.",
      "Forking creates a new branch. It doesn't continue the original session.",
      "Sessions aren't matched by their first message. That starts a new one."
    ],
    "correct": 0,
    "answer": "Naming a session and resuming it by name with --resume lets several long-running investigations coexist and be picked up one at a time. --continue reopens the most recent session, so it can't target one investigation among several. fork_session creates a new branch instead of continuing, and repeating the first prompt just starts a new session.",
    "doc": {
      "label": "Manage sessions: Name your sessions",
      "url": "https://code.claude.com/docs/en/sessions#name-your-sessions"
    }
  },
  {
    "id": 340,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.3",
    "question": "Traces show your research system's web-search subagent has started editing files in the shared workspace. Twice last week it overwrote a draft report while \"saving notes\", and an analyst lost an afternoon of edits. Its AgentDefinition grants every tool in the system, including Write and Edit, because the team copied the coordinator's configuration when they set it up. Where should this be fixed?",
    "options": [
      "In its AgentDefinition, by limiting the subagent's tools to the ones its search role actually needs.",
      "In the coordinator's prompt, by telling the web-search subagent on every delegation that it must not edit or write files.",
      "In a hook that blocks every Edit and Write call across the whole system until a human approves it.",
      "By removing the file-editing tools from every agent in the system, since search is the main priority."
    ],
    "optionNotes": [
      "Correct. A search agent shouldn't hold editing tools. Scope the tool list to the role.",
      "That's guidance the subagent can still ignore, and the tools stay available.",
      "That stops the other agents that legitimately need to write, just to fix one subagent.",
      "The report writer and others need those tools. Fix the one subagent's scope instead."
    ],
    "correct": 0,
    "answer": "Each subagent's AgentDefinition sets which tools it may use, and limiting that list to the role is the direct fix: a search subagent has no business with Write or Edit. Agents with tools outside their specialty tend to misuse them. A prompt rule is advisory, a system-wide block hurts agents that legitimately write, and removing the tools everywhere breaks the writer.",
    "doc": {
      "label": "Agent SDK subagents: Tool restrictions",
      "url": "https://code.claude.com/docs/en/agent-sdk/subagents#tool-restrictions"
    }
  },
  {
    "id": 341,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.3",
    "question": "Your research coordinator gives the web-search and document-analysis subagents detailed step-by-step procedures: search these three sites in this order, open the first five results, copy the abstract, and so on. When a source doesn't match the procedure, such as a paywalled journal or a dataset instead of an article, the subagents return thin or empty results. The team's first idea is to write even more detailed procedures. What should the coordinator specify instead?",
    "options": [
      "The research goal and the quality criteria a good result must meet, leaving the subagent to adapt its approach to what it finds.",
      "A complete list of the exact tool calls each subagent should make, in order, plus a fallback list for sources that don't fit.",
      "A strict token budget for each subagent, so it can't wander off track when a source doesn't match the procedure.",
      "The coordinator's full conversation history, so each subagent can work out the intended procedure and adapt it itself."
    ],
    "optionNotes": [
      "Correct. Goals and quality criteria let subagents adjust when the procedure doesn't fit the source.",
      "That's an even longer script. It breaks again on the next case nobody planned for.",
      "A budget limits cost, not quality. It doesn't help the subagent handle new kinds of sources.",
      "A history dump is noise. Say what a good result looks like instead."
    ],
    "correct": 0,
    "answer": "A subagent's value is that it can adapt to what it finds. Prescribing every step throws that away. The coordinator should state the research goal and the criteria for a good result, for example \"find peer-reviewed evidence from the last three years, with sources\", and let the subagent choose how. More detailed scripts, token budgets, or a history dump don't give it that freedom.",
    "doc": {
      "label": "Prompting best practices: Research and information gathering",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#research-and-information-gathering"
    }
  },
  {
    "id": 342,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.4",
    "question": "A customer sends your support agent one message with three separate problems: a lamp that arrived with a cracked base, a duplicate $38 charge on their card, and a shipping address that needs changing on an order that ships tomorrow. Today the agent resolves the damaged lamp well and its reply never mentions the other two. The customer writes back angry, and the address change misses the shipping cutoff. How should the agent handle messages like this?",
    "options": [
      "Split the message into its separate concerns, look into each using the shared context, then send one combined resolution.",
      "Resolve the first concern fully, then ask the customer to open separate tickets for the other two so each is tracked alone.",
      "Escalate the conversation to a human right away, since a message with three concerns carries more risk than the agent should take.",
      "Answer all three in one pass without separating them first, to keep the reply short and conversational."
    ],
    "optionNotes": [
      "Correct. Decompose, investigate each item, then reply once with a resolution for all three.",
      "That pushes work back on the customer, and the address change would still miss the cutoff.",
      "All three are routine. Escalating them wastes human time and slows the customer down.",
      "Without splitting them, the agent can't investigate each one properly, which is how two got lost."
    ],
    "correct": 0,
    "answer": "Multi-concern messages are decomposed, not deflected. Split the message into distinct items so each gets a real investigation, run those against the shared context of the same customer and orders, then reply once with a resolution covering all three. Asking for separate tickets pushes work onto the customer, escalating routine issues wastes human time, and answering in one undivided pass is how items get dropped.",
    "doc": {
      "label": "Customer support guide: Break the interaction into unique tasks",
      "url": "https://platform.claude.com/docs/en/about-claude/use-case-guides/customer-support-chat#break-the-interaction-into-unique-tasks"
    }
  },
  {
    "id": 343,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.4",
    "question": "Your support agent sometimes has to escalate a case partway through, for example when a refund exceeds its limit. The human team that receives escalations works in a separate ticketing system and can't see the chat transcript. Today the agent sends a one-line ticket, and agents spend about eight minutes per case asking the customer to repeat everything. What must the agent's handoff include?",
    "options": [
      "A structured summary: the customer's ID, the root cause, what the agent already did, and a recommended next action.",
      "The complete raw transcript attached to the ticket, so the human sees every detail exactly as the customer and agent wrote it.",
      "A short note that the customer is frustrated and wants to speak with a person as soon as possible.",
      "The customer's ID alone, since the human can look up the account, orders and history in their own ticketing system."
    ],
    "optionNotes": [
      "Correct. The human starts cold, so the handoff has to carry the case state in a form they can act on.",
      "Everything is in there, but the human has to dig for it, and the key facts are buried.",
      "That tells the human about mood, not about the case. They'd still start from zero.",
      "Lookups don't show what the agent found or already tried, so work gets repeated."
    ],
    "correct": 0,
    "answer": "The human starts cold, and the handoff is the only bridge. A structured summary gives them what they need to act at once: who the customer is, what went wrong, what the agent has already done, so they don't repeat it, and what the agent recommends. A raw transcript buries the signal, a mood note says nothing about the case, and an ID alone throws away the investigation.",
    "doc": null
  },
  {
    "id": 344,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 2,
    "task": "5.4",
    "question": "Deep into a long Claude Code session exploring an unfamiliar part of your codebase, Claude starts contradicting itself. It begins talking about \"typical patterns in codebases like this\", instead of the specific classes, like OrderReconciler and LedgerWriter, that it identified earlier in the same session. What is happening, and what addresses it?",
    "options": [
      "Context has degraded over the long session. Save key findings to a scratchpad file, so they outlast the live history.",
      "A high temperature is adding generic guesses. Lower it, so the model sticks to what it found earlier.",
      "Long exploration output has filled the context. Switch to a model with a larger window, so earlier findings stay in memory.",
      "Earlier file reads have faded from the history. Have the agent reread the core source files before drawing new conclusions."
    ],
    "optionNotes": [
      "Correct. Generic answers are a sign the specific findings are slipping.",
      "Temperature doesn't explain specifics fading over a long session.",
      "That postpones the same problem without keeping the findings safe.",
      "That redoes the work and adds more output to the context."
    ],
    "correct": 0,
    "answer": "Falling back on generic phrases, instead of the class names it found an hour ago, is the sign of context degradation in a long session: the specific findings are no longer reliably available. A scratchpad file moves them out of the conversation into storage the agent can reread. Temperature isn't the cause, a bigger window only delays it, and rereading adds more noise.",
    "doc": {
      "label": "Prompting best practices: State management best practices",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#state-management-best-practices"
    }
  },
  {
    "id": 345,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 2,
    "task": "5.4",
    "question": "You're using Claude Code for a multi-phase refactor of your billing service. The main session's context keeps filling with long directory listings and full file dumps from discovery work, and these crowd out the refactor plan the session is supposed to follow. By the third phase, Claude has skipped two planned steps. What is the right structure?",
    "options": [
      "Send discovery questions to subagents that return summaries, and keep the main session's context for coordination.",
      "Move the session to a model with a larger context window, so the discovery output and the plan both fit comfortably.",
      "Tell the agent to read fewer files and ask for shorter directory listings, so less output enters the main session.",
      "Run /compact after every tool call, so the main session's context stays small throughout discovery."
    ],
    "optionNotes": [
      "Correct. The noise stays in the subagents, and only answers come back.",
      "The file dumps still compete with the plan, just in a bigger space.",
      "That limits discovery instead of isolating it.",
      "Constant compaction loses detail and still lets the noise in."
    ],
    "correct": 0,
    "answer": "Subagents are the standard answer to noisy discovery: exploration happens in an isolated context, and only the distilled answer comes back, so the main session keeps a clean view of the plan. A larger window doesn't stop file dumps competing with the plan, reading less limits the work, and compacting after every call loses detail.",
    "doc": {
      "label": "Subagents: Isolate high-volume operations",
      "url": "https://code.claude.com/docs/en/sub-agents#isolate-high-volume-operations"
    }
  },
  {
    "id": 346,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.4",
    "question": "Your research system is about 80% of the way through a long report drawing on many sources. The coordinator and four subagents have done most of the work, which took three hours. Then the job crashes. Restarting from the beginning would cost another three hours and a large token bill. The team wants this to be recoverable next time. What design makes recovery possible?",
    "options": [
      "Save each agent's state to durable storage, with a manifest the coordinator loads on restart.",
      "Set higher retry limits with backoff on subagent calls, so crashed processes resume automatically from the failed step.",
      "Save each agent's raw conversation transcript, and replay the transcripts from the first turn on restart to rebuild the state.",
      "Run the coordinator and subagents one after another in separate stages, so a crash only loses the current stage."
    ],
    "optionNotes": [
      "Correct. The restart picks up from 80% instead of zero.",
      "Retries help with passing errors, not with restoring finished work after a crash.",
      "Replaying everything costs almost as much as starting over.",
      "That makes the job slower without saving what's finished."
    ],
    "correct": 0,
    "answer": "Structured state saving is what makes a crash survivable: each agent writes its results somewhere durable, and a manifest tells the coordinator on restart what already exists, so it can carry on from 80% instead of 0%. Retries don't restore finished work, replaying transcripts is nearly a full rerun, and staging alone doesn't save results.",
    "doc": {
      "label": "Memory tool: Multisession software development pattern",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool#multisession-software-development-pattern"
    }
  },
  {
    "id": 347,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 2,
    "task": "5.4",
    "question": "A long Claude Code session exploring your codebase has filled up with long discovery output: directory listings, grep results and file contents. The session has reached useful conclusions about how the auth module works, and you want to free up context without losing those conclusions, because you plan to keep working in this session. Which command fits?",
    "options": [
      "/compact, which condenses the session's context while keeping its conclusions.",
      "/clear, which resets the context so the session can start clean.",
      "--resume, which reopens the saved session so you can pick up where it stopped.",
      "--fork-session, which branches the session while keeping all of its earlier turns."
    ],
    "optionNotes": [
      "Correct. The noise is condensed and the thread of the work stays.",
      "That wipes the conclusions along with the noise.",
      "That reloads the full context, so nothing is freed.",
      "The fork carries the same full context."
    ],
    "correct": 0,
    "answer": "/compact is built for this: the session has more raw output than it needs, and compaction condenses it while keeping what was concluded. /clear wipes the conversation along with the noise, --resume reloads the session with all its context intact, and --fork-session branches with the same history, so neither frees any space.",
    "doc": {
      "label": "Context window: When your context fills up",
      "url": "https://code.claude.com/docs/en/context-window#when-your-context-fills-up"
    }
  },
  {
    "id": 348,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.6",
    "question": "Your research pipeline produces final reports whose claims are accurate but have no citations. Clients' compliance teams have started rejecting them. You inspect the intermediate output: the source URLs are present in the search subagent's results, but they're gone by the time synthesis finishes. Where is attribution being lost, and what fixes it?",
    "options": [
      "Intermediate summaries strip the URLs. Have subagents return structured claim-to-source mappings that later steps merge without rewriting.",
      "The synthesis subagent runs short of context and drops footnotes. Move synthesis to a model with a larger context window.",
      "The synthesis prompt has no citation rules. Update its instructions to require inline source URLs next to each claim.",
      "The synthesis subagent can't reach the sources. Give it the web-search tool so it can search again and recover URLs."
    ],
    "optionNotes": [
      "Correct. The link between claim and source is kept as data.",
      "The URLs are lost in summarizing, not for lack of room.",
      "It can't cite URLs that were already stripped out.",
      "That redoes the research and may attach the wrong sources."
    ],
    "correct": 0,
    "answer": "Attribution is lost at the summarizing steps: each time findings are turned into flowing prose, the claim survives and its link to the source quietly doesn't. The fix is to carry claims and sources as structured data that later agents merge instead of rewrite. A bigger window, citation rules or a second search don't restore links that were stripped earlier.",
    "doc": {
      "label": "Citations: How citations work",
      "url": "https://platform.claude.com/docs/en/build-with-claude/citations#how-citations-work"
    }
  },
  {
    "id": 349,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.6",
    "question": "Your research report flags two sources as contradicting each other, because they give different figures for the same market metric. On inspection, one source measured it in 2023 and the other in 2025, and the difference is simply growth. The client asked why the report called them contradictory. What should the pipeline have done?",
    "options": [
      "Required subagents to attach a publication or collection date to every figure they put in their structured output.",
      "Kept the newer 2025 figure during analysis and dropped the 2023 one, assuming recent data always replaces earlier data.",
      "Averaged the two figures during synthesis, and reported their spread as the uncertainty range for the metric.",
      "Sent every numeric difference between sources to a person to settle by hand before publishing the report."
    ],
    "optionNotes": [
      "Correct. With dates, synthesis sees growth, not contradiction.",
      "That loses a valid data point and a sign of the trend.",
      "That turns growth into false uncertainty.",
      "This wasn't a real disagreement, so it didn't need a person."
    ],
    "correct": 0,
    "answer": "These sources don't disagree. They describe different moments, and without dates the pipeline can't see that, so it invents a contradiction out of normal change over time. Carrying the date in the structured output lets synthesis interpret the pair correctly. Dropping the older figure, averaging or escalating don't address the missing dates.",
    "doc": null
  },
  {
    "id": 350,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.6",
    "question": "Your report-generation subagent combines findings from financial filings, news coverage and technical papers, and some of those sources disagree with each other about a company's growth. The reports go to investment analysts who need to see both what's settled and what's contested. Which TWO practices keep the final report trustworthy? (Select TWO.)",
    "options": [
      "Structure the report so well-established findings are separated from contested ones, keeping each source's own description.",
      "Show each type of content in its natural form: financial data as tables, news as prose and technical findings as lists.",
      "Resolve every conflict during synthesis, so the report gives a single clean number for each metric.",
      "Squeeze each source into a uniform paragraph template, so they can be compared like for like.",
      "Collect all source URLs in one bibliography at the end, instead of tying claims to specific sources."
    ],
    "optionNotes": [
      "Correct. Readers can see how settled each finding is.",
      "Correct. Each source keeps what made it useful.",
      "That hides the disagreements analysts need to see.",
      "Tables and lists lose their meaning in forced prose.",
      "Readers can't tell which claim came from where."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "A report that presents a contested estimate with the same confidence as a settled fact removes information the reader needs, so the structure has to keep that difference visible. Format carries meaning too: financial figures forced into prose, or careful prose forced into bullets, lose what made each source useful. Resolving all conflicts, uniform templates and a loose bibliography all lose information.",
    "doc": {
      "label": "Prompting best practices: Research and information gathering",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#research-and-information-gathering"
    }
  },
  {
    "id": 351,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.5",
    "question": "You've automated the high-confidence tier of your extraction pipeline, so those records no longer get human review. The finance team wants ongoing proof that its error rate stays low, including warning of failure types nobody has seen yet, such as a supplier changing its invoice layout. What monitoring fits?",
    "options": [
      "Stratified random sampling of high-confidence extractions, with people checking each sampled record against its source document every week.",
      "Human review of every extraction the model marks as low confidence, since that's where new errors appear first.",
      "Tracking the model's average self-reported confidence over time, with an alert if it drops below its launch level.",
      "Running each extraction twice, and sending any case where the two results disagree to a person for review."
    ],
    "optionNotes": [
      "Correct. The tier nobody looks at gets looked at.",
      "Those are already reviewed, so this says nothing about the automated tier.",
      "The model can stay confident while being wrong.",
      "A consistent mistake passes both runs."
    ],
    "correct": 0,
    "answer": "The automated tier is the one nobody is looking at, so it's the one that needs sampling, and random sampling is what finds failure types you didn't think to look for. Reviewing low-confidence extractions covers the tier people already see, average confidence can stay high during errors, and repeated runs agree on consistent mistakes.",
    "doc": {
      "label": "Ticket routing guide: Establish success criteria",
      "url": "https://platform.claude.com/docs/en/about-claude/use-case-guides/ticket-routing#establish-success-criteria"
    }
  },
  {
    "id": 352,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.5",
    "question": "You want to send only the truly uncertain extractions to human review. But the model's raw confidence scores are poorly calibrated: when it says 0.9, it's right about 70% of the time on some fields. The review team can handle about 300 records a day, and they want the ones most likely to be wrong. What is the right approach?",
    "options": [
      "Have the model give confidence scores per field, then set the review threshold against a labeled validation set.",
      "Take the model's scores at face value, set the threshold by gut feeling, and adjust it when reviewers complain.",
      "Drop confidence scores entirely, and send a fixed percentage of all extractions to review, chosen at random.",
      "Ask the model to also rate how well calibrated it thinks each confidence score is, and combine the two numbers."
    ],
    "optionNotes": [
      "Correct. Calibration turns the ranking into a threshold you can defend.",
      "That bases the threshold on anecdotes, not on measured accuracy.",
      "That gives up a useful ranking of which records are risky.",
      "A second self-rating isn't any better calibrated than the first."
    ],
    "correct": 0,
    "answer": "A raw confidence score isn't a probability, but it usually still ranks cases usefully. Calibrating it against labeled data turns that ranking into a threshold you can defend, because you know what 0.9 actually means. Gut-feel thresholds, random review and self-rated calibration don't give you that.",
    "doc": {
      "label": "Define success and build evals: Eval design principles",
      "url": "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#eval-design-principles"
    }
  },
  {
    "id": 353,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.5",
    "question": "Your extraction pipeline processes about 5,000 documents a day, and your two human reviewers can check about 200 of them. Last quarter's errors came mostly from two sources: fields where the model was unsure, and documents that contradicted themselves, such as invoices whose totals don't match their line items. Which extractions should get priority for human review?",
    "options": [
      "Those where the model's confidence is low, and those whose source documents are ambiguous or contradict themselves.",
      "A random sample of all extractions, weighted toward longer documents so reviewers see the widest range.",
      "Extractions from the largest documents, since longer documents have the most fields and so the most chances for error.",
      "Every extraction from document types added to the pipeline in the last month."
    ],
    "optionNotes": [
      "Correct. Both are where errors are most likely.",
      "That spreads scarce review time away from the risky cases.",
      "Length isn't the main driver of errors here.",
      "That ignores the two known sources of errors."
    ],
    "correct": 0,
    "answer": "Scarce review time should go where errors are most likely, which comes from two signals: the model being unsure, and the source itself being hard. A document that contradicts itself can defeat a confident model just as easily. Random or length-based sampling ignores both signals, and recency alone misses known weak spots.",
    "doc": null
  },
  {
    "id": 354,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.2",
    "question": "A customer tells your support agent, \"It's Sam Taylor, I need to change my delivery address.\" get_customer returns three accounts named Sam Taylor, in three different cities, and two of them have open orders. The agent's next step will change an address on whichever account it chooses. What should the agent do next?",
    "options": [
      "Ask the customer for another identifier, such as an order number, email address or postcode, to tell the accounts apart.",
      "Choose the account with the most recent order, since that's most likely for someone asking about a delivery right now.",
      "Escalate to a human, since the customer's identity can't be established.",
      "Go ahead with the first matching account, and fix it later if the customer says the details shown are wrong."
    ],
    "optionNotes": [
      "Correct. One question settles it for sure.",
      "That's a guess, and it could change a stranger's address.",
      "It can, with one question to the customer.",
      "The wrong address change could happen before anyone notices."
    ],
    "correct": 0,
    "answer": "Several matches mean the agent doesn't yet know who it's talking to, and the customer can settle that with one question. Asking for another identifier is cheap, certain and normal from the customer's point of view. Picking by recency or order risks changing someone else's account, and escalating isn't needed.",
    "doc": {
      "label": "Agent SDK user input: Handle clarifying questions",
      "url": "https://code.claude.com/docs/en/agent-sdk/user-input#handle-clarifying-questions"
    }
  },
  {
    "id": 355,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.2",
    "question": "A customer writes to your support agent in obvious frustration: \"This is the third broken lamp you've sent me!\" Their issue, a standard replacement for a damaged item with photos attached, is fully within what the agent can resolve on its own. The customer hasn't asked for a human. The agent's current rules escalate any message with strong negative sentiment. What is the right behavior?",
    "options": [
      "Acknowledge the frustration and fix it now, escalating only if they then ask for a human.",
      "Escalate immediately, because a frustrated customer should always be handed to a person.",
      "Fix the replacement quickly without acknowledging the frustration, since mentioning it can make the tone worse.",
      "Ask the customer whether they'd like to be transferred to a human before doing anything else."
    ],
    "optionNotes": [
      "Correct. Frustration isn't complexity, and a quick fix is what they want.",
      "That uses mood as a proxy for complexity and slows down an easy fix.",
      "Ignoring how they feel makes the exchange colder than it needs to be.",
      "That delays a fix the agent can make right now."
    ],
    "correct": 0,
    "answer": "Frustration isn't the same as complexity. This case is simple and the agent can fix it now, which is very likely what the customer wants, so acknowledge how they feel, then solve it. If they say they want a person, honor that immediately. Escalating on frustration uses sentiment as an unreliable proxy.",
    "doc": {
      "label": "Ticket routing guide: Account specifically for expected edge cases",
      "url": "https://platform.claude.com/docs/en/about-claude/use-case-guides/ticket-routing#account-specifically-for-expected-edge-cases"
    }
  },
  {
    "id": 356,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.5",
    "question": "You have described a data transformation to Claude three times, each time more carefully in prose: turning a legacy customer export into the new CRM format, including how to handle missing middle names and combined address lines. Each time, Claude has read the edge cases differently, and the outputs disagree on two of five tricky records. What is the most effective next step?",
    "options": [
      "Give two or three concrete input and output examples that show exactly what to produce, including the edge cases.",
      "Rewrite the description once more in precise, formal language, defining each term so it can't be read two ways.",
      "Rewrite the description as a numbered list of explicit rules, one per edge case, in the order they apply.",
      "Ask Claude to restate its understanding of the requirement before it implements anything."
    ],
    "optionNotes": [
      "Correct. Examples remove the room for interpretation that prose leaves.",
      "Three careful descriptions already failed. A fourth leaves the same room.",
      "A list is still prose that can be read differently.",
      "A restatement can sound right and still misread the edge cases."
    ],
    "correct": 0,
    "answer": "Three attempts at prose show that prose is the problem: language leaves room for interpretation exactly where edge cases live. Concrete input and output pairs remove that room, because there's nothing to interpret about \"this input gives this output\". Formal wording, rule lists, or a restatement keep the ambiguity.",
    "doc": {
      "label": "Prompting best practices: Use examples effectively",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#use-examples-effectively"
    }
  },
  {
    "id": 357,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.5",
    "question": "You need to add a caching layer to a reporting service, in a domain you don't know well. You suspect there are things you haven't thought of, such as how stale data gets invalidated, what happens when many requests miss the cache at once, and what to do when the cache is down. You want to find those questions before any code is written. Which technique surfaces what you haven't anticipated?",
    "options": [
      "Have Claude interview you with clarifying questions about requirements and edge cases before writing any code.",
      "Have Claude build a working first version of the cache, then review it to find gaps in follow-up passes.",
      "Write a detailed specification yourself first, then have Claude implement that design directly.",
      "Ask Claude to summarize common caching strategies and trade-offs, then pick the best fit before writing code."
    ],
    "optionNotes": [
      "Correct. The interview pattern brings up considerations you didn't know to include.",
      "That finds gaps after design decisions are already baked in.",
      "Your spec can only include what you already thought of.",
      "Useful background, but it doesn't test your specific requirements."
    ],
    "correct": 0,
    "answer": "The problem is that you don't know what you don't know. When Claude interviews you about requirements, it raises the questions a spec would silently leave out: how stale entries are invalidated, what happens when the store is down, whether a stampede on a cold start is acceptable. Building first finds gaps late, your own spec has your blind spots, and a general survey doesn't probe your case.",
    "doc": {
      "label": "Claude Code best practices: Brainstorm with Claude first",
      "url": "https://code.claude.com/docs/en/best-practices#brainstorm-with-claude-first"
    }
  },
  {
    "id": 358,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.5",
    "question": "You're using Claude Code to build a new pricing-calculation module for an online store, where edge cases matter a lot: discounts that stack, prices that round to the cent, and orders large enough to hit a time limit. A pricing bug last year cost the company a week of refunds. Your lead asks you to use test-driven iteration with Claude. What does that look like in practice?",
    "options": [
      "Write tests first for behavior, edge cases and performance, then feed the failures back to Claude.",
      "Have Claude write the implementation first, then ask it to generate a thorough test suite for the code it wrote.",
      "Ask Claude to produce the tests and the implementation together in one request, so they're designed consistently.",
      "Run the existing test suite, and ask Claude to fix whatever fails in it."
    ],
    "optionNotes": [
      "Correct. Tests define correct before code exists, and failures give precise feedback.",
      "Tests written after the code tend to encode whatever bugs the code already has.",
      "Then the tests and the code share the same assumptions, including wrong ones.",
      "A new module has no existing tests to define its edge cases."
    ],
    "correct": 0,
    "answer": "Writing the tests first fixes the definition of correct before any code exists to bias it, and the failures become precise feedback that's far more useful than prose complaints. Tests generated after the implementation tend to encode its bugs, writing both together shares the same assumptions, and an existing suite doesn't cover a new module.",
    "doc": {
      "label": "Claude Code best practices: Give Claude a check to run",
      "url": "https://code.claude.com/docs/en/best-practices#give-claude-a-check-to-run"
    }
  },
  {
    "id": 359,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.5",
    "question": "You've found four problems in code Claude generated for a payment retry service. Two of them interact: changing the retry logic will change what the error handler must do. The other two, a wrong log level and a misnamed config key, are unrelated to anything else. Last time you sent fixes one by one, the retry fix broke the error handler and you went back and forth for an hour. How should you send these back?",
    "options": [
      "Send the two interacting problems together in one detailed message, and handle the two independent ones separately.",
      "Send all four problems in one detailed message, so Claude sees everything at once and round trips are kept down.",
      "Send all four separately, one per message, so each fix stays isolated and is easy to review before the next.",
      "Fix the two interacting problems yourself, since they need coordinated changes, and send Claude only the other two."
    ],
    "optionNotes": [
      "Correct. Coupled problems need one combined fix, and independent ones are cleaner alone.",
      "Mixing in unrelated issues dilutes attention on the coupled pair.",
      "That's the back-and-forth from last time for the coupled pair.",
      "Claude can handle coordinated changes if they're described together."
    ],
    "correct": 0,
    "answer": "Interacting problems must be seen together, or each fix breaks the other and you go back and forth: fix the retry, the handler regresses, fix the handler, the retry regresses. Independent problems have no such coupling and are cleaner to handle one at a time. Sending all four at once dilutes attention, and doing the coupled pair yourself is unnecessary.",
    "doc": {
      "label": "Large codebases: Scope and plan changes that span packages",
      "url": "https://code.claude.com/docs/en/large-codebases#scope-and-plan-changes-that-span-packages"
    }
  },
  {
    "id": 360,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.5",
    "question": "Claude's database migration script mishandles null values in the discount_code column of an orders table. You've told it twice to \"handle nulls properly\", and it still gets the edge case wrong: once it turned nulls into the string \"null\", and once it skipped those rows entirely. The migration runs on production this weekend. What is most likely to fix it?",
    "options": [
      "Give it a specific test case: the exact input row containing the null, and the exact output you expect for it.",
      "Repeat the instruction more firmly, explaining that correct null handling is critical because the migration runs on production.",
      "Ask it to add defensive null checks to every column in the script, so no null can reach the transformation unhandled.",
      "Ask it to explain how the script currently handles nulls, then correct its explanation until it matches what you want."
    ],
    "optionNotes": [
      "Correct. A concrete case says what \"properly\" means.",
      "Emphasis doesn't say what the right result is.",
      "That adds checks everywhere without saying what the null should become.",
      "That's another round of prose about the same unclear requirement."
    ],
    "correct": 0,
    "answer": "\"Properly\" is doing all the work in that instruction and carrying none of the meaning: a null could reasonably become an empty string, a default, a skipped row or an error, and Claude keeps picking one. A concrete input row with the expected output states which. Stronger wording, blanket checks or a corrected explanation still leave the requirement undefined.",
    "doc": {
      "label": "Claude Code best practices: Write a specific prompt",
      "url": "https://code.claude.com/docs/en/best-practices#write-a-specific-prompt"
    }
  },
  {
    "id": 361,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.2",
    "question": "Your process_refund MCP tool calls a payment gateway, which sometimes fails partway through a refund. Right now the tool returns a normal result containing the gateway's message, and in a few cases the agent told customers their refund was done when it wasn't. The team wants the agent to recognize failures without guessing from text. How should the tool signal that the call failed?",
    "options": [
      "Set the isError flag on the tool result, so the agent can tell a failure from a successful response.",
      "Throw an exception from the tool handler, and let the SDK pass it to the agent as the result of the call.",
      "Return an empty result, which the agent will interpret as a failure of the refund.",
      "Return a result string that starts with \"Error:\" and then the gateway's message, so the agent can spot it."
    ],
    "optionNotes": [
      "Correct. isError makes failure a structured fact the agent doesn't have to infer.",
      "An unhandled exception doesn't give the agent a clean failure result to reason about.",
      "Empty results look like \"nothing found\", not \"something broke\".",
      "That's still text the agent has to interpret, which is how this went wrong."
    ],
    "correct": 0,
    "answer": "isError is the protocol's own mechanism for this. It makes failure a structured fact rather than something the agent must infer. An empty result is easily confused with a successful query that found nothing, a text prefix still has to be read and interpreted, and an unhandled exception doesn't give the agent a clean failure to work with.",
    "doc": {
      "label": "Agent SDK custom tools: Handle errors",
      "url": "https://code.claude.com/docs/en/agent-sdk/custom-tools#handle-errors"
    }
  },
  {
    "id": 362,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.2",
    "question": "Your research system's search subagent uses a tool that returns an empty list in two situations: when the backend is unreachable, and when the query simply has no matches. During last week's outage, the coordinator couldn't tell the two apart, retried both the same way, and reported \"no sources found\" for several well-covered topics. Analysts lost trust in the system. What distinction must the tool make?",
    "options": [
      "An access failure, possibly worth retrying, versus a valid empty result: a query that worked but matched nothing.",
      "A transient error to retry versus a permanent error to report, treating every empty list as the transient kind.",
      "A query that was slower than a set threshold versus one that returned quickly, so slow empty responses are flagged.",
      "A result from the search cache versus one fetched fresh from the backend, so stale empty results can be refreshed."
    ],
    "optionNotes": [
      "Correct. These look the same from outside and need opposite responses.",
      "Treating every empty list as transient retries real \"no matches\" answers forever.",
      "Speed doesn't show whether the backend answered.",
      "Caching isn't the problem. The outage and real empty results look identical."
    ],
    "correct": 0,
    "answer": "A valid empty result is a finding: nothing matches, and retrying only returns the same correct answer. An access failure isn't a finding at all, and treating it as one reports \"no results\" for a source that was never reached. The tool has to say which one happened. Latency and caching don't separate them.",
    "doc": {
      "label": "Agent SDK custom tools: Handle errors",
      "url": "https://code.claude.com/docs/en/agent-sdk/custom-tools#handle-errors"
    }
  },
  {
    "id": 363,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.2",
    "question": "A customer asks your support agent for a refund on an order delivered 41 days ago. process_refund rejects it, because your return window is 30 days. Right now the tool returns \"Operation failed\", so the agent retries twice and then tells the customer it is \"having technical trouble\", which leads to an angry follow-up. What should the tool return to the agent?",
    "options": [
      "An error marked not retryable, with a customer-friendly explanation, so the agent can explain the policy instead of retrying.",
      "A generic \"Operation failed\" error with no detail, so the agent hands the case to a human who can check the policy.",
      "A transient error, so the agent retries later in case the delivery date or return window gets recalculated.",
      "A successful result with a refund amount of zero, so the conversation can move on without an error."
    ],
    "optionNotes": [
      "Correct. This is a business rule, so retrying can't help and the agent needs words for the customer.",
      "That's today's response, and it's why the agent retries and misleads the customer.",
      "Calling a policy decision transient invites pointless retries.",
      "That hides the decision and confuses both the agent and the customer."
    ],
    "correct": 0,
    "answer": "This is a business-rule rejection: the call was valid, the system worked, and the answer is no. The agent needs to know that retrying is pointless and needs an explanation it can pass to the customer, such as the 30-day window. A generic error leads to retries and vague answers, a transient label invites more retries, and a zero-amount success hides the decision.",
    "doc": {
      "label": "Handle tool calls: Handling errors with is\\_error",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-errors-with-is-error"
    }
  },
  {
    "id": 364,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.2",
    "question": "Your research system's web-search subagent is collecting sources on one subtopic of a report, regional wind-power subsidies, when its search tool times out. The other four subtopics are progressing normally, and the subagent has already found six good sources for this one. The team is writing down how subagents should behave in this situation. Which TWO behaviors are correct? (Select TWO.)",
    "options": [
      "The subagent tries to recover locally from the transient failure before involving the coordinator.",
      "If it can't recover, it passes the error up with what it tried and the partial results it did get.",
      "It ends the entire workflow at once, since incomplete data makes the final report unreliable.",
      "It returns an empty result to the coordinator, so the pipeline continues without any interruption.",
      "It turns the timeout into a generic \"search unavailable\" message, so the coordinator's error handling stays uniform."
    ],
    "optionNotes": [
      "Correct. A timeout is often transient, and the subagent is closest to it.",
      "Correct. The coordinator needs that context to decide what to do next.",
      "One timeout shouldn't stop four healthy subtopics.",
      "That hides the failure and throws away the six sources it found.",
      "A generic message hides what was tried and what was found."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "A timeout is often transient, so the subagent should try local recovery first. If it can't recover, the coordinator needs structured context, what was attempted and what partial results exist, to decide whether to retry elsewhere, proceed with a gap, or ask the user. Ending everything, returning an empty success, or sending a generic message all remove the information the coordinator needs.",
    "doc": {
      "label": "Build a tool-using agent: Ring 4: Error handling",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/build-a-tool-using-agent#ring-4-error-handling"
    }
  },
  {
    "id": 365,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.2",
    "question": "Every tool in your support agent returns the string \"Operation failed\" on any error. In one week of logs, the agent retried a refund that policy had rejected six times, and told another customer their account was locked when the order service had only timed out for a few seconds. The engineering manager asks what this uniform error message is actually costing the agent. What is the main cost?",
    "options": [
      "It can't pick a recovery step, since retrying, explaining and escalating each depend on which failure happened.",
      "It can't log failures with enough detail for engineers to reconstruct and debug exactly what went wrong afterwards.",
      "It can't word failures for the customer in a reassuring way, so replies after an error sound abrupt.",
      "It can't tell how long the tool ran before it failed, which matters for setting timeouts later."
    ],
    "optionNotes": [
      "Correct. The agent's next step depends on the kind of failure, which the message erases.",
      "Logging matters, but the bigger cost is to the agent's decisions in the moment.",
      "Tone is a side effect. The real problem is choosing the wrong action.",
      "Duration doesn't decide whether to retry, explain or escalate."
    ],
    "correct": 0,
    "answer": "The agent's next action depends on the kind of failure, and a uniform message erases that information. A timeout calls for a retry, a policy rejection for an explanation and no retry, and a permission problem for escalation. With one string for all three, the agent guesses, which is exactly what the logs show. Logging, tone and duration are secondary.",
    "doc": {
      "label": "Handle tool calls: Handling errors with is\\_error",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-errors-with-is-error"
    }
  },
  {
    "id": 366,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.6",
    "question": "Your CI workflow runs code review inside the same Claude session that generated the patch, and subtle bugs keep slipping through to production. In the incident review, a colleague suggests keeping the session and either strengthening the review prompt or splitting the self-review into one turn per file. Which approach best addresses the blind spot?",
    "options": [
      "Hand the review to an independent Claude instance that starts without the generating session's reasoning.",
      "Keep the generating session, and add an instruction to act as a harsh reviewer that challenges its own earlier assumptions.",
      "Keep the generating session, and split the self-review into separate turns for each modified file.",
      "Compact the generating session just before the review turn, so a summary of the design intent replaces the raw steps."
    ],
    "optionNotes": [
      "Correct. A fresh reviewer has no stake in the earlier choices.",
      "The reasoning that produced the code is still in context and still shapes the review.",
      "Each turn still carries the session's own reasoning.",
      "The summary still carries the author's reasoning."
    ],
    "correct": 0,
    "answer": "A Claude instance that just wrote the code carries the assumptions behind it, so reviewing in the same session tends to confirm those choices instead of questioning them. An independent instance removes that history and has no stake in the earlier decisions. Harsher instructions, per-file turns or compaction all keep the generating context.",
    "doc": {
      "label": "Claude Code best practices: What you can stop doing",
      "url": "https://code.claude.com/docs/en/best-practices#what-you-can-stop-doing"
    }
  },
  {
    "id": 367,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.6",
    "question": "Your CI review job reviews a 20-file pull request in one pass. Its findings contradict each other: the same error-handling pattern, wrapping errors with context before returning them, is flagged as a bug in one file and praised as correct in another. Developers have started ignoring the review because they can't trust it. What is going on, and what fixes it?",
    "options": [
      "Attention is spread across too many files. Split into focused per-file passes, plus a separate pass across files.",
      "The model's judgments vary from file to file at the current temperature. Lower it, so the pattern is judged the same way everywhere.",
      "The review prompt doesn't define the pattern. Define it explicitly, and run the single pass again.",
      "The files really use the pattern differently, so each contradictory finding is correct in its own context."
    ],
    "optionNotes": [
      "Correct. Contradictions within one pass are the classic sign of diluted attention.",
      "Temperature isn't why one long pass judges the same thing differently.",
      "A definition doesn't give each file the attention it needs.",
      "It's the same pattern used the same way, so both can't be right."
    ],
    "correct": 0,
    "answer": "Contradictions within one pass are the classic sign of attention spread too thin: the model judges the same construct differently depending on where it appears in the sweep. Per-file passes restore focus, and a separate pass handles what spans files. Temperature, a definition or assuming both are right don't fix the cause.",
    "doc": {
      "label": "Increase output consistency: Chain prompts for complex tasks",
      "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/increase-consistency#chain-prompts-for-complex-tasks"
    }
  },
  {
    "id": 368,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.6",
    "question": "Your CI review job now splits a 25-file pull request into a pass for each file plus one integration pass. The per-file passes are working well and catch local bugs reliably. You're now writing the prompt for the integration pass, and a teammate asks what it should focus on, so it doesn't repeat the per-file work. What should the integration pass look for?",
    "options": [
      "Interactions between files, such as data flow across modules, mismatched contracts and inconsistencies no single file shows.",
      "A second check of the per-file findings, comparing each against the whole diff to remove false positives before posting.",
      "A deeper second review of whichever files changed most, since big edits are where per-file passes miss the most bugs.",
      "Consistent naming, formatting and style across the diff, since the single-file passes look at files in isolation."
    ],
    "optionNotes": [
      "Correct. That's the kind of problem only visible between files.",
      "That repeats the per-file work instead of adding what it can't see.",
      "Big files are already covered by their own passes.",
      "Style isn't the main risk that only shows between files."
    ],
    "correct": 0,
    "answer": "Per-file passes catch what's wrong within a file. The integration pass is for what's only visible between files: a caller and callee that disagree about a contract, a value that changes meaning as it crosses a module boundary, or a null that becomes possible only through another file. It shouldn't redo per-file work or focus on style.",
    "doc": {
      "label": "Increase output consistency: Chain prompts for complex tasks",
      "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/increase-consistency#chain-prompts-for-complex-tasks"
    }
  },
  {
    "id": 369,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.6",
    "question": "Your CI review job posts 30 to 40 findings on a typical large pull request. Reviewers only have time to look closely at a handful, and they say the real bugs are often buried halfway down the list. You want their limited attention directed to the findings most likely to be real, without dropping any findings automatically. What architecture supports that?",
    "options": [
      "A verification pass where the model reports a confidence level for each finding, used to rank where people look first.",
      "Route findings by the severity label the model gives each one, so reviewers always see critical and high findings first.",
      "Post only the first ten findings in the order the model produced them, and discard the rest to avoid overload.",
      "Have the model reread its findings and quietly drop any it no longer believes, so only the rest reach reviewers."
    ],
    "optionNotes": [
      "Correct. Confidence is good enough for ranking, even if not for filtering.",
      "Severity says how bad a bug would be, not how likely it is to be real.",
      "Real bugs later in the list would be lost.",
      "That drops findings automatically, which the team doesn't want."
    ],
    "correct": 0,
    "answer": "Confidence is used here to rank where scarce human attention goes, not to discard findings. Self-reported confidence isn't well calibrated enough to be a filter, but it ranks findings well enough to decide what to look at first. Severity measures impact rather than likelihood, and truncating or silently dropping findings loses real bugs.",
    "doc": {
      "label": "Code Review: How reviews work",
      "url": "https://code.claude.com/docs/en/code-review#how-reviews-work"
    }
  },
  {
    "id": 370,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.6",
    "question": "Your CI review job uses a pass for each file plus an integration pass for large pull requests. A new pull request changes just 2 files and 40 lines in total. A teammate suggests running the full multi-pass workflow on it anyway, so that every pull request is reviewed the same way. How should your CI pipeline handle this pull request?",
    "options": [
      "Run one review pass over the whole diff, since a diff this small doesn't dilute attention.",
      "Apply the full per-file plus integration workflow, so every pull request in the repository is reviewed the same way.",
      "Skip the per-file passes and run only the integration pass, since interaction between the two files is the main risk.",
      "Skip automated review for diffs under 50 lines, and rely on human review alone to save CI compute."
    ],
    "optionNotes": [
      "Correct. The multi-pass setup solves a problem this diff doesn't have.",
      "That adds calls and merging work with no benefit at this size.",
      "Local bugs in each file would get less attention.",
      "Small diffs can still have bugs worth catching cheaply."
    ],
    "correct": 0,
    "answer": "Multi-pass review solves a specific problem: one pass spread across many files loses depth on each. A 40-line diff across two files doesn't dilute attention, so one pass covers both local logic and the interaction between files without extra calls. Running the full workflow for uniformity adds cost for nothing.",
    "doc": {
      "label": "Prompting best practices: Subagent orchestration",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#subagent-orchestration"
    }
  },
  {
    "id": 371,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.3",
    "question": "Your team uses Claude Code on a codebase where React components use hooks, API handlers follow a specific async and error-handling style, and database models use a repository pattern. Each area's files have clear naming patterns. You want Claude to apply the right conventions automatically depending on which file it's editing, without loading all three sets every time. What mechanism fits?",
    "options": [
      ".claude/rules/ files with paths globs in their frontmatter, so each set loads only when a matching file is edited.",
      "One root CLAUDE.md with a clear section for each area, relying on Claude to see which section applies to the file.",
      "A CLAUDE.md in each area's folder, components/, api/ and models/, holding only that area's conventions.",
      "A skill for each code type that the developer invokes before editing files of that type."
    ],
    "optionNotes": [
      "Correct. That's conditional convention loading by file.",
      "All three sets load every time, and Claude has to pick the right one.",
      "That works only if each area lives in one folder.",
      "That makes the conventions depend on someone remembering to invoke them."
    ],
    "correct": 0,
    "answer": "Path-scoped rules in .claude/rules/ activate based on the file being edited: a rule with paths matching the component glob loads for components and stays out of the way otherwise. One big CLAUDE.md loads everything and relies on Claude to choose, folder CLAUDE.md files only fit if each area lives in one folder, and per-area skills depend on manual invocation.",
    "doc": {
      "label": "Memory and CLAUDE.md: Path-specific rules",
      "url": "https://code.claude.com/docs/en/memory#path-specific-rules"
    }
  },
  {
    "id": 372,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.3",
    "question": "Your team uses Claude Code to generate tests. Test files live next to the code they test, for example Button.test.tsx sits beside Button.tsx, so they're spread across every folder in the app. You want one set of testing conventions to apply to all of them, maintained in one place, and you don't want those conventions loaded when Claude is working on non-test code. What is the right approach?",
    "options": [
      "A .claude/rules/ file scoped with a glob like **/*.test.tsx, so the conventions apply to every test file wherever it is.",
      "A CLAUDE.md in each folder that holds test files, each repeating the conventions so they load wherever a test is edited.",
      "A section in the root CLAUDE.md headed \"Testing conventions\", with a note saying it applies only to *.test.tsx files.",
      "A pre-commit hook that reformats every test file to the team's conventions after it has been written."
    ],
    "optionNotes": [
      "Correct. One rule, matched by file type, loaded only for test files.",
      "Repeated copies drift apart and are hard to maintain.",
      "That loads in every session, test-related or not.",
      "Formatting can't fix test structure or fixture choices after the fact."
    ],
    "correct": 0,
    "answer": "A glob like **/*.test.tsx matches by file type regardless of location, which is what you need when test files are spread across the tree. Copying conventions into every folder drifts out of sync, a root CLAUDE.md section loads every session, and a reformatting hook can't fix how tests are designed.",
    "doc": {
      "label": "Memory and CLAUDE.md: Path-specific rules",
      "url": "https://code.claude.com/docs/en/memory#path-specific-rules"
    }
  },
  {
    "id": 373,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.3",
    "question": "Your team needs one convention to apply to every file of a single type, such as all *.test.tsx files, wherever it sits in a 200-folder repository. One engineer suggests putting a CLAUDE.md in the main test-heavy folders. Another suggests a path-specific rule in .claude/rules/. You're asked to explain the deciding difference. Why choose the path-specific rule?",
    "options": [
      "A folder's CLAUDE.md is tied to its folder, while a glob rule follows the file type everywhere.",
      "CLAUDE.md files in subfolders load less reliably than rule files, especially in deep trees, so they're often skipped.",
      "Rule files support more options than CLAUDE.md files, such as priorities and tool permissions for matched files.",
      "CLAUDE.md files in subfolders are meant for project context like build commands, not for coding conventions."
    ],
    "optionNotes": [
      "Correct. Scope is the difference: folder versus file pattern.",
      "They load reliably. They just only cover their own folder.",
      "Path rules don't add priorities or tool permissions.",
      "They can hold conventions. They're just bound to their folder."
    ],
    "correct": 0,
    "answer": "The difference is scope. A CLAUDE.md governs its own folder and the folders below it, so a convention for every test file wherever it sits can't be expressed that way without scattered copies. A path glob is defined once and matches by pattern across the tree. Subfolder CLAUDE.md files load reliably, rules don't add priorities or permissions, and folder files can hold conventions.",
    "doc": {
      "label": "Large codebases: Choose between per-directory CLAUDE.md and path-scoped rules",
      "url": "https://code.claude.com/docs/en/large-codebases#choose-between-per-directory-claude-md-and-path-scoped-rules"
    }
  },
  {
    "id": 374,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.3",
    "question": "Your team uses Claude Code on a repository that includes infrastructure code. A path-specific rule for Terraform is written with paths: [\"terraform/**/*\"], but its conventions never seem to apply when Claude edits infrastructure, and reviewers keep fixing the same naming mistakes. Looking at the repository, you find the Terraform files actually live in infra/terraform/ and modules/networking/. What is the problem?",
    "options": [
      "The glob doesn't match where the files actually are, so the paths pattern has to cover their real locations.",
      "Path-specific rules only support application source files, so Terraform files have to be covered from CLAUDE.md.",
      "The rule file has to sit inside the terraform/ folder itself, because rules apply relative to their own location.",
      "Terraform conventions belong in the root CLAUDE.md, because infrastructure changes affect the whole repository."
    ],
    "optionNotes": [
      "Correct. A pattern anchored at terraform/ never matches infra/terraform/.",
      "Path rules work for any file type.",
      "Rules live in .claude/rules/ and match from the project root.",
      "That loads them in every session. Fixing the glob is enough."
    ],
    "correct": 0,
    "answer": "Path-scoped rules load only when the edited file matches the glob, so a pattern anchored at terraform/** never fires for files under infra/terraform/ or modules/networking/. Make the glob describe the real locations, for example **/*.tf. Path rules work for any file type, live in .claude/rules/, and don't need to be moved into CLAUDE.md.",
    "doc": {
      "label": "Memory and CLAUDE.md: Path-specific rules",
      "url": "https://code.claude.com/docs/en/memory#path-specific-rules"
    }
  },
  {
    "id": 375,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.3",
    "question": "Your team's testing conventions are copied into directory-level CLAUDE.md files in a dozen feature folders. Over six months the copies have drifted: some require the new fixture helper, others still mention the old one, and Claude follows whichever copy is nearby. The team lead wants one source of truth. What is the main advantage of moving the conventions to a glob-pattern rule?",
    "options": [
      "One rule applies by file pattern anywhere, so there's one copy and nothing to drift.",
      "Glob rules load into context on every request, so unlike folder files they guarantee the conventions are always seen.",
      "Glob rules take precedence over CLAUDE.md whenever the two conflict, so the differences between copies stop mattering.",
      "Glob rules can include executable steps that reformat test files automatically, enforcing the conventions."
    ],
    "optionNotes": [
      "Correct. One definition covers every matching file.",
      "Path rules load only when a matching file is involved, not on every request.",
      "Rules don't override CLAUDE.md by default. Removing the copies is what helps.",
      "Rules are instructions. They don't run code."
    ],
    "correct": 0,
    "answer": "A glob rule is defined once and matches by pattern, so one rule reaches every file of that type across the tree, with a single source to keep current. Per-folder CLAUDE.md copies inevitably drift. Path rules load only for matching files, don't override CLAUDE.md, and can't run code.",
    "doc": {
      "label": "Large codebases: Choose between per-directory CLAUDE.md and path-scoped rules",
      "url": "https://code.claude.com/docs/en/large-codebases#choose-between-per-directory-claude-md-and-path-scoped-rules"
    }
  },
  {
    "id": 376,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.1",
    "question": "Your support agent's loop ends the moment a response contains any text block. Customers report that the agent stops halfway through tasks. The traces show it happens whenever Claude explains what it's about to do, such as \"Let me check your refund eligibility,\" in the same response as its next tool call. The tool result from the previous step is also only being logged, not sent back. Which TWO changes fix the loop's control flow? (Select TWO.)",
    "options": [
      "Drive the loop from stop_reason: keep going while it is tool_use, and show the final answer when it is end_turn.",
      "Treat a response as complete only when its text contains a closing phrase, such as \"Your issue is resolved\" or \"Anything else?\"",
      "Add each tool's result to the conversation history before the next request, so Claude reasons from what the tools returned.",
      "Cap the loop at five iterations, and treat reaching the cap as the sign that the agent has finished its work.",
      "Check only the last content block of each response, and keep looping whenever that block is not text."
    ],
    "optionNotes": [
      "Correct. stop_reason is the designed signal for whether Claude has finished.",
      "That's still parsing text for control flow, the anti-pattern behind the bug.",
      "Correct. Results that are only logged are invisible to Claude on the next turn.",
      "A cap is a safety net. Using it as the finish line truncates longer cases.",
      "Block order is not a reliable signal. stop_reason already says whether a tool is wanted."
    ],
    "correct": [
      0,
      2
    ],
    "answer": "stop_reason is the designed termination signal, and tool results must be added to the history for the model to act on them. Together those two are the agentic loop. Looking for a closing phrase parses natural language, a documented anti-pattern. A cap is a safety net, not the finish line. Checking the last block is another guess from the response's shape.",
    "doc": {
      "label": "How tool use works: The agentic loop (client tools)",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works#the-agentic-loop-client-tools"
    }
  },
  {
    "id": 377,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.1",
    "question": "Your research system runs the same sequence on every request: search, then analyze documents, then summarize. Some requests only need a definition from one known paper, while others need several rounds of searching as new subtopics turn up. Logs show that a third of all tool calls produce results the final report never uses. Your team is weighing a model-driven loop instead. Which TWO statements correctly describe the trade-off? (Select TWO.)",
    "options": [
      "A fixed sequence can't skip steps a request doesn't need, so it spends tool calls on work the task never required.",
      "A model-driven loop lets Claude pick the next tool from the results so far, which suits requests whose shape isn't known ahead of time.",
      "A fixed sequence is always better, because a set order removes any need to check stop_reason.",
      "A model-driven loop doesn't need tool results added to the history, because the model keeps track of the calls it made.",
      "A fixed sequence always yields more complete reports, because every request gets the full search, analysis and summary."
    ],
    "optionNotes": [
      "Correct. That's the waste showing up in the logs.",
      "Correct. Adaptability is the strength of a model-driven loop.",
      "Each step still needs to know when Claude has finished. Fixed order doesn't remove that.",
      "The model only knows what's in the messages. Results must always be added.",
      "Running every step doesn't make a report more complete. It mostly adds unused results."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "The real trade-off is adaptability against predictability. A fixed pipeline wastes calls on steps a request doesn't need, while a model-driven loop chooses the next action from what it has learned. Neither design removes the need for stop_reason, results must always go into the history, and running every step adds cost without making a report more complete.",
    "doc": {
      "label": "Agent SDK loop: The loop at a glance",
      "url": "https://code.claude.com/docs/en/agent-sdk/agent-loop#the-loop-at-a-glance"
    }
  },
  {
    "id": 379,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.2",
    "question": "Your research coordinator splits every topic into exactly two subtasks and sends them to two subagents. On broad topics such as \"the future of urban transport\", reports come back with clear holes, like nothing on freight or ride-sharing rules, and the two subagents often cite the same sources. The run never checks the draft before returning it. Which TWO changes address the causes? (Select TWO.)",
    "options": [
      "Split the scope explicitly, giving each subagent its own subtopics or source types so their work doesn't overlap.",
      "Have the coordinator check the synthesis for gaps and send targeted follow-up queries until coverage is enough.",
      "Raise the number of subagents to a fixed eight, so any topic gets covered by sheer volume of searching.",
      "Let each subagent decide on its own how to split the overall topic, so the split adapts to the material it finds.",
      "Tell the synthesis subagent to fill any remaining gaps from its own general knowledge of the topic."
    ],
    "optionNotes": [
      "Correct. Overlap is a partitioning failure, and explicit scope assignment fixes it.",
      "Correct. Holes are a refinement failure, and a gap check with re-delegation fills them.",
      "More unpartitioned agents repeat the same overlap at higher cost.",
      "Then nobody owns the split, and overlap gets worse.",
      "That adds unsourced claims to a report that's supposed to be cited."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Overlap comes from poor partitioning, and coverage holes come from never checking the result. Explicit scope assignment plus an iterative check-and-re-delegate loop fixes both. A fixed larger fan-out repeats the overlap at higher cost, letting each subagent split the topic leaves no one responsible, and filling gaps from general knowledge produces uncited claims.",
    "doc": {
      "label": "Agent teams: Run a parallel code review",
      "url": "https://code.claude.com/docs/en/agent-teams#run-a-parallel-code-review"
    }
  },
  {
    "id": 380,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.3",
    "question": "Your research coordinator starts the synthesis subagent with the prompt \"Synthesize the research findings.\" It returns two pages of generic, polished prose that cites none of the 14 sources the search subagent found in the previous step. The team checks the search subagent's output and confirms the sources and quotes are there and correct. Which TWO facts explain the failure and its fix? (Select TWO.)",
    "options": [
      "Subagents don't inherit the coordinator's conversation history, so \"the research findings\" refers to material this subagent never saw.",
      "The coordinator has to pass the actual findings inside the synthesis subagent's prompt.",
      "The synthesis subagent needs its own web-search tool, so it can collect the findings it needs by itself.",
      "Subagent prompts are shortened by default, so the findings were dropped before the subagent started.",
      "The coordinator must turn on shared subagent memory, so search results flow automatically into synthesis."
    ],
    "optionNotes": [
      "Correct. Context isolation is why synthesis had nothing to work from.",
      "Correct. A subagent sees only what its prompt contains.",
      "That duplicates the search role instead of fixing the handoff.",
      "There's no default shortening. The findings were never put in the prompt.",
      "Subagents don't share memory. Context is passed explicitly."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Context isolation is the rule: a subagent sees only what its prompt contains, so the coordinator must include the findings explicitly. Giving synthesis its own search tool duplicates the search agent's role and invites misuse. There's no default prompt shortening, and no shared memory setting that passes results along.",
    "doc": {
      "label": "Agent SDK subagents: What subagents inherit",
      "url": "https://code.claude.com/docs/en/agent-sdk/subagents#what-subagents-inherit"
    }
  },
  {
    "id": 382,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.4",
    "question": "Your policy requires identity verification before any refund. Logs show your support agent sometimes calls process_refund using only the name the customer typed, skipping get_customer. Two refunds last month went to the wrong account, and the system prompt already states the rule in bold. Legal now wants a guarantee, not an improvement. Which TWO measures give the business that guarantee? (Select TWO.)",
    "options": [
      "A programmatic prerequisite that blocks process_refund until get_customer has returned a verified customer ID.",
      "A hook that intercepts the outgoing process_refund call and rejects it when no verified ID is in the session state.",
      "A second line in the system prompt stating that verification is mandatory before any order or refund operation.",
      "Few-shot examples that show the agent calling get_customer first, even when the customer volunteers their order details.",
      "A lower temperature, so the agent follows the documented sequence of steps more consistently."
    ],
    "optionNotes": [
      "Correct. The gate is in code, so the refund can't run without verification.",
      "Correct. Interception enforces the rule at the moment the call is made.",
      "More prompt text keeps a non-zero failure rate, which the logs already show.",
      "Examples raise the odds but can't guarantee the order of calls.",
      "Temperature affects sampling randomness. It doesn't enforce anything."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Financial controls need deterministic enforcement. A prerequisite gate and a tool-call interception hook both enforce the rule in code: the refund can't run without a verified ID. Prompt instructions and few-shot examples improve the odds but keep a non-zero failure rate, which the logs already show. Temperature doesn't enforce rules at all.",
    "doc": {
      "label": "Claude Code best practices: Deterministic and non-deterministic instructions",
      "url": "https://code.claude.com/docs/en/best-practices#deterministic-and-non-deterministic-instructions"
    }
  },
  {
    "id": 383,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.4",
    "question": "Your support agent escalates billing disputes to a human queue whose agents can't see the conversation transcript. Customers complain that after escalation they have to explain the whole problem again, and handle time on escalated cases is twice the average. A supervisor reviews ten tickets and finds each contains only the customer's name and the word \"billing\". Which TWO elements must the handoff carry so the customer doesn't start over? (Select TWO.)",
    "options": [
      "The root cause found so far, with the order numbers and amounts the investigation turned up.",
      "A recommended action, so the human starts from a proposal instead of from scratch.",
      "The raw JSON of every tool result from the session, so the human can check each lookup for themselves.",
      "A sentiment score and a short note on how frustrated the customer sounded, so the human can adjust their tone.",
      "Only the customer's name, so that the human forms an unbiased view of the dispute."
    ],
    "optionNotes": [
      "Correct. That passes on the case state the agent already worked out.",
      "Correct. A recommendation lets the human confirm or adjust rather than redo the analysis.",
      "Raw output passes along noise and leaves the analysis to be redone.",
      "That describes mood, not the case. The customer would still repeat themselves.",
      "That's today's ticket. It throws away the investigation that was already done."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "A structured handoff passes on case state: what was found, the identifiers and figures behind it, and what the agent proposes. Raw tool output passes on noise and leaves the analysis to be redone. A sentiment score shows mood, not facts. Sending only the name discards the investigation and forces the customer to start over.",
    "doc": null
  },
  {
    "id": 384,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.5",
    "question": "Your support agent gets order data from three MCP tools that report timestamps as Unix epochs, ISO 8601 strings, and numeric status codes. The agent misreads delivery dates and order statuses, and once told a customer their delivered order was still in transit. Your team plans to add a PostToolUse hook, and you're asked to confirm what it will and won't do. Which TWO statements about a PostToolUse hook here are correct? (Select TWO.)",
    "options": [
      "It can convert each tool's result into one representation before the model processes it.",
      "It fixes the inconsistency deterministically, where a prompt instruction to read formats carefully would not.",
      "It intercepts the agent's outgoing tool calls, so it can also block calls that break policy.",
      "It removes the need to add tool results to the conversation history, since the hook stores them instead.",
      "It works only for built-in tools and can't transform results from MCP tools."
    ],
    "optionNotes": [
      "Correct. PostToolUse runs on the result path, before the model sees the result.",
      "Correct. Code does the conversion the same way every time.",
      "Blocking outgoing calls is a pre-call hook's job, not PostToolUse.",
      "Results still have to go into the history for the model to use them.",
      "Hooks aren't limited to built-in tools. MCP tool results can be transformed too."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "PostToolUse runs on the result path, so it can normalize mixed formats deterministically, in code rather than by persuasion. Blocking outgoing calls is a pre-call interception hook's job, a separate hook point. Results still go into the conversation history, and hooks work on MCP tool results as well as built-in ones.",
    "doc": {
      "label": "Agent SDK hooks: Outputs",
      "url": "https://code.claude.com/docs/en/agent-sdk/hooks#outputs"
    }
  },
  {
    "id": 385,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.5",
    "question": "You are deciding which of your support agent's rules to enforce in Agent SDK hooks and which to leave as system-prompt instructions. Last month's audit found two refunds above the $500 limit and one reply that quoted a customer's date of birth back to them. The audit also noted a few replies with internal order codes and some slightly long escalation summaries. Which TWO rules belong in a hook? (Select TWO.)",
    "options": [
      "Refunds above $500 must never run on their own and must be sent to human escalation.",
      "Personal identifying fields must be removed from tool results before the model sees them.",
      "Replies to customers should use a warm, plain tone and avoid internal codes such as order-state numbers.",
      "The agent should prefer lookup_order over get_customer whenever the customer gives an order number.",
      "Escalation summaries should open with the customer impact and end with the decision the human must make."
    ],
    "optionNotes": [
      "Correct. A financial threshold has to hold every time, so it needs code.",
      "Correct. A data-redaction rule can't depend on the model remembering it.",
      "Tone is style guidance. An occasional miss is acceptable, so the prompt is enough.",
      "That's tool-selection guidance for descriptions or the prompt, not a guarantee.",
      "Summary layout is a formatting preference. The prompt can handle it."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Hooks are for rules that must hold every time. A financial limit and a data-redaction rule both have consequences that a probabilistic instruction can't cover. Tone, tool preference and summary layout are style and selection guidance, so they belong in the system prompt or tool descriptions, where being followed most of the time is good enough.",
    "doc": {
      "label": "Claude Code best practices: Deterministic and non-deterministic instructions",
      "url": "https://code.claude.com/docs/en/best-practices#deterministic-and-non-deterministic-instructions"
    }
  },
  {
    "id": 386,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.6",
    "question": "Your team is choosing decomposition strategies for two workflows. The first is a release checklist that always audits the same six things in the same order: changelog, version numbers, migrations, feature flags, docs and license headers. The second is production incident response, where each finding decides what to check next. The team wants the right pattern for each. Which TWO pairings are correct? (Select TWO.)",
    "options": [
      "Prompt chaining for the release checklist, because its steps are known before the work starts.",
      "Dynamic adaptive decomposition for incident response, because findings decide the next subtask.",
      "Dynamic adaptive decomposition for the release checklist, so it can adjust to each release.",
      "Prompt chaining for incident response, so every investigation follows the same repeatable sequence.",
      "One maximal prompt for both workflows, so nothing is lost between steps."
    ],
    "optionNotes": [
      "Correct. Fixed, predictable steps suit a chain.",
      "Correct. The path only becomes clear from the evidence.",
      "That pays for flexibility the checklist never uses.",
      "A script written before the evidence exists misses causes and wastes steps.",
      "One huge prompt fits neither: it loses the release order and can't adapt to an incident."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Match the structure to the uncertainty. A fixed sequence suits predictable multi-part work, and adaptive decomposition suits investigation where the path emerges from evidence. Making the checklist adaptive pays overhead for no benefit, forcing an incident down a fixed script misses causes, and a single maximal prompt suits neither.",
    "doc": {
      "label": "Prompting best practices: Chain complex prompts",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#chain-complex-prompts"
    }
  },
  {
    "id": 387,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.6",
    "question": "An engineer asks your developer-productivity agent to \"add thorough tests to this legacy codebase\". Nobody knows yet where the risk is concentrated or how the modules depend on each other, and the team's last attempt ran out of budget halfway through the alphabet. You're designing how the agent should break down this task. Which TWO steps should the decomposition begin with? (Select TWO.)",
    "options": [
      "Map the codebase structure to learn what exists and how the parts fit together.",
      "Find the high-impact areas and build a prioritized plan that adapts as dependencies appear.",
      "Work through the source files in directory order until the budget runs out.",
      "Generate the full test suite in one maximal request.",
      "Limit the work to files changed in the last month, as a stand-in for risk."
    ],
    "optionNotes": [
      "Correct. Understanding the code comes before any plan.",
      "Correct. Prioritize by impact and let the plan change with what's learned.",
      "That's the approach that failed last time. It ignores risk.",
      "One request can't do the discovery this task depends on.",
      "In legacy code, the risky parts are often the ones nobody has touched in years."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Open-ended work starts by understanding the code and then prioritizing by impact, letting the plan change as discoveries come in. Directory order spends effort alphabetically, one maximal request skips discovery, and recent changes are a poor stand-in for risk in legacy code.",
    "doc": {
      "label": "Common workflows: Get a quick codebase overview",
      "url": "https://code.claude.com/docs/en/common-workflows#get-a-quick-codebase-overview"
    }
  },
  {
    "id": 388,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 2,
    "task": "1.7",
    "question": "You return to a week-old Claude Code investigation into a slow checkout flow. In the meantime, teammates have rewritten several of the files it analyzed, though the session's main conclusions about where time is spent are still useful. You're unsure exactly how much has changed, and you want to keep what's still true without trusting what isn't. Which TWO responses are sound? (Select TWO.)",
    "options": [
      "Start a fresh session seeded with a structured summary of the earlier conclusions, leaving the stale tool results behind.",
      "Resume the session if only a few files changed, and name the rewritten files so Claude re-reads them.",
      "Resume the session as it is, relying on --resume to check every earlier file read against the current disk.",
      "Resume the session and run /compact, so the outdated file reads are replaced with the current workspace state.",
      "Throw away all earlier conclusions and restart the investigation from scratch, reusing nothing from the old session."
    ],
    "optionNotes": [
      "Correct. This fits heavy change: keep conclusions, drop stale evidence.",
      "Correct. This fits light change: resume and point at what moved.",
      "Resuming doesn't re-check old tool results against the disk.",
      "/compact summarizes the history. It doesn't refresh what files say now.",
      "That wastes conclusions that are still valid."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "The choice depends on how much of the earlier context is still true. Heavy change calls for keeping the conclusions in a summary and dropping the stale evidence. Light change calls for resuming and naming the changed files. Resuming as is doesn't re-verify old results, /compact only condenses history, and starting over throws away valid work.",
    "doc": {
      "label": "Manage sessions: What a resumed session restores",
      "url": "https://code.claude.com/docs/en/sessions#what-a-resumed-session-restores"
    }
  },
  {
    "id": 389,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 2,
    "task": "1.7",
    "question": "A developer keeps three long-running investigations going in one repository: a performance problem, a security review and a database migration. They move between them over several days, and recently the agent mixed up findings, suggesting a migration step during the security review. Sometimes one investigation also needs to try two competing fixes. Which TWO practices support this? (Select TWO.)",
    "options": [
      "Give each investigation its own named session, and resume the one being continued by its name.",
      "Fork a session when one investigation needs to split into competing approaches from the same starting point.",
      "Keep all three investigations in one long session, so shared codebase context doesn't have to be built again.",
      "Paste the previous day's terminal scrollback as the first message of a new session each morning.",
      "Rely on the agent to recognize which investigation is being continued from the first question you ask."
    ],
    "optionNotes": [
      "Correct. Named sessions keep separate lines of work separate and resumable.",
      "Correct. Forking handles branching within one line of work.",
      "That's what caused the mixed-up findings.",
      "Scrollback is an unstructured stand-in for the session's real state.",
      "Nothing lets the agent reliably guess which of three investigations you mean."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Named sessions keep separate lines of work apart and resumable, and forking handles branching within one line of work. Keeping all three in one session causes the cross-topic mix-ups the developer saw. Pasted scrollback is a poor substitute for session state, and nothing lets an agent infer which investigation you mean.",
    "doc": {
      "label": "Manage sessions: Name your sessions",
      "url": "https://code.claude.com/docs/en/sessions#name-your-sessions"
    }
  },
  {
    "id": 390,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.1",
    "question": "In your support agent, get_customer and lookup_order both have one-line descriptions, and both accept similar identifiers, such as an email or a number. Logs show the agent calling get_customer when a customer asks \"Where is order #48213?\", and lookup_order when a customer asks to update the email on their account. The wrong tool costs an extra turn each time. Which TWO description changes go after the cause? (Select TWO.)",
    "options": [
      "Add boundaries: lookup_order when an order number is given, get_customer to verify identity for account changes.",
      "Document each tool's expected input formats, and give example queries each one is meant to handle.",
      "Start both descriptions with \"IMPORTANT:\" so the model gives them more weight when it chooses between the two similar tools.",
      "Shorten both descriptions, so there is less text for the model to confuse.",
      "Rely on the tool names alone, since names are the first thing the model reads."
    ],
    "optionNotes": [
      "Correct. Explicit boundaries separate tools that overlap.",
      "Correct. Formats and examples show each tool's territory.",
      "Emphasis adds weight, not information that tells the tools apart.",
      "They already have too little information. Shorter makes it worse.",
      "Names help, but they can't carry boundaries and input formats."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Descriptions are the main selection mechanism, so the fix is to add information that tells the tools apart: clear boundaries between overlapping tools, plus input formats and example queries for each. Emphasis markers add weight without adding meaning, shortening removes information, and names alone can't explain when each tool applies.",
    "doc": {
      "label": "Define tools: Best practices for tool definitions",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#best-practices-for-tool-definitions"
    }
  },
  {
    "id": 391,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.1",
    "question": "Your research coordinator's system prompt was updated last week to say \"Analyze anything the user shares.\" Since then, the agent sends web-search results to analyze_document, a tool built for uploaded files, instead of the web-results tool. Both tools have detailed, accurate descriptions that haven't changed, and the misrouting started the day the prompt line was added. Which TWO fixes are appropriate? (Select TWO.)",
    "options": [
      "Review the system prompt for keyword-heavy wording that overrides well-written tool descriptions.",
      "Rename the web-results tool to something specific, such as extract_web_results, with a web-only description.",
      "Delete analyze_document, since the two tools clearly overlap in what they do.",
      "Add a routing layer that keyword-matches the user's input and picks the tool before the model sees it.",
      "Put both tools behind a single analyze_anything tool that decides internally which backend to call."
    ],
    "optionNotes": [
      "Correct. \"Analyze anything\" is pulling Claude toward the tool with \"analyze\" in its name.",
      "Correct. A specific name makes each tool's territory clearer.",
      "The tools have different jobs. Deleting one loses a capability.",
      "That bypasses the model's understanding and is brittle.",
      "That hides the choice instead of making it clear."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "When descriptions are already good, the remaining causes are prompt wording that creates unintended associations and names that don't signal each tool's territory. So review the prompt for keyword-heavy lines and rename for specificity. Deleting a tool removes a capability, a keyword router bypasses the model, and a catch-all tool hides the decision.",
    "doc": {
      "label": "Tool use overview: When Claude uses tools",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview#when-claude-uses-tools"
    }
  },
  {
    "id": 392,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.2",
    "question": "A customer asks your support agent for a refund three weeks after the return window closed. process_refund reports the rejection with the generic string \"Operation failed\". The agent retries the call four times, then apologizes vaguely without explaining the policy, and the customer opens a complaint. The team is redesigning the error response. Which TWO fields would let the agent behave correctly? (Select TWO.)",
    "options": [
      "An errorCategory of \"business\", which separates a policy refusal from a temporary outage.",
      "A customer-friendly explanation of the return policy that the agent can pass along.",
      "A retryable flag set to true, so that the agent's retries are at least well-formed.",
      "A stack trace from the returns service, giving the agent as much detail as possible.",
      "An empty result marked as a success, so that the conversation stays positive."
    ],
    "optionNotes": [
      "Correct. That stops the pointless retry loop.",
      "Correct. That gives the agent something true and useful to tell the customer.",
      "A policy refusal can never succeed on retry. This keeps the waste going.",
      "The agent can't act on internals and must not repeat them to customers.",
      "That hides the decision from both the agent and the customer."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Labeling the failure as a business rule stops the retry loop, and a human-readable explanation gives the agent something accurate to tell the customer. Marking a policy refusal as retryable keeps the wasted attempts going, a stack trace exposes internals the agent can't use, and a fake success hides the outcome.",
    "doc": {
      "label": "Handle tool calls: Handling errors with is\\_error",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-errors-with-is-error"
    }
  },
  {
    "id": 393,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.3",
    "question": "Every subagent in your research system receives the same catalog of 18 tools. In traces, the synthesis subagent runs its own web searches, and the search subagent tries to parse PDFs, which is document analysis's job. Synthesis does genuinely need to confirm a date or spelling now and then. The team wants a structural fix. Which TWO changes address this? (Select TWO.)",
    "options": [
      "Limit each subagent's tool list to the small subset its own role actually requires.",
      "Give synthesis a narrow verify_fact tool for frequent quick checks, and send complex lookups back through the coordinator.",
      "Reorder the 18-tool catalog for each subagent, so its own role's tools appear at the top of the list.",
      "Add a meta-router tool that subagents call first, to decide which of the 18 tools fits the step.",
      "Keep the shared catalog, and add instructions about tool ownership to each subagent's system prompt."
    ],
    "optionNotes": [
      "Correct. Role-scoped tools stop most off-role calls.",
      "Correct. A narrow cross-role tool covers the real frequent need.",
      "Order doesn't reduce the number of choices or stop misuse.",
      "That adds another decision on top of the one that's already failing.",
      "Prompt guidance leaves every tool available to misuse."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Large tool lists make selection less reliable, and off-role tools invite misuse. The structural fix is role-scoped tool sets plus a deliberately narrow cross-role tool where a real frequent need exists, like verify_fact for synthesis. Reordering doesn't reduce choice, a meta-router adds complexity, and prompt instructions still leave all tools available.",
    "doc": {
      "label": "Agent SDK subagents: Tool restrictions",
      "url": "https://code.claude.com/docs/en/agent-sdk/subagents#tool-restrictions"
    }
  },
  {
    "id": 395,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.4",
    "question": "Your team shares a Jira MCP server in Claude Code, and it needs an API token to connect. Separately, one developer is experimenting with a personal MCP server of their own that is unstable and often crashes. The team wants everyone to get the Jira server from the repository, without exposing tokens, and without the experimental server affecting anyone else. Which TWO configuration choices are correct? (Select TWO.)",
    "options": [
      "Put the shared server in project-scoped .mcp.json, referencing the token through environment variable expansion.",
      "Put the personal server in user-scoped ~/.claude.json, where it affects nobody else.",
      "Put both servers in .mcp.json, with the token pasted in, so teammates need no local setup at all.",
      "Put both servers in ~/.claude.json, and document the shared one in the team wiki for others to copy.",
      "Put the shared server in CLAUDE.md, and put the personal one in .claude/commands/."
    ],
    "optionNotes": [
      "Correct. The server is shared through git, and no secret is committed.",
      "Correct. User scope keeps an experimental server private.",
      "That commits a secret and pushes an unstable server on everyone.",
      "Shared servers then depend on everyone copying them by hand.",
      "Neither file configures MCP servers."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Scope follows audience. Project-scoped .mcp.json shares team tooling through version control, with ${VAR} expansion keeping the token out of the repository, and user-scoped ~/.claude.json keeps an experimental server private. Committing a token exposes it to everyone with access, and CLAUDE.md and commands don't configure MCP servers.",
    "doc": {
      "label": "Claude Code MCP: MCP installation scopes",
      "url": "https://code.claude.com/docs/en/mcp#mcp-installation-scopes"
    }
  },
  {
    "id": 396,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.4",
    "question": "Your research system's document-analysis subagent spends six to eight calls at the start of each run working out what material exists: listing document collections, probing for schemas, and calling tools just to see what they return. Only then does analysis begin. The collections change every week as new reports arrive. Which TWO MCP-side changes reduce this overhead? (Select TWO.)",
    "options": [
      "Expose the content catalogs, like collection hierarchies and schemas, as MCP resources.",
      "Expand the MCP tools' descriptions to say what each returns, so the agent stops probing.",
      "Hard-code the current list of collections and schemas into every agent's system prompt, so no discovery is needed.",
      "Remove the discovery tools from the subagent, so it only works with documents the coordinator hands it.",
      "Raise the per-session tool-call budget, so discovery calls no longer eat into the calls available for analysis."
    ],
    "optionNotes": [
      "Correct. Resources show what exists without exploratory calls.",
      "Correct. Clear outputs remove calls made just to learn a tool's behavior.",
      "That goes stale as soon as next week's reports arrive.",
      "That trades wasted calls for blindness to available material.",
      "That pays for the waste instead of removing it."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Resources give agents visibility into available content without exploratory calls, and fuller tool descriptions remove the probing done just to learn what a tool returns. A hard-coded inventory goes stale when the data changes, removing discovery tools leaves the agent blind, and a bigger budget pays for the inefficiency.",
    "doc": {
      "label": "Claude Code MCP: Use MCP resources",
      "url": "https://code.claude.com/docs/en/mcp#use-mcp-resources"
    }
  },
  {
    "id": 397,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.5",
    "question": "An engineer asks your developer-productivity agent for two things before a migration: (a) a list of every file whose name matches **/*.integration.ts, and (b) every call site of a function named reconcileLedger, wherever it's called. The repository is large, and the engineer wants the answer quickly without flooding the session with file contents. Which TWO tool choices are correct? (Select TWO.)",
    "options": [
      "Glob for the integration test files, since matching file paths against a pattern is Glob's job.",
      "Grep for reconcileLedger, since searching file contents for a name is Grep's job.",
      "Grep with a file-name pattern to find the integration test files.",
      "Glob for reconcileLedger across file contents.",
      "Bash running find piped through cat for both, to keep the approach uniform."
    ],
    "optionNotes": [
      "Correct. That's a file-name pattern.",
      "Correct. Call sites are found by content.",
      "Grep searches contents. File names are Glob's territory.",
      "Glob matches paths, not the text inside files.",
      "That dumps file contents nobody asked for into the context."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "The split is clean: Glob matches paths, and Grep searches contents. The swapped options put each tool on the other's job. Using find and cat abandons both purpose-built tools for a pipeline that floods the context with file contents.",
    "doc": {
      "label": "Tools reference",
      "url": "https://code.claude.com/docs/en/tools-reference",
      "note": "On macOS, Linux and WSL, Claude Code now leaves Glob and Grep out by default and searches with find and grep through Bash."
    }
  },
  {
    "id": 399,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "A new teammate's Claude Code sessions ignore the team's coding standards. It turns out the standards live in the original developer's ~/.claude/CLAUDE.md, and were never added to the repository. Your lead wants the fix to work for everyone who joins later, and wants a way to confirm it worked. Which TWO steps resolve this? (Select TWO.)",
    "options": [
      "Move the standards into the project-level CLAUDE.md, so every clone gets them through version control.",
      "Run /memory in a session to confirm which memory files actually loaded.",
      "Email the file to the teammate, so they can put it in their own home folder.",
      "Have the teammate reinstall Claude Code to refresh its configuration.",
      "Paste the standards at the top of each session until Claude learns them permanently."
    ],
    "optionNotes": [
      "Correct. Team standards belong at project level.",
      "Correct. That's how you check the fix worked.",
      "Manual copies drift with the next change and miss future hires.",
      "Reinstalling doesn't change where the standards live.",
      "Nothing is learned between sessions this way."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "User-level configuration never travels through version control, so team standards belong in the project-level CLAUDE.md, and /memory shows which memory files a session picked up. Emailing the file is manual and drifts, reinstalling doesn't change file locations, and pasting text each session isn't remembered.",
    "doc": {
      "label": "Memory and CLAUDE.md: Choose where to put CLAUDE.md files",
      "url": "https://code.claude.com/docs/en/memory#choose-where-to-put-claude-md-files",
      "note": "The docs now point to /context all to see which memory files loaded; /memory lists and opens them."
    }
  },
  {
    "id": 400,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "Your monorepo's root CLAUDE.md has grown to 1,800 lines covering testing, API conventions, deployment and styling, and every Claude Code session loads all of it. Developers working only on the frontend package say Claude keeps applying backend deployment rules to their work. The team wants to keep everything shared through version control. Which TWO reorganizations are appropriate? (Select TWO.)",
    "options": [
      "Split the root file into topic files under .claude/rules/, such as testing.md and api-conventions.md.",
      "Use @import in each package's CLAUDE.md to pull in only the standards that package needs.",
      "Move the conventions into each developer's ~/.claude/CLAUDE.md, so people can customize what loads locally.",
      "Turn the standards into a slash command that developers run by hand before starting a task.",
      "Add routing notes to the top of the root CLAUDE.md, so Claude skips irrelevant sections in one central file."
    ],
    "optionNotes": [
      "Correct. Focused topic files keep the instructions modular.",
      "Correct. Each package loads only what's relevant to it.",
      "That stops sharing the standards and guarantees they drift apart.",
      "Standards that must always apply become easy to forget.",
      "All 1,800 lines still load, and the notes are only guidance."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "A monolithic CLAUDE.md is broken up either into topic files under .claude/rules/ or with selective @import in each package, and both keep the instructions modular and shared. User-level files stop sharing, a manual slash command is easy to forget, and routing notes leave the whole file loaded.",
    "doc": {
      "label": "Memory and CLAUDE.md: My CLAUDE.md is too large",
      "url": "https://code.claude.com/docs/en/memory#my-claude-md-is-too-large"
    }
  },
  {
    "id": 402,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.3",
    "question": "Your team wants test-file conventions to apply to every *.test.tsx file in a large codebase, wherever it sits, and doesn't want to maintain a rule file per feature folder. Developers who never touch tests also don't want the conventions taking up their context. You're writing a short note for the team on how path-specific rules behave. Which TWO statements about path-specific rules are true here? (Select TWO.)",
    "options": [
      "One .claude/rules/ file with paths: [\"**/*.test.tsx\"] covers every matching file, whatever its folder.",
      "The rule loads only when Claude works with a matching file, so it costs no context on unrelated work.",
      "CLAUDE.md files in each folder are a better fit, since conventions should live next to the code they cover.",
      "A rule with no paths field loads only when someone invokes it explicitly.",
      "Path-scoped rules are checked on every tool call, not only when files are read."
    ],
    "optionNotes": [
      "Correct. A glob matches by pattern across the tree.",
      "Correct. That's conditional loading.",
      "That's the per-folder maintenance the team wants to avoid.",
      "A rule with no paths field loads every session.",
      "They load based on the files Claude works with, not on every call."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Glob-scoped rules fit conventions that span folders, and their conditional loading keeps them out of unrelated sessions. Per-folder CLAUDE.md files are the maintenance burden the team wants to avoid, and they miss folders nobody remembered. A rule without a paths field loads unconditionally, not on demand.",
    "doc": {
      "label": "Memory and CLAUDE.md: Path-specific rules",
      "url": "https://code.claude.com/docs/en/memory#path-specific-rules"
    }
  },
  {
    "id": 403,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.3",
    "question": "Your team keeps Terraform conventions in the root CLAUDE.md, so they load into every session, including pure frontend work, which is most sessions. A frontend developer complains that Claude mentions infrastructure rules in unrelated reviews. The team plans to move the conventions into a path-scoped rule for **/*.tf files. Which TWO outcomes follow from this move? (Select TWO.)",
    "options": [
      "Sessions that never touch infrastructure files stop spending context on infrastructure conventions.",
      "The conventions still apply automatically when someone edits a matching file, with no manual step.",
      "The conventions become opt-in, so a developer has to remember to load them.",
      "The rule overrides any conflicting instruction in the project CLAUDE.md by default.",
      "Path scoping also limits which tools Claude may use on those files."
    ],
    "optionNotes": [
      "Correct. The rule only loads for matching files.",
      "Correct. Path scoping doesn't make anything opt-in.",
      "That would be a skill. Path rules load automatically.",
      "Scoping controls when a rule loads, not how conflicts are settled.",
      "Tool permissions are set separately, not by path rules."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Path scoping gives conditional loading without losing automatic application: unrelated sessions stay lean, and matching work still gets the rules. It doesn't make anything opt-in, which is what a skill is for. It controls when a rule loads, not how conflicts resolve, and it doesn't touch tool permissions.",
    "doc": {
      "label": "Memory and CLAUDE.md: Organize rules with .claude/rules/",
      "url": "https://code.claude.com/docs/en/memory#organize-rules-with-claude/rules/"
    }
  },
  {
    "id": 404,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.4",
    "question": "Two tasks land on your team's board this sprint. One is a null-check fix in one function, with a clear stack trace and a failing test. The other is a migration to a new state-management library that touches more than 40 files, and the team sees at least two reasonable ways to do it. A new team member asks which Claude Code mode to use for each. Which TWO assignments are correct? (Select TWO.)",
    "options": [
      "Direct execution for the null check, which is well scoped and unambiguous.",
      "Plan mode for the migration, whose size and competing approaches call for design before any file changes.",
      "Plan mode for the null check, since planning never hurts.",
      "Direct execution for the migration, since the changes are mechanical once they're started.",
      "Plan mode for both, then throw away whichever plan turns out to be unnecessary."
    ],
    "optionNotes": [
      "Correct. Small, clear fixes don't need a planning phase.",
      "Correct. Plan first, then execute the chosen approach.",
      "Planning a one-line fix adds overhead for nothing.",
      "Starting 40 files without a chosen design invites rework.",
      "That's wasted effort on the simple task."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Match the mode to the task: direct execution for simple, well-understood changes, and plan mode where scale, architecture or several valid approaches make designing first worthwhile. Planning a one-line fix wastes effort, and running a 40-file migration without a plan invites the rework plan mode exists to prevent.",
    "doc": {
      "label": "Manage costs: Work efficiently on complex tasks",
      "url": "https://code.claude.com/docs/en/costs#work-efficiently-on-complex-tasks"
    }
  },
  {
    "id": 405,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.4",
    "question": "Your team's large refactor of the notifications system begins with an exploration phase that produces thousands of lines of discovery output, followed by design decisions and then mostly mechanical implementation. The team wants the main Claude Code conversation to stay focused on coordination throughout, and doesn't want planning overhead once the design is settled. Which TWO approaches fit? (Select TWO.)",
    "options": [
      "Delegate the verbose discovery to the Explore subagent, which returns a summary instead of the full output.",
      "Use plan mode for the design decisions, then switch to direct execution once the approach is settled.",
      "Switch to a model with a larger context window, and keep the discovery output in the main conversation for reference.",
      "Run the entire refactor in plan mode, including the mechanical edits, so each change is reviewed before it happens.",
      "Skip exploration and start editing right away, planning as problems come up during implementation."
    ],
    "optionNotes": [
      "Correct. Exploration noise stays out of the main conversation.",
      "Correct. Each phase gets the mode it needs.",
      "That postpones the clutter at higher cost.",
      "That adds planning overhead to work that no longer needs it.",
      "That's how large refactors end up rewritten halfway through."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Subagent delegation keeps verbose exploration out of the main conversation, and planning then executing matches each phase to the mode it needs. A bigger context window only postpones the clutter, keeping mechanical edits in plan mode adds needless ceremony, and skipping exploration invites mid-refactor surprises.",
    "doc": {
      "label": "Subagents: Built-in subagents",
      "url": "https://code.claude.com/docs/en/sub-agents#built-in-subagents"
    }
  },
  {
    "id": 406,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.5",
    "question": "A developer has described a data transformation, from a legacy invoice export to the new billing format, in a long paragraph of prose. Each attempt Claude makes reads the requirement differently, and the outputs come back in inconsistent shapes, sometimes nesting line items and sometimes flattening them. The developer asks how to communicate the requirement reliably. Which TWO techniques work best? (Select TWO.)",
    "options": [
      "Give two or three concrete input and output pairs that show the transformation.",
      "Write a test suite for the expected behavior and edge cases first, then iterate by sharing the failures.",
      "Rewrite the prose description at greater length, covering more possible situations.",
      "Lower the temperature, so the wording is read more literally each time.",
      "Ask Claude to describe its understanding, then approve the description and carry on."
    ],
    "optionNotes": [
      "Correct. Examples remove the room for interpretation.",
      "Correct. Tests give Claude something it can check against.",
      "More prose adds more to interpret, not less.",
      "Temperature affects sampling, not how an unclear requirement is understood.",
      "An approved paraphrase is still prose that can be read two ways."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Concrete examples and test-driven iteration both replace ambiguous prose with something checkable: an expected output Claude can match. Longer prose adds more ambiguity, temperature doesn't fix an underspecified requirement, and an approved paraphrase still leaves the specification in words.",
    "doc": {
      "label": "Prompting best practices: Use examples effectively",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#use-examples-effectively"
    }
  },
  {
    "id": 407,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.5",
    "question": "While refining a new export feature with Claude Code, your review turns up two problems that come from one root cause, a wrong assumption about the date format, plus a separate formatting inconsistency in the CSV headers that has nothing to do with the others. You want each fix to be clean and easy to review. Which TWO practices reflect sound iterative refinement? (Select TWO.)",
    "options": [
      "Report the two related problems together in one message, since fixing them separately would leave the code inconsistent.",
      "Raise the unrelated header issue separately, since it doesn't interact with the others.",
      "Report all three at once anyway, since batching problems is always more efficient.",
      "Report them strictly one at a time, since one change per round is always clearer.",
      "Ask Claude to find and fix everything itself, without naming any of the three problems."
    ],
    "optionNotes": [
      "Correct. Problems that share a cause should be fixed together.",
      "Correct. Independent issues are cleaner on their own.",
      "That ignores whether the problems interact.",
      "That forces the coupled fixes into an inconsistent middle state.",
      "That throws away what your review already found."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "The deciding factor is interaction. Problems that interact are fixed together so the code never sits in an inconsistent state, and independent problems are handled separately so each change is easy to trace. Batching everything ignores that, strict one-at-a-time splits coupled fixes, and naming nothing discards your findings.",
    "doc": {
      "label": "Large codebases: Scope and plan changes that span packages",
      "url": "https://code.claude.com/docs/en/large-codebases#scope-and-plan-changes-that-span-packages"
    }
  },
  {
    "id": 408,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.1",
    "question": "Your CI review prompt says \"Be conservative and report only high-confidence findings\", yet developers still dismiss about 60% of its comments as false positives. Most of the dismissed comments are about naming, and about code comments that are worded loosely but are still correct. The team wants a real improvement in precision. Which TWO changes actually help? (Select TWO.)",
    "options": [
      "Define which issues to report, like bugs and security, and which to skip, like style.",
      "Replace the vague accuracy check with a precise one: flag comments that contradict the code.",
      "Strengthen the wording to \"be extremely conservative and report a finding only when you are certain\".",
      "Report every finding but sort them by the model's self-reported confidence, so developers read the strongest first.",
      "Review fewer files per run, so the reviewer has less to get wrong in each pull request."
    ],
    "optionNotes": [
      "Correct. Explicit categories give the model a decision rule.",
      "Correct. An operational definition removes the loose-wording noise.",
      "Stronger adjectives add no criteria the model can apply.",
      "That reorders the noise instead of reducing it.",
      "Less coverage doesn't make the remaining findings more precise."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Precision comes from criteria the model can apply, not adjectives. Explicit include and exclude categories and precise definitions both give a decision rule. Stronger vague wording adds nothing usable, sorting by self-reported confidence reorders noise, and reviewing fewer files reduces coverage without fixing precision.",
    "doc": {
      "label": "Customize Code Review: Choose what to write in REVIEW\\.md",
      "url": "https://code.claude.com/docs/en/code-review-customize#choose-what-to-write-in-review-md"
    }
  },
  {
    "id": 409,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.1",
    "question": "One finding category in your CI review job runs at a 70% false-positive rate, and developers have started dismissing the reviewer's accurate security findings too. The category does catch real problems sometimes, so the team doesn't want to lose it permanently. The team lead wants to stop the damage now and fix the category properly. Which TWO responses are appropriate? (Select TWO.)",
    "options": [
      "Turn off the noisy category for now, to protect trust in the categories that work.",
      "Rewrite that category's criteria with concrete examples of what does and doesn't qualify, then turn it back on.",
      "Post more findings in that category for a while, so developers see enough real issues to value it.",
      "Ask developers to put up with the noise and keep reading every finding while the prompt is tuned.",
      "Rename the category and change how its findings look, so developers read them with fresh eyes."
    ],
    "optionNotes": [
      "Correct. That stops the damage immediately.",
      "Correct. That fixes the cause before the category returns.",
      "More noise speeds up the loss of trust.",
      "That pushes a configuration problem onto people.",
      "A new label on the same noise won't hold attention for long."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "A high false-positive category spreads distrust to everything the reviewer says, so withdraw it while fixing its criteria offline, then restore it. Posting more noise speeds up the damage, asking people to absorb it puts the cost in the wrong place, and renaming doesn't change the precision.",
    "doc": {
      "label": "Customize Code Review: Choose what to write in REVIEW\\.md",
      "url": "https://code.claude.com/docs/en/code-review-customize#choose-what-to-write-in-review-md"
    }
  },
  {
    "id": 410,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.2",
    "question": "Your CI reviewer keeps flagging an idiom the team agreed on, using a sentinel value instead of an exception in hot loops, as a bug. Detailed prose instructions haven't stopped it. The team also worries that a blunt fix will hide genuine bugs that look similar, such as a sentinel that callers never check. Which TWO few-shot practices address this? (Select TWO.)",
    "options": [
      "Show examples of the accepted idiom next to genuinely buggy code that looks like it.",
      "Show the reasoning for why each example is or isn't worth reporting, so the judgment carries over to new cases.",
      "Include twenty or more examples, so that every variant of the idiom is covered explicitly.",
      "Add a rule that any code with an explanatory comment next to it is acceptable.",
      "Exclude from review any file that contains the idiom."
    ],
    "optionNotes": [
      "Correct. Contrasting examples show where the line is.",
      "Correct. Reasoning is what generalizes.",
      "Too many examples bloat the prompt and dilute the ones that matter.",
      "Any buggy code with a comment would then pass.",
      "That hides real bugs in those files."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Few-shot examples work best when they target the real ambiguity and show the reasoning, which lets the model generalize instead of matching a fixed list. Twenty examples bloat the context, a comment-based rule is easily defeated, and excluding files exempts real bugs from review.",
    "doc": {
      "label": "Prompting best practices: Use examples effectively",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#use-examples-effectively"
    }
  },
  {
    "id": 411,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.2",
    "question": "Your extraction pipeline returns null for required fields whenever a research paper departs from the most common layout, for example citations inline instead of in a bibliography, or the methodology described inside the introduction instead of its own section. It also misses values written informally, like \"roughly two thousand participants\". Which TWO few-shot strategies help? (Select TWO.)",
    "options": [
      "Include examples from the different layouts, showing correct extraction from each one.",
      "Show how an informally written value should be normalized into the schema's expected form.",
      "Add an instruction never to return null, so the model always supplies a value.",
      "Limit the pipeline to papers that match the common layout.",
      "Raise the temperature, so the model considers less obvious document structures."
    ],
    "optionNotes": [
      "Correct. The model learns where the information lives when the structure changes.",
      "Correct. That covers values like \"roughly two thousand\".",
      "That invites invented values when information is truly missing.",
      "That abandons the papers the pipeline is meant to handle.",
      "Randomness doesn't teach the model where to look."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Few-shot examples that cover the real variety of layouts, plus examples of normalizing informal values, teach the model where to find information when the structure shifts. Forbidding null invites fabrication, limiting inputs abandons the documents in question, and higher temperature adds randomness without guidance.",
    "doc": {
      "label": "Prompting best practices: Use examples effectively",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#use-examples-effectively"
    }
  },
  {
    "id": 413,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "Your invoice schema marks vendor_tax_id and category as required, and category is an enum of four values: hardware, software, services and travel. The model invents tax IDs for invoices that don't have one, and forces unusual line items, such as a conference sponsorship, into the nearest enum value. Finance reports are now wrong in two ways. Which TWO schema changes address these problems? (Select TWO.)",
    "options": [
      "Make vendor_tax_id optional or nullable, so a missing ID has an honest way to be recorded.",
      "Add an \"other\" enum value with a detail string for items outside the four categories.",
      "Add a prompt instruction telling the model never to invent a tax ID, and to choose the closest category it can.",
      "Validate tax IDs with a checksum and discard any that fail.",
      "Lower the temperature, so any invented values are more conservative."
    ],
    "optionNotes": [
      "Correct. That removes the pressure to invent tax IDs.",
      "Correct. Unusual items get an honest category plus a description.",
      "That fights a schema that still requires a value.",
      "That only catches badly formed IDs, not well-formed invented ones.",
      "A conservative invented value is still invented."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Both failures come from a schema that leaves no honest answer, so both fixes are in the schema: a nullable field lets the model report absence, and an \"other\" value with a detail string handles categories the enum didn't foresee. A prompt instruction loses against a structural requirement, checksums only catch malformed values, and temperature doesn't remove the requirement.",
    "doc": {
      "label": "Agent SDK structured outputs: Example: TODO tracking agent",
      "url": "https://code.claude.com/docs/en/agent-sdk/structured-outputs#example-todo-tracking-agent"
    }
  },
  {
    "id": 414,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.4",
    "question": "An insurance claim extraction fails Pydantic validation on two fields: claim_date came back as \"last Tuesday\", and policy_number is missing. Your pipeline resubmits the identical request and gets the identical invalid output. Looking closer, the claim form has the date written plainly, but no policy number anywhere. Which TWO statements describe what the retry should carry, and when to skip it? (Select TWO.)",
    "options": [
      "The original form, the failed extraction and the specific validation errors, so the model can correct what went wrong.",
      "Skip the retry when the information is absent from the source.",
      "Only the specific validation errors, without the form or the failed extraction, so each retry stays small.",
      "A fixed five retries before sending the claim to a person, whatever the type of error.",
      "A different but similar sample claim form beside the original, as a fresh example to work from."
    ],
    "optionNotes": [
      "Correct. The model needs the source, its own output and the errors.",
      "Correct. The missing policy number can't be fixed by retrying.",
      "Without the source, the correction has nothing to refer to.",
      "That ignores the difference between fixable and missing values.",
      "Another claim's data could leak into this one."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Retry with error feedback works because the model sees the source, its own failed output and the exact errors. The limit matters too: format and structure errors can be fixed, missing information can't. Sending errors without the form removes what the correction needs, a fixed retry count ignores that difference, and another claim's form invites mixed-up data.",
    "doc": {
      "label": "Handle tool calls: Handling errors with is\\_error",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-errors-with-is-error"
    }
  },
  {
    "id": 415,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.4",
    "question": "Since you moved your invoice pipeline to tool use, every extraction is valid JSON. Yet the finance team keeps finding invoices whose line items don't add up to the stated total, and a few where the PDF itself shows two different totals on different pages. They want these caught automatically before payment. Which TWO measures detect this kind of error? (Select TWO.)",
    "options": [
      "Extract a calculated_total next to the stated_total, and flag any difference between them.",
      "Add a conflict_detected boolean that the model sets when the document contradicts itself.",
      "Tighten the JSON schema further, since a stricter schema rules out this kind of error.",
      "Re-run each extraction until the figures happen to agree with each other.",
      "Make every numeric field a free-form string, so that nothing can ever fail validation."
    ],
    "optionNotes": [
      "Correct. That makes arithmetic mismatches visible to code.",
      "Correct. That surfaces the invoices with two different totals.",
      "A schema checks shape and types, not whether numbers add up.",
      "That hides the problem and can produce a convenient wrong answer.",
      "That removes checks instead of adding them."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Tool use guarantees shape, not truth, so wrong values need a separate check: self-check fields such as a calculated total beside the stated one, and an explicit flag for documents that contradict themselves, make mismatches visible to code. Schema strictness can't detect sums that don't add up, re-running hides errors, and free-form strings remove validation.",
    "doc": {
      "label": "Structured outputs: Why use structured outputs",
      "url": "https://platform.claude.com/docs/en/build-with-claude/structured-outputs#why-use-structured-outputs"
    }
  },
  {
    "id": 416,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.5",
    "question": "Your CI integration makes real-time Claude calls for several workloads: pre-merge review checks, overnight test generation, weekly audit reports and an agent that reviews code using several tool calls. The team wants to move some of them to the Message Batches API for the lower cost, and asks you for the rules to decide which can move. Which TWO statements should guide that decision? (Select TWO.)",
    "options": [
      "Overnight test generation and weekly audit reports suit batches, because they can wait and block nobody.",
      "Pre-merge checks that developers wait on should stay synchronous, since batches have no latency guarantee.",
      "Batches are guaranteed to finish within one hour of sending, so any workload that can wait an hour can move.",
      "A batch request can run several rounds of tool calls on its own, so the review agent can move unchanged.",
      "Batch results can't be matched back to the requests that produced them, so only single-request workloads can move."
    ],
    "optionNotes": [
      "Correct. Work that can wait is what batches are for.",
      "Correct. A developer can't wait up to 24 hours to merge.",
      "There's no one-hour guarantee. Processing can take up to 24 hours.",
      "A batch request can't execute tools partway through.",
      "custom_id exists exactly to match results to requests."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "The rule works both ways: scheduled work that can wait fits batches, and anything a developer is blocked on can't absorb a window with no latency guarantee. There's no one-hour guarantee, since processing can take up to 24 hours. Tools can't be run partway through a batch request, and custom_id matches each result to its request.",
    "doc": {
      "label": "Message Batches: Batch limitations",
      "url": "https://platform.claude.com/docs/en/build-with-claude/batch-processing#batch-limitations"
    }
  },
  {
    "id": 417,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.6",
    "question": "You notice that when the CI session that generated a change also reviews it, the review is noticeably gentle, and it has missed two bugs this month that a teammate caught on sight. Adding \"now critically review your own work\" to that session made no difference. The team wants to understand why before changing the pipeline. Which TWO statements explain this and fix it? (Select TWO.)",
    "options": [
      "The session still holds the reasoning that produced the code, which makes it unlikely to question its own decisions.",
      "Running the review in an independent instance, without the generating context, is what closes the gap.",
      "The model is being agreeable about its own work, so a firmer, harsher review instruction is what fixes the bias.",
      "Reviews should run on a larger model than generation, since reviewing code is the harder task.",
      "Generation and review should be separated by a wait within the same session, so the earlier context fades."
    ],
    "optionNotes": [
      "Correct. That's a context effect, not a tone problem.",
      "Correct. The reviewer judges the code without the author's reasoning.",
      "A harsher instruction was tried and changed nothing.",
      "The same model reviews well when it starts fresh.",
      "Context doesn't fade with time in a session."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "This is a context effect, not a matter of tone or capability: the generating session carries the reasoning that produced the code, so only an instance without that context judges it on its own terms. Telling the same session to be harsher leaves that context in place, which is why the instruction changed nothing. The same model reviews well in a fresh instance.",
    "doc": {
      "label": "Claude Code best practices: What you can stop doing",
      "url": "https://code.claude.com/docs/en/best-practices#what-you-can-stop-doing"
    }
  },
  {
    "id": 418,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.6",
    "question": "Your CI review job reviews a 25-file pull request in one pass. Its depth is uneven across files: some get detailed comments, others get a single line. It also misses a bug pattern in one file that it flags correctly in another file of the same pull request. Which TWO parts of a multi-pass architecture address this? (Select TWO.)",
    "options": [
      "A pass for each file, giving each one focused local analysis without attention spread across the diff.",
      "A separate integration pass that checks data flow and consistency between the files.",
      "A single pass with an instruction to be equally thorough on every file in the pull request.",
      "Reviewing only the files with the largest diffs, since that's where problems tend to concentrate.",
      "Running the same single-pass review three times, and merging all the findings together."
    ],
    "optionNotes": [
      "Correct. That fixes the uneven depth.",
      "Correct. That catches what only shows between files.",
      "An instruction doesn't create the attention the split provides.",
      "Small changes can hold serious bugs.",
      "Three diluted passes are still diluted."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Splitting the work gives each file full attention, and an integration pass adds the relationships no single-file view can see. That fixes both the uneven depth and the inconsistent findings. An instruction to be thorough doesn't create attention, reviewing only large diffs skips risky small changes, and repeated single passes stay diluted.",
    "doc": {
      "label": "Increase output consistency: Chain prompts for complex tasks",
      "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/increase-consistency#chain-prompts-for-complex-tasks"
    }
  },
  {
    "id": 419,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.1",
    "question": "In long sessions where a customer raises several issues, your support agent starts misquoting refund amounts and order numbers. You also notice that every lookup_order call adds more than 40 fields to the context, though only a handful matter for any given issue. The team wants to fix both problems, not just one. Which TWO changes address both? (Select TWO.)",
    "options": [
      "Pull exact facts, such as amounts, dates, order numbers and statuses, into a case facts block outside the summary.",
      "Trim each lookup_order result to the fields the current issue needs before it enters the context.",
      "Summarize the history more aggressively, so more room is left for raw order lookups and figures.",
      "Switch to a model with a larger context, so full 40-field results can stay in the history untouched.",
      "Tell the agent to repeat key order numbers and amounts in every reply, so those figures stay recent."
    ],
    "optionNotes": [
      "Correct. Exact values stay safe from lossy summaries.",
      "Correct. That stops the bloat where it starts.",
      "Heavier summarizing loses exact figures faster.",
      "The irrelevant fields still crowd out what matters.",
      "Repeating values the agent may already have wrong doesn't protect them."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "These two address both causes: exact values are protected from lossy summaries by living in a case facts block, and tool bloat is stopped at the source by trimming results before they pile up. Heavier summarizing makes the drift worse, a bigger window keeps the noise, and repeating figures doesn't make them correct.",
    "doc": {
      "label": "Define tools: Best practices for tool definitions",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#best-practices-for-tool-definitions"
    }
  },
  {
    "id": 420,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.1",
    "question": "For broad research topics, your coordinator passes the synthesis agent one long combined input with the findings from every subagent. The final reports reliably include findings from the beginning and end of that input, but leave out material from the middle, and one report missed a key market estimate as a result. Which TWO changes help? (Select TWO.)",
    "options": [
      "Put a summary of the key findings at the start of the combined input.",
      "Organize the detailed results under explicit section headers, instead of one continuous block.",
      "Shuffle the order of the findings on each run, so no subagent's results are always in the middle.",
      "Send the full input twice in the same request, so the middle appears near an edge the second time.",
      "Tell the model to pay equal attention to every part of the input."
    ],
    "optionNotes": [
      "Correct. The essentials sit where they're reliably read.",
      "Correct. Headers give the model a structure to navigate.",
      "That moves the loss around instead of reducing it.",
      "That doubles the cost and still leaves a middle.",
      "An instruction doesn't change how position affects attention."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Position effects are reduced with structure: a summary of key findings at the start puts the essentials where they're reliably read, and explicit headers give the model something to navigate instead of one block. Shuffling spreads the loss without reducing it, duplicating the input doubles the cost, and an instruction to pay equal attention doesn't change the effect.",
    "doc": {
      "label": "Prompting best practices: Long context prompting",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#long-context-prompting"
    }
  },
  {
    "id": 421,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.3",
    "question": "You're defining how your web-search subagent reports back to the coordinator when its searches fail or come back empty. Last month, a single timeout stopped an entire research run, and in another run the coordinator reported \"no evidence found\" during an outage. The team wants rules that avoid both problems. Which TWO behaviors are correct? (Select TWO.)",
    "options": [
      "Recover locally from brief failures, and report what it can't fix with what it tried and partial results.",
      "Tell an access failure apart from a valid empty result, since each calls for a different decision.",
      "End the whole research workflow on any single search failure, so no report is built on incomplete evidence.",
      "Return empty results marked as success when a search fails, so the pipeline keeps moving without interruption.",
      "Report every problem with one uniform \"search unavailable\" status, so the coordinator's handling stays simple."
    ],
    "optionNotes": [
      "Correct. Small failures are fixed locally, and real ones come with context.",
      "Correct. An outage and \"nothing found\" mean different things.",
      "That makes one failure fatal when partial results could be used.",
      "That hides failures and causes \"nothing found\" during outages.",
      "One status for everything loses the detail the coordinator needs."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Good error reporting is layered and honest: fix locally what can be fixed locally, pass the rest up with enough context to act on, and never mix up a broken search with one that truly found nothing. Ending the workflow makes one failure fatal, marking failure as success hides it, and a single generic status loses the information needed to decide.",
    "doc": {
      "label": "Handle tool calls: Handling errors with is\\_error",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-errors-with-is-error"
    }
  },
  {
    "id": 422,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.3",
    "question": "During a research run, one of the sources your document-analysis subagent needed was unreachable, so the coordinator received only partial results. The final report presents its conclusions with no sign of the gap. A reviewer later notices that a key section rests on only two of the five intended sources. Which TWO practices correct this? (Select TWO.)",
    "options": [
      "Have the subagent return structured error details naming the failure type, what was tried and what alternatives exist.",
      "Add coverage notes to the synthesis showing which conclusions are well supported and which topics have gaps.",
      "Have the synthesis agent fill the gap from its own general knowledge, so the report reads as complete.",
      "Remove any conclusion touched by a partial source, so only fully supported findings appear in the report.",
      "Report the whole run as failed and hold back the report, since conclusions from incomplete evidence can't be trusted."
    ],
    "optionNotes": [
      "Correct. The coordinator can then decide what to do.",
      "Correct. Readers can see where the evidence is thin.",
      "That adds unsourced claims to a cited report.",
      "That discards real findings along with the gaps.",
      "Partial evidence with clear notes is still useful."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Structured error details let the coordinator decide well, and coverage notes carry that honesty through to the reader, who can then weigh the conclusions. Filling gaps from general knowledge invents unsourced claims, removing every partly supported conclusion discards real findings, and failing the whole run wastes good work.",
    "doc": {
      "label": "Handle tool calls: Handling errors with is\\_error",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-errors-with-is-error"
    }
  },
  {
    "id": 423,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 2,
    "task": "5.4",
    "question": "Several hours into a Claude Code session exploring an unfamiliar codebase, you notice Claude has started answering with \"typical patterns\" for this kind of app, instead of the specific classes it found earlier. It also gave an answer about the cache layer that contradicts what it found in the first hour. Which TWO practices counteract this? (Select TWO.)",
    "options": [
      "Keep a scratchpad file of key findings as they're discovered, and have the agent check it for later questions.",
      "Send long investigations to subagents that return summaries, and keep the main session for coordination.",
      "Switch to a model with a larger context window and keep going, so the early findings never fall out of context.",
      "Repeat the important questions twice in the same message, so the model gives them more weight than generic material.",
      "Ask the agent to be more specific and name the classes it found, instead of describing typical patterns."
    ],
    "optionNotes": [
      "Correct. Exact findings are kept outside the fading conversation.",
      "Correct. Noisy exploration stays out of the main window.",
      "That delays the same problem at a higher cost.",
      "More text in a crowded context doesn't bring findings back.",
      "It can't name what it no longer reliably has in view."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Both practices manage what fills the context: a scratchpad keeps exact findings outside the degrading conversation, and subagents keep noisy exploration out of the main window entirely. A larger window postpones the problem, and repeating questions or asking for specifics adds text to an already crowded context.",
    "doc": {
      "label": "Prompting best practices: State management best practices",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#state-management-best-practices"
    }
  },
  {
    "id": 424,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.5",
    "question": "Your extraction system reports 97% overall accuracy, and leadership wants to stop human review of high-confidence results next quarter. The system handles six document types, and the customs declarations, which are rare, carry the biggest fines when wrong. You're asked what has to happen first. Which TWO steps must come first? (Select TWO.)",
    "options": [
      "Break the accuracy down by document type and field, to confirm the average isn't hiding a failing segment.",
      "Set up stratified random sampling of high-confidence extractions, to keep measuring errors once people step back.",
      "Accept the 97% overall figure as enough evidence on its own, since it was measured on a labeled set.",
      "Keep human review only for extractions the model itself marks as uncertain, and accept everything else.",
      "Stop measuring once review is reduced, since the cost of sampling no longer pays for itself."
    ],
    "optionNotes": [
      "Correct. Rare document types can fail behind a high average.",
      "Correct. The automated stream still needs checking.",
      "That's the number that can hide a failing segment.",
      "That misses the errors the model is confident about.",
      "Without measurement, drift would go unnoticed."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Automation is defensible when a breakdown proves no document type or field is failing behind the average, and when ongoing stratified sampling keeps measuring the records people no longer see. The overall figure is exactly what hides failing segments, self-flagged review misses confident errors, and stopping measurement hides drift.",
    "doc": {
      "label": "Ticket routing guide: Establish success criteria",
      "url": "https://platform.claude.com/docs/en/about-claude/use-case-guides/ticket-routing#establish-success-criteria"
    }
  },
  {
    "id": 425,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.1",
    "question": "Your CI job runs Claude Code on a build runner to review pull requests. A senior developer wrote the team's review criteria into ~/.claude/CLAUDE.md on their laptop. When they run reviews locally, Claude applies the criteria. The CI reviews ignore them entirely, and the team only noticed after three weeks of weaker reviews. What is the right fix?",
    "options": [
      "Copy the developer's ~/.claude/CLAUDE.md into the runner image's home folder as a build step, so the runner loads it too.",
      "Move the review criteria into the repository's project-level CLAUDE.md, so every checkout, CI included, loads them.",
      "Run the CI job with --resume pointing at the developer's latest local session, so it inherits the criteria they used.",
      "Add a project slash command that tells Claude to fetch the developer's personal CLAUDE.md before reviewing."
    ],
    "optionNotes": [
      "That ties CI to one person's personal file, which will drift.",
      "Correct. Project-level instructions travel with the repository.",
      "CI can't resume a session from someone's laptop, and that's the wrong mechanism.",
      "The runner can't reach a personal file on a laptop."
    ],
    "correct": 1,
    "answer": "User-level instructions in ~/.claude/CLAUDE.md apply only to that user on that machine and aren't shared through version control, so the CI runner never sees them. Team review criteria belong in the project-level CLAUDE.md, which goes with the repository to every checkout. Copying one person's file into the image or trying to fetch it is fragile, and resuming a local session isn't possible in CI.",
    "doc": {
      "label": "Memory and CLAUDE.md: Choose where to put CLAUDE.md files",
      "url": "https://code.claude.com/docs/en/memory#choose-where-to-put-claude-md-files"
    }
  },
  {
    "id": 426,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.1",
    "question": "Your monorepo's CI review job runs Claude Code against both the payments/ and web/ packages. The single root CLAUDE.md has grown to 1,500 lines that mix card-security (PCI) rules, frontend accessibility rules and general style. Reviews of web/ changes now flag false positives that cite PCI requirements, such as complaining that a button component doesn't encrypt data. How should you restructure the configuration?",
    "options": [
      "Add package headers inside the root CLAUDE.md, so Claude skips payments/ rules when it reviews changes under web/.",
      "Move the package-specific standards into each developer's ~/.claude/CLAUDE.md, so reviewers load only their own rules.",
      "Split the standards into focused files, and have each package's CLAUDE.md @import only the files for that package.",
      "Keep the single root CLAUDE.md, and pass --json-schema to CI runs so review output follows a fixed schema."
    ],
    "optionNotes": [
      "All 1,500 lines still load, and the headers are only guidance.",
      "CI never sees user-level files, and the standards stop being shared.",
      "Correct. web/ reviews then never load PCI rules at all.",
      "A schema controls output shape, not which rules Claude applies."
    ],
    "correct": 2,
    "answer": "@import keeps CLAUDE.md modular: each package's CLAUDE.md pulls in only the standards that apply to it, so web/ reviews never load PCI rules. Headers inside a big root file leave everything loaded and are applied inconsistently, user-level files aren't shared with CI, and --json-schema only shapes output.",
    "doc": {
      "label": "Large codebases: Layer CLAUDE.md files by directory",
      "url": "https://code.claude.com/docs/en/large-codebases#layer-claude-md-files-by-directory"
    }
  },
  {
    "id": 427,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.1",
    "question": "A teammate tries to reproduce a puzzling result from your CI review job by running the same prompt in an interactive Claude Code session on their laptop. They get noticeably different findings: CI flagged a missing null check that their session didn't mention. Before changing any configuration, they want to check whether the two runs are even working from the same instructions. What should they do?",
    "options": [
      "Run /memory in the local session to see exactly which memory files are loaded, and compare that with CI.",
      "Re-run the CI job with --verbose, and compare the length of its log with the local session's transcript.",
      "Delete their local ~/.claude folder first, so the local session starts from the same clean state as a runner.",
      "Ask Claude in the local session to describe the review standards it remembers applying in earlier runs."
    ],
    "optionNotes": [
      "Correct. /memory shows which instruction files are in effect.",
      "Log length says nothing about which instructions loaded.",
      "That destroys the evidence before anyone has looked at it.",
      "Claude doesn't remember earlier runs, and self-reports aren't reliable."
    ],
    "correct": 0,
    "answer": "The /memory command shows which memory files, user, project and directory-level CLAUDE.md files and their imports, are loaded in a session, which is the direct way to check for different instructions between environments. Log length doesn't show what loaded, wiping local config removes evidence, and Claude can't report what it applied in other sessions.",
    "doc": {
      "label": "Memory and CLAUDE.md: Claude isn't following my CLAUDE.md",
      "url": "https://code.claude.com/docs/en/memory#claude-isn%E2%80%99t-following-my-claude-md",
      "note": "The docs now point to /context all to see which memory files loaded; /memory lists and opens them."
    }
  },
  {
    "id": 431,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.3",
    "question": "Your CI review job should apply the team's testing conventions whenever a pull request touches test files, such as requiring shared fixtures and banning sleeps in tests. Test files live all over the repository: *.test.ts files next to source files, plus several __tests__ folders. Most pull requests don't touch tests at all. How should you configure Claude Code so these conventions load for test files and stay out of context otherwise?",
    "options": [
      "Create a .claude/rules/ file whose paths frontmatter lists globs such as \"**/*.test.ts\" and \"**/__tests__/**\", with the rules in its body.",
      "Put a CLAUDE.md with the conventions in every folder that currently holds test files, so each one picks them up.",
      "Add the conventions to the root CLAUDE.md under a clear heading saying they apply only when tests change.",
      "Put the conventions in a skill, and ask reviewers to invoke it when they notice a change touches test files."
    ],
    "optionNotes": [
      "Correct. The rule loads only when matching files are involved, wherever they are.",
      "Copies drift, and new test folders get missed.",
      "The root file loads for every pull request, test-related or not.",
      "CI runs unattended, so a manual step would rarely happen."
    ],
    "correct": 0,
    "answer": "Path-scoped rules in .claude/rules/ use glob patterns in their paths frontmatter, so they load only when matching files are being worked on, regardless of folder. Per-folder CLAUDE.md files must be copied everywhere and miss new folders, the root CLAUDE.md loads for every change, and a skill depends on someone invoking it.",
    "doc": {
      "label": "Memory and CLAUDE.md: Path-specific rules",
      "url": "https://code.claude.com/docs/en/memory#path-specific-rules"
    }
  },
  {
    "id": 432,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.4",
    "question": "You're about to change how your CI review output is parsed, and first need Claude Code to find every place, across about 60 workflow files and helper scripts, that reads the review output. In a previous attempt, the raw search results filled the main context window before any changes were made, and Claude lost track of the task. How should you run the discovery phase this time?",
    "options": [
      "Paste all 60 files into one prompt, so Claude can see every reader of the review output at the same time.",
      "Skip discovery, and let Claude fix each parsing failure as CI runs start reporting them after the change.",
      "Run /compact after every few files during the search, so the raw results never build up in the context.",
      "Delegate the search to the Explore subagent, so verbose discovery stays separate and only a summary comes back."
    ],
    "optionNotes": [
      "That fills the context even faster.",
      "That turns a planned change into a series of production failures.",
      "That repeatedly squeezes the context instead of keeping the noise out.",
      "Correct. The main conversation keeps its context for the actual change."
    ],
    "correct": 3,
    "answer": "The Explore subagent keeps verbose discovery output in its own context and returns a summary, preserving the main conversation for the change itself. Pasting every file causes the same exhaustion faster, skipping discovery means finding breakages in production, and repeated /compact recovers space after the fact instead of keeping noise out.",
    "doc": {
      "label": "Subagents: Built-in subagents",
      "url": "https://code.claude.com/docs/en/sub-agents#built-in-subagents"
    }
  },
  {
    "id": 433,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.5",
    "question": "You're using Claude Code to fix the script that posts CI review findings as pull request comments. You've found three problems. Two of them interact: renaming the findings' line field broke the parser, and the code that maps lines to the diff reads that same field. The third, a typo in a log message, is unrelated. How should you hand these to Claude?",
    "options": [
      "Describe all three in one message, since sending every known problem together is always the most efficient way.",
      "Describe the two interacting problems together in one detailed message, and handle the typo separately.",
      "Fix them one at a time in separate messages, starting with whichever problem was found first.",
      "Fix only the parser for now, then re-run CI and check whether the other two problems still appear."
    ],
    "optionNotes": [
      "The unrelated typo adds noise to a fix that needs focus.",
      "Correct. One fix can satisfy both coupled problems.",
      "Fixing the parser alone can break the mapping, or the other way round.",
      "The mapping problem depends on the same field, so it can't wait."
    ],
    "correct": 1,
    "answer": "Problems whose fixes interact should be described together in one detailed message, so Claude designs a fix that satisfies both. Fixed separately, the second fix can undo or conflict with the first. Independent problems like the typo are better handled alone. Bundling everything isn't always better, and sequential fixes risk breaking the coupled pair.",
    "doc": {
      "label": "Large codebases: Scope and plan changes that span packages",
      "url": "https://code.claude.com/docs/en/large-codebases#scope-and-plan-changes-that-span-packages"
    }
  },
  {
    "id": 434,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.5",
    "question": "Your team wants a new CI step that reuses review results across commits on the same pull request, so unchanged files aren't reviewed again each time. Nobody on the team has built result reuse like this before, and the senior engineer worries about cases nobody has thought of, like force-pushes and rebases. Before Claude Code writes any implementation, what is the most effective way to use it?",
    "options": [
      "Ask it to build the step right away, so the team learns what the real problems are from a first working version.",
      "Give it a one-line goal and let it choose the whole design, since it has seen many caching implementations.",
      "Have Claude interview you first, asking questions that bring up issues like invalidation and failure modes early.",
      "Ask it to write the step and a matching test suite together in one pass, so the code and the tests agree."
    ],
    "optionNotes": [
      "That finds the problems after design decisions are baked in.",
      "A one-line goal leaves your specific constraints unstated.",
      "Correct. The interview pattern surfaces what the team hasn't anticipated.",
      "Tests written alongside share the same blind spots."
    ],
    "correct": 2,
    "answer": "In an unfamiliar area, the interview pattern has Claude ask questions that surface things you haven't anticipated, such as when cached results go stale, how a force-push should invalidate them, and what happens if the store is unavailable, before any code is written. Building first finds those questions late, a one-line goal hides constraints, and tests written with the code share its assumptions.",
    "doc": {
      "label": "Claude Code best practices: Brainstorm with Claude first",
      "url": "https://code.claude.com/docs/en/best-practices#brainstorm-with-claude-first"
    }
  },
  {
    "id": 435,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 5,
    "task": "1.1",
    "question": "Your CI review agent, built on the Agent SDK, calls tools until it decides the review is finished. Its loop exits when the assistant's text contains \"review complete\". On large pull requests, the agent sometimes writes \"Review complete for the first file, moving on to the API layer\" and the job ends with most files never reviewed. The pipeline still reports a green check, so developers merge without seeing the missing findings. What is the right fix?",
    "options": [
      "Keep the loop going while stop_reason is tool_use, sending back tool results, and end it when stop_reason becomes end_turn.",
      "Change the trigger phrase to one that is unlikely to appear mid-review, such as \"ALL FILES DONE\", and match it exactly.",
      "Replace the phrase check with a fixed cap of 25 iterations per review, which is enough for even large pull requests.",
      "End the loop when a response contains any assistant text, since the agent only writes prose once it has finished."
    ],
    "optionNotes": [
      "Correct. stop_reason is the structured signal, and it isn't fooled by progress notes.",
      "A rarer phrase makes the bug rarer, not impossible. It's still parsing text.",
      "A cap as the main stop either wastes turns on small PRs or cuts off the biggest ones.",
      "Claude often writes text next to tool calls. This ends runs even earlier."
    ],
    "correct": 0,
    "answer": "Control the loop with stop_reason: on \"tool_use\", run the tools, add the results and continue; on \"end_turn\", the review is finished. Parsing natural-language signals is an anti-pattern, and a rarer phrase only lowers how often it fails. A fixed cap stops by count instead of completion, and treating any text as finished makes the early stops worse.",
    "doc": {
      "label": "How tool use works: The agentic loop (client tools)",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works#the-agentic-loop-client-tools"
    }
  },
  {
    "id": 436,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 5,
    "task": "1.5",
    "question": "Your CI review agent pulls commit history from a git tool that returns Unix timestamps, and linked tickets from an issue-tracker MCP server that returns ISO 8601 strings. When it explains how a bug was introduced, it often gets the order of events wrong and blames the wrong commit. In one review it said a fix came before the bug report it addressed. What is the most reliable fix?",
    "options": [
      "Add a system-prompt instruction that explains both timestamp formats and exactly how to compare one with the other.",
      "Ask the agent to restate every timestamp in ISO 8601 before it starts reasoning about the order of events.",
      "Add a PostToolUse hook that converts every timestamp to one format before the agent sees the results.",
      "Remove timestamps from both tools' results, so the agent orders events by where they appear in the results."
    ],
    "optionNotes": [
      "That leaves the conversion to the model, which is the step that keeps failing.",
      "Still a conversion done in the model's reasoning, so errors continue.",
      "Correct. Code does the conversion, so the agent only reasons over one format.",
      "Result order isn't time order. This throws away the data the agent needs."
    ],
    "correct": 2,
    "answer": "A PostToolUse hook intercepts tool results before the model processes them, so it can normalize mixed formats deterministically and the agent only ever reasons over one representation. A prompt explanation or a convert-first instruction leaves the failing step with the model. Removing timestamps throws away the information needed to order events.",
    "doc": {
      "label": "Agent SDK hooks: Outputs",
      "url": "https://code.claude.com/docs/en/agent-sdk/hooks#outputs"
    }
  },
  {
    "id": 437,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 5,
    "task": "1.4",
    "question": "Your CI agent can call approve_pull_request on internal repositories. Team policy says it must run the test suite and see it pass before approving, and the system prompt states this clearly near the top. A quarterly audit finds that in about 1 of 50 approvals the agent never ran the tests, usually on large pull requests with long reasoning chains. The security lead wants this made impossible, not rarer. What should you change?",
    "options": [
      "Repeat the testing rule at the end of the system prompt as well as the start, so it's harder for the agent to overlook.",
      "Add few-shot examples showing the agent running the test suite before every single approval it makes.",
      "Lower the temperature, so the agent follows its system-prompt instructions more consistently from run to run.",
      "Add a programmatic gate that blocks approve_pull_request until run_tests has actually returned a passing result."
    ],
    "optionNotes": [
      "Repetition can lower the failure rate. It can't make the skip impossible.",
      "Examples are still guidance. The audit already shows guidance fails sometimes.",
      "Temperature changes sampling randomness, not whether a rule is enforced.",
      "Correct. A prerequisite in code makes approval without passing tests impossible."
    ],
    "correct": 3,
    "answer": "When an ordering rule must hold every time, prompt instructions alone have a non-zero failure rate. A programmatic prerequisite blocks the later call until the earlier step has actually completed, so a skipped test run becomes impossible rather than unlikely. Repeating the rule, adding examples or lowering temperature only reduce the failure rate.",
    "doc": {
      "label": "Claude Code best practices: Enforce the rules that can't have exceptions",
      "url": "https://code.claude.com/docs/en/best-practices#enforce-the-rules-that-cant-have-exceptions"
    }
  },
  {
    "id": 438,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 5,
    "task": "1.7",
    "question": "Yesterday afternoon you investigated a flaky CI failure in a named Claude Code session, and its analysis was mostly sound: it narrowed the problem to a race in the test setup. Overnight, teammates merged changes to two of the files the session had analyzed, one of them the test helper. You want to finish the fix this morning without redoing the afternoon's work. What is the best way to continue?",
    "options": [
      "Resume the session with --resume and say which two files changed, so Claude re-analyzes just those.",
      "Resume the session with --resume and continue from yesterday's conclusions without mentioning the overnight merges.",
      "Start a new session and redo the whole CI investigation, so no stale tool output can carry over.",
      "Use fork_session to branch from yesterday's session, and rely on each branch to notice the overnight changes by itself."
    ],
    "optionNotes": [
      "Correct. The analysis is mostly valid, so resume and point at what changed.",
      "Claude would reason from file contents that no longer exist.",
      "That throws away a sound analysis to fix two stale files.",
      "Forks don't detect file changes. They inherit the same stale view."
    ],
    "correct": 0,
    "answer": "When the earlier context is mostly still valid, resume the named session and tell it about the specific changes so it re-analyzes only those files. Resuming silently leaves stale tool results in context. Starting over discards a sound analysis, and forking copies the same stale view without detecting anything.",
    "doc": {
      "label": "Manage sessions: What a resumed session restores",
      "url": "https://code.claude.com/docs/en/sessions#what-a-resumed-session-restores"
    }
  },
  {
    "id": 440,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.1",
    "question": "Your extraction agent works through each document by calling read_page and validate_fields in a loop. The loop always stops after three iterations, a limit added during prototyping. Short invoices come out complete, but long supplier contracts come back with fields from later pages missing, such as the termination clause and the renewal date. The traces show that the model was still asking for read_page when the loop ended. What should change?",
    "options": [
      "Raise the cap to ten iterations, so even the longest contracts have enough room for the model to finish.",
      "Stop the loop as soon as a response includes any extracted values, since values in the output mean extraction is done.",
      "Drive the loop with stop_reason, continuing on tool_use and stopping on end_turn, and keep any cap only as a safety limit.",
      "Ask the model to write \"EXTRACTION DONE\" when it has finished, and stop the loop as soon as that phrase appears."
    ],
    "optionNotes": [
      "A longer contract will hit ten too. The stop is still decided by count, not by completion.",
      "Partial values appear early. This would end the run even sooner.",
      "Correct. The model reports when it's finished. A cap should only catch loops that never end.",
      "That parses text for control flow, and the model can write the phrase early or forget it."
    ],
    "correct": 2,
    "answer": "An arbitrary iteration cap as the main stop cuts off work the model hasn't finished, which is why later pages go missing. stop_reason says whether the model wants another tool (\"tool_use\") or is done (\"end_turn\"). Keep a cap only as a backstop. A higher cap moves the problem to longer documents, stopping on the first values ends runs early, and a completion phrase is text parsing.",
    "doc": {
      "label": "How tool use works: The agentic loop (client tools)",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works#the-agentic-loop-client-tools"
    }
  },
  {
    "id": 441,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.5",
    "question": "Your extraction agent can call write_to_ledger to post invoices to the general ledger. A business rule says invoices above $10,000 must never be written without a human's approval. The system prompt states the rule, and in testing the agent follows it about 98% of the time. The controller points out that 2% of large invoices is still dozens of unapproved writes a month. What should you implement?",
    "options": [
      "Move the rule to the very top of the system prompt and mark it as critical, so the agent weighs it above everything else.",
      "Add a hook that intercepts write_to_ledger calls, blocks writes above $10,000, and sends them for human approval.",
      "Ask the model to report its confidence before each write, and skip any write where its confidence is below 0.9.",
      "Run a nightly job that finds ledger writes above $10,000 and reverses them, so a human can then review each one."
    ],
    "optionNotes": [
      "Prompt emphasis can improve the odds, but it can't remove the remaining 2%.",
      "Correct. The hook enforces the limit in code before the write happens.",
      "Confidence doesn't measure whether an amount needs approval.",
      "That cleans up after the rule was broken. The unapproved write still happened."
    ],
    "correct": 1,
    "answer": "When a business rule needs guaranteed compliance, a hook that intercepts the outgoing tool call can block the violating action and redirect it to human approval, deterministically. Prompt emphasis lowers the failure rate without removing it. Self-reported confidence doesn't test the amount, and a nightly reversal acts after the write has already happened.",
    "doc": {
      "label": "Agent SDK hooks: Add context and block a tool",
      "url": "https://code.claude.com/docs/en/agent-sdk/hooks#add-context-and-block-a-tool"
    }
  },
  {
    "id": 442,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.2",
    "question": "Your extraction system has a coordinator and five specialist subagents: invoice, contract, receipt, tax form, and line-item reconciliation. Today the coordinator sends every document through all five. A one-page coffee shop receipt goes through the contract and tax-form specialists, which add cost and sometimes invent empty fields like \"governing law: none\". Monthly spend is three times the estimate. What design change makes the coordinator effective?",
    "options": [
      "Have the coordinator look at each document and call only the subagents that document actually needs.",
      "Merge the five specialists into one general extraction agent, so that routing documents is no longer needed at all.",
      "Let the subagents pass each document among themselves until one of them recognizes it as its own type.",
      "Keep sending every document through all five specialists, but run them in parallel to hide the extra time."
    ],
    "optionNotes": [
      "Correct. Choosing subagents per input is part of the coordinator's job.",
      "That throws away the focused prompts and tools that make the specialists accurate.",
      "Peer handoffs bypass the coordinator and lose observability and consistent error handling.",
      "Parallel runs hide the wait but keep the cost and the invented fields."
    ],
    "correct": 0,
    "answer": "A coordinator decides which subagents each input needs instead of always running the full pipeline. A receipt goes to the receipt specialist, perhaps plus reconciliation, and nothing else. Merging the specialists loses their focus, passing documents between peers bypasses the coordinator, and parallel runs hide latency but keep the cost and the noise.",
    "doc": {
      "label": "Agent SDK subagents: Automatic invocation",
      "url": "https://code.claude.com/docs/en/agent-sdk/subagents#automatic-invocation"
    }
  },
  {
    "id": 443,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.3",
    "question": "In your extraction system, the coordinator passes extracted values to a validation subagent as one plain-text paragraph, such as \"Invoice total 4,820 dollars, line items 1,200, 2,400 and 1,020, from the March batch.\" When validation finds that the line items don't add up to the total, it can't say which document or page each figure came from. Reviewers then spend about ten minutes per case searching the batch by hand. How should the coordinator pass this context?",
    "options": [
      "Ask the validation subagent to work out where each value came from, based on how the value is worded in the paragraph.",
      "Give the validation subagent the coordinator's full conversation history, so it can see where each value was found.",
      "Have the validation subagent re-extract every value from the original documents itself, recording sources as it goes.",
      "Use a structured format that keeps each value apart from its metadata, such as document name and page number."
    ],
    "optionNotes": [
      "Guessing sources from wording is unreliable and defeats tracking where each value came from.",
      "That's noisy and still leaves the link between each value and its source implicit.",
      "That repeats the extraction work just to recover information the coordinator already had.",
      "Correct. Separating content from metadata keeps each figure tied to where it came from."
    ],
    "correct": 3,
    "answer": "A structured format that keeps each value apart from its metadata, such as document name, page and location, preserves attribution as data moves between agents. Subagents don't inherit the coordinator's history, and dumping it in still leaves the mapping implicit. Inferring sources from wording is guesswork, and re-extracting repeats work to recover facts the coordinator already had.",
    "doc": {
      "label": "Prompting best practices: Long context prompting",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#long-context-prompting"
    }
  },
  {
    "id": 444,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.4",
    "question": "When an extraction still fails validation after retries, your system escalates it to a human reviewer. The reviewer receives only the document ID and the message \"validation failed\", so they redo the whole 30-field extraction by hand, which takes about twenty minutes. Reviewers have no access to the agent's conversation. The team wants reviewers to fix the problem in a couple of minutes. What should the escalation include?",
    "options": [
      "The complete agent transcript, so the reviewer can read through everything the agent did and decide for themselves.",
      "A one-line severity rating, so reviewers can sort the queue faster and pick up the most urgent and costly cases first.",
      "A structured handoff: the extracted fields, which checks failed and why, where to look, and a recommendation.",
      "Nothing more, since escalated cases should be redone from scratch so the reviewer isn't influenced by the agent's work."
    ],
    "optionNotes": [
      "The facts are in there, but the reviewer has to dig for them in a long log.",
      "That helps triage, not resolution. The reviewer still starts from zero.",
      "Correct. The reviewer gets exactly what they need to act without redoing the work.",
      "That throws away 29 good fields to fix one, which is today's slow process."
    ],
    "correct": 2,
    "answer": "A structured handoff gives a reviewer who can't see the transcript everything needed to act: what was extracted, which checks failed and why, where in the document to look, and what the agent recommends. A raw transcript contains this but forces the reviewer to dig. A severity rating only helps sorting, and starting from scratch wastes the work that was right.",
    "doc": null
  },
  {
    "id": 445,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.6",
    "question": "Your system extracts a contract's total value from a packet that contains the original agreement, which states $1.2M, and a later amendment, which states $1.45M. The extraction currently outputs whichever figure it reads first, and last month the finance system recorded the wrong value for two contracts. What should the extraction output instead?",
    "options": [
      "The larger of the two values every time, since amendments usually increase a contract's total value.",
      "Both values, each with its source document and effective date, with the difference between them noted.",
      "The average of the two values, marked as an estimate, so downstream systems always get a single number.",
      "An empty field, since downstream systems can't trust a value that two sources disagree on."
    ],
    "optionNotes": [
      "Amendments can lower values too, so this is just a rule of thumb.",
      "Correct. The dates show the amendment supersedes the original.",
      "The average matches neither document.",
      "Both values are known, so leaving it empty throws them away."
    ],
    "correct": 1,
    "answer": "When sources disagree, record the conflict with attribution instead of choosing one value arbitrarily, and capture dates, because what looks like a contradiction is often a change over time. Here the amendment supersedes the original. Keeping both values with sources and dates lets downstream logic or a reviewer resolve it correctly.",
    "doc": null
  },
  {
    "id": 446,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.1",
    "question": "Your pipeline extracts each section of a 300-page regulatory filing separately, then joins every section's results into one long input for a final consolidation step. The consolidated record reliably includes figures from the first and last sections, but often drops figures from the middle sections, and an analyst found a missing capital ratio from section 14. What change best addresses this?",
    "options": [
      "Put a key-findings summary at the start of the input, and organize the section results under explicit headers.",
      "Shuffle the order of the sections on each run, so that no single section is always stuck in the middle.",
      "Join the raw section text instead of the extracted results, so that no detail is lost before consolidation.",
      "Run the consolidation step twice, and keep whichever output has the larger number of fields."
    ],
    "optionNotes": [
      "Correct. That counters the position effect with structure.",
      "That changes which figures get lost, and makes failures hard to reproduce.",
      "That makes the input much longer and the middle even weaker.",
      "More fields doesn't mean the right figures, and both runs share the same weakness."
    ],
    "correct": 0,
    "answer": "Models reliably process the beginning and end of long inputs but may miss material in the middle. A key-findings summary at the start and explicit section headers reduce that effect. Shuffling only moves the loss and makes it hard to reproduce, raw text makes the input longer, and running twice repeats the same weakness.",
    "doc": {
      "label": "Prompting best practices: Long context prompting",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#long-context-prompting"
    }
  },
  {
    "id": 447,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.3",
    "question": "Your extraction subagent fetches the exhibits referenced in each contract. When the document store times out, the subagent returns an empty exhibit list marked as success, and the coordinator records \"no exhibits\" for that contract. Legal later discovered that three contracts marked this way actually have pricing exhibits. What should the subagent do instead?",
    "options": [
      "Stop the entire contract extraction workflow as soon as the store times out, so incomplete records can't pass through.",
      "Return a general \"exhibit lookup unavailable\" status, and let the coordinator decide what to do about missing exhibits.",
      "Set up a blocking retry loop in the document-store client, so timeouts are always resolved before the subagent returns.",
      "Retry locally, and if it still fails, return a structured access-failure error with what was tried and partial results."
    ],
    "optionNotes": [
      "One timeout would block every other contract.",
      "Without details, the coordinator can't tell what failed or what was tried.",
      "An endless wait can hang the pipeline when the store stays down.",
      "Correct. The coordinator learns it was a failure, not \"no exhibits\"."
    ],
    "correct": 3,
    "answer": "An access failure such as a timeout is different from a valid empty result, and reporting it as success corrupts the record. Subagents should recover locally from passing failures and, when they can't, report structured context: the failure type, what was tried and partial results, so the coordinator can retry, continue or escalate.",
    "doc": {
      "label": "Handle tool calls: Handling errors with is\\_error",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-errors-with-is-error"
    }
  },
  {
    "id": 448,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.2",
    "question": "Your extraction system matches each invoice's vendor name against records in the ERP. For one invoice, the name \"Apex Supply\" matches three vendor records, and the system currently picks the one with the most recent activity. Last month this sent a $14,000 payment to the wrong Apex Supply. The invoice also shows a tax ID and a remit-to address. What should the system do instead?",
    "options": [
      "Pick the vendor record whose name most closely matches the exact spelling and punctuation printed on the invoice.",
      "Pick the vendor record with the largest outstanding balance, since it's the most likely payee for a new invoice.",
      "Use other identifiers on the invoice, such as the tax ID, and send it to review if still unclear.",
      "Create a new vendor record for this invoice, so it can be paid without delay and sorted out later."
    ],
    "optionNotes": [
      "Spelling is still a guess when the names are the same.",
      "That's another rule of thumb that will sometimes pay the wrong vendor.",
      "Correct. Identifiers settle the match, and review covers the rest.",
      "That creates duplicates and pays without knowing who."
    ],
    "correct": 2,
    "answer": "Several matches call for more identifiers, not a choice by rule of thumb. Most recent activity, closest spelling and largest balance are all guesses that will sometimes pay the wrong vendor. The tax ID and remit-to address can settle the match, and if they can't, the invoice goes to review.",
    "doc": null
  },
  {
    "id": 449,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.1",
    "question": "To match invoices to purchase orders, your extraction agent calls lookup_purchase_order, which returns about 60 fields per order. Only five matter for matching: PO number, vendor ID, line items, amounts and status. On invoices that reference many orders, the context fills up and matching accuracy drops, and last week one invoice was matched to the wrong order. What should you do?",
    "options": [
      "Switch to a model with a larger context window, so all 60 fields from every lookup always fit comfortably.",
      "Trim each lookup result to the fields that matter for matching before it enters the agent's context.",
      "Summarize the full lookup results in prose every few calls, so older results take up less room in context.",
      "Limit the agent to three purchase-order lookups per invoice, so the context can never fill up."
    ],
    "optionNotes": [
      "The five fields that matter are still buried among 55 that don't.",
      "Correct. That keeps the signal and drops the noise.",
      "Prose summaries can lose the exact numbers and IDs matching needs.",
      "Invoices that reference more orders couldn't be matched."
    ],
    "correct": 1,
    "answer": "Tool results pile up in context and take space out of all proportion to their use. Trimming each result to the fields the task needs keeps the useful signal and drops the noise. A larger window postpones the problem and still buries the relevant fields, prose summaries risk losing exact values, and a lookup cap breaks larger invoices.",
    "doc": {
      "label": "Define tools: Best practices for tool definitions",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#best-practices-for-tool-definitions"
    }
  },
  {
    "id": 451,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 1,
    "task": "3.4",
    "question": "A customer was refunded a negative amount, which actually charged them, because your support agent's process_refund handler doesn't reject values below zero. The stack trace points to the exact function, and the fix is a single validation check plus a test. The incident review is in an hour, and the team wants the fix merged before then. How should you use Claude Code for this?",
    "options": [
      "Enter plan mode, so Claude explores the wider refund flow and proposes a step-by-step plan before editing the handler.",
      "Delegate the fix to the Explore subagent, so the main conversation stays clean while it works through the refund code.",
      "Use direct execution, and ask Claude to add the validation check plus a test for that one function.",
      "Write a design document for the refund subsystem first, and give it to Claude as context for the fix."
    ],
    "optionNotes": [
      "That adds a planning phase to a one-line fix.",
      "Explore is for verbose discovery. There's nothing to discover here.",
      "Correct. Direct execution fits a clear, well-scoped fix.",
      "That's heavy process for a known one-line problem."
    ],
    "correct": 2,
    "answer": "Direct execution suits simple, well-scoped changes like adding one validation check to a known function, especially with a clear stack trace. Plan mode is for large or architectural changes with several valid approaches, the Explore subagent isolates verbose discovery, and a design document is far more process than this fix needs.",
    "doc": {
      "label": "Manage costs: Work efficiently on complex tasks",
      "url": "https://code.claude.com/docs/en/costs#work-efficiently-on-complex-tasks"
    }
  },
  {
    "id": 452,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 1,
    "task": "3.1",
    "question": "Your support agent's repository has one 2,000-line CLAUDE.md covering MCP tool-handler conventions, escalation prompt style, testing practice and deployment steps. Contributors can't find what they need, and edits to one topic keep conflicting with edits to another in pull requests. Two engineers own testing and deployment, and want to manage their sections separately. How should you reorganize it?",
    "options": [
      "Move it into each developer's ~/.claude/CLAUDE.md, so everyone can trim it down to the parts they use.",
      "Split it into focused topic files in .claude/rules/, such as tool-handlers.md, testing.md and deployment.md.",
      "Turn every section into a separate slash command, so developers call only the topic they need right now.",
      "Keep the single file, but add a detailed table of contents at the top, so contributors can find each topic quickly."
    ],
    "optionNotes": [
      "That stops sharing it, and the copies drift apart.",
      "Correct. Topic files are easier to find, own and edit without conflicts.",
      "Standing conventions become opt-in and easy to forget.",
      "Navigation improves, but edit conflicts and ownership problems stay."
    ],
    "correct": 1,
    "answer": "The .claude/rules/ folder exists for organizing topic-specific rule files instead of one huge CLAUDE.md. Focused files are easier to find, give each owner their own file, and avoid edit conflicts. User-level files aren't shared, slash commands are on-demand workflows rather than standing conventions, and a table of contents doesn't fix the conflicts.",
    "doc": {
      "label": "Memory and CLAUDE.md: Organize rules with .claude/rules/",
      "url": "https://code.claude.com/docs/en/memory#organize-rules-with-claude/rules/"
    }
  },
  {
    "id": 453,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 3,
    "task": "3.4",
    "question": "Your research system is currently one large agent, and you want to restructure it into a coordinator with search, analysis, synthesis and report subagents. The change touches about 40 files, and the team sees two credible designs for how subagents should exchange findings: structured messages through the coordinator, or a shared results store. How should you approach this in Claude Code?",
    "options": [
      "Use direct execution, and let Claude restructure the files one by one, adjusting the design as it goes.",
      "Ask Claude to build both designs in full on separate branches, then keep whichever works better.",
      "Split the work into 40 single-file requests, so each change stays small and easy to review.",
      "Use plan mode to compare the two designs first, then execute the one you choose."
    ],
    "optionNotes": [
      "That commits to a design before the trade-off is understood.",
      "That doubles a 40-file effort to make a decision that planning could make.",
      "Small steps without an agreed design still drift apart.",
      "Correct. Plan mode fits architectural changes with several valid approaches."
    ],
    "correct": 3,
    "answer": "Plan mode is designed for architectural changes across many files with more than one valid approach. Claude explores the code and lays out the designs for you to compare before anything changes, and then you switch to execution. Direct execution risks rework across 40 files, building both designs wastes effort, and single-file requests lack a shared design.",
    "doc": {
      "label": "Manage costs: Work efficiently on complex tasks",
      "url": "https://code.claude.com/docs/en/costs#work-efficiently-on-complex-tasks"
    }
  },
  {
    "id": 454,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 3,
    "task": "3.5",
    "question": "You're building the module that formats citations in your research system's final reports. Claude Code's first attempts handle common cases but break on missing publication dates, multiple authors with \"et al.\" rules, and non-English titles. Each new attempt fixes one case and breaks another. The reports go to clients, so citations must be right. What approach gives the most reliable progress?",
    "options": [
      "Write tests for the expected formats and those edge cases first, then iterate by sharing the failures with Claude.",
      "Describe the citation style again in more detailed prose, and ask Claude for another full rewrite of the module.",
      "Ask Claude to review its own code in the same session for any edge cases it may have missed.",
      "Fix the remaining edge cases by hand, since Claude already got the common cases right."
    ],
    "optionNotes": [
      "Correct. Tests give concrete targets and catch regressions.",
      "More prose is what has already produced inconsistent results.",
      "Self-review in the same session tends to confirm its own choices.",
      "That leaves future changes with no protection against regressions."
    ],
    "correct": 0,
    "answer": "Test-driven iteration, writing tests for the expected behavior and edge cases first and then sharing the failures, gives Claude concrete targets and shows exactly what's still wrong after each change, while catching regressions. More prose has already failed, same-session self-review tends to confirm itself, and hand fixes leave nothing to catch the next regression.",
    "doc": {
      "label": "Claude Code best practices: Give Claude a check to run",
      "url": "https://code.claude.com/docs/en/best-practices#give-claude-a-check-to-run"
    }
  },
  {
    "id": 455,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 3,
    "task": "3.3",
    "question": "Each subagent in your research system keeps its prompt files in its own folder: agents/search/prompts/, agents/synthesis/prompts/, and so on, with a new agent added every few months. The team has conventions for writing these prompts, such as always stating the output schema, that should apply whenever someone edits a prompt file. They're irrelevant to the rest of the codebase. How should you configure this?",
    "options": [
      "Add the conventions to the root CLAUDE.md, so they're always available whenever anyone edits a prompt file.",
      "Copy a CLAUDE.md with the conventions into each agent's prompts folder, so every folder picks them up.",
      "Create a .claude/rules/ file whose paths frontmatter uses a glob such as \"agents/*/prompts/**\" to match them all.",
      "Put the conventions in a skill, and ask contributors to invoke it before they start editing a prompt."
    ],
    "optionNotes": [
      "That loads them in every session, prompt-related or not.",
      "Copies drift, and each new agent needs one remembered.",
      "Correct. One rule covers every agent's prompts, including future ones.",
      "That depends on contributors remembering a manual step."
    ],
    "correct": 2,
    "answer": "A path-scoped rule with a glob loads its conventions only when matching files are read or edited, across every agent's folder, including agents added later, and keeps them out of context elsewhere. The root CLAUDE.md loads them for unrelated work, per-folder copies drift, and a skill relies on people remembering to invoke it.",
    "doc": {
      "label": "Memory and CLAUDE.md: Path-specific rules",
      "url": "https://code.claude.com/docs/en/memory#path-specific-rules"
    }
  },
  {
    "id": 456,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 6,
    "task": "3.5",
    "question": "You asked Claude Code to write the date-normalization step for your extraction pipeline, with the instruction \"normalize all dates to ISO 8601\". The results are inconsistent: \"03/04/25\" is read sometimes as March 4 and sometimes as April 3, and \"4th March 2025\" is left unchanged. Your documents come from European suppliers, which matters for the first case. What should you do next?",
    "options": [
      "Rewrite the instruction with much stronger wording, such as \"ALWAYS convert every single date to ISO 8601\".",
      "Give two or three input and output examples, including the ambiguous formats.",
      "Ask Claude to choose whichever reading seems most common for each date, and to note its assumption.",
      "Remove dates from the extraction schema until suppliers standardize the dates in their documents."
    ],
    "optionNotes": [
      "Emphasis doesn't say which reading of 03/04/25 is right.",
      "Correct. Examples settle which convention applies.",
      "\"Most common\" guarantees some dates come out wrong.",
      "That drops data you need and waits on others."
    ],
    "correct": 1,
    "answer": "When a prose instruction is read inconsistently, two or three concrete input and output examples are the most effective way to show the expected transformation, including which convention settles \"03/04/25\". Stronger wording doesn't remove the ambiguity, a \"most common\" rule guarantees errors, and dropping dates loses needed data.",
    "doc": {
      "label": "Prompting best practices: Use examples effectively",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#use-examples-effectively"
    }
  },
  {
    "id": 457,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 6,
    "task": "3.2",
    "question": "Your team follows a 12-step procedure for adding a new document type to the extraction system: write the schema, add few-shot examples, add validators, set review-routing rules, and write tests. It's used a few times a month, by different engineers. Someone proposes adding the whole procedure to CLAUDE.md so that Claude always knows it. What is the better choice?",
    "options": [
      "Add it to CLAUDE.md as proposed, since always-loaded instructions can never be missed when they're needed.",
      "Add it to each developer's ~/.claude/CLAUDE.md, so only the people who add document types ever load it.",
      "Keep it on a wiki page, and paste it into the Claude Code session by hand whenever someone needs it.",
      "Package it as a project skill in .claude/skills/, so it loads when someone adds a document type."
    ],
    "optionNotes": [
      "It would sit in every session's context the rest of the month.",
      "Personal copies aren't shared and will drift apart.",
      "That's manual and easy to skip or paste an old version.",
      "Correct. A shared skill loads on demand for exactly this task."
    ],
    "correct": 3,
    "answer": "Skills are for task-specific procedures used on demand, and CLAUDE.md is for standards every session needs. A procedure used a few times a month would otherwise sit in every session's context. User-level files aren't shared, and pasting from a wiki is manual and inconsistent. A project skill is shared through git and loads when the task comes up.",
    "doc": {
      "label": "Claude Code best practices: Put team procedures in skills",
      "url": "https://code.claude.com/docs/en/best-practices#put-team-procedures-in-skills"
    }
  },
  {
    "id": 458,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 1,
    "task": "4.3",
    "question": "Your customer support agent classifies each incoming ticket into an issue_category enum before routing it. Customers often raise new kinds of complaints that don't fit any existing category, such as a problem with a newly launched subscription feature. The model forces these into the closest enum value, and they end up with the wrong team, adding a day to resolution. How should you design the schema?",
    "options": [
      "Replace the enum with a free-text string, so the model can invent a new category name whenever it needs one.",
      "Keep the enum of known categories, and add an \"other\" value paired with a nullable category_detail string.",
      "Keep the strict enum as it is, and tell the model in the system prompt to leave the field blank when unsure.",
      "Make each enum value its own classification tool, and set tool_choice to auto for classification calls."
    ],
    "optionNotes": [
      "Free-form names break routing, which depends on known values.",
      "Correct. Known issues route reliably, and new ones get an honest label plus detail.",
      "A required enum can't be left blank, so the model still has to guess.",
      "With auto, the model can skip classifying altogether, and the choice gets harder."
    ],
    "correct": 1,
    "answer": "Adding an \"other\" value with a nullable category_detail string keeps routing reliable for known issues while giving new complaints a structured way out. A free-text field breaks routing, a required enum can't be left blank, and separate tools under auto let the model skip classification or misroute.",
    "doc": null
  },
  {
    "id": 459,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 2,
    "task": "4.6",
    "question": "A developer has one interactive Claude Code session write a complex authentication module, then immediately asks the same session to review the module for security flaws. The review reports no issues. The next morning, a teammate spots an obvious token-validation bug within minutes of opening the file. Why did the review miss it, and what is the fix?",
    "options": [
      "The session used too low a temperature during the review. Rerun the review prompt in the same session at a higher temperature.",
      "The session kept its reasoning from writing the code. Run the review in a separate, independent Claude instance.",
      "Claude Code can't do security reviews interactively. They only work when triggered inside a CI pipeline.",
      "The review prompt lacked XML tags around the file paths. Wrap the names in file tags and rerun in the same session."
    ],
    "optionNotes": [
      "Temperature doesn't remove the session's own reasoning about the code.",
      "Correct. A fresh instance doesn't share the author's assumptions.",
      "Claude Code can review code interactively.",
      "Tags don't change the session's bias toward its own code."
    ],
    "correct": 1,
    "answer": "A session keeps the reasoning from writing the code, which makes it much less likely to question its own decisions. Running the review in an independent Claude instance removes that self-confirmation bias. Temperature or prompt formatting don't change it, and Claude Code can review interactively.",
    "doc": {
      "label": "Claude Code best practices: Give Claude a check to run",
      "url": "https://code.claude.com/docs/en/best-practices#give-claude-a-check-to-run"
    }
  },
  {
    "id": 460,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 2,
    "task": "4.1",
    "question": "Your team uses a Claude Code prompt to audit modules before each release, asking it to \"flag any code quality problems, but be conservative.\" Developers complain that it flags harmless naming preferences while missing real problems, such as database connections that are opened but never closed. One missed connection leak caused an outage last month. How should you revise the prompt?",
    "options": [
      "Replace the vague call for caution with explicit categories to report and to ignore.",
      "Add a confidence threshold, telling the model to report only issues it's at least 95% confident about.",
      "Ask the model to report fewer findings per file, capping the list at the top three items it finds.",
      "Run the same audit prompt twice on each module, and keep only findings that appear in both outputs."
    ],
    "optionNotes": [
      "Correct. Clear categories focus the audit on what matters.",
      "Self-rated confidence is poorly calibrated, so this filter is unreliable.",
      "A cap can drop real leaks in favor of naming nitpicks.",
      "Agreement between runs doesn't define what's important."
    ],
    "correct": 0,
    "answer": "Vague instructions like \"be conservative\" don't say what matters. Replacing them with explicit criteria for which categories to report, such as resource leaks and security issues, and which to skip, such as naming preferences, aligns the audit with the team's priorities. Confidence thresholds are poorly calibrated, caps can drop real issues, and run-to-run agreement isn't a definition.",
    "doc": {
      "label": "Customize Code Review: Choose what to write in REVIEW\\.md",
      "url": "https://code.claude.com/docs/en/code-review-customize#choose-what-to-write-in-review-md"
    }
  },
  {
    "id": 461,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 2,
    "task": "4.3",
    "question": "You're building a changelog helper in your Claude Code workflow that extracts structured release-note entries from commit messages using tool_use. Some commits have no breaking changes and no linked issue number. For those, the model invents placeholder issue numbers like \"#000\" to satisfy the schema, and the release notes now link to issues that don't exist. What should you change?",
    "options": [
      "Add a system-prompt rule saying the model must never output \"#000\" or any similar placeholder issue numbers in the release notes.",
      "Make breaking_changes and issue_number optional or nullable in the schema, so the model can return null when they're absent.",
      "Switch from tool_use to free-text markdown output, so commits without issue numbers aren't bound by a schema.",
      "Retry every extraction that contains \"#000\" in a loop until the model produces a different issue identifier."
    ],
    "optionNotes": [
      "It would just invent a different placeholder, because the schema still requires one.",
      "Correct. The model needs a valid way to say the information isn't there.",
      "That gives up structure for every commit to fix a schema design issue.",
      "That rewards a more convincing fake number."
    ],
    "correct": 1,
    "answer": "When a schema requires a field but the source doesn't contain that information, the model fabricates a value to satisfy it. Making those fields nullable gives the model a valid way to report that the information isn't present. A prompt ban leads to different placeholders, dropping the schema loses structure everywhere, and retries reward better-looking fakes.",
    "doc": {
      "label": "Agent SDK structured outputs: Example: TODO tracking agent",
      "url": "https://code.claude.com/docs/en/agent-sdk/structured-outputs#example-todo-tracking-agent"
    }
  },
  {
    "id": 462,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 3,
    "task": "4.4",
    "question": "In your multi-agent research system, the document-analysis subagent extracts citation records validated by Pydantic. Two kinds of failures show up in the logs. Some records have publication_year written as \"Spring 2024\" instead of a number. Others are missing a DOI that only exists in an external, paywalled index the subagent can't reach. How should your retry loop handle them?",
    "options": [
      "Retry both kinds of failure up to three times, resending the original prompt and source document unchanged.",
      "Retry format errors with the source, failed record and error, and skip retries for missing DOIs.",
      "Send every Pydantic validation failure straight to people for manual entry, instead of retrying automatically.",
      "Send only the Pydantic error message on retry, leaving out the source and the failed record to save tokens."
    ],
    "optionNotes": [
      "An unchanged request repeats the mistake, and can't produce the missing DOI.",
      "Correct. Format errors can be fixed, missing information can't.",
      "That gives up the easy automatic fixes for format errors.",
      "Without the source, the model can't correct the year properly."
    ],
    "correct": 1,
    "answer": "A retry loop should include the source document, the failed extraction and the specific validation error, so the model can fix format mistakes like \"Spring 2024\". It should skip retries when the information, like a DOI that only exists elsewhere, isn't in the source provided.",
    "doc": {
      "label": "Handle tool calls: Handling errors with is\\_error",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-errors-with-is-error"
    }
  },
  {
    "id": 463,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 4,
    "task": "4.5",
    "question": "Your developer-productivity team runs two Claude workloads. One is an IDE helper that explains stack traces while an engineer waits for the answer. The other is a weekly job that scans every repository and lists deprecated API usage for Monday's planning meeting. Your manager wants to cut the Claude bill and asks which workload should move to the Message Batches API. Which workload belongs there, and why?",
    "options": [
      "Both workloads, because the Message Batches API cuts token costs by 50% and usually finishes within a few minutes.",
      "Only the weekly deprecation scan, which can wait for the batch window, while the IDE helper stays synchronous.",
      "Only the IDE helper, because each stack trace is a single turn, while the weekly scan touches many files.",
      "Neither workload, because the Message Batches API doesn't return results matched to individual repositories."
    ],
    "optionNotes": [
      "Batches can take up to 24 hours, which an engineer waiting can't accept.",
      "Correct. The scan has days to spare, and the engineer doesn't.",
      "An engineer is waiting on the helper, so it can't wait for a batch.",
      "custom_id matches each result to its request."
    ],
    "correct": 1,
    "answer": "The Message Batches API gives a 50% discount with up to 24 hours of processing, so it fits scheduled jobs nobody is waiting on, like the weekly deprecation scan. It doesn't fit interactive work where an engineer is waiting. Results are matched to requests by custom_id.",
    "doc": {
      "label": "Message Batches: How the Message Batches API works",
      "url": "https://platform.claude.com/docs/en/build-with-claude/batch-processing#how-the-message-batches-api-works"
    }
  },
  {
    "id": 464,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 4,
    "task": "4.2",
    "question": "Your developer-productivity agent sorts incoming bug reports by severity and component. On borderline reports, such as a slow query that only affects an admin export run once a month, its severity varies widely from run to run: high one day, low the next. The prose rules are already detailed, and the triage team says the swings make planning impossible. What is the most effective way to stabilize its decisions?",
    "options": [
      "Add two to four targeted few-shot examples of borderline bug reports, showing the chosen classification and the reasoning.",
      "Reorganize the prose rules into XML-tagged sections, and repeat the severity guidelines at the end of the prompt.",
      "Ask the agent to give a self-rated confidence score from 1 to 10 alongside each classification.",
      "Reduce the severity options to just high and low, so borderline reports can't land in middle levels."
    ],
    "optionNotes": [
      "Correct. Examples with reasoning anchor judgment on the hard cases.",
      "Better structure doesn't resolve rules that are ambiguous for these cases.",
      "That labels the uncertainty but doesn't make decisions consistent.",
      "That forces borderline reports into a coin flip between two levels."
    ],
    "correct": 0,
    "answer": "When detailed prose rules still leave borderline cases inconsistent, two to four targeted few-shot examples that walk through the reasoning on those cases are the most effective way to anchor consistent judgment. Reformatting rules, self-rated confidence, or fewer severity levels don't show the model how to decide.",
    "doc": {
      "label": "Prompting best practices: Use examples effectively",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#use-examples-effectively",
      "note": "The docs suggest 3 to 5 examples; the exam guide says 2 to 4."
    }
  },
  {
    "id": 465,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.2",
    "question": "Your support agent was split into a coordinator plus a billing subagent and a returns subagent, after accuracy fell when one loop held every policy and every MCP tool. A customer writes: \"I was charged $64 twice for the same order last week, and separately I want to return the jacket from my other order.\" Both issues are routine and well within policy. How should the coordinator handle this request?",
    "options": [
      "Send the full raw chat transcript to the billing subagent first, then pass the whole conversation to returns to write the reply.",
      "Give the charge to billing and the return to returns, each with a focused brief, then write one combined reply.",
      "Run a fixed sequence that always calls returns before billing, so both specialists run in a predictable order every time.",
      "Have the coordinator handle the return itself with lookup_order, and only delegate billing, to avoid coordination overhead."
    ],
    "optionNotes": [
      "Raw transcripts flood each specialist with the other's issue, and the coordinator gives up writing one answer.",
      "Correct. The coordinator splits the request, briefs each specialist, and writes one unified answer.",
      "These issues don't depend on each other. A fixed order adds delay for no reason.",
      "That brings back the overloaded single loop the split was meant to fix."
    ],
    "correct": 1,
    "answer": "The coordinator breaks the message into two items, sends each specialist only the context it needs, and combines their results into one reply. Forwarding raw transcripts pollutes each specialist's context, a fixed order adds latency when the issues are independent, and handling one issue in the coordinator recreates the overloaded agent the team split up.",
    "doc": {
      "label": "Multiagent orchestration: What to delegate",
      "url": "https://platform.claude.com/docs/en/managed-agents/multiagent-orchestration#what-to-delegate"
    }
  },
  {
    "id": 466,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.4",
    "question": "Your support agent handles merchandise returns, and policy says money is only refunded after the warehouse confirms it received the item. Audit traces show that in 6% of sessions the agent calls process_refund right after lookup_order shows the package is still in transit, even though the system prompt forbids early refunds. Finance has lost about $40,000 this quarter to items never returned. What change guarantees compliance?",
    "options": [
      "Add a bold policy reminder at the top of the system prompt listing the exact order statuses that allow process_refund.",
      "Run an end-of-day batch job that flags early refunds in the logs, so supervisors can reverse those payouts by hand.",
      "Add a gate in code that rejects process_refund unless the session holds a verified RETURN_RECEIVED status for that order.",
      "Add a required boolean field, warehouse_inspected_confirmed, to the process_refund schema so the model must set it to true."
    ],
    "optionNotes": [
      "A clearer prompt is still guidance, and the 6% shows guidance isn't enough here.",
      "That catches mistakes after the money has left. It doesn't prevent them.",
      "Correct. A check in the harness blocks every early refund, whatever the model decides.",
      "The model fills that field itself, so it can set it to true without the warehouse ever confirming."
    ],
    "correct": 2,
    "answer": "A financial prerequisite like warehouse receipt before a refund needs deterministic enforcement. A gate in the harness that checks the verified order state blocks process_refund whenever the status isn't RETURN_RECEIVED. Prompt reminders stay probabilistic, an after-the-fact audit can't stop money leaving, and a boolean the model fills in is just the model's own claim.",
    "doc": {
      "label": "Agent SDK hooks: Add context and block a tool",
      "url": "https://code.claude.com/docs/en/agent-sdk/hooks#add-context-and-block-a-tool"
    }
  },
  {
    "id": 467,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.4",
    "question": "Your support agent resolved the first part of a ticket by issuing a $45 replacement for a damaged item. The second part is a $680 billing dispute, above its refund limit, so it must go to a human queue. Last month, supervisors twice issued replacements again because the handoff left out work the agent had already completed, and one escalation was created before the replacement was saved. Which TWO safeguards prevent duplicate work and broken handoffs? (Select TWO.)",
    "options": [
      "Cancel the completed $45 replacement before escalating, so the human can review and redo every part of the ticket together.",
      "Require a structured handoff schema on escalate_to_human that records completed actions, transaction IDs, the open dispute and next steps.",
      "Have the agent list the completed steps in its closing chat reply, so the supervisor can read what happened there.",
      "Gate escalate_to_human behind a harness check that confirms partial-resolution state and receipts are saved before the ticket opens.",
      "Disable escalate_to_human whenever a write tool has already succeeded, and ask the customer to open a new billing ticket."
    ],
    "optionNotes": [
      "That undoes valid work and makes the customer wait longer for something already solved.",
      "Correct. The human sees exactly what was done and what's still open.",
      "The supervisor can't see the chat, so that summary never reaches them.",
      "Correct. The ticket can't be created until the record of completed work exists.",
      "That blocks a required escalation and pushes the dispute back on the customer."
    ],
    "correct": [
      1,
      3
    ],
    "answer": "Escalating a partly resolved ticket needs two things: a structured handoff schema on escalate_to_human that records completed actions, transaction IDs and the pending $680 dispute, and a gate in code that makes sure those records are saved before the ticket is created. Rolling back valid work frustrates the customer, a chat summary never reaches the human queue, and blocking escalation leaves the dispute unhandled.",
    "doc": {
      "label": "Strict tool use: Why strict tool use matters for agents",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use#why-strict-tool-use-matters-for-agents"
    }
  },
  {
    "id": 468,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 1,
    "task": "1.6",
    "question": "Your support agent's traces show median latency jumping to 26 seconds whenever a customer sends a bundled message, such as asking in one turn about a missing shipment, missing loyalty points and a wrong invoice. The agent investigates each topic one after another, and by turn eight it often forgets the third issue entirely. Customers then write back, and first-contact resolution drops. What decomposition pattern solves both problems?",
    "options": [
      "Split the message into independent investigations, run them at the same time against their backends, then combine the findings.",
      "Resolve only the most important concern in the first turn, and ask the customer to bring up the others afterwards.",
      "Raise the agent's turn limit from ten to thirty, so the serial investigations have enough room to finish.",
      "Send bundled multi-concern messages straight to a human, since agents should only handle single-topic requests."
    ],
    "optionNotes": [
      "Correct. Parallel sub-investigations cut latency and keep every concern on the list.",
      "That pushes work back on the customer and hurts first-contact resolution.",
      "More turns make the serial runs longer and the forgetting worse.",
      "These are routine issues. Escalating them wastes human time."
    ],
    "correct": 0,
    "answer": "Splitting a multi-concern message into independent sub-investigations lets the shipment, loyalty and invoice lookups run at the same time instead of one after another, cutting latency while keeping every concern for one combined reply. A higher turn limit lengthens the serial work and context drift, asking the customer to follow up hurts resolution, and escalating routine issues wastes people's time.",
    "doc": {
      "label": "Agent SDK subagents: Benefits of using subagents",
      "url": "https://code.claude.com/docs/en/agent-sdk/subagents#benefits-of-using-subagents"
    }
  },
  {
    "id": 469,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.1",
    "question": "Your support agent has three financial MCP tools, process_refund, void_pending_charge and issue_store_credit, and each is described only as \"Returns funds to a customer.\" Production logs show the agent calling process_refund on card charges that haven't settled yet, which makes the payment gateway fail, and issuing store credit when customers asked for money back on their card. What is the best fix?",
    "options": [
      "Combine the three actions behind one refund_customer tool that checks the order record and chooses the action internally.",
      "Add a confirmation turn where the agent asks the customer to name the exact internal tool to run on their account.",
      "Move the financial routing rules into a separate FAQ document, and tell the agent to search it before every billing reply.",
      "Rewrite each description with payment-state preconditions, clear boundaries, and examples of refunds, voids and credit."
    ],
    "optionNotes": [
      "That hides three different operations in one tool and loses the agent's view of the customer's intent.",
      "Customers don't know payment states or tool names. That's unusable.",
      "That adds a lookup and still leaves the tool descriptions ambiguous.",
      "Correct. Descriptions are how Claude tells overlapping tools apart."
    ],
    "correct": 3,
    "answer": "Tool descriptions are the main way Claude distinguishes overlapping tools. Stating each tool's preconditions, such as settled charge versus pending authorization, clear boundaries between them, and concrete examples prevents misrouting directly. Asking customers to pick tools is unusable, an FAQ lookup adds latency without fixing the descriptions, and one combined tool hides the distinctions.",
    "doc": {
      "label": "Define tools: Best practices for tool definitions",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#best-practices-for-tool-definitions"
    }
  },
  {
    "id": 470,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.1",
    "question": "Your support agent calls one overloaded manage_order MCP tool that takes a mode parameter (lookup, cancel, refund or reship) plus 14 optional fields whose requirements change by mode. Traces show 19% of calls fail schema validation, for example refund fields sent during a cancellation, or a reshipment with no address. Each failed call costs a retry and adds a few seconds for the customer. What redesign is most effective?",
    "options": [
      "Keep manage_order, make all 14 fields optional in the schema, and check each mode's rules inside the server handler.",
      "Split manage_order into single-purpose tools, lookup_order, cancel_order, process_refund and create_reshipment, each with strict required fields.",
      "Add a dry_run flag to manage_order, so the agent can test field combinations and fix errors before making the real call.",
      "Replace the 14 typed fields with one free-form payload_json string, so schema validation never rejects a call."
    ],
    "optionNotes": [
      "That moves errors to runtime and keeps the confusing contract.",
      "Correct. Each operation gets a tight schema that says exactly what it needs.",
      "That adds a call to every operation without fixing the confusing contract.",
      "That removes validation instead of fixing the cause, so errors show up later."
    ],
    "correct": 1,
    "answer": "A multi-mode tool with fields that are only required in some modes confuses tool calling, because one schema can't cleanly express four different contracts. Splitting manage_order into focused tools gives each operation a tight schema with explicit required fields. Relaxing validation or using an untyped string pushes errors to runtime, and a dry-run flag adds calls without fixing the design.",
    "doc": {
      "label": "Define tools: Best practices for tool definitions",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#best-practices-for-tool-definitions",
      "note": "The docs now suggest grouping related actions in one tool with an action parameter. The exam guide expects purpose-specific tools."
    }
  },
  {
    "id": 471,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.2",
    "question": "When your order backend hits a brief database lock timeout during lookup_order, your MCP server returns a normal result, isError false, with the text \"No order available right now.\" Traces show the support agent then tells customers their order doesn't exist and closes the ticket. Several customers have reordered items they had already paid for. How should the MCP server report this failure?",
    "options": [
      "Return isError true with a structured payload: errorCategory \"transient\", isRetryable true, and a clear message.",
      "Return an empty JSON object with isError false, so the agent can work out the timeout from the missing order fields.",
      "Throw an unhandled exception in the server, so the connection drops and the harness ends the conversation cleanly.",
      "Return isError true with errorCategory \"validation\" and isRetryable false, so the agent asks the customer to re-enter the ID."
    ],
    "optionNotes": [
      "Correct. The agent can tell a temporary failure from a missing order and retry or escalate.",
      "An empty success still looks like \"no such order\" to the agent.",
      "Dropping the conversation leaves the customer with no help at all.",
      "The ID was fine. Calling it a validation error blames the customer for an outage."
    ],
    "correct": 0,
    "answer": "Returning a timeout as a normal result tricks the agent into treating an outage as a confirmed missing order. Setting isError to true with errorCategory \"transient\" and isRetryable true lets it separate temporary failures from records that don't exist, and then retry or escalate. An empty success hides the failure, a crash drops the customer, and a validation label points at the wrong cause.",
    "doc": {
      "label": "Agent SDK custom tools: Handle errors",
      "url": "https://code.claude.com/docs/en/agent-sdk/custom-tools#handle-errors"
    }
  },
  {
    "id": 472,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.3",
    "question": "Your support system uses a triage subagent to verify the customer's identity and gather order history, then hands off to a resolution agent that issues refunds or escalates. Both agents currently receive all 12 MCP tools. Traces show the triage subagent sometimes calling process_refund before eligibility has been checked, and last month two refunds went out that should have been denied. What is the cleanest fix?",
    "options": [
      "Set tool_choice to none on the triage subagent, so it replies in text and leaves every tool call to resolution.",
      "Keep all 12 tools on both agents, and add a prompt instruction telling triage never to call write tools.",
      "Scope tools by role, so triage only gets read-only tools like get_customer and lookup_order, and write tools stay with resolution.",
      "Force tool_choice to lookup_order on every triage turn, so triage can never pick process_refund."
    ],
    "optionNotes": [
      "Triage needs read tools to verify identity and gather orders.",
      "A prompt rule leaves process_refund available, so the mistakes continue.",
      "Correct. Triage can't call process_refund if it doesn't have it.",
      "Forcing one tool blocks the other read steps triage needs."
    ],
    "correct": 2,
    "answer": "Scoping tools by role is the cleanest way to prevent unwanted side effects. The triage subagent gets only read-only tools like get_customer and lookup_order, and state-changing tools like process_refund belong only to the resolution agent. Disabling all tools breaks triage, a prompt rule leaves the tool available, and forcing one tool blocks normal triage steps.",
    "doc": {
      "label": "Agent SDK subagents: Tool restrictions",
      "url": "https://code.claude.com/docs/en/agent-sdk/subagents#tool-restrictions"
    }
  },
  {
    "id": 473,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.4",
    "question": "Your support agent needs to create and update tickets in your company's cloud CRM, a widely used product, alongside your proprietary order tools, lookup_order and process_refund. Engineers also want to commit the MCP server configuration to git so everyone gets the same setup, but the CRM API keys must not be committed. Which integration setup follows best practice?",
    "options": [
      "Build a custom MCP server for the CRM from scratch, and hard-code a read-only sandbox API key in .mcp.json for testing.",
      "Keep CRM credentials in a committed .env.mcp file read by your own wrapper, and avoid third-party MCP servers for security.",
      "Call the CRM from the agent through curl commands described in its system prompt, so no MCP configuration is needed.",
      "Use an existing CRM MCP server, keep custom tools for the proprietary order workflows, and expand secrets with ${ENV_VAR} in .mcp.json."
    ],
    "optionNotes": [
      "That rebuilds a standard integration and commits a key.",
      "A committed credentials file is still a committed secret.",
      "That loses structured tools and puts credentials near the prompt.",
      "Correct. Standard servers for standard systems, custom ones where needed, and no secrets in git."
    ],
    "correct": 3,
    "answer": "Use a maintained community or official MCP server for a standard platform like a CRM, and keep custom MCP tools for proprietary workflows like lookup_order and process_refund. Referencing credentials with ${ENV_VAR} expansion in .mcp.json lets the team share server definitions in git without committing secrets. Rebuilding standard servers, committing credential files, or shelling out with curl all add risk or work.",
    "doc": {
      "label": "Claude Code MCP: Environment variable expansion in .mcp.json",
      "url": "https://code.claude.com/docs/en/mcp#environment-variable-expansion-in-mcp-json"
    }
  },
  {
    "id": 474,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 1,
    "task": "2.4",
    "question": "Production traces show your support agent averaging 6.4 tool calls per return request. It repeatedly calls search tools to look up the return-window rules for each product category, which rarely change, and it calls lookup_order again because the nested payload has fields nobody documented, such as rma_state. Customers wait longer as a result. Which TWO MCP design changes cut these redundant calls? (Select TWO.)",
    "options": [
      "Expose the return-policy catalog and category eligibility tables as MCP resources the agent can read directly.",
      "Raise the agent's turn limit from 10 to 25, so the extra search and order calls can finish without being cut off.",
      "Include the full return-policy handbook in every process_refund error message, so the agent learns the rules when a call fails.",
      "Merge get_customer, lookup_order and policy search into one tool that returns every related table in one payload.",
      "Document lookup_order's output fields and their meanings, so the agent gets what it needs from the first call."
    ],
    "optionNotes": [
      "Correct. Static reference data belongs in resources, not repeated searches.",
      "That tolerates the waste instead of removing it.",
      "The agent only sees the rules after a failure, and the handbook floods the context.",
      "One huge payload adds noise and hides what each piece is for.",
      "Correct. Clear output contracts stop repeat calls made just to understand the data."
    ],
    "correct": [
      0,
      4
    ],
    "answer": "Exposing stable return-policy tables as MCP resources gives the agent direct access to reference rules without repeated searches, and documenting lookup_order's output fields lets it read the right data the first time. A higher turn limit tolerates waste, policies in error messages arrive too late and too large, and one merged tool returns noise.",
    "doc": {
      "label": "Claude Code MCP: Use MCP resources",
      "url": "https://code.claude.com/docs/en/mcp#use-mcp-resources"
    }
  },
  {
    "id": 475,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 1,
    "task": "3.3",
    "question": "Your support-agent monorepo holds web chat components, billing microservices, and MCP tool handlers under agents/support/tools/**. When engineers use Claude Code to add new MCP tools, Claude often leaves out your custom error wrapper that sets isError and errorCategory. Putting those rules in the root CLAUDE.md, though, clutters the frontend sessions that make up most of the team's work. How should you configure Claude Code?",
    "options": [
      "Add a rule file in .claude/rules/ with paths: [\"agents/support/tools/**\"] that holds the error-wrapper conventions.",
      "Add the error-wrapper spec to ~/.claude/CLAUDE.md, so it applies in every repository on each developer's machine.",
      "Paste the error-wrapper guidelines into the first prompt whenever an engineer starts a session touching tool handlers.",
      "Rename every file under agents/support/tools/ to include _mcp_wrapper, so Claude infers the rule from the path."
    ],
    "optionNotes": [
      "Correct. The rule loads only when Claude works on tool handler files.",
      "That isn't shared, and it loads in every project, not just this one.",
      "Manual reminders are inconsistent across engineers.",
      "A file name hint doesn't give Claude the actual conventions."
    ],
    "correct": 0,
    "answer": "Path-scoped rule files in .claude/rules/ with a glob such as agents/support/tools/** load the error-wrapper conventions only when Claude Code edits matching files, without cluttering frontend sessions. User-level CLAUDE.md isn't shared and is too broad, manual pasting is inconsistent, and file names can't carry the conventions.",
    "doc": {
      "label": "Claude Code best practices: Scope rules to one part of the codebase",
      "url": "https://code.claude.com/docs/en/best-practices#scope-rules-to-one-part-of-the-codebase"
    }
  },
  {
    "id": 476,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 1,
    "task": "3.5",
    "question": "Your support agent's return-eligibility module gets three edge cases wrong, all found in production tickets: partial returns from a bundle, return windows extended over the holidays, and international parcels held in customs. You want Claude Code to fix the logic while guaranteeing no regressions on standard 30-day returns, which make up 90% of cases. Which workflow is most effective?",
    "options": [
      "Ask Claude Code to rewrite the eligibility module from scratch in one pass, and review the diff by eye before merging.",
      "Have Claude Code add debug logging in production first, and watch live tickets for a week before changing the code.",
      "Write failing unit tests for the three edge cases first, then iterate until the whole test suite passes.",
      "Run Claude Code in plan mode to write a prose spec, then turn off the existing unit tests while applying the patch."
    ],
    "optionNotes": [
      "A visual review misses boundary bugs in policy logic.",
      "You already know the failing cases. Waiting adds a week of wrong answers.",
      "Correct. Clear targets, plus the existing tests protect standard returns.",
      "Turning off tests removes the protection against regressions."
    ],
    "correct": 2,
    "answer": "Test-driven iteration suits tricky policy logic with known edge cases: encoding the three cases as failing unit tests gives Claude Code clear targets, and the existing suite protects standard 30-day returns as it iterates. A one-shot rewrite reviewed by eye misses boundary bugs, waiting a week delays a known fix, and disabling tests removes the safety net.",
    "doc": {
      "label": "Claude Code best practices: Give Claude a check to run",
      "url": "https://code.claude.com/docs/en/best-practices#give-claude-a-check-to-run"
    }
  },
  {
    "id": 477,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 1,
    "task": "4.1",
    "question": "Your support agent's system prompt tells it to \"be empathetic, use good judgment, and be careful with risky refunds.\" Weekly logs show first-contact resolution swinging between 58% and 79%. The agent sends routine $35 damaged-item claims to humans while approving questionable $480 disputes on its own. Leadership wants consistent decisions. What prompt change best stabilizes them?",
    "options": [
      "Add stronger wording that stresses \"extreme caution\" on high-value disputes and \"high efficiency\" on low-value tickets.",
      "Replace the vague judgment phrases with clear criteria: dollar thresholds, required proof, and exact conditions for escalation.",
      "Set the temperature to zero and keep the prompt as it is, so identical tickets always get identical decisions.",
      "Move the empathy and caution instructions out of the system prompt into a reminder after every tool result."
    ],
    "optionNotes": [
      "Stronger adjectives still leave the decision boundary undefined.",
      "Correct. Observable criteria make the same case get the same decision.",
      "Consistent sampling of an unclear rule still gives unclear decisions.",
      "Moving vague text doesn't make it specific."
    ],
    "correct": 1,
    "answer": "Subjective instructions like \"use good judgment\" and \"be careful\" leave the decision boundary undefined, so escalation and refund decisions vary. Replacing them with clear, observable criteria, such as dollar thresholds, required evidence and specific escalation triggers, stabilizes behavior. Stronger adjectives, zero temperature, or moving the same text around don't define the boundary.",
    "doc": {
      "label": "Prompting best practices: Be clear and direct",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#be-clear-and-direct"
    }
  },
  {
    "id": 479,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 1,
    "task": "4.4",
    "question": "Your post-call pipeline extracts a refund audit record from each support transcript. Logs show two kinds of failures. In the first, refund_amount is written as \"$42.50\" instead of a number. In the second, receipt_number is missing because the customer never mentioned a receipt during the call. How should your validation-retry loop handle the two cases?",
    "options": [
      "Retry format errors with the exact error, and skip retries for missing information, recording null or a flag.",
      "Retry both kinds up to five times with the same error, so Claude rereads the transcript until every field is filled.",
      "Turn off retries for both cases, and send every failed extraction to a human analyst for manual data entry.",
      "Convert any non-numeric amount to zero, and make up a placeholder receipt number when the transcript has none."
    ],
    "optionNotes": [
      "Correct. Format can be fixed from the transcript. A missing receipt can't.",
      "Rereading can't find a receipt number nobody said, so it invites an invented one.",
      "That gives up the easy automatic fix for the amount format.",
      "Both produce false data in the audit record."
    ],
    "correct": 0,
    "answer": "Retry loops with explicit error feedback work well for format mistakes, such as \"$42.50\" instead of a number, because the model can fix the output from the same transcript. When information like receipt_number isn't in the source, retrying can't recover it and encourages invented values, so record null or flag the record.",
    "doc": {
      "label": "Handle tool calls: Handling errors with is\\_error",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-errors-with-is-error"
    }
  },
  {
    "id": 480,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 1,
    "task": "4.6",
    "question": "To catch policy mistakes before closing high-value support tickets, your team added a final turn asking the support agent to \"review your own resolution for policy compliance.\" QA sampling shows the agent approves 96% of its own mistakes, including missed checks on the return window and assumptions about accounts it never verified. What change best improves error detection?",
    "options": [
      "Expand the self-review prompt in the same session with a ten-item checklist, so the agent checks each rule before replying.",
      "Ask the same session to reread its final message twice, and give a confidence score above 0.9 before closing.",
      "Send the finished transcript and policy checklist to a separate Claude instance with fresh context to audit it.",
      "Raise the temperature on the final self-review turn, so the agent considers other readings of its own reasoning."
    ],
    "optionNotes": [
      "The same session still anchors on its own reasoning.",
      "Self-rated confidence won't expose its own mistakes.",
      "Correct. A fresh reviewer doesn't share the agent's reasoning.",
      "More randomness doesn't remove the bias."
    ],
    "correct": 2,
    "answer": "Asking the same conversation to audit its own work fails because the model anchors on its earlier reasoning and explains its mistakes away. Passing the finished transcript and policy checklist to an independent Claude instance with fresh context removes that bias and catches missed checks far more reliably. Longer checklists, confidence scores and temperature don't.",
    "doc": {
      "label": "Claude Code best practices: What you can stop doing",
      "url": "https://code.claude.com/docs/en/best-practices#what-you-can-stop-doing"
    }
  },
  {
    "id": 481,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.2",
    "question": "Audit traces show your support agent's escalation is backward. It escalates international returns split across shipments, whose exact refund rules are documented in policy, because they take four tool calls. Meanwhile, it gave a customer a $120 credit, without any authority, for a carrier's surprise tariff surcharge that no policy mentions. How should you correct its escalation behavior?",
    "options": [
      "Cap sessions at two tool calls, so multi-step international returns escalate along with undocumented tariff disputes.",
      "Resolve multi-step cases that policy covers, and escalate immediately when a request falls into a policy gap.",
      "Let the agent give goodwill credits up to $150 on undocumented requests, to keep first-contact resolution above 80%.",
      "Escalate every international order automatically, because cross-border shipping rules carry more financial risk."
    ],
    "optionNotes": [
      "That escalates easy covered cases and doesn't stop improvised credits.",
      "Correct. Complexity isn't a gap, and a gap isn't the agent's call.",
      "That makes policy up on the spot and spends money without authority.",
      "Those returns are documented, so the agent can handle them."
    ],
    "correct": 1,
    "answer": "Escalation rules should separate procedural complexity from real policy gaps. Multi-step international returns are covered by policy and should be resolved by the agent, while an undocumented tariff surcharge is a real gap that should escalate instead of getting an improvised credit. Tool-call caps, credit allowances and blanket rules get this backward.",
    "doc": {
      "label": "Customer support guide: Build a strong prompt",
      "url": "https://platform.claude.com/docs/en/about-claude/use-case-guides/customer-support-chat#build-a-strong-prompt"
    }
  },
  {
    "id": 482,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.2",
    "question": "QA logs show two repeated failures in your support agent. First, when lookup_order returns three jacket orders matching \"the jacket I bought last month\", the agent quietly refunds the newest one. Second, when a customer writes \"Transfer me to a human now\", the agent insists on two more turns of troubleshooting first. Which TWO rules fix both failures? (Select TWO.)",
    "options": [
      "When several orders match a vague description, list what tells them apart, such as dates, colors and amounts, and ask before acting.",
      "Refund the highest-value matching order by default when a description matches more than one recent purchase.",
      "Honor an explicit request for a human right away by calling escalate_to_human, without extra troubleshooting turns.",
      "Run a sentiment check on requests for a human, and escalate only when frustration is above a set threshold.",
      "Close unclear sessions right away, and email the customer instructions to open a new chat with an exact order number."
    ],
    "optionNotes": [
      "Correct. The customer confirms which order it is.",
      "That's still a guess about which jacket it was.",
      "Correct. An explicit request is a reason to hand off now.",
      "An explicit request shouldn't depend on how upset the customer sounds.",
      "That pushes the customer away instead of asking one question."
    ],
    "correct": [
      0,
      2
    ],
    "answer": "When lookup_order returns several plausible matches, the agent should show what distinguishes them, such as dates, variants and amounts, and ask the customer to confirm instead of guessing. An explicit request for a human should trigger escalate_to_human immediately. Guessing by value, gating on sentiment or closing the session all fail the customer.",
    "doc": {
      "label": "Agent SDK user input: Handle clarifying questions",
      "url": "https://code.claude.com/docs/en/agent-sdk/user-input#handle-clarifying-questions"
    }
  },
  {
    "id": 483,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.3",
    "question": "Your support coordinator hands a billing dispute to a billing_specialist subagent. The subagent checks the invoice history and confirms a duplicate $89 charge, but the call to reverse it at the payment gateway times out. The subagent returns only \"Billing check failed\", so the coordinator tells the customer no issue was found. The customer posts about it publicly. How should the subagent report this failure?",
    "options": [
      "Hide the timeout, and return only the confirmed duplicate charge, so the coordinator assumes the refund went through.",
      "Retry the reversal in an endless loop inside the subagent until the gateway responds, before replying to the coordinator.",
      "Send the raw stack trace straight to the customer chat, and return an empty status object to the coordinator.",
      "Return a structured report with the $89 duplicate, the failed step, the error type and a next step."
    ],
    "optionNotes": [
      "The customer would be told about a refund that never happened.",
      "The customer could wait indefinitely for any answer.",
      "That confuses the customer and leaves the coordinator with nothing.",
      "Correct. The coordinator can tell the customer the truth and act on it."
    ],
    "correct": 3,
    "answer": "Subagents should report structured error details along with partial verified results, instead of collapsing failures into a generic string. Reporting the confirmed $89 duplicate, the timed-out reversal, its type and whether to retry or escalate lets the coordinator act correctly without losing the investigation. Hiding the error, endless retries or raw traces all fail the customer.",
    "doc": {
      "label": "Handle tool calls: Handling errors with is\\_error",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-errors-with-is-error"
    }
  },
  {
    "id": 484,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.5",
    "question": "Your support agent reports an 86% first-contact resolution rate. Your QA team audits only escalated tickets and resolutions the agent marked as low confidence. A quarterly customer survey shows a jump in silent errors, such as wrong refund amounts and missed replacements, on tickets the agent closed by itself with high confidence. What QA sampling approach closes this blind spot?",
    "options": [
      "Audit only tickets where the customer replied negatively after closure, so QA spends time only on confirmed complaints.",
      "Lower the agent's escalation threshold in every category, so people review half of all incoming tickets.",
      "Run stratified random sampling across all categories, including high-confidence closures, to measure real accuracy.",
      "Ask the agent to mark uncertain closures at the end of each chat, and limit QA audits to the marked sessions."
    ],
    "optionNotes": [
      "Many customers with errors never reply.",
      "That overloads people without measuring accuracy.",
      "Correct. The tickets nobody audits get audited.",
      "The silent errors are the ones the agent was sure about."
    ],
    "correct": 2,
    "answer": "Reviewing only escalations and low-confidence sessions leaves confident errors invisible. Stratified random sampling across all categories, including high-confidence closures, measures real accuracy and surfaces silent refund and replacement errors. Complaint-only audits miss silent customers, and self-marking misses confident mistakes.",
    "doc": {
      "label": "Ticket routing guide: Establish success criteria",
      "url": "https://platform.claude.com/docs/en/about-claude/use-case-guides/ticket-routing#establish-success-criteria"
    }
  },
  {
    "id": 485,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 1,
    "task": "5.5",
    "question": "Your QA team can manually review 15% of tickets your support agent resolves on its own. Today you route tickets to review with one global confidence cutoff of 0.85. That fills the queue with routine shipping-status replies, which are 99% accurate, while missing billing disputes about proration, which are only 78% accurate even at 0.90 confidence. Which TWO changes best calibrate review routing? (Select TWO.)",
    "options": [
      "Raise the single global cutoff to 0.95 for every category, so fewer billing errors skip review.",
      "Measure accuracy separately for each issue category, and set a review threshold per category.",
      "Drop confidence scores entirely, and send only tickets longer than ten conversation turns to the QA queue.",
      "Approve billing resolutions automatically when the customer doesn't reply within 24 hours, to free QA time.",
      "Rank tickets by calibrated confidence within each category, and send the lowest, riskiest slice to reviewers."
    ],
    "optionNotes": [
      "That floods the queue with shipping replies too.",
      "Correct. Each category gets a threshold that fits its real accuracy.",
      "Length doesn't track which tickets are wrong.",
      "Silence isn't proof the resolution was right.",
      "Correct. Review time goes to the tickets most likely to be wrong."
    ],
    "correct": [
      1,
      4
    ],
    "answer": "One global threshold fails when calibration differs by task: shipping replies are 99% accurate, while billing disputes fail 22% of the time even at 0.90 confidence. Measuring accuracy per category to set category thresholds, and ranking by calibrated confidence within each category, puts the 15% where errors are. A higher global cutoff, turn counts or silence-based approval don't.",
    "doc": {
      "label": "Ticket routing guide: Establish success criteria",
      "url": "https://platform.claude.com/docs/en/about-claude/use-case-guides/ticket-routing#establish-success-criteria"
    }
  },
  {
    "id": 486,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 2,
    "task": "1.2",
    "question": "Your team uses Claude Code to migrate an order-management feature across a React frontend and a Go backend at the same time. When one session handles both sides, edits to React hooks and Go handlers get mixed together, and the session loses track of which fields the API contract promises. Twice this week, the frontend called an endpoint field the backend had just renamed. How should you structure the work?",
    "options": [
      "Run one session that changes all the Go endpoints first, then add the frontend tasks to the same conversation afterwards.",
      "Start frontend and backend subagents as peers that coordinate through a shared, writable log, with no central coordinator.",
      "Have a coordinator define the shared API contract, then give isolated frontend and backend subagents scoped work that returns diffs.",
      "Let both subagents inherit the full parent transcript and edit the shared schema files at once, then fix merge conflicts afterwards."
    ],
    "optionNotes": [
      "One long thread still carries backend detail into frontend edits and keeps the same confusion.",
      "Peers without an owner drift apart on the shared contract, which is the bug you already have.",
      "Correct. The coordinator owns the contract, and each subagent works in its own clean context.",
      "Shared edits to the contract at the same time create conflicts by design."
    ],
    "correct": 2,
    "answer": "A coordinator sets the API contract both sides must respect, then hands isolated frontend and backend subagents scoped work and collects their diffs. Each subagent works in its own context, so React and Go details don't mix. One long sequential thread keeps the confusion, peers without a coordinator drift on the contract, and concurrent edits to shared schema files cause conflicts.",
    "doc": {
      "label": "Agent SDK subagents: Benefits of using subagents",
      "url": "https://code.claude.com/docs/en/agent-sdk/subagents#benefits-of-using-subagents"
    }
  },
  {
    "id": 487,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 2,
    "task": "1.5",
    "question": "Your team uses Claude Code to refactor database-backed services. Despite clear warnings in CLAUDE.md, Claude sometimes edits old Prisma migration SQL files, which must never change once applied, and it often leaves TypeScript files unformatted. Last week an edited migration broke a staging deploy. The team wants both rules to hold every time, not just most of the time. Which setup guarantees this?",
    "options": [
      "A PreToolUse hook that blocks edits to migration SQL files, plus a PostToolUse hook that formats changed TypeScript files.",
      "Move the migration warning to the top of the root CLAUDE.md, and add a /format command for developers to run after edits.",
      "Create a path-specific rule in .claude/rules/ for migrations/**/*.sql that tells Claude not to change old migration scripts.",
      "Rewrite the edit instructions with stricter warnings telling Claude to double-check file paths before it saves any change."
    ],
    "optionNotes": [
      "Correct. Hooks run in code, so the block and the formatting happen every time.",
      "CLAUDE.md is still guidance, and a manual command depends on people remembering it.",
      "Path rules load guidance at the right time, but guidance can still be ignored.",
      "Stronger wording is still a request to the model, not a guarantee."
    ],
    "correct": 0,
    "answer": "Hooks give deterministic enforcement outside the model. A PreToolUse hook can check the target path and reject Edit or Write calls on migration files, and a PostToolUse hook can format any TypeScript file that was changed. Moving text in CLAUDE.md, adding path-specific rules, or using stronger wording all remain guidance the model can miss.",
    "doc": {
      "label": "Claude Code best practices: Enforce the rules that can't have exceptions",
      "url": "https://code.claude.com/docs/en/best-practices#enforce-the-rules-that-cant-have-exceptions"
    }
  },
  {
    "id": 488,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 2,
    "task": "1.6",
    "question": "Your team uses Claude Code to add multi-currency invoicing across four modules: the database schema, the ledger service, the REST API and the UI. Each layer depends on the one below it. Asking Claude to build all four in one pass has produced broken imports and regressions nobody can trace, three times in a row, and each attempt took a full afternoon to untangle. Which way of breaking down the task best improves reliability?",
    "options": [
      "Give one complete prompt that lists every file to create in all four modules, so Claude keeps the whole picture in a single pass.",
      "Build all four modules at once in parallel subagents, and hold off on compiling or integration checks until every file exists.",
      "Build the UI first to settle the visual requirements, then have Claude fill in the API, ledger and schema in one follow-up.",
      "Work in sequence, schema, ledger, API, then UI, and require passing unit and type checks before moving to the next layer."
    ],
    "optionNotes": [
      "That's the single pass that keeps failing, with a longer prompt.",
      "The layers depend on each other, so errors in the schema spread before anyone checks.",
      "That builds on layers that don't exist yet, then backfills them in one risky pass.",
      "Correct. Each layer is verified before the next one builds on it."
    ],
    "correct": 3,
    "answer": "Breaking a cross-module feature into ordered, verified milestones means each layer compiles and passes its tests before the next layer depends on it, so a mistake is caught in the layer that made it. A single pass, unverified parallel scaffolding across coupled modules, and building the UI first all let early contract errors spread through everything that follows.",
    "doc": {
      "label": "Claude Code best practices: Give Claude a check to run",
      "url": "https://code.claude.com/docs/en/best-practices#give-claude-a-check-to-run"
    }
  },
  {
    "id": 489,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 2,
    "task": "1.7",
    "question": "Your team uses Claude Code on a long billing refactor. Over the weekend, teammates rebased it onto main, touching 28 billing files. Separately, on a hotfix branch, only one helper file changed since Friday's session. On Monday you need to continue both, and you want each to start from context that's accurate without throwing away work that still holds. Which TWO practices should you follow? (Select TWO.)",
    "options": [
      "Run claude --resume on the billing refactor session and let Claude find the 28 changed files when later build commands fail.",
      "Start a fresh session for the billing refactor, seeded with a short summary of the verified design decisions.",
      "Run /compact in the billing refactor session before reading new code, so the compressed history reconciles the rebase.",
      "Throw away Friday's hotfix session and explore the whole repository again whenever any single file has changed.",
      "Use claude --resume on the hotfix branch, and name the one changed helper file so Claude re-reads it before editing."
    ],
    "optionNotes": [
      "Claude would reason from stale snapshots until something breaks.",
      "Correct. Heavy change means keeping conclusions and dropping stale file snapshots.",
      "/compact condenses history. It can't know what the rebase changed.",
      "One changed file doesn't justify redoing everything.",
      "Correct. Light change means resume and point at what moved."
    ],
    "correct": [
      1,
      4
    ],
    "answer": "How you continue depends on how much earlier context is still valid. After 28 rebased files, start fresh with a summary of verified decisions so stale snapshots don't mislead Claude. On the hotfix branch, resume and name the one changed file. Resuming blindly after heavy change, expecting /compact to reconcile a rebase, or redoing everything for one file are all poor choices.",
    "doc": {
      "label": "Manage sessions: What a resumed session restores",
      "url": "https://code.claude.com/docs/en/sessions#what-a-resumed-session-restores"
    }
  },
  {
    "id": 490,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 2,
    "task": "2.1",
    "question": "Your team added two custom MCP tools to Claude Code: scaffold_endpoint, which generates TypeScript route handlers and their tests, and generate_api_spec, which writes OpenAPI documentation in markdown. Both descriptions say \"Generates API artifacts from a service definition.\" Claude often calls the wrong one, so developers end up with docs when they wanted code, or the other way round. What is the main fix?",
    "options": [
      "Merge both into one MCP tool with an optional mode string, so Claude never has to choose between two tool names.",
      "Rewrite each description to state exactly what it produces, when to use it, and when to use the other tool instead.",
      "Add a custom slash command for each tool, and turn off automatic tool selection in the services directory.",
      "Keep the identical descriptions, and add a PostToolUse hook that reverts the generated files when the wrong tool ran."
    ],
    "optionNotes": [
      "That hides the ambiguity in a parameter instead of removing it.",
      "Correct. Clear outputs and boundaries let Claude choose correctly.",
      "That gives up agentic selection to work around descriptions that could be fixed.",
      "That cleans up after the mistake instead of preventing it."
    ],
    "correct": 1,
    "answer": "Tool selection relies mainly on tool descriptions. Rewriting scaffold_endpoint and generate_api_spec to state their exact outputs, intended use and boundaries removes the ambiguity. Merging them hides the choice in a parameter, slash commands give up automatic selection, and reverting files after the fact wastes the run.",
    "doc": {
      "label": "Troubleshooting tool use: Claude calls the wrong tool",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/troubleshooting-tool-use#claude-calls-the-wrong-tool"
    }
  },
  {
    "id": 491,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 2,
    "task": "2.1",
    "question": "Your team wrote clear, distinct descriptions for a custom MCP tool, run_targeted_codegen, and for Claude Code's built-in Edit tool. Yet Claude keeps using Edit to hand-write repetitive GraphQL resolvers instead of calling run_targeted_codegen, and the hand-written resolvers drift from the generator's conventions. While auditing the project setup, you find this line in CLAUDE.md: \"Always prefer direct built-in file editing tools for all source code changes.\" What should you change?",
    "options": [
      "Add more required metadata fields to run_targeted_codegen's input schema, so the model notices the tool more often.",
      "Register run_targeted_codegen a second time under another name in .mcp.json, so it appears twice in the tool list.",
      "Revise the CLAUDE.md line so it says GraphQL resolvers should be generated with run_targeted_codegen, not written by hand.",
      "Remove Edit from the project's allowed tools, so Claude has to route every source change through MCP."
    ],
    "optionNotes": [
      "A bigger schema doesn't remove the instruction that steers Claude away.",
      "Duplicates add confusion and leave the conflicting rule in place.",
      "Correct. The always-loaded instruction is overriding the good descriptions.",
      "That breaks every normal edit to fix one kind of file."
    ],
    "correct": 2,
    "answer": "CLAUDE.md loads into every session, so a blanket instruction there can override otherwise clear tool descriptions. Changing that line to make an exception for GraphQL resolvers removes the conflict. A bigger schema or a duplicate registration leaves the instruction in place, and removing Edit breaks all other editing.",
    "doc": {
      "label": "Memory and CLAUDE.md: Write effective instructions",
      "url": "https://code.claude.com/docs/en/memory#write-effective-instructions"
    }
  },
  {
    "id": 492,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 2,
    "task": "2.2",
    "question": "Your team built a custom MCP schema-validator tool that Claude Code calls after it generates GraphQL definitions. Right now, when the validator finds a syntax mistake or the schema registry is briefly down, it returns the plain text \"Check failed\" with isError false. As a result, Claude sometimes retries broken syntax over and over, and sometimes gives up on outages that would have cleared in seconds. How should you redesign the tool's error responses?",
    "options": [
      "Return isError true with fields such as errorCategory, isRetryable and specific diagnostics, so Claude can tell fixable syntax from outages.",
      "Return raw stack traces as a markdown string with isError false, so Claude can read the message freely without error handling.",
      "Have the server swallow registry outages and return an empty list of validation errors, so Claude carries on generating.",
      "Stop the MCP server process on any validation failure, so Claude Code restarts it and retries the same request."
    ],
    "optionNotes": [
      "Correct. Claude fixes syntax errors and retries transient outages.",
      "That hides the failure and buries the useful detail in noise.",
      "That reports broken schemas as valid during outages.",
      "A restart repeats the same broken syntax and adds downtime."
    ],
    "correct": 0,
    "answer": "Returning isError true with structured metadata, errorCategory, isRetryable and specific diagnostics, lets Claude Code fix syntax errors before re-running and retry transient registry outages. Plain text with isError false hides the failure, swallowing outages produces false passes, and crashing the server just repeats the problem.",
    "doc": {
      "label": "Agent SDK custom tools: Handle errors",
      "url": "https://code.claude.com/docs/en/agent-sdk/custom-tools#handle-errors"
    }
  },
  {
    "id": 493,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 2,
    "task": "2.4",
    "question": "You are prototyping a local SQLite scratchpad MCP server for your own Claude Code debugging workflow. You want to test it without breaking teammates' setups or committing your local binary path. At the same time, the team's shared Storybook MCP server must stay available to every contributor who clones the repository. How should you configure the two servers?",
    "options": [
      "Add both servers to the repository's .mcp.json, and tell teammates in CLAUDE.md to disable the experimental one locally.",
      "Put both servers in ~/.claude.json, and ask every new developer to copy your configuration file during onboarding.",
      "Put the experimental server in a committed .claude/settings.json, and move the Storybook server into a project skill.",
      "Keep the Storybook server in the project's committed .mcp.json, and register your experimental server in ~/.claude.json."
    ],
    "optionNotes": [
      "Everyone gets your unstable server and your local path.",
      "The shared server then depends on manual copying.",
      "That commits your experiment and misuses skills for server setup.",
      "Correct. Shared tooling in project scope, personal experiments in user scope."
    ],
    "correct": 3,
    "answer": "Claude Code separates shared and personal MCP configuration. Committing the Storybook server in the project's .mcp.json gives every contributor the same tooling, while registering your experimental SQLite server in ~/.claude.json keeps your local paths private and away from teammates. Committing personal servers breaks others, and personal-only config makes shared servers depend on manual copying.",
    "doc": {
      "label": "Claude Code MCP: MCP installation scopes",
      "url": "https://code.claude.com/docs/en/mcp#mcp-installation-scopes"
    }
  },
  {
    "id": 494,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 2,
    "task": "2.4",
    "question": "Your team uses Claude Code to generate typed SDK methods for 40 internal microservices. At the start of every session, Claude makes dozens of repetitive MCP calls, list_services, get_service_routes and describe_payload, just to see what each endpoint looks like. The specs change only when a service ships a new version. This slows every session and fills the logs. How should you redesign the MCP server?",
    "options": [
      "Combine all the discovery tools into one dump_all_microservices tool that runs on every turn before code generation.",
      "Expose the OpenAPI specs and schema catalogs as read-only MCP resources, so Claude can consult them without discovery calls.",
      "Paste all 40 OpenAPI specs into the root CLAUDE.md, so every session loads the whole catalog when it starts.",
      "Replace the MCP server with a script, run by a PreToolUse hook, that prints every service schema to standard output."
    ],
    "optionNotes": [
      "That floods the context with all 40 services on every turn.",
      "Correct. Resources give direct access to reference data without exploratory calls.",
      "That loads every spec into every session, needed or not.",
      "That dumps everything into the context on every tool call."
    ],
    "correct": 1,
    "answer": "MCP resources expose read-only reference data like OpenAPI specs and schema catalogs directly, so Claude Code can look at exactly the specs it needs without spending turns on discovery calls. A dump tool, CLAUDE.md, or a hook that prints everything all flood the context with services the task doesn't need.",
    "doc": {
      "label": "Claude Code MCP: Use MCP resources",
      "url": "https://code.claude.com/docs/en/mcp#use-mcp-resources"
    }
  },
  {
    "id": 496,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "Your team's monorepo root CLAUDE.md has grown to 1,400 lines mixing universal pnpm build commands with iOS SwiftUI guidelines, Go gRPC conventions and Terraform notes. Developers report that Claude misses core build rules, for example running npm instead of pnpm, among all the unrelated detail. Every developer needs the build commands, but each package's rules matter only inside that package. How should you reorganize?",
    "options": [
      "Delete the root CLAUDE.md, and move every universal build command into each developer's ~/.claude/CLAUDE.md.",
      "Keep all 1,400 lines, and repeat the universal build commands at the bottom of the file for extra visibility.",
      "Keep short repo-wide build commands in the root, move package rules to subdirectory CLAUDE.md files, and @import shared guides.",
      "Turn the universal pnpm build commands into a skill, so they load only when a developer mentions builds."
    ],
    "optionNotes": [
      "That stops sharing the build commands through version control.",
      "Duplicating text adds to the clutter that hides the rules.",
      "Correct. Universal rules stay visible, and package rules load where they apply.",
      "Build commands are needed every session. They shouldn't be on-demand."
    ],
    "correct": 2,
    "answer": "A layered setup keeps the root CLAUDE.md short, with universal build and test commands, puts package-specific rules in subdirectory CLAUDE.md files, and uses @import for shared guides. Moving commands to personal files stops sharing, duplicating text adds noise, and making always-needed commands a skill hides them.",
    "doc": {
      "label": "Large codebases: Layer CLAUDE.md files by directory",
      "url": "https://code.claude.com/docs/en/large-codebases#layer-claude-md-files-by-directory"
    }
  },
  {
    "id": 497,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.3",
    "question": "Your team split its coding standards into .claude/rules/api.md, .claude/rules/react.md and .claude/rules/sql.md, expecting each file to load only for its own kind of work. However, running /memory during a pure SQL migration session shows that the React and API conventions load every time too. The files contain only markdown text with headings, and no frontmatter. What change fixes this?",
    "options": [
      "Rename the files with a .glob.md extension, so Claude Code works out which folders match from each file name.",
      "Add a paths glob list in each file's YAML frontmatter, such as src/api/**/*.ts, so unrelated rules stay unloaded.",
      "Move the three rule files from .claude/rules/ into .claude/commands/, so they stay dormant until triggered by file name.",
      "Start each file's first heading with the target folder path, so Claude Code skips unrelated sections at startup."
    ],
    "optionNotes": [
      "There's no .glob.md convention. File names don't scope rules.",
      "Correct. Rules without paths load every session.",
      "Commands are run by name, not triggered by the files being edited.",
      "Headings aren't read as path scopes."
    ],
    "correct": 1,
    "answer": "Files in .claude/rules/ without a paths glob in their YAML frontmatter load in every session. Adding frontmatter with paths, for example paths: [\"src/api/**/*.ts\"], scopes each file so it loads only when Claude works on matching files. Custom extensions and headings aren't treated as scopes, and commands aren't triggered by files.",
    "doc": {
      "label": "Memory and CLAUDE.md: Set up rules",
      "url": "https://code.claude.com/docs/en/memory#set-up-rules"
    }
  },
  {
    "id": 498,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.4",
    "question": "Your team uses Claude Code to migrate a 30-file checkout flow from Redux to either Zustand or React Context. The choice affects shared middleware, persistence hooks and the integration tests, and two senior engineers disagree about which is better. A junior engineer asks why the team insists on starting in plan mode instead of just starting to edit. What is the reason?",
    "options": [
      "Plan mode lets Claude inspect the 30 files safely, compare the trade-offs, and agree on a plan before editing.",
      "Plan mode automatically creates a separate git branch and runs the full CI suite after every file edit.",
      "Plan mode allows more tool calls at once, so Claude can rewrite all 30 checkout files together in one turn.",
      "Plan mode saves the decision as a permanent .claude/rules/ file that enforces the choice in future sessions."
    ],
    "optionNotes": [
      "Correct. It's for exploring and deciding before any files change.",
      "Plan mode doesn't create branches or run CI.",
      "Plan mode isn't about running edits in parallel.",
      "Plan mode doesn't write rule files."
    ],
    "correct": 0,
    "answer": "Plan mode suits large, multi-file changes with competing architectural options: Claude can read the 30 files without changing them, compare Zustand with React Context, and get the team's agreement on a concrete plan before editing. It doesn't create branches, run CI, speed up edits, or write rule files.",
    "doc": {
      "label": "Manage costs: Work efficiently on complex tasks",
      "url": "https://code.claude.com/docs/en/costs#work-efficiently-on-complex-tasks"
    }
  },
  {
    "id": 499,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.4",
    "question": "A production alert traces a currency-rounding bug to a wrong Math.floor call on line 84 of src/utils/money.ts, and a failing unit test already reproduces it. A teammate suggests a full plan-mode exploration of every caller of money.ts before touching the file. The fix needs to ship today. What is the more effective Claude Code workflow?",
    "options": [
      "Use plan mode to inspect every caller of money.ts in the monorepo, and draft a migration document before changing line 84.",
      "Fork two Claude Code sessions to compare competing rounding designs before editing the helper.",
      "Create a temporary custom slash command for the fix, so the one-line change follows a repeatable workflow.",
      "Use direct execution to open money.ts, fix line 84, and check it right away against the failing test."
    ],
    "optionNotes": [
      "That's heavy exploration for a fix whose location is already known.",
      "There's no design choice to compare. The bug is one call.",
      "A one-off fix doesn't need a reusable command.",
      "Correct. The bug and its test are known, so fix and verify directly."
    ],
    "correct": 3,
    "answer": "Direct execution fits small, clear fixes where the faulty line and a reproducing test are already known: Claude opens money.ts, makes the targeted change, and confirms the test passes. Full plan mode, forked design sessions and a custom command all add overhead to a well-defined one-line fix.",
    "doc": {
      "label": "Manage costs: Work efficiently on complex tasks",
      "url": "https://code.claude.com/docs/en/costs#work-efficiently-on-complex-tasks"
    }
  },
  {
    "id": 500,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.5",
    "question": "Your team uses Claude Code to build a subscription proration calculator. After three rounds of feedback in prose, each fix for leap-year math brings back an old bug, either with zero-amount invoices or with mid-cycle plan upgrades. The team is frustrated because every round seems to undo the last. Which way of iterating best stops these regressions?",
    "options": [
      "Ask Claude to rewrite the whole proration module from scratch each time a bug appears, with a longer prose spec.",
      "Write tests for the leap-year, zero-amount and mid-cycle cases first, then feed back specific failures until all pass.",
      "Add a prose checklist in the function's doc comment, and ask Claude to check each item before it outputs code.",
      "Give each edge case its own Claude Code session, each editing the shared file without running earlier tests."
    ],
    "optionNotes": [
      "Each rewrite can bring back any old bug.",
      "Correct. Executable tests keep every earlier fix in place.",
      "A checklist Claude checks itself isn't an executable test.",
      "Uncoordinated edits to one file collide and bring back bugs."
    ],
    "correct": 1,
    "answer": "Test-driven iteration anchors Claude Code to an executable specification: failing tests for leap years, zero amounts and mid-cycle upgrades, with the exact failure output shared each round, make sure every fix keeps earlier behavior. Prose rewrites, self-checked lists and uncoordinated sessions have no executable regression check.",
    "doc": {
      "label": "Claude Code best practices: Give Claude a check to run",
      "url": "https://code.claude.com/docs/en/best-practices#give-claude-a-check-to-run"
    }
  },
  {
    "id": 501,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.5",
    "question": "While refactoring a legacy CSV parser in Claude Code, you've sent six rounds of prose corrections in the same conversation, but Claude keeps going back to an early, broken state-machine design that was discussed near the start. The conversation is now long and full of failed attempts and contradicting notes. Which TWO actions best break the stall? (Select TWO.)",
    "options": [
      "Add a seventh, longer prose paragraph that repeats every earlier constraint in stricter wording.",
      "Switch to plan mode in the same conversation, leaving all six failed attempts and corrections in context.",
      "Give two or three concrete input CSV rows with their exact expected parsed output objects.",
      "Keep the conversation and ask Claude for four alternative parser versions at once, then pick the cleanest.",
      "Use /clear to drop the cluttered history, then start fresh with only the confirmed requirements and examples."
    ],
    "optionNotes": [
      "More prose in the same thread keeps the same confusion.",
      "The old attempts would still pull Claude back.",
      "Correct. Examples remove the ambiguity in the prose.",
      "All four are generated from the same polluted context.",
      "Correct. A clean context stops the pull toward the old design."
    ],
    "correct": [
      2,
      4
    ],
    "answer": "When prose corrections stall, concrete input and output examples remove the ambiguity, and /clear drops the trial-and-error history so the next attempt isn't anchored to the early broken design. A longer paragraph, plan mode in the same thread, or four variants from the same context all keep the clutter that caused the stall.",
    "doc": {
      "label": "Claude Code best practices: Steer the session",
      "url": "https://code.claude.com/docs/en/best-practices#steer-the-session"
    }
  },
  {
    "id": 502,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 2,
    "task": "4.2",
    "question": "Your team uses a custom Claude Code command to migrate legacy Express callback code to the team's Result<T, AppError> pattern. Even with detailed prose rules, Claude handles database errors inconsistently: sometimes it throws raw exceptions, sometimes it returns plain strings. Code review keeps sending the migrated files back. What change to the command's prompt most reliably stabilizes the output?",
    "options": [
      "Include two to four short before-and-after examples showing how database, validation and API errors map to Result<T, AppError>.",
      "Replace the prose rules with one high-level instruction to follow idiomatic TypeScript error-handling practice.",
      "Attach thirty full production route files, so Claude can work out every case from the sheer volume of code.",
      "Lower the temperature to zero, and keep the existing prose rules as they are."
    ],
    "optionNotes": [
      "Correct. Examples show the exact mapping Claude should copy.",
      "That's vaguer than the rules that already fail.",
      "That floods the context, much of it with the old patterns.",
      "Consistent sampling of unclear rules stays unclear."
    ],
    "correct": 0,
    "answer": "Two to four targeted before-and-after examples show Claude exactly how database, validation and external API failures map into Result<T, AppError>, which stabilizes the output. A vague best-practice instruction is worse, thirty whole files flood the context, and zero temperature doesn't clarify the rules.",
    "doc": {
      "label": "Prompting best practices: Use examples effectively",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#use-examples-effectively",
      "note": "The docs suggest 3 to 5 examples; the exam guide says 2 to 4."
    }
  },
  {
    "id": 503,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 2,
    "task": "4.4",
    "question": "Your team uses Claude Code to generate typed TypeScript SDKs from OpenAPI specs. Now and then a generated client fails tsc --noEmit, the TypeScript compiler's check, because of a mismatched tag in a discriminated union or a missing optional field. Each failure blocks the release until someone fixes it by hand. What recovery pattern best drives the generated code to valid output?",
    "options": [
      "Re-run the identical generation prompt up to five times from a clean state, until one attempt happens to compile.",
      "Turn off strict compiler checks for the generated SDK folders, so small union mismatches don't block builds.",
      "Run tsc after generation, and feed the exact errors and code back in a limited retry loop.",
      "Ask Claude to grade its own TypeScript for type safety in plain words before it writes the files."
    ],
    "optionNotes": [
      "Without the compiler's errors, each attempt is a guess.",
      "That ships broken types to everyone who uses the SDK.",
      "Correct. The compiler's errors point to the exact mismatch.",
      "A self-review in prose misses subtle type errors that the compiler catches."
    ],
    "correct": 2,
    "answer": "A limited validation-retry loop that runs tsc, or schema validation, and feeds the exact compiler errors with the offending code back to Claude targets the precise mismatch. Re-running the same prompt has no corrective signal, turning off checks ships broken types, and a self-review in prose misses subtle errors.",
    "doc": {
      "label": "Claude Code best practices: Enforce the check with a Stop hook",
      "url": "https://code.claude.com/docs/en/best-practices#enforce-the-check-with-a-stop-hook"
    }
  },
  {
    "id": 504,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 2,
    "task": "4.6",
    "question": "Your team is designing a pre-merge check in Claude Code for newly generated Stripe webhook handlers and payment idempotency logic. Right now, developers run the security checklist at the end of the same session that wrote the handlers, and subtle replay-attack flaws still reach pull requests. The security lead asks you to restructure the review step. What should you do?",
    "options": [
      "Add the security checklist to the code-generation prompt, so Claude audits each payment handler while writing it.",
      "Run /compact at the end of the generation session, then run the security checklist in that compacted session.",
      "Ask the generating session to rate its confidence in each webhook handler before approving the diff.",
      "Run a separate Claude Code instance with only the git diff and the security criteria."
    ],
    "optionNotes": [
      "The author still reviews its own reasoning as it goes.",
      "The summary keeps the author's assumptions.",
      "Self-rated confidence won't reveal its own blind spots.",
      "Correct. The reviewer sees the code, not the reasons behind it."
    ],
    "correct": 3,
    "answer": "Running the security review in a separate Claude Code instance, given only the git diff and explicit security criteria, removes the author's reasoning that biases self-review. Auditing while generating, compacting the same session or asking the author for confidence scores all keep its earlier assumptions.",
    "doc": {
      "label": "Claude Code best practices: Know what subagents cost",
      "url": "https://code.claude.com/docs/en/best-practices#know-what-subagents-cost"
    }
  },
  {
    "id": 505,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 2,
    "task": "5.1",
    "question": "Three hours into a Claude Code session refactoring your team's event-driven order pipeline, Claude starts writing directly to the database inside handlers. That breaks the rule set in the first turn: all writes go through the idempotent outbox. Long test logs and file diffs have buried the early instructions, and a reviewer caught it only by chance. What best prevents this drift?",
    "options": [
      "Keep every raw test log and full diff in the conversation, so Claude can always look back at the first turn.",
      "Keep the outbox rule in project rules or a pinned summary, and trim noisy tool output.",
      "Raise the session's turn limit, and remind Claude every fifty turns to reread the start of the conversation.",
      "Put the outbox rule into a slash command that developers run once, only at the start of each refactor."
    ],
    "optionNotes": [
      "That's the noise that buried the rule in the first place.",
      "Correct. The rule stays visible, and the noise stops piling up.",
      "Reminders that rare would catch drift too late.",
      "A one-time reminder gets buried in the same way."
    ],
    "correct": 1,
    "answer": "Keeping key architectural rules across long refactors means putting them in a short, persistent place, such as a project rule or a pinned summary, while trimming long test logs and diffs that dilute attention. Keeping raw logs makes the loss worse, rare reminders catch drift too late, and a one-time command is buried just like the original instruction.",
    "doc": {
      "label": "How Claude Code works: When context fills up",
      "url": "https://code.claude.com/docs/en/how-claude-code-works#when-context-fills-up"
    }
  },
  {
    "id": 506,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 2,
    "task": "5.4",
    "question": "Your team uses Claude Code for a major ORM upgrade across 18 packages in a monorepo. After auditing 12 packages and running /compact to free context, Claude forgets which packages use custom raw-SQL adapters and keeps re-inspecting the same directories. The upgrade has slowed to a crawl. Which practice keeps the confirmed dependency findings reliably?",
    "options": [
      "Record confirmed adapters, breaking call sites and status in a markdown scratchpad file on disk, and check it after compaction.",
      "Don't use /compact during the upgrade, so the raw listings from all 18 packages stay in the live chat history.",
      "Ask Claude to summarize its ORM findings in chat after every third package, without writing any file.",
      "Store the temporary audit checklist for each package in the root CLAUDE.md file, so every session loads the notes."
    ],
    "optionNotes": [
      "Correct. Exact facts survive compaction because they live in a file.",
      "Context would fill and degrade even faster.",
      "Chat summaries fade and get compacted like everything else.",
      "CLAUDE.md is for lasting project rules, not temporary task notes for everyone."
    ],
    "correct": 0,
    "answer": "Writing confirmed findings, such as custom raw-SQL adapters, breaking call sites and status per package, into a scratchpad file on disk keeps exact facts safe through /compact and lets Claude reread them without rescanning. Skipping compaction degrades context, chat summaries fade, and temporary audit notes don't belong in the shared CLAUDE.md.",
    "doc": {
      "label": "Memory tool: Using with compaction",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool#using-with-compaction"
    }
  },
  {
    "id": 507,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 2,
    "task": "5.4",
    "question": "While using Claude Code to design a new webhook retry queue, your main session runs dozens of broad Grep and Read calls across legacy notification services. Within 20 minutes, raw log dumps and 800-line source files crowd out the design decisions you've made, and Claude starts proposing options you already rejected. Which TWO practices keep the main session effective? (Select TWO.)",
    "options": [
      "Paste the full contents of every legacy notification file into the main session up front, so Claude needs no more reads.",
      "Send broad read-only discovery to the Explore subagent, so long search output stays out of the main conversation.",
      "Have the Explore subagent edit the legacy notification services directly while it scans them, to save round trips.",
      "Require discovery subagents to return short structured summaries, such as file paths, entry points and constraints.",
      "Keep every design discussion in one uncompacted session with the raw search output, for full traceability."
    ],
    "optionNotes": [
      "That fills the context even faster.",
      "Correct. The noise stays in the subagent's own context.",
      "Explore is read-only, and edits should follow the design.",
      "Correct. Only what the design needs comes back.",
      "That's what's crowding out the design decisions."
    ],
    "correct": [
      1,
      3
    ],
    "answer": "Sending broad discovery to the read-only Explore subagent keeps long Grep and Read output out of the main session, and requiring short structured summaries of paths, entry points and constraints keeps the main session focused on design and coordinated edits. Preloading files or keeping raw output makes the crowding worse, and Explore doesn't edit.",
    "doc": {
      "label": "Subagents: Built-in subagents",
      "url": "https://code.claude.com/docs/en/sub-agents#built-in-subagents"
    }
  },
  {
    "id": 508,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 2,
    "task": "5.5",
    "question": "Your team uses Claude Code to generate both routine DTO boilerplate, simple data-transfer classes, and destructive PostgreSQL schema migrations that drop columns and backfill tables. Reviewing every generated line by hand has slowed delivery to a crawl. But merging everything automatically risks losing production data that can't be recovered. How should you set the level of human review?",
    "options": [
      "Require two senior engineers to approve every generated DTO and migration the same way, so standards never vary.",
      "Merge every Claude-generated pull request automatically when unit tests pass, relying on backups if a migration fails.",
      "Automate lint, type and unit-test checks for the low-risk DTOs, and require human approval for the destructive migrations.",
      "Let Claude Code approve migrations itself when it reports high confidence in its rollback script, and review DTOs instead."
    ],
    "optionNotes": [
      "Equal heavy review on everything is what slowed delivery.",
      "A dropped column can lose data that backups don't fully cover.",
      "Correct. Review depth matches risk and reversibility.",
      "That's backward, and self-reported confidence isn't a safety check."
    ],
    "correct": 2,
    "answer": "Good human review matches its depth to how much damage a change can do and whether it can be undone. Automated lint, type and unit checks handle low-risk DTO boilerplate quickly, while required human approval protects destructive migrations. Equal heavy review stalls delivery, auto-merging migrations risks data loss, and self-approval reverses the risk.",
    "doc": {
      "label": "Prompting best practices: Balancing autonomy and safety",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#balancing-autonomy-and-safety"
    }
  },
  {
    "id": 509,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.2",
    "question": "Your research coordinator finishes a first pass on grid-scale battery supply chains. The synthesis draft covers lithium mining and cathode chemistry in depth, with twenty cited sources, but the section on recycling regulations has two sentences and no citations. The report is due to the client tomorrow, and a full rerun takes three hours. How should the coordinator close this gap?",
    "options": [
      "Restart the full pipeline with a broader topic prompt, so that every subtopic, recycling included, is gathered again.",
      "Pass the draft to report generation and ask it to infer the likely recycling rules from the cathode chemistry trends.",
      "Check the draft against the topic's scope, and send targeted follow-up queries to subagents for recycling regulations only.",
      "Give the synthesis subagent a higher turn budget, so it can expand the recycling section from what was already collected."
    ],
    "optionNotes": [
      "That repeats three hours of good work to fix one section.",
      "That invents regulatory claims with no sources behind them.",
      "Correct. Iterative refinement aims new work at the one gap and keeps everything else.",
      "More turns can't create sources nobody gathered. The evidence just isn't there."
    ],
    "correct": 2,
    "answer": "The coordinator should compare the draft with the topic's scope, find the thin recycling section, and send targeted follow-up searches and analysis for just that area before synthesizing again. A full restart wastes finished work, asking report generation to infer regulations fabricates claims, and more synthesis turns can't make up for missing evidence.",
    "doc": {
      "label": "Prompting best practices: Chain complex prompts",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#chain-complex-prompts"
    }
  },
  {
    "id": 510,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.4",
    "question": "Your research pipeline passes outputs from web search to document analysis and then to synthesis. Production traces show synthesis sometimes losing source attribution. The cause: web search emits a link key, document analysis outputs source_ref instead, and it also drops the confidence flag that search provides. The bug appears in about one report in ten, always where the two key names meet. How should you make these handoffs reliable?",
    "options": [
      "Define one shared, typed handoff schema with source, claim and confidence fields, validated between stages.",
      "Tell the synthesis subagent in its system prompt to reconcile mismatched field names whenever upstream outputs differ.",
      "Send web-search output straight to report generation, so document analysis no longer renames any citation keys.",
      "Turn every subagent's output into markdown bullet lists, so downstream agents read natural prose instead of rigid fields."
    ],
    "optionNotes": [
      "Correct. A shared, validated schema means every stage passes the same fields in the same shape.",
      "That asks the model to guess at mappings every time, and the guesses will sometimes be wrong.",
      "That skips the analysis step the system needs and only hides one symptom.",
      "Prose removes the structure that keeps claims and sources paired."
    ],
    "correct": 0,
    "answer": "A shared, typed handoff schema, validated between stages, makes web search, document analysis and synthesis exchange the same source, claim and confidence fields every time. Asking the model to reconcile mismatched names stays brittle, skipping document analysis loses its work, and converting to markdown strips the structure that keeps attribution intact.",
    "doc": {
      "label": "Structured outputs: Why use structured outputs",
      "url": "https://platform.claude.com/docs/en/build-with-claude/structured-outputs#why-use-structured-outputs"
    }
  },
  {
    "id": 511,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 3,
    "task": "1.5",
    "question": "Your web-search subagent queries three search backends that return dates in mixed formats, such as \"Mar 4, 2025\", \"2025/03/04\" and Unix epochs, and URLs that carry tracking parameters. The synthesis subagent regularly cites the same article twice, because the copies look different. In one report, a single news story appeared as three separate sources. Where should you enforce one standard format before synthesis sees the results?",
    "options": [
      "A system-prompt instruction asking the web-search subagent to convert every date to ISO 8601 and strip tracking parameters itself.",
      "A PreToolUse hook that rewrites outgoing search queries so the backends return only results with standard ISO 8601 metadata.",
      "An instruction to the report-writing subagent to remove duplicate citations at the end by matching article titles.",
      "A PostToolUse hook on the search tools that converts dates to ISO 8601 and strips tracking parameters from URLs."
    ],
    "optionNotes": [
      "That's still the model doing the cleanup, so it will sometimes miss one.",
      "A PreToolUse hook can't control what third-party backends send back.",
      "That cleanup comes too late, after synthesis has already treated duplicates as separate evidence.",
      "Correct. The hook cleans each result in code before synthesis ever sees it."
    ],
    "correct": 3,
    "answer": "A PostToolUse hook on the search tools intercepts raw results right after they run and, in code, converts dates to ISO 8601 and removes tracking parameters, so the same article always looks the same. Prompt instructions stay probabilistic, a PreToolUse hook can't change what backends return, and deduplicating at the end leaves synthesis working from duplicated evidence.",
    "doc": {
      "label": "Agent SDK hooks: Outputs",
      "url": "https://code.claude.com/docs/en/agent-sdk/hooks#outputs"
    }
  },
  {
    "id": 513,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.1",
    "question": "Your research subagents often pass local PDF paths to extract_web_results and search-result URLs to analyze_document. Both calls then fail, and the subagent wastes a turn trying again. Looking at your MCP server, you see that both tools have short descriptions such as \"Extract insights from content\", and both accept one generic input string parameter. How should you fix these tool contracts?",
    "options": [
      "Merge extract_web_results and analyze_document into one tool that guesses whether the string is a URL or a local path.",
      "Rewrite each description and schema to state the input format, the output, and when to use the other tool.",
      "Remove the parameter descriptions from both schemas, so subagents rely only on the tool names to choose.",
      "Add a retry layer in the coordinator that catches failed calls and sends the same input string to the other tool."
    ],
    "optionNotes": [
      "Guessing inside one tool muddies the contracts further.",
      "Correct. Clear contracts give subagents an unambiguous choice.",
      "That removes the little guidance the tools have.",
      "That adds latency to every mistake instead of preventing it."
    ],
    "correct": 1,
    "answer": "Rewriting each tool's description and parameter schema to define the exact input format, the boundaries of what it handles and when to use the sibling tool gives subagents clear signals. Merging the tools hides the choice, stripping descriptions removes guidance, and rerouting after failures only adds wasted calls.",
    "doc": {
      "label": "Define tools: Best practices for tool definitions",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#best-practices-for-tool-definitions"
    }
  },
  {
    "id": 514,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.1",
    "question": "To keep the MCP tool list short, a teammate combined web search, page fetching and claim verification into one research_tool, with a mode enum (search, fetch or verify) and 14 optional parameters. In testing, subagents often pass verify arguments in search mode or leave out fields that fetch requires. Each mistake costs a retry, and some go unnoticed. What redesign is recommended?",
    "options": [
      "Keep research_tool combined, leave all 14 parameters optional, and fill missing arguments with defaults on the server.",
      "Document every valid mode and parameter combination in the coordinator's system prompt, while keeping the single tool.",
      "Split research_tool into separate search, fetch and verification tools, each with its own small parameter schema.",
      "Add a validate_research_params tool that subagents must call before every research_tool call to check their arguments."
    ],
    "optionNotes": [
      "Defaults hide bad calls instead of preventing them.",
      "That adds a lot of context and still doesn't enforce anything.",
      "Correct. Each tool declares exactly the fields its job needs.",
      "That doubles the calls instead of fixing the confusing design."
    ],
    "correct": 2,
    "answer": "Splitting the overloaded tool into dedicated search, fetch and verification tools gives each one a tight schema with clear required fields. Server-side defaults hide bad calls, a big table of combinations in the system prompt adds context without enforcing structure, and a separate validation tool adds a call to every operation.",
    "doc": {
      "label": "Define tools: Best practices for tool definitions",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#best-practices-for-tool-definitions",
      "note": "The docs now suggest grouping related actions in one tool with an action parameter. The exam guide expects purpose-specific tools."
    }
  },
  {
    "id": 515,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.2",
    "question": "Your MCP search server turns upstream quota throttling and backend timeouts into {\"results\": []} with isError false, exactly like a niche query that legitimately matches no articles. As a result, the web-search subagent gives up on throttled queries without retrying, and reports well-covered topics as having no sources. How should the MCP server structure these responses?",
    "options": [
      "Return isError true, transient and retryable, for throttling or outages, and isError false for real empty matches.",
      "Return isError true whenever the results array is empty, so the subagent retries both throttling and real zero-match queries.",
      "Keep isError false on every response, and add a plain-text warning inside the results array when the backend is throttled.",
      "Hide throttling errors in the server, and return cached results from the previous query so the output is never empty."
    ],
    "optionNotes": [
      "Correct. That separates a failed search from a search that found nothing.",
      "Real empty results would then be retried for nothing.",
      "Warning text inside results can be mistaken for a source.",
      "That returns results for the wrong query, which corrupts the report."
    ],
    "correct": 0,
    "answer": "Returning isError true with a transient category and a retryable flag separates throttling and outages from genuine zero-match queries, which stay isError false with an empty list. Flagging every empty result as an error causes pointless retries, prose warnings inside results risk being cited, and returning another query's results is simply wrong.",
    "doc": {
      "label": "Agent SDK custom tools: Handle errors",
      "url": "https://code.claude.com/docs/en/agent-sdk/custom-tools#handle-errors"
    }
  },
  {
    "id": 516,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.3",
    "question": "You are setting AgentDefinition tool permissions for your four research subagents in the Agent SDK. Right now, synthesis and report generation start full web-crawl tools in the middle of drafting, which pulls the reports off scope. Yet synthesis does need to confirm an occasional date or company name spelling without sending every small check back through the coordinator. How should you configure tool access?",
    "options": [
      "Keep the full tool catalog in every AgentDefinition, and rely on role instructions in each system prompt to discourage off-role calls.",
      "Remove all lookup tools from synthesis, and give report generation the full web-crawl tools to verify dates while formatting.",
      "Give search, analysis and synthesis one identical unrestricted AgentDefinition, so any agent can cover for another.",
      "Scope each AgentDefinition to its role's tools, and give synthesis a narrow single-fact lookup instead of open crawling."
    ],
    "optionNotes": [
      "The crawl tools stay available, so the drift continues.",
      "That just moves the off-scope crawling to a different agent.",
      "Identical full access removes role separation entirely.",
      "Correct. Roles stay clean, and synthesis can still make quick checks."
    ],
    "correct": 3,
    "answer": "Scoping each AgentDefinition to its role's tools keeps responsibilities separate, and a narrow fact-lookup tool lets synthesis confirm small details without a coordinator round trip or open-ended crawling. Prompt-only rules leave the crawl tools available, moving crawling to report generation relocates the drift, and identical full access removes the roles.",
    "doc": {
      "label": "Agent SDK subagents: Tool restrictions",
      "url": "https://code.claude.com/docs/en/agent-sdk/subagents#tool-restrictions"
    }
  },
  {
    "id": 517,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 3,
    "task": "2.4",
    "question": "Traces of your research system's document-analysis subagent show it spending four to six sequential tool turns at the start of every run, calling list_collections, describe_archive and get_taxonomy before reading a single source report. This adds about 30 seconds to each run and clutters the context with listings it only needs once. The run is fully automated, with no user present. What MCP capability removes these exploratory calls?",
    "options": [
      "Merge the three discovery tools into one interactive tool that asks the user to pick a collection before analysis starts.",
      "Expose the archive directory, the collection catalog and the taxonomy index as read-only MCP resources the agent can browse.",
      "Hard-code every document ID from the archive into the coordinator's system prompt, and redeploy when reports are added.",
      "Raise the subagent's tool-call concurrency, so all six discovery calls run in parallel at the start of each job."
    ],
    "optionNotes": [
      "There's no user in an automated run, so the job would stall.",
      "Correct. The agent can see what exists without making discovery calls.",
      "That goes stale with every new report and needs constant redeploys.",
      "That makes the calls faster but keeps them and their clutter."
    ],
    "correct": 1,
    "answer": "Exposing the archive directory, collection catalog and taxonomy index as MCP resources gives the subagent direct read access to what's available, which removes the repetitive discovery calls. An interactive prompt breaks automation, hard-coded IDs go stale, and parallel calls still spend turns and context on discovery.",
    "doc": {
      "label": "Claude Code MCP: Use MCP resources",
      "url": "https://code.claude.com/docs/en/mcp#use-mcp-resources"
    }
  },
  {
    "id": 518,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 3,
    "task": "3.1",
    "question": "Your multi-agent research repository has four subagent folders: agents/search/, agents/analysis/, agents/synthesis/ and agents/report/. Every contributor needs the shared SDK architecture notes and citation standards. Search-API backoff rules matter only inside agents/search/, and PDF parsing rules only inside agents/analysis/. With everything in the root CLAUDE.md, the file has become noisy and contributors miss key rules. How should you organize these instructions?",
    "options": [
      "Keep shared SDK and citation standards in the root CLAUDE.md, and put subagent rules in subdirectory CLAUDE.md files or path-scoped rules.",
      "Move all shared and subagent-specific rules into each developer's ~/.claude/CLAUDE.md, so the repository root stays small.",
      "Split the rules into four unlinked markdown files at the root, and remind developers to mention the right file each session.",
      "Delete the root CLAUDE.md, and copy the shared SDK and citation standards into every subagent folder."
    ],
    "optionNotes": [
      "Correct. Shared rules load everywhere, and specific rules load only where they apply.",
      "Personal files aren't shared through git.",
      "Unlinked files don't load automatically, so the reminders will be forgotten.",
      "Four copies of shared standards drift apart."
    ],
    "correct": 0,
    "answer": "Keep repository-wide architecture and citation rules in the root CLAUDE.md, and put agent-specific conventions in subdirectory CLAUDE.md files or path-scoped .claude/rules/ files. That keeps everything shared through version control and loads only the relevant rules. Personal files aren't shared, unlinked files don't load automatically, and duplicated standards drift.",
    "doc": {
      "label": "Large codebases: Layer CLAUDE.md files by directory",
      "url": "https://code.claude.com/docs/en/large-codebases#layer-claude-md-files-by-directory"
    }
  },
  {
    "id": 519,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 3,
    "task": "3.6",
    "question": "Your team wants any pull request that changes the synthesis or report prompts to trigger a CI job. The job should check sample research outputs for broken citation formatting and return pass or fail findings that the pipeline script can read, so it can block the merge automatically. The runner has no one watching it. How should you run Claude Code in this job?",
    "options": [
      "Start an interactive Claude Code session on the CI runner, and scrape its terminal output for failure keywords.",
      "Run Claude Code with -p and normal prose output, then use a regular expression to decide whether it flagged errors.",
      "Run Claude Code with -p and --output-format json, optionally with --json-schema, so CI can read structured results.",
      "Run the /compact command from a CI script, so Claude Code produces a short report of each pull request's diff."
    ],
    "optionNotes": [
      "Interactive sessions hang in CI, and scraping is fragile.",
      "Regex over prose breaks when the wording changes.",
      "Correct. Non-interactive runs with machine-readable output.",
      "/compact condenses a conversation. It doesn't produce check results."
    ],
    "correct": 2,
    "answer": "Running Claude Code non-interactively with -p and --output-format json, optionally with --json-schema, gives the CI script machine-readable pass and fail findings it can act on reliably. Interactive sessions hang in CI, regex over prose is fragile, and /compact only condenses conversation history.",
    "doc": {
      "label": "Run Claude Code programmatically: Get structured output",
      "url": "https://code.claude.com/docs/en/headless#get-structured-output"
    }
  },
  {
    "id": 520,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 3,
    "task": "4.1",
    "question": "Reviewers report that your research system regularly cites anonymous opinion blogs and content farms alongside peer-reviewed studies and official regulatory filings. One client report cited a marketing blog as evidence for a market size. The web-search subagent's prompt currently says only \"Prioritize high-quality, trustworthy sources.\" Which prompt change most reliably reduces weak citations?",
    "options": [
      "Tell the report-writing subagent to drop half of the citations it receives, so fewer weak links appear in the output.",
      "Add a general reminder at the top of the prompt that accurate, authoritative sources matter to executive readers.",
      "Set the coordinator's temperature to zero, so the search subagent stops choosing opinion blogs when ranking sources.",
      "Replace the vague quality line with explicit criteria: acceptable primary sources, attribution needs, and excluded site types."
    ],
    "optionNotes": [
      "Cutting at random removes good sources along with bad ones.",
      "That's another vague quality statement.",
      "Temperature controls randomness, not what counts as credible.",
      "Correct. Concrete rules tell the subagent which sources qualify."
    ],
    "correct": 3,
    "answer": "Replacing vague quality words with explicit source criteria gives the search subagent concrete rules: which primary sources count, what attribution is required, and which kinds of sites to exclude. Random cuts drop good sources, general reminders stay vague, and temperature doesn't define credibility.",
    "doc": {
      "label": "Prompting best practices: Be clear and direct",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#be-clear-and-direct"
    }
  },
  {
    "id": 522,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 3,
    "task": "4.5",
    "question": "Your research platform runs two workloads. Live user questions need cited reports within two minutes. An overnight job re-analyzes 12,000 archived industry documents whenever your taxonomy changes. Both currently call the synchronous Messages API, and the overnight job is the biggest item on the monthly bill. How should you assign these workloads?",
    "options": [
      "Keep live questions on the synchronous Messages API, and move the overnight archive job to the Message Batches API.",
      "Move both the live questions and the overnight job to the Message Batches API, so every job shares one queue.",
      "Keep the overnight job on the synchronous API, because the Message Batches API doesn't support structured tool_use output.",
      "Send the live synthesis step through the Message Batches API, and keep the overnight archive on synchronous calls."
    ],
    "optionNotes": [
      "Correct. Each workload gets the API that fits its timing.",
      "Live questions would wait hours instead of two minutes.",
      "Batches support tool use and structured output.",
      "That's backward: the waiting user gets the slow path."
    ],
    "correct": 0,
    "answer": "Live questions need the synchronous Messages API to meet a two-minute target, while the overnight re-analysis of 12,000 documents can wait and fits the Message Batches API, with up to 24 hours of processing and about half the cost. Batching live questions breaks the latency target, and batches support structured tool_use output.",
    "doc": {
      "label": "Message Batches: How the Message Batches API works",
      "url": "https://platform.claude.com/docs/en/build-with-claude/batch-processing#how-the-message-batches-api-works"
    }
  },
  {
    "id": 523,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.3",
    "question": "Your document-analysis subagent is reading eight regulatory filings. While fetching the sixth, it hits a brief connection reset. Right now, any network error immediately stops the subagent and throws away the five filings already parsed, and the coordinator has to restart the whole assignment. Last week that happened four times in one run. What recovery approach should the subagent follow?",
    "options": [
      "Catch the reset quietly, drop the sixth filing from the results, and return success so the coordinator keeps going.",
      "Stop the subagent immediately on the first reset, so the coordinator can send all eight filings to a new worker.",
      "Retry the fetch locally a limited number of times, and if it still fails, return the five results with structured failure details.",
      "Keep retrying the sixth filing in an endless loop until the host recovers, and hold back the first five until all eight succeed."
    ],
    "optionNotes": [
      "The missing filing would go unnoticed.",
      "That's the current behavior that wastes finished work.",
      "Correct. Finished work is kept, and the gap is reported.",
      "An endless loop can hang, and the finished work waits for nothing."
    ],
    "correct": 2,
    "answer": "A few limited local retries handle brief network resets without involving the coordinator. If they fail, returning the five completed extractions with structured failure details for the sixth keeps the progress and lets the coordinator decide. Quiet drops hide gaps, immediate stops waste work, and endless loops can hang.",
    "doc": {
      "label": "Handle tool calls: Handling errors with is\\_error",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-errors-with-is-error"
    }
  },
  {
    "id": 524,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.3",
    "question": "Halfway through a technology assessment, the patent-database MCP server goes offline for an hour. The web-search and academic-paper subagents have already finished their assignments. The client meeting is in two hours, and your coordinator needs to deliver a trustworthy interim report instead of failing the whole job. Which TWO practices make the reduced operation reliable? (Select TWO.)",
    "options": [
      "Keep and use the finished findings from the web-search and academic-paper subagents, instead of discarding the whole run.",
      "Tell the synthesis subagent to infer likely patent filings from the academic abstracts, so the patent section looks complete.",
      "Leave the patent section out of the report quietly, so readers aren't distracted by a temporary backend outage.",
      "Hold the whole research pipeline in a waiting loop until the patent-database server comes back online.",
      "Mark the patent section with an explicit coverage gap, saying the patent source was unavailable during collection."
    ],
    "optionNotes": [
      "Correct. Good work from healthy sources is kept.",
      "That invents evidence the system never collected.",
      "Readers would assume the patent landscape was checked.",
      "That delays good findings and may miss the meeting.",
      "Correct. Readers know exactly what's missing."
    ],
    "correct": [
      0,
      4
    ],
    "answer": "Keeping the finished web and academic findings while marking the patent section with an explicit coverage gap lets the system degrade gracefully without misleading readers. Inferring patents from abstracts invents evidence, quietly dropping the section hides a blind spot, and waiting delays results that are already done.",
    "doc": {
      "label": "Multiagent orchestration: Tell the agent when to use a run",
      "url": "https://platform.claude.com/docs/en/managed-agents/multiagent-orchestration#tell-the-agent-when-to-use-a-run"
    }
  },
  {
    "id": 525,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.4",
    "question": "Your research workflow runs a broad first-phase scan of a market, then sends specialized second-phase subagents to dig into each shortlisted subtopic. New subagents start with an empty context. Passing them nothing causes duplicate searches, but pasting in the full raw search transcripts from the first phase crowds out their own reasoning. How should the coordinator connect the two phases?",
    "options": [
      "Rely on the Agent SDK's shared session memory, so second-phase subagents read the first phase's tool output automatically.",
      "Paste every raw HTML snippet and reasoning trace from the first phase into every second-phase subagent, so nothing is lost.",
      "Skip the first-phase summary, and tell each second-phase subagent to redo the scan before its own subtopic.",
      "Distill the first phase into a short brief of entities, leads and open questions for each prompt."
    ],
    "optionNotes": [
      "Subagents don't inherit earlier history automatically.",
      "That's the crowding problem the team already saw.",
      "That repeats the scan in every subagent.",
      "Correct. Each subagent gets what it needs and nothing more."
    ],
    "correct": 3,
    "answer": "Subagents don't inherit earlier conversation history, so the coordinator has to connect the phases with a short structured brief of the first phase's entities, leads and open questions in each second-phase prompt. There's no shared memory to rely on, raw transcripts crowd out reasoning, and repeating the scan wastes time.",
    "doc": {
      "label": "Agent SDK subagents: What subagents inherit",
      "url": "https://code.claude.com/docs/en/agent-sdk/subagents#what-subagents-inherit"
    }
  },
  {
    "id": 526,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.6",
    "question": "Your report-generation subagent keeps adding \"Conflicting Statistics\" callouts for figures that just reflect normal growth. For example, it flagged a Q1 2023 federal count and a Q4 2025 industry census of public EV chargers as contradictory. You inspect the synthesis input: each extracted record contains only the metric name, the value and the publisher. Which schema addition prevents these false conflict flags?",
    "options": [
      "Tell the synthesis subagent to average differing values for the same metric whenever two publishers report different totals.",
      "Require a publication or collection date on every extracted figure, so synthesis can place each one in time.",
      "Configure the web-search subagent to discard any figure more than ten percent away from the first one retrieved.",
      "Remove publisher names from the synthesis input, so the model compares only the raw numbers across documents."
    ],
    "optionNotes": [
      "That invents a number that matches neither source.",
      "Correct. The 2023 and 2025 figures then read as growth.",
      "That throws away the newer, correct figures.",
      "That removes provenance and adds nothing about time."
    ],
    "correct": 1,
    "answer": "Requiring a publication or collection date on every extracted figure lets synthesis order measurements in time and recognize growth instead of flagging false contradictions. Averaging invents numbers, discarding divergent figures drops newer data, and removing publishers destroys provenance without adding any information about time.",
    "doc": null
  },
  {
    "id": 527,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 3,
    "task": "5.6",
    "question": "An audit of your research system's healthcare policy reports finds two recurring problems. Several claims lose their exact source URLs during the multi-step summarizing. And when two credible clinical panels disagree on screening thresholds, the report quietly presents one panel's recommendation as the settled consensus. Which TWO changes fix these problems? (Select TWO.)",
    "options": [
      "Tell the report-generation subagent to rebuild missing URLs from memory, using the organization names in the text.",
      "Resolve expert disagreements automatically by keeping whichever panel's paper ranked higher in the search results.",
      "Carry structured claim-to-URL records through synthesis and report generation, instead of flattening citations into prose.",
      "Remove contested claims from the final report, so every remaining paragraph reflects agreement across sources.",
      "Present real expert disagreements openly, naming each position and the source behind its evidence."
    ],
    "optionNotes": [
      "That invents links that may not exist.",
      "Search rank isn't evidence, and the conflict is hidden.",
      "Correct. Links survive every summarizing step.",
      "That hides an important disagreement from readers.",
      "Correct. Readers see that the question is contested."
    ],
    "correct": [
      2,
      4
    ],
    "answer": "Carrying structured claim-to-URL records through synthesis and report generation stops summarizing from stripping links, and presenting real expert disagreements openly, with attribution, avoids a false consensus. Rebuilding URLs from memory invents links, choosing by search rank hides the conflict, and deleting contested claims removes what readers need to know.",
    "doc": {
      "label": "Citations: How citations work",
      "url": "https://platform.claude.com/docs/en/build-with-claude/citations#how-citations-work"
    }
  },
  {
    "id": 528,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.2",
    "question": "Your developer-productivity agent checks the impact of a pull request across a 12-service legacy monorepo. Today one loop does dependency tracing and then test discovery, which takes about 14 minutes and fills the main context with raw build-graph dumps, thousands of lines the engineer never reads. Engineers want a short impact summary in a few minutes. How should you structure the work?",
    "options": [
      "Keep one agent with a longer system prompt that switches between tracing imports and finding test suites in one shared thread.",
      "Have a coordinator start dependency-tracing and test-discovery subagents with scoped tools, then combine their short reports.",
      "Chain the tracing subagent straight into the test-discovery subagent over a peer message bus, with no central coordinator.",
      "Build a static call graph once per sprint, and put the full repository JSON into the coordinator's system prompt for every query."
    ],
    "optionNotes": [
      "That keeps the 14-minute sequential run and the build-graph dumps in the main context.",
      "Correct. Parallel subagents keep the verbose output in their own contexts and return summaries.",
      "That's still sequential, and no one owns the final summary or the error handling.",
      "A sprint-old dump goes stale and fills every request with data most queries don't need."
    ],
    "correct": 1,
    "answer": "A coordinator can run dependency tracing and test discovery as parallel subagents with scoped tools. The verbose build-graph output stays in their contexts, and each returns a concise report the coordinator turns into one impact summary. A single agent keeps the delay and the clutter, peer chaining stays sequential with no owner, and a static dump in the system prompt goes stale and wastes context.",
    "doc": {
      "label": "Agent SDK subagents: Benefits of using subagents",
      "url": "https://code.claude.com/docs/en/agent-sdk/subagents#benefits-of-using-subagents"
    }
  },
  {
    "id": 529,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.4",
    "question": "Your developer-productivity agent cleans up old database schemas and deletes dead branches in legacy repositories. After you added a system-prompt rule telling Claude to ask before any destructive operation, it still dropped staging tables twice in the middle of a loop without waiting. One drop deleted a week of QA data. The platform lead wants destructive steps to be impossible without a person's sign-off. What enforces this reliably?",
    "options": [
      "Move the confirmation rule to the end of the system prompt and add three examples of Claude pausing for an engineer's sign-off.",
      "Set temperature to zero and tell the agent to print a dry-run summary before calling any cleanup or deletion tool.",
      "Intercept destructive tool calls in a hook or harness gate that pauses and requires an engineer's approval before running.",
      "Add a reviewer subagent that reads the main agent's reasoning and advises whether each cleanup command looks safe to run."
    ],
    "optionNotes": [
      "Placement and examples raise the odds. They can't stop the call when the model skips the pause.",
      "A dry-run note is still the model's choice, and temperature doesn't enforce anything.",
      "Correct. The check runs in code, outside the model, so the command can't run without approval.",
      "Another model's advice is still probabilistic, and advice doesn't block the command."
    ],
    "correct": 2,
    "answer": "Destructive operations need enforcement outside the model: a hook or harness gate that stops the call until an engineer explicitly approves. Prompt placement, examples, zero temperature, dry-run text and a reviewer subagent are all probabilistic, so an irreversible command can still slip through.",
    "doc": {
      "label": "Agent SDK user input: Handle tool approval requests",
      "url": "https://code.claude.com/docs/en/agent-sdk/user-input#handle-tool-approval-requests"
    }
  },
  {
    "id": 530,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.5",
    "question": "Your team's Agent SDK assistant runs diagnostic Bash scripts and SQL inspection queries against legacy services. Some commands print 80,000-character stack dumps, and after two or three of them the assistant's later answers get vague and it forgets earlier findings. Engineers still need the first and last lines of each dump, where the real error usually is. Which hook approach prevents this context pollution?",
    "options": [
      "A PostToolUse hook that checks each result's size and replaces oversized Bash or SQL output with a bounded excerpt.",
      "A PreToolUse hook that adds a fixed head -20 pipe to every Bash command before the shell runs it.",
      "A system-prompt instruction telling Claude to mentally discard long command logs after reading them.",
      "A loop setting that wipes the conversation history whenever any single Bash or SQL call returns more than ten kilobytes."
    ],
    "optionNotes": [
      "Correct. The hook trims output in code before it enters the conversation history.",
      "That cuts every command's output, including the trailing errors engineers need.",
      "Text already in the context stays there. An instruction can't remove it.",
      "That destroys earlier findings along with the noise."
    ],
    "correct": 0,
    "answer": "A PostToolUse hook inspects finished tool output before it enters the conversation history, so it can trim or excerpt the 80,000-character dumps reliably, for example keeping the first and last lines. Adding head to every command can cut off the errors at the end, a prompt can't remove tokens already in context, and wiping history destroys the investigation so far.",
    "doc": {
      "label": "Hooks reference: PostToolUse decision control",
      "url": "https://code.claude.com/docs/en/hooks#posttooluse-decision-control"
    }
  },
  {
    "id": 531,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 4,
    "task": "1.7",
    "question": "Your developer-productivity agent just spent 40 minutes mapping the state transitions of an undocumented legacy billing engine. Your team wants to prototype two designs from that analysis, an event-sourced rewrite and a strangler-facade refactor, to compare how testable each is. Neither prototype's edits or assumptions should influence the other. Which session workflow fits best?",
    "options": [
      "Open the same session ID with --resume in two terminals, so both prototypes share the analysis while writing to separate folders.",
      "Build the event-sourced rewrite first in the main session, then ask Claude to set those edits aside and design the facade.",
      "Start two new, empty sessions and have each one analyze the billing engine again on its own.",
      "Use fork_session from the finished analysis to create two separate branches, one for each design."
    ],
    "optionNotes": [
      "Two resumes of one session share one timeline, so the designs mix.",
      "The first design stays in context and shapes the second.",
      "That repeats the 40-minute analysis twice.",
      "Correct. Both branches reuse the analysis and stay isolated from each other."
    ],
    "correct": 3,
    "answer": "fork_session creates independent branches from the finished analysis, so both prototypes reuse the 40-minute baseline while staying isolated. Resuming one session twice or building both in one thread mixes the competing designs in context, and starting two empty sessions wastes time repeating the analysis.",
    "doc": {
      "label": "Agent SDK sessions: Fork to explore alternatives",
      "url": "https://code.claude.com/docs/en/agent-sdk/sessions#fork-to-explore-alternatives",
      "note": "Forking splits the conversation, not the files. To keep file edits apart too, the docs add worktrees or file checkpointing."
    }
  },
  {
    "id": 532,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.1",
    "question": "Your developer-productivity agent has a single repo_action tool with an operation enum (blame, diff, create_branch, open_pr or scaffold_test) and 14 optional parameters. Traces show Claude often passing target_branch to blame calls, and leaving out fields that open_pr needs, such as the title and base branch. Engineers complain that half-formed pull requests keep appearing. How should you redesign this tool surface?",
    "options": [
      "Keep repo_action, and add a markdown table to its description listing which parameters apply to each operation.",
      "Split repo_action into separate purpose-specific tools, each declaring only its own required parameters and return format.",
      "Make all 14 parameters required, and tell Claude to pass empty strings or nulls for fields the operation doesn't use.",
      "Remove the operation enum, and replace it with a free-form command_text string that the server parses with regex."
    ],
    "optionNotes": [
      "All 14 fields stay exposed for every call, so the mistakes continue.",
      "Correct. Each operation gets a focused schema that can't take the wrong fields.",
      "Placeholder values add noise and hide which fields actually matter.",
      "That throws away schema validation entirely."
    ],
    "correct": 1,
    "answer": "Splitting an overloaded tool into purpose-specific tools lets each operation declare exactly the parameters it needs and what it returns, so invalid combinations like target_branch on blame can't happen. A bigger table still exposes all 14 fields, placeholders add noise, and free-form text gives up validation.",
    "doc": {
      "label": "Define tools: Best practices for tool definitions",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#best-practices-for-tool-definitions",
      "note": "The docs now suggest grouping related actions in one tool with an action parameter. The exam guide expects purpose-specific tools."
    }
  },
  {
    "id": 533,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.1",
    "question": "Your team built a custom generate_service_scaffold tool whose description only says \"Creates boilerplate files for a service.\" In practice, Claude passes camelCase service names when kebab-case is required, guesses which folder to write into, and then re-reads the whole workspace because it doesn't know which files the tool created. A typical scaffold now takes six turns instead of two. What fixes these errors?",
    "options": [
      "Expand the description and parameter schemas to state input formats, naming rules, folder constraints and the file list returned.",
      "Add a Bash linter step after generation, so Claude learns about bad names from build failures and renames the files.",
      "Keep the short description to save context, and document the kebab-case rule on a team wiki page linked from prompts.",
      "Give Claude the generator script's path, so it reads the script's code before deciding which arguments to pass."
    ],
    "optionNotes": [
      "Correct. A complete contract removes the guessing and the follow-up scans.",
      "That spends turns on mistakes a clear description would prevent.",
      "The wiki isn't in front of Claude when it builds the call.",
      "Reading implementation code wastes context on what the description should say."
    ],
    "correct": 0,
    "answer": "A clear tool description and schema that state the name format, folder rules and the list of files returned remove the guesswork and the follow-up workspace scans. Learning from lint failures wastes turns, a wiki page isn't visible when Claude builds the call, and reading the script's code is an expensive substitute for a proper contract.",
    "doc": {
      "label": "Define tools: Best practices for tool definitions",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#best-practices-for-tool-definitions"
    }
  },
  {
    "id": 534,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.2",
    "question": "Your developer-productivity agent calls an internal issue-tracker MCP server to link commits to tickets. The server returns plain strings like \"Request failed\" for network timeouts, ticket IDs that don't exist, and permission denials alike. As a result, the agent retries permission errors repeatedly and gives up on brief timeouts that would have worked a second later. How should the server structure its errors?",
    "options": [
      "Return minimal JSON with a generic error status field, so the agent backs off for five seconds and retries every failure twice.",
      "Catch all tracker exceptions in the server and return an empty ticket list marked successful, so the agent links other commits.",
      "Return structured errors with an errorCategory, isRetryable false for missing tickets or denials, and guidance for recovery.",
      "Include the full backend stack trace, so Claude can guess from exception class names whether a retry might work."
    ],
    "optionNotes": [
      "Treating every failure the same is the current problem in a new format.",
      "That hides failures and leaves commits silently unlinked.",
      "Correct. The agent retries timeouts and stops on errors that can't succeed.",
      "That makes the agent guess from internals instead of telling it."
    ],
    "correct": 2,
    "answer": "Structured errors with an errorCategory, isRetryable set false for missing tickets and permission denials and true for timeouts, and clear recovery guidance let the agent handle each failure properly. Uniform retries waste turns, masking errors as success hides problems, and raw stack traces force guesswork.",
    "doc": {
      "label": "Agent SDK custom tools: Handle errors",
      "url": "https://code.claude.com/docs/en/agent-sdk/custom-tools#handle-errors"
    }
  },
  {
    "id": 535,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.4",
    "question": "Your engineering team is rolling out a shared Agent SDK setup to 40 developers. It needs GitHub pull request access, Jira issue lookups, and a connection to one proprietary internal deployment registry that no public tool supports. Security has said no tokens may be committed to any repository. Which TWO integration practices should the team adopt? (Select TWO.)",
    "options": [
      "Build custom MCP servers from scratch for GitHub and Jira, so all three integrations share one internal codebase.",
      "Use maintained community MCP servers for GitHub and Jira, and keep custom development for the deployment registry.",
      "Commit shared team API tokens in .mcp.json at the repository root, so new engineers can connect right after cloning.",
      "Configure shared servers in project-scoped .mcp.json, using environment variables such as ${GITHUB_TOKEN} for credentials.",
      "Wrap GitHub, Jira and the registry in one local shell script called through Bash, so no MCP configuration is needed."
    ],
    "optionNotes": [
      "That rebuilds standard integrations the community already maintains.",
      "Correct. Custom work goes only where nothing exists.",
      "That breaks the no-committed-tokens rule.",
      "Correct. The configuration is shared while each token stays in the local environment.",
      "That loses typed tools and pushes everything through broad shell access."
    ],
    "correct": [
      1,
      3
    ],
    "answer": "Use maintained community MCP servers for standard platforms like GitHub and Jira, build a custom server only for the proprietary registry, and share the definitions in project-scoped .mcp.json with environment variable expansion for tokens. Rebuilding standard servers wastes effort, committed tokens leak, and a shell-script wrapper loses structured tools.",
    "doc": {
      "label": "Claude Code MCP: Environment variable expansion in .mcp.json",
      "url": "https://code.claude.com/docs/en/mcp#environment-variable-expansion-in-mcp-json"
    }
  },
  {
    "id": 537,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.1",
    "question": "Your engineering team uses Claude Code on a legacy monorepo that needs specific make targets, database seed flags and lint rules. Separately, individual developers want Claude to give short explanations and use their own diff-formatting preferences in every repository they work on, not just this one. The team lead wants the repository rules shared with everyone, CI included. Where should these instructions go?",
    "options": [
      "Commit the build, seed and lint rules in the project CLAUDE.md, and keep personal style in ~/.claude/CLAUDE.md.",
      "Put both the build targets and the personal preferences in ~/.claude/CLAUDE.md, so each developer can adjust commands locally.",
      "Store personal preferences in the repository's CLAUDE.md under each engineer's name, and share build targets in onboarding docs.",
      "Merge all build commands and style preferences into one machine-wide file managed by workstation setup scripts."
    ],
    "optionNotes": [
      "Correct. Shared rules in project scope, personal preferences in user scope.",
      "Then the build rules aren't shared, and CI never sees them.",
      "That reverses the scopes and clutters the shared file.",
      "CI and other machines won't have it, and personal preferences get mixed with team rules."
    ],
    "correct": 0,
    "answer": "The project-level CLAUDE.md belongs in version control, so every engineer and every CI run gets the same build targets, seed flags and lint rules. ~/.claude/CLAUDE.md holds personal preferences that follow a developer across projects. Reversing the scopes or merging everything into one machine file causes drift and leaves CI without the rules.",
    "doc": {
      "label": "Memory and CLAUDE.md: Choose where to put CLAUDE.md files",
      "url": "https://code.claude.com/docs/en/memory#choose-where-to-put-claude-md-files"
    }
  },
  {
    "id": 538,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.3",
    "question": "Your monorepo has modern TypeScript services alongside a fragile legacy/ subtree with strict backward-compatibility and XML serialization rules. With all the legacy rules in the root CLAUDE.md, sessions on the modern services are cluttered, and Claude sometimes applies old XML patterns to new code. The legacy rules still matter whenever someone edits files under legacy/. What configuration resolves this?",
    "options": [
      "Move the legacy rules into ~/.claude/CLAUDE.md, and ask engineers to comment that section out when they switch to modern services.",
      "Keep the legacy rules in the root CLAUDE.md, and add a header telling Claude to apply them only to older folders.",
      "Put the legacy rules in a markdown file under .claude/rules/ with path-scoped frontmatter for legacy/**.",
      "Expose the legacy rules through an MCP server resource, and require a manual slash command before editing legacy/."
    ],
    "optionNotes": [
      "That's manual, fragile and not shared with the team.",
      "The rules still load everywhere, and the header is only guidance.",
      "Correct. The rules load only when legacy files are touched.",
      "That's a lot of machinery and an easy step to forget."
    ],
    "correct": 2,
    "answer": "Keeping the legacy rules in .claude/rules/ with a paths glob for legacy/** loads them automatically only when legacy files are edited, so modern-service sessions stay clean. The root CLAUDE.md still loads everywhere, editing a personal file is fragile and unshared, and a manual slash command is easily forgotten.",
    "doc": {
      "label": "Claude Code best practices: Scope rules to one part of the codebase",
      "url": "https://code.claude.com/docs/en/best-practices#scope-rules-to-one-part-of-the-codebase"
    }
  },
  {
    "id": 539,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.4",
    "question": "Your engineering team must upgrade a legacy session-token API across 35 microservices that use conflicting auth middleware. Earlier attempts with direct execution produced partial edits that broke downstream callers, and they flooded the main session with thousands of lines of search output. The team lead wants a plan they can review before any service changes. Which Claude Code workflow prevents both problems?",
    "options": [
      "Use direct execution on one service at a time without mapping callers first, using CI failures to find what broke.",
      "Start in plan mode, send the cross-repository scanning to the Explore subagent, and review its brief before any edits.",
      "Stay in direct execution and run Grep across all 35 services in the main conversation, so every match stays visible.",
      "Enter plan mode and generate complete diffs for all 35 services in one turn without discovery, then apply them by script."
    ],
    "optionNotes": [
      "That repeats the broken-caller problem, one service at a time.",
      "Correct. Explore keeps the noise out, and plan mode gives a reviewable plan.",
      "That's the context flooding from last time.",
      "Diffs written without discovery miss the middleware conflicts."
    ],
    "correct": 1,
    "answer": "Combining plan mode with the Explore subagent keeps thousands of lines of discovery out of the main conversation and gives the team a coherent cross-service plan to review before code changes. Service-by-service edits without mapping break callers, in-thread searches flood the context, and diffs written without discovery miss the conflicts.",
    "doc": {
      "label": "Subagents: Built-in subagents",
      "url": "https://code.claude.com/docs/en/sub-agents#built-in-subagents"
    }
  },
  {
    "id": 540,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.6",
    "question": "Your platform team wants a scheduled CI job to audit every legacy repository each Sunday for outdated dependencies and missing test coverage. The findings must go straight into an internal dashboard with a fixed set of fields, and the job runs with nobody watching. Last month, a prototype broke the dashboard twice by sending free-form text. How should you run Claude Code in this pipeline?",
    "options": [
      "Start an interactive Claude Code session in CI with expect scripts that type prompts, then parse the markdown with regex.",
      "Run Claude Code with --resume weekly-audit, and scrape its text output into CSV rows that add to last week's history.",
      "Run Claude Code in plan mode in the CI container, and pipe its raw output into the dashboard database with no schema.",
      "Run Claude Code headless with -p, --output-format json and --json-schema, so the audit returns JSON that is checked against the schema."
    ],
    "optionNotes": [
      "That's brittle and breaks when the output wording changes.",
      "Resuming piles up stale context, and scraping text is fragile.",
      "Unvalidated output is what broke the dashboard before.",
      "Correct. Non-interactive, structured and checked against the dashboard's fields."
    ],
    "correct": 3,
    "answer": "Running Claude Code headless with -p, --output-format json and --json-schema works without interaction and produces structured output validated against the dashboard's fields. Expect-script scraping is brittle, resuming one session every week builds up stale history, and unvalidated output is what broke the dashboard.",
    "doc": {
      "label": "Run Claude Code programmatically: Get structured output",
      "url": "https://code.claude.com/docs/en/headless#get-structured-output"
    }
  },
  {
    "id": 543,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 4,
    "task": "4.6",
    "question": "Your engineering team asks your developer-productivity agent to audit a 250-file legacy order-processing system in a single prompt. The report it returns has shallow, uneven notes on individual modules, and it misses subtle mismatches in the contract between the payment and inventory packages, which caused an outage last year. Which TWO changes to the review design address both problems? (Select TWO.)",
    "options": [
      "Split the audit into dedicated passes for each module, so each package gets focused inspection in a manageable context.",
      "Join all 250 files into one prompt sorted alphabetically, and tell Claude to double-check every finding at the end.",
      "Sample ten percent of the files at random on each run, so the single prompt stays small enough for detailed review.",
      "Have the agent read only directory listings and file names, saving its attention for checks across packages.",
      "Follow the module passes with a dedicated pass across modules that checks interfaces, shared types and data flow."
    ],
    "optionNotes": [
      "Correct. That fixes the shallow, uneven notes.",
      "That's the same overloaded single pass.",
      "That skips 90% of the code on every run.",
      "Contract mismatches can't be found without reading the code.",
      "Correct. That catches mismatches between packages."
    ],
    "correct": [
      0,
      4
    ],
    "answer": "Splitting a 250-file audit into focused passes for each module removes attention dilution and gives consistent depth, while a following pass across modules catches contract mismatches between packages. One joined prompt repeats the overload, random sampling skips most of the code, and reading only file names can't find mismatches.",
    "doc": {
      "label": "Increase output consistency: Chain prompts for complex tasks",
      "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/increase-consistency#chain-prompts-for-complex-tasks"
    }
  },
  {
    "id": 544,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 4,
    "task": "5.1",
    "question": "During two-hour debugging sessions on legacy code, your developer-productivity agent collects hundreds of kilobytes of long Grep results, test logs and raw stack traces. By the second hour, Claude has forgotten environment variables, port numbers and file paths it confirmed earlier, and contradicts its own earlier conclusions. What change best keeps it accurate?",
    "options": [
      "Keep every raw Grep result and full test log in the history, so Claude can scan earlier turns when it needs a forgotten detail.",
      "Trim long tool outputs to the useful parts before adding them, and keep a short block of confirmed ports, paths and causes.",
      "Tell Claude at the start to repeat every environment variable and file path it finds at the top of each later reply.",
      "Restart the session automatically every fifteen minutes with an empty history, so old logs never pile up in context."
    ],
    "optionNotes": [
      "That's the noise that buries the confirmed facts.",
      "Correct. Confirmed facts stay visible, and noise stays out.",
      "Self-repetition is unreliable and fills the context too.",
      "That throws away the progress along with the noise."
    ],
    "correct": 1,
    "answer": "Trimming long tool results to the relevant parts and keeping a separate block of confirmed facts, such as ports, environment variables and file paths, stops important findings from being buried in noisy logs. Keeping raw logs makes it worse, asking the model to repeat facts is unreliable, and frequent restarts lose the work.",
    "doc": {
      "label": "Define tools: Best practices for tool definitions",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#best-practices-for-tool-definitions"
    }
  },
  {
    "id": 545,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 4,
    "task": "5.3",
    "question": "Your developer-productivity coordinator sends four audit subagents to scan four legacy repositories in parallel. One subagent fails because its repository needs a rotated SSH key. The other three finish cleanly, each with useful findings. Right now, the coordinator catches the error and stops the whole run with \"Scan failed\", and nobody sees the three good reports. What error-handling pattern should replace this?",
    "options": [
      "Hide the SSH failure, and present the three finished reports as a full four-repository audit, so engineers aren't distracted.",
      "Retry the blocked subagent in a loop until the SSH key is rotated, and hold back the three finished reports until all four succeed.",
      "Turn the SSH failure into a clean \"no issues found\" record for that repository, so the final table stays uniform.",
      "Return the three finished reports with structured failure details naming the blocked repository, the cause and the gap."
    ],
    "optionNotes": [
      "That passes off a partial audit as complete.",
      "Good results wait on a fix that could take days.",
      "That reports an unscanned repository as clean.",
      "Correct. Engineers get the good results and know what's missing."
    ],
    "correct": 3,
    "answer": "When one parallel subagent can't reach its repository, the coordinator should return the three completed reports with structured failure details: the blocked repository, the SSH cause and the coverage gap. Hiding the failure or marking it clean misleads engineers, and retrying until the key is rotated holds back valid results.",
    "doc": {
      "label": "Multiagent orchestration: Tell the agent when to use a run",
      "url": "https://platform.claude.com/docs/en/managed-agents/multiagent-orchestration#tell-the-agent-when-to-use-a-run"
    }
  },
  {
    "id": 546,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 4,
    "task": "5.4",
    "question": "During a four-hour investigation of a sprawling legacy ERP codebase, your developer-productivity agent keeps losing track of the class-to-table mappings it has already confirmed. As the conversation history is compacted, it rereads the same 30 files again and again, and the investigation has stalled. What saving pattern keeps the confirmed findings reliable?",
    "options": [
      "Write confirmed file paths, class-to-table mappings and open questions to a scratchpad file, and reread it at key points.",
      "Rely on automatic compaction alone to keep the exact mappings, since its summaries keep every symbol name intact.",
      "Add every inspected source file to a growing appendix in the system prompt, so nothing is ever dropped from context.",
      "Block the agent from rereading any file it has visited, so it has to rely on its earlier notes in the conversation."
    ],
    "optionNotes": [
      "Correct. The facts survive compaction exactly as written.",
      "Compaction summaries drop exactly these fine details.",
      "The context would overflow long before four hours.",
      "Those notes are what's fading, so it would start guessing."
    ],
    "correct": 0,
    "answer": "Saving confirmed file paths, class-to-table mappings and open questions to a durable scratchpad file lets the agent reread the facts after compaction without rescanning 30 files. Compaction alone drops fine detail, stuffing files into the prompt overflows the context, and blocking rereads invites guessing.",
    "doc": {
      "label": "Memory tool: Using with compaction",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool#using-with-compaction"
    }
  },
  {
    "id": 547,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 4,
    "task": "5.4",
    "question": "Your engineering team runs a multi-agent audit across 80 legacy repositories that takes more than two hours. Two problems keep coming back. Long file-by-file search output overwhelms the coordinator's context. And when the runner crashed at repository 60 last week, the audit had to restart from repository 1. Which TWO mechanisms solve both problems? (Select TWO.)",
    "options": [
      "Run all 80 scans one after another inside the coordinator's own conversation, so every match stays in one transcript.",
      "Track progress only in in-memory variables inside the coordinator, so updates avoid the delay of writing to disk.",
      "Send the long file-by-file searches to isolated subagents that return only short structured findings to the coordinator.",
      "Turn off checkpoints and rescan finished repositories on every restart, so all 80 reports come from one run.",
      "Keep a durable manifest of finished repositories, pending work and saved findings, so a restart resumes at repository 61."
    ],
    "optionNotes": [
      "That makes the context problem worse.",
      "In-memory state disappears with the crash.",
      "Correct. The coordinator's context stays lean.",
      "That wastes hours of finished work.",
      "Correct. A crash no longer costs the finished work."
    ],
    "correct": [
      2,
      4
    ],
    "answer": "Sending long searches to isolated subagents keeps the coordinator's context lean, and a durable manifest of finished repositories and saved findings lets a restart resume at repository 61. Scanning everything in one conversation worsens the overflow, in-memory state is lost in a crash, and turning off checkpoints wastes hours.",
    "doc": {
      "label": "Memory tool: Multisession software development pattern",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool#multisession-software-development-pattern"
    }
  },
  {
    "id": 548,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 4,
    "task": "5.6",
    "question": "Engineers say your developer-productivity agent's explanations of a legacy payments system sound plausible but can't be checked in design reviews. For example, it says \"the settlement service retries failed transfers after 24 hours\", without saying where that logic lives or whether it reflects the current main branch. In one review, the claim turned out to describe code deleted last year. How should you improve provenance?",
    "options": [
      "Tell the agent to add a self-reported confidence percentage from 0 to 100 beside each paragraph, so reviewers can judge reliability.",
      "Have the agent explain the legacy behavior in high-level prose without code names, so reviewers can skim the summary faster.",
      "Require the agent to cite file paths, symbol or line references, and the commit it inspected for every claim.",
      "Pass each explanation through a second summary step that strips file paths and git details, to keep the document short."
    ],
    "optionNotes": [
      "A self-rating can't be checked against the code.",
      "That hides exactly where the logic lives.",
      "Correct. Every claim can be checked against current code.",
      "That removes the provenance reviewers need."
    ],
    "correct": 2,
    "answer": "Requiring exact file paths, symbol or line references, and the commit SHA or time of inspection ties every claim to evidence that can be checked on the current main branch. Self-reported confidence can't be audited, high-level prose hides where the code is, and stripping git details removes provenance.",
    "doc": {
      "label": "Reduce hallucinations: Basic hallucination minimization strategies",
      "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations#basic-hallucination-minimization-strategies"
    }
  },
  {
    "id": 549,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 5,
    "task": "1.1",
    "question": "Your CI review agent runs a fixed six-turn loop, added after early builds spun forever on circular imports. Now small two-file pull requests waste model calls after the review is finished, while 15-file pull requests stop mid-review before any findings are posted. The team wants one rule that fits both sizes and still protects against the old runaway problem. How should loop termination be controlled?",
    "options": [
      "Raise the fixed cap to 20 turns, and break early whenever the model returns a non-empty text block next to its tool calls.",
      "Work out a turn budget from the number of changed files, and end the loop once that calculated budget is used up.",
      "Base it on stop_reason, running tools until end_turn arrives, and keep a high turn limit only as a runaway circuit breaker.",
      "Keep the six-turn loop, and tell the system prompt to batch all file reads and findings so they fit inside six turns."
    ],
    "optionNotes": [
      "Text next to a tool call doesn't mean the review is finished. This still guesses from shape.",
      "File count doesn't predict how much investigation a change needs. It's still a count-based stop.",
      "Correct. stop_reason ends each review at the right point, and the high limit still catches loops that never end.",
      "A prompt can't make a 15-file review fit. Claude would rush or skip files."
    ],
    "correct": 2,
    "answer": "Use stop_reason as the main control signal: keep running tools while it is \"tool_use\" and finish when it becomes \"end_turn\". Keep a generous turn limit only as a circuit breaker for runaway loops like the circular-import case. Breaking on text, budgeting by file count, or squeezing work into six turns all decide by something other than whether the review is done.",
    "doc": {
      "label": "How tool use works: The agentic loop (client tools)",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works#the-agentic-loop-client-tools"
    }
  },
  {
    "id": 550,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 5,
    "task": "1.3",
    "question": "Your CI coordinator loads a pull request's diff hunks and the review rules for each service. It then starts billing-reviewer and auth-reviewer subagents with short prompts like \"Review the billing changes.\" Both subagents invent file paths that don't exist in the pull request and skip checks the review rules require, such as verifying currency rounding. The coordinator's own trace shows the diff and the rules loaded correctly. How should you fix the delegation?",
    "options": [
      "Pass the relevant diff hunks, file paths and review rules directly in each subagent's prompt when it is started.",
      "Write the diff hunks into a coordinator summary message before starting, so each subagent inherits the parent conversation.",
      "Start the billing and auth subagents one after the other, so the later one can read the coordinator's earlier tool outputs.",
      "Tell each subagent in its system prompt to check the coordinator's earlier tool results before reviewing its service."
    ],
    "optionNotes": [
      "Correct. Subagents only see what their prompt contains, so the evidence has to go in it.",
      "Subagents don't inherit the parent conversation, so a summary there never reaches them.",
      "Order doesn't change isolation. Neither subagent can read the coordinator's tool results.",
      "There's nothing for it to check. Those results live only in the coordinator's context."
    ],
    "correct": 0,
    "answer": "Subagents run in isolated contexts and don't inherit the coordinator's history or tool outputs. Passing each service's diff hunks, file paths and review rules in the subagent's prompt gives it the exact evidence it needs. A parent summary, sequential execution, or an instruction to look at the coordinator's results all assume a shared context that doesn't exist.",
    "doc": {
      "label": "Agent SDK subagents: What subagents inherit",
      "url": "https://code.claude.com/docs/en/agent-sdk/subagents#what-subagents-inherit"
    }
  },
  {
    "id": 551,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 5,
    "task": "1.5",
    "question": "Your CI review agent calls a diff tool and a static-analysis tool. Their raw outputs include thousands of lines of generated protobuf code and ANSI color codes, and Claude keeps missing real defects in the handwritten files. You added a prompt reminder to skip generated files, but the noisy text is still in the context and reviews are still weak. What is the cleanest fix?",
    "options": [
      "Add a PreToolUse hook that rewrites the agent's system prompt whenever a pull request contains generated protobuf files.",
      "Tell the agent in CLAUDE.md to call a second cleanup tool after every diff, to summarize the raw output.",
      "Parse the final review in a CI script after the run, and remove any findings that mention generated protobuf paths.",
      "Add a PostToolUse hook that strips ANSI codes and filters out generated-file hunks before tool outputs reach Claude."
    ],
    "optionNotes": [
      "Changing the prompt doesn't remove the noisy output once the tools return it.",
      "The raw output still enters the context first, and the cleanup depends on the model remembering.",
      "That filters findings after the fact. It can't recover the bugs the noise caused Claude to miss.",
      "Correct. The hook cleans results in code before they enter the model's context."
    ],
    "correct": 3,
    "answer": "A PostToolUse hook intercepts raw tool results before they reach the model and, in code, strips ANSI codes and drops generated protobuf hunks. Rewriting the prompt or calling a cleanup tool still lets the noise into the context, and filtering findings afterwards can't recover defects that the noise caused Claude to miss.",
    "doc": {
      "label": "Hooks reference: PostToolUse decision control",
      "url": "https://code.claude.com/docs/en/hooks#posttooluse-decision-control"
    }
  },
  {
    "id": 552,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 5,
    "task": "1.6",
    "question": "Your CI pipeline must review 45-file release pull requests within a four-minute merge-queue SLA. A sequential file-by-file chain takes 14 minutes. Putting all 45 files into one prompt fits the time but misses subtle bugs, and it also missed a regression where one module changed a function another module calls. The release manager wants both speed and thoroughness. Which decomposition meets both goals?",
    "options": [
      "One sequential chain that reviews each file in alphabetical order and adds notes to a running summary as it goes.",
      "Parallel per-file review workers for local problems, then a separate cross-file pass over interfaces and findings.",
      "Three fixed batches of 15 files each, with their raw comment lists joined together and no cross-file pass.",
      "A router prompt that picks the five largest changed files for deep review and skips automated review of the rest."
    ],
    "optionNotes": [
      "That's the 14-minute design. It can't meet the SLA.",
      "Correct. Parallel workers meet the time limit, and the integration pass catches cross-module breaks.",
      "Without a cross-file pass, bugs between batches stay hidden.",
      "Small files can hold serious bugs. Skipping them gives up thoroughness."
    ],
    "correct": 1,
    "answer": "Parallel per-file workers give every file focused local review and meet the four-minute SLA. A separate cross-file integration pass then checks interfaces and data flow between modules, which is where the missed regression lived. A sequential chain is too slow, fixed batches without synthesis miss bugs between batches, and reviewing only large files skips real risk.",
    "doc": {
      "label": "Workflows: Review every changed file and write one summary",
      "url": "https://code.claude.com/docs/en/workflows#review-every-changed-file-and-write-one-summary"
    }
  },
  {
    "id": 553,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 5,
    "task": "2.1",
    "question": "Your CI review agent has three custom GitHub tools: fetch_pr_diff, post_inline_comment and update_pr_status. All three are described as \"Interact with the pull request on GitHub.\" During runs, the agent often uses update_pr_status to leave line-level suggestions, and calls post_inline_comment with empty content to refresh the diff. Developers see empty comments and missing suggestions. What fixes this misrouting most reliably?",
    "options": [
      "Merge all three into one manage_pull_request tool with an optional action string, so the agent only has one endpoint.",
      "Add a CI wrapper that catches failed GitHub calls and retries the same arguments against the other tools in turn.",
      "Rewrite each description to state its exact purpose, required inputs, side effects, and when to use the other two.",
      "Keep the short descriptions, and add a numbered list of tool-selection reminders to the end of every diff."
    ],
    "optionNotes": [
      "That hides the choice in a parameter instead of explaining it.",
      "Retrying on the wrong tools adds noise and can post unwanted side effects.",
      "Correct. Distinct descriptions are how Claude picks the right tool.",
      "Reminders buried in diffs are noise, and the descriptions stay ambiguous."
    ],
    "correct": 2,
    "answer": "Tool descriptions are the main signal Claude uses to choose. Rewriting fetch_pr_diff, post_inline_comment and update_pr_status with distinct purposes, inputs, side effects and boundaries fixes the misrouting at its source. A merged tool, retries across tools, or reminders inside diffs leave the ambiguity in place.",
    "doc": {
      "label": "Troubleshooting tool use: Claude calls the wrong tool",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/troubleshooting-tool-use#claude-calls-the-wrong-tool"
    }
  },
  {
    "id": 554,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 5,
    "task": "2.4",
    "question": "Your team wants every CI runner and every local developer checkout to use the same repository-scoped GitHub MCP server, defined in .mcp.json, so Claude Code can read pull request metadata and post review comments. Security policy forbids committing personal access tokens or runner secrets to version control. CI runners are short-lived containers created fresh for each job. How should you configure authentication?",
    "options": [
      "Commit .mcp.json using ${GITHUB_TOKEN} expansion, and supply the token from CI runner secrets and each local environment.",
      "Leave .mcp.json out of version control, and have each developer and CI job register the server interactively at startup.",
      "Commit a scoped service token in .mcp.json, and add a .claude/rules/ instruction telling Claude not to display the file.",
      "Define the server in ~/.claude.json on one build machine, and copy that home folder into each short-lived CI container."
    ],
    "optionNotes": [
      "Correct. One shared configuration, with secrets supplied by each environment.",
      "Interactive setup doesn't work in automated CI jobs.",
      "The token is still committed, and a prompt rule doesn't protect it.",
      "That's fragile, and user-level files aren't how shared project tooling is distributed."
    ],
    "correct": 0,
    "answer": "Commit a project-scoped .mcp.json that uses ${GITHUB_TOKEN} environment variable expansion. Every CI runner and checkout gets the same configuration, and the token comes from CI secrets or the developer's own environment. Interactive setup breaks automation, a committed token violates policy whatever the prompt says, and syncing a user-level file into containers is fragile.",
    "doc": {
      "label": "Claude Code MCP: Environment variable expansion in .mcp.json",
      "url": "https://code.claude.com/docs/en/mcp#environment-variable-expansion-in-mcp-json"
    }
  },
  {
    "id": 556,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.3",
    "question": "Your monorepo's CI review job applies strict IAM least-privilege and token-validation checks to infra/terraform/** and services/auth/**. Those guidelines are 400 lines long and currently load for every pull request, and unrelated React and CSS changes now get security false positives, such as warnings about token handling in a button style. How should you scope these review rules?",
    "options": [
      "Keep the guidelines in the root CLAUDE.md, and add a heading saying the security section applies only to auth and infra files.",
      "Move the auth and infrastructure guidelines into .claude/rules/ files with paths globs matching those folders.",
      "Copy the full repository CLAUDE.md into every folder under services/auth/, and remove the root file.",
      "Have a CI script add the security guidelines to the prompt when the branch name contains auth or infra."
    ],
    "optionNotes": [
      "All 400 lines still load for every pull request.",
      "Correct. The checks load only when matching files are reviewed.",
      "Copies drift, and other packages lose their shared rules.",
      "Branch names miss auth changes made on other branches."
    ],
    "correct": 1,
    "answer": "Putting the security guidelines in .claude/rules/ files with paths globs such as infra/terraform/** and services/auth/** loads them only when matching files are reviewed, so frontend pull requests stay clean. A heading in the root file doesn't stop loading, copying configs causes drift, and branch-name checks miss changes on other branches.",
    "doc": {
      "label": "Claude Code best practices: Scope rules to one part of the codebase",
      "url": "https://code.claude.com/docs/en/best-practices#scope-rules-to-one-part-of-the-codebase"
    }
  },
  {
    "id": 557,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.4",
    "question": "Your CI pipeline runs a fast, well-scoped check on every pull request: verify that newly added REST endpoints have OpenAPI annotations and unit tests. A teammate proposes turning on Claude Code's interactive plan mode for this job, so Claude stops to confirm its review plan before looking at the diff. The pipeline runs unattended on short-lived runners. How should you structure the job instead?",
    "options": [
      "Enable plan mode and pipe a stream of \"yes\" into standard input, so the runner approves every planning pause.",
      "Use interactive plan mode for pull requests over 100 lines, and direct execution only for documentation changes.",
      "Run the check directly in headless mode, because its scope is well defined and CI runners can't approve plans.",
      "Start the job in plan mode with a two-minute timeout, then treat the partial plan output as the check's result."
    ],
    "optionNotes": [
      "That defeats the point of plan mode and is fragile.",
      "Size doesn't change the fact that nobody is there to approve.",
      "Correct. A clear, automated check should just run.",
      "A cut-off plan isn't a review result."
    ],
    "correct": 2,
    "answer": "Interactive plan mode is for complex, ambiguous changes where a person reviews the approach before execution. A well-defined CI check for annotations and tests should run directly in headless mode, so it completes without waiting for approval. Piping yes, gating by size, or treating a timed-out plan as the result all misuse the mode.",
    "doc": {
      "label": "Claude Code best practices: Run Claude from a script",
      "url": "https://code.claude.com/docs/en/best-practices#run-claude-from-a-script"
    }
  },
  {
    "id": 558,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.5",
    "question": "Your CI test-generation job writes unit tests for new payment-rounding functions, then runs pytest to check them. Two generated tests fail: one with an AssertionError showing Decimal('10.05') != Decimal('10.06'), and one with a mock fixture error. Telling Claude \"some tests failed, please fix them\" produced unrelated rewrites of passing tests. What feedback improves the next pass?",
    "options": [
      "Give Claude Code the exact pytest failure output, the failing test names, and the expected half-even rounding rule.",
      "Delete the generated test file, and re-run the original prompt until a fresh draft happens to pass pytest.",
      "Tell Claude Code to wrap the failing assertions in try-except blocks, so the pipeline stays green for now.",
      "Attach the full logs of the passing tests with the generic failure notice, so Claude can work out what broke."
    ],
    "optionNotes": [
      "Correct. Specific failures and the rule point to exactly what to fix.",
      "That throws away working tests and relies on luck.",
      "That fakes a passing build and hides real bugs.",
      "Passing logs don't show what failed or why."
    ],
    "correct": 0,
    "answer": "Iteration works best when Claude gets concrete, checkable failure signals. The exact pytest output, the failing test names and the expected half-even rounding rule let Claude fix the specific assertion and fixture problems. Regenerating blindly wastes good tests, try-except hides failures, and passing-test logs don't explain the failures.",
    "doc": {
      "label": "Claude Code best practices: Write a specific prompt",
      "url": "https://code.claude.com/docs/en/best-practices#write-a-specific-prompt"
    }
  },
  {
    "id": 559,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.6",
    "question": "Your GitHub Actions workflow runs claude -p --output-format json to review pull requests. The script that posts inline annotations still breaks about one run in five, because the result inside the JSON switches between markdown bullet lists and objects with differently named fields, such as file in one run and path in the next. Which invocation gives the script a reliable contract?",
    "options": [
      "Replace --output-format json with --output-format text, and pull out file paths and line numbers with regex.",
      "Keep -p --output-format json, and add a retry loop that re-runs Claude until jq finds the expected keys.",
      "Remove -p so Claude runs interactively in a pseudo-terminal and writes a JSON file into the workspace.",
      "Combine -p and --output-format json with --json-schema that defines the required path, line, severity and message fields."
    ],
    "optionNotes": [
      "Regex over text is more fragile, not less.",
      "Retries without a schema still produce inconsistent keys, at extra cost.",
      "Without -p the job can hang waiting for input.",
      "Correct. The schema enforces the exact fields the script needs."
    ],
    "correct": 3,
    "answer": "-p with --output-format json wraps the run in a JSON envelope, but the content inside can vary. Adding --json-schema enforces the exact structure, path, line, severity and message, that the posting script needs. Regex over text is fragile, retries without a schema stay inconsistent, and removing -p causes interactive hangs.",
    "doc": {
      "label": "Run Claude Code programmatically: Get structured output",
      "url": "https://code.claude.com/docs/en/headless#get-structured-output"
    }
  },
  {
    "id": 560,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.6",
    "question": "Your CI coverage bot opens follow-up test pull requests whenever branch coverage drops below 80%. Right now the job gives Claude Code only the git diff of the changed production module. About 60% of the tests it proposes repeat checks already in orders.spec.ts, while the uncovered error branch, a payment gateway timeout, gets no test at all. What context change fixes this?",
    "options": [
      "Pass only the changed module's exported function signatures, and ask Claude to maximize branch coverage.",
      "Include the existing test files with the diff and coverage gap, so Claude targets what's uncovered.",
      "Run a script after generation that deletes any new test whose title matches an existing test's title.",
      "Supply the repository's package.json and CI workflow file, so Claude knows which test runner runs the suite."
    ],
    "optionNotes": [
      "Signatures don't show which tests already exist.",
      "Correct. Claude can avoid duplicates and aim at the missing branch.",
      "That filters some duplicates but still doesn't write the missing test.",
      "Knowing the runner doesn't show what's already tested."
    ],
    "correct": 1,
    "answer": "Without seeing existing tests, Claude proposes the usual happy-path and edge-case tests, which overlap with orders.spec.ts. Including the existing test files with the diff and the coverage report lets it skip duplicates and target the uncovered timeout branch. Signatures, title filters and runner configuration don't provide that view.",
    "doc": {
      "label": "Common workflows: Work with tests",
      "url": "https://code.claude.com/docs/en/common-workflows#work-with-tests"
    }
  },
  {
    "id": 561,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 5,
    "task": "3.6",
    "question": "Your team is moving from ad-hoc local Claude Code runs to an automated CI pull request review. Today, developers ask the same coding session that wrote a patch to review it, and the reviews rarely find anything. CI currently prints the review as unstructured prose into the build log, where few people look. Which TWO pipeline practices address both weaknesses? (Select TWO.)",
    "options": [
      "Run the CI review in a fresh session with no access to the author's reasoning.",
      "Resume the author's named session in CI with --resume, so the reviewer remembers every implementation trade-off.",
      "Print plain-text review summaries to standard output, and save them as downloadable CI artifacts for manual reading.",
      "Run Claude Code headless with JSON schema output, so CI can post inline comments.",
      "Only review pull requests that fail unit tests, so passing builds skip the review overhead."
    ],
    "optionNotes": [
      "Correct. An independent reviewer isn't anchored to the author's choices.",
      "That keeps the same self-review blind spot.",
      "That keeps findings in prose that nobody acts on.",
      "Correct. Structured output can be posted automatically.",
      "Passing tests don't mean the code has no problems."
    ],
    "correct": [
      0,
      3
    ],
    "answer": "A fresh, independent review session removes the blind spot that comes from keeping the generation reasoning, and running headless with JSON schema output lets CI post findings as inline comments instead of burying them in logs. Resuming the author's session keeps the bias, plain-text artifacts aren't actionable, and skipping passing builds misses issues.",
    "doc": {
      "label": "Claude Code best practices: Run sessions in parallel",
      "url": "https://code.claude.com/docs/en/best-practices#run-sessions-in-parallel"
    }
  },
  {
    "id": 562,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.1",
    "question": "Engineers report that 55% of your CI review bot's comments are naming nitpicks and import-order suggestions that Prettier already enforces. Those comments bury real null-dereference bugs, two of which reached production last quarter after being missed in the noise. The prompt currently says \"Focus on important code quality issues.\" Which prompt revision best raises the review's precision?",
    "options": [
      "Add a limit telling the reviewer to post at most three comments per pull request, so only the top observations appear.",
      "Raise the minimum severity label from medium to critical, while leaving the defect definitions unchanged.",
      "List the defect types to report, such as null safety and auth bypasses, and exclude formatting and naming preferences.",
      "Ask the reviewer to go over every diff line twice and keep only comments that appear in both passes."
    ],
    "optionNotes": [
      "A cap can drop real bugs in favor of nitpicks.",
      "Undefined severity still leaves the model guessing what's critical.",
      "Correct. Explicit categories remove the nitpicks and keep the bugs.",
      "Repetition doesn't define which issues matter."
    ],
    "correct": 2,
    "answer": "\"Focus on important issues\" doesn't define any boundary. Explicitly listing the defect types to report, such as null dereferences and auth bypasses, and the categories to skip, such as formatting and naming already handled by Prettier, raises precision directly. Comment caps, undefined severity cutoffs and repeated passes don't define what matters.",
    "doc": {
      "label": "Customize Code Review: Choose what to write in REVIEW\\.md",
      "url": "https://code.claude.com/docs/en/code-review-customize#choose-what-to-write-in-review-md"
    }
  },
  {
    "id": 563,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.1",
    "question": "Your CI reviewer tracks four defect categories. The SQL-injection and race-condition checks hold 92% precision, but the new \"N+1 query\" category has a 68% false-positive rate, mostly on ORM batch loaders that are actually fine. Engineers have started muting the bot entirely. Which TWO actions best protect the team's trust while fixing the N+1 check? (Select TWO.)",
    "options": [
      "Pause the whole CI reviewer, all four categories, until every category is above 90% precision.",
      "Turn off the N+1 category in CI for now, so developers keep trusting the accurate security and concurrency alerts.",
      "Downgrade all N+1 findings to info severity, while still posting them as inline comments on every pull request.",
      "Tell the reviewer to report N+1 queries only when it feels very confident, keeping the existing criteria.",
      "Refine the N+1 criteria with concrete batch-loader counterexamples, and check precision offline before turning it back on."
    ],
    "optionNotes": [
      "That throws away the accurate security and concurrency checks too.",
      "Correct. That removes the noise without losing the good checks.",
      "The noise is still posted, so trust keeps falling.",
      "Vague confidence instructions don't fix bad criteria.",
      "Correct. That fixes the cause before the category returns."
    ],
    "correct": [
      1,
      4
    ],
    "answer": "One noisy category can destroy trust in the whole reviewer. Temporarily disabling only the N+1 category keeps the accurate security and concurrency checks, and refining its criteria with concrete batch-loader counterexamples, validated offline, fixes the cause. Pausing everything loses good coverage, info-level noise is still noise, and vague confidence doesn't fix criteria.",
    "doc": {
      "label": "Customize Code Review: Choose what to write in REVIEW\\.md",
      "url": "https://code.claude.com/docs/en/code-review-customize#choose-what-to-write-in-review-md"
    }
  },
  {
    "id": 564,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.2",
    "question": "Your CI reviewer's prose rubric already excludes style nitpicks and asks it to focus on concurrency bugs. Even so, it flags harmless Go mutex naming conventions, while missing subtle check-then-act races in HTTP handlers, where code checks a value and then acts on it without holding a lock. One such race caused duplicate payments last month. What prompt addition best calibrates this boundary?",
    "options": [
      "Add a few contrasting examples of real check-then-act races and harmless naming styles, each with a short reason.",
      "Expand the rubric with two pages of Go concurrency theory and a glossary of synchronization primitives.",
      "Add 25 past pull request diffs that contain confirmed races, without any examples of things not to report.",
      "Require the model to give a numeric concurrency-risk score from 1 to 100 for every Go function in the diff."
    ],
    "optionNotes": [
      "Correct. Contrasting examples show exactly what to report and what to skip.",
      "Theory doesn't show the model where this team's line is.",
      "With only positive examples, the model can't learn what to skip.",
      "An uncalibrated score doesn't define the boundary."
    ],
    "correct": 0,
    "answer": "When prose rules leave an ambiguous boundary, two to four targeted examples contrasting real check-then-act races with harmless Go naming styles, each with a short reason, calibrate the decision. Long theory sections, positive-only examples and uncalibrated scores don't show what should and shouldn't be reported.",
    "doc": {
      "label": "Prompting best practices: Use examples effectively",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#use-examples-effectively",
      "note": "The docs suggest 3 to 5 examples; the exam guide says 2 to 4."
    }
  },
  {
    "id": 565,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.3",
    "question": "Your CI annotation schema defines suggested_fix as a required, non-empty string for every finding. When Claude finds an architectural problem, such as a missing database transaction boundary that spans several files, it invents a broken one-line patch just to fill the field. Developers have applied two of these patches and broken builds. How should you update the schema?",
    "options": [
      "Remove suggested_fix from the schema entirely, so developers never get automatic patch suggestions.",
      "Keep suggested_fix required, and tell Claude in the prompt to write TBD whenever a fix spans several files.",
      "Drop strict schema validation, and let Claude leave out any field whenever a patch feels uncertain.",
      "Make suggested_fix nullable, so Claude returns null when no safe local patch exists."
    ],
    "optionNotes": [
      "That loses the useful fixes for simple, local bugs.",
      "A placeholder string complicates every consumer of the field.",
      "That gives up the structure the posting script relies on.",
      "Correct. Structure stays strict, and Claude has an honest empty answer."
    ],
    "correct": 3,
    "answer": "A required non-empty suggested_fix pushes the model to invent broken patches when a problem needs a multi-file change. Making the field nullable keeps strict validation while letting Claude return null when no safe local patch exists. Removing the field loses good patches, placeholder strings complicate consumers, and dropping validation loses the structure.",
    "doc": {
      "label": "Agent SDK structured outputs: Example: TODO tracking agent",
      "url": "https://code.claude.com/docs/en/agent-sdk/structured-outputs#example-todo-tracking-agent"
    }
  },
  {
    "id": 566,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.5",
    "question": "Your platform team runs three Claude-powered CI workflows: a blocking pull-request security gate with a target of under 90 seconds, a weekly audit of deprecated APIs across 400 services, and a nightly report on gaps in test coverage, delivered before the morning standup. Finance wants to cut the Claude bill without slowing developers down. How should you route these workloads?",
    "options": [
      "Send all three through the Message Batches API, and have the merge queue poll each batch until it finishes.",
      "Batch the weekly audit and the nightly report, and keep the pull-request gate synchronous.",
      "Keep all three on synchronous calls, because the Message Batches API doesn't support structured JSON output.",
      "Move only the blocking gate to the Message Batches API during busy afternoons, and run the nightly jobs synchronously."
    ],
    "optionNotes": [
      "Merges would wait up to 24 hours on the security gate.",
      "Correct. The two scheduled jobs can wait, and the gate can't.",
      "Batches support structured output, so this gives up savings for nothing.",
      "That's backward: the blocking step gets the slow path."
    ],
    "correct": 1,
    "answer": "The Message Batches API gives about 50% lower cost for work that can wait up to 24 hours, which fits the weekly audit and the nightly report. A blocking pre-merge gate with a 90-second target has to stay synchronous, because batches have no latency guarantee. Batches support structured output.",
    "doc": {
      "label": "Message Batches: How the Message Batches API works",
      "url": "https://platform.claude.com/docs/en/build-with-claude/batch-processing#how-the-message-batches-api-works"
    }
  },
  {
    "id": 567,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 5,
    "task": "4.6",
    "question": "On release-branch pull requests, your CI pipeline produces 35 candidate findings across security, performance and reliability. The on-call staff engineer has only 15 minutes to go through them before deployment. Right now, every finding is shown in file-path order with the same weight, and last week a real security issue sat in position 31. Which change best directs the engineer's limited time?",
    "options": [
      "Cut the output to the first ten findings in alphabetical file order, so the engineer always reviews a fixed list.",
      "Sort findings by the word count of their explanations, assuming longer comments mean higher risk.",
      "Add a pass that rechecks each finding, gives it a confidence level and ranks likely issues first.",
      "Merge all 35 findings into one summary paragraph without file locations, so the review takes under five minutes."
    ],
    "optionNotes": [
      "Findings in later files would never be seen.",
      "Length rewards wordy false positives, not real bugs.",
      "Correct. Likely real bugs rise to the top of the 15 minutes.",
      "Without locations, the engineer can't act on anything."
    ],
    "correct": 2,
    "answer": "A verification pass that rechecks each candidate against the diff and assigns a confidence level lets CI rank the most likely defects first, so scarce senior time goes where it matters. Alphabetical truncation misses bugs in later files, sorting by length rewards wordy false positives, and a single summary without locations can't be acted on.",
    "doc": {
      "label": "Code Review: How reviews work",
      "url": "https://code.claude.com/docs/en/code-review#how-reviews-work"
    }
  },
  {
    "id": 568,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 5,
    "task": "5.1",
    "question": "A pull request updates two dependencies and changes 30 lines of TypeScript business logic. But the raw git diff sent to your CI review job is 18,000 lines long, because of package-lock.json, minified dist/ bundles and vendored assets. Claude misses a real bug in the 30-line logic change, which reaches production. What context-management step prevents this?",
    "options": [
      "Leave lockfiles, compiled build output and vendored folders out of the diff before it goes into the review context.",
      "Keep the full 18,000-line diff, and tell Claude in the system prompt to skip lockfiles and minified bundles in its head.",
      "Cut the raw git diff after its first 2,000 lines from the top, so the review input always stays small.",
      "Pass only the commit message and the list of changed file names whenever a pull request goes over 5,000 diff lines."
    ],
    "optionNotes": [
      "Correct. The review then focuses on the 30 lines that matter.",
      "The noise is still in context and still dilutes attention.",
      "That could cut off the very lines that changed.",
      "Without the code, there's nothing to review."
    ],
    "correct": 0,
    "answer": "Large generated diffs like package-lock.json, minified dist/ bundles and vendored assets crowd out small handwritten changes and make the review less accurate. Filtering those paths out before building the review input keeps the context on the 30-line change. Telling the model to skip them still leaves the noise, and cutting at a line count or dropping the code loses what matters.",
    "doc": {
      "label": "Large codebases: Block reads of generated and vendored code",
      "url": "https://code.claude.com/docs/en/large-codebases#block-reads-of-generated-and-vendored-code"
    }
  },
  {
    "id": 569,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 5,
    "task": "5.4",
    "question": "A pull request in your 2,000-file monorepo changes the return type of parseInvoiceTotal() from number to Money | null. Your CI reviewer needs to check whether the callers in other services handle null safely. But loading entire service directories into the main review context makes it less accurate on the diff itself, and last time it missed a bug in the changed lines. How should the reviewer gather the caller context?",
    "options": [
      "Join every file from the services that import the billing package into the main review prompt before reviewing.",
      "Limit the reviewer to the changed lines alone, and ask human reviewers to search for broken callers by hand.",
      "Have the main review agent read every file under src/ in turn, until it finds all references to parseInvoiceTotal().",
      "Use targeted Grep and Read, or an Explore subagent, to check only the call sites."
    ],
    "optionNotes": [
      "That floods the review context, which is the problem already seen.",
      "Broken callers outside the diff would be missed by the bot.",
      "Reading everything floods the context even more.",
      "Correct. The reviewer sees the callers without the noise."
    ],
    "correct": 3,
    "answer": "In a large monorepo, targeted Grep and Read calls, or handing caller discovery to an isolated Explore subagent, let the reviewer check only the exact call sites while keeping the main review context lean. Loading whole directories or scanning all of src/ floods the context, and reviewing only the diff misses broken callers.",
    "doc": {
      "label": "Subagents: Built-in subagents",
      "url": "https://code.claude.com/docs/en/sub-agents#built-in-subagents"
    }
  },
  {
    "id": 570,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 5,
    "task": "5.5",
    "question": "Your engineering director wants to make your CI review bot a required merge gate that blocks pull requests automatically, because its overall precision across all findings is 91%. Before you turn that on, you look at the dismissal logs and suspect that its accuracy varies a lot by type of defect. One noisy category could block good pull requests all day. What check is required before turning on blocking?",
    "options": [
      "Track the total comments posted each week, and turn on blocking once the average per pull request drops below five.",
      "Measure precision and false-positive rates for each finding category, so a noisy check can't hide behind a high average.",
      "Measure overall precision over the last 1,000 pull requests, and block whenever overall accuracy stays above 90%.",
      "Compare average CI job runtime before and after enabling the bot, to confirm the merge queue stays within its time budget."
    ],
    "optionNotes": [
      "Comment volume says nothing about accuracy.",
      "Correct. Only reliable categories should be allowed to block.",
      "A bigger overall figure can still hide one noisy category.",
      "Runtime doesn't show whether blocks are justified."
    ],
    "correct": 1,
    "answer": "Overall precision can hide a weak defect category behind high-volume accurate ones, which would block good merges unfairly once blocking is on. Measuring precision and false-positive rates for each category shows which checks are reliable enough to block. Comment counts, bigger averages and runtime don't measure that.",
    "doc": {
      "label": "Ticket routing guide: Establish success criteria",
      "url": "https://platform.claude.com/docs/en/about-claude/use-case-guides/ticket-routing#establish-success-criteria"
    }
  },
  {
    "id": 571,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 5,
    "task": "5.5",
    "question": "Your CI review pipeline approves low-risk pull requests automatically when Claude reports high confidence and finds nothing critical. Higher-risk changes go to engineers. After two months, the security lead wants proof that the automation isn't missing silent regressions or quietly passing uncertain security alerts. Which TWO practices should you put in place? (Select TWO.)",
    "options": [
      "Approve every pull request whose unit tests pass, and keep human review only for builds that fail to compile.",
      "Lower the confidence threshold for security findings, so uncertain alerts are dropped instead of slowing merges.",
      "Send low-confidence security findings to required human review, instead of letting them pass automatically.",
      "Audit only pull requests that already caused production incidents, since clean deployments prove the reviewer works.",
      "Have people regularly audit a stratified sample of auto-approved pull requests, to find silent misses and drift."
    ],
    "optionNotes": [
      "Passing tests don't catch every regression or security issue.",
      "That hides exactly the alerts the security lead is worried about.",
      "Correct. Uncertain high-impact alerts get a person's eyes.",
      "Silent misses don't always cause incidents right away.",
      "Correct. That measures what the automation lets through."
    ],
    "correct": [
      2,
      4
    ],
    "answer": "Safe automatic approval needs both escalation of uncertain cases and ongoing checks against real outcomes. Sending low-confidence security findings to human review stops uncertain high-impact risks passing automatically, and auditing a stratified sample of approved pull requests uncovers silent misses and drift. Tests alone, dropping alerts or auditing only incidents leave gaps.",
    "doc": {
      "label": "Ticket routing guide: Establish success criteria",
      "url": "https://platform.claude.com/docs/en/about-claude/use-case-guides/ticket-routing#establish-success-criteria"
    }
  },
  {
    "id": 572,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.2",
    "question": "Your extraction system uses one agent whose prompt holds the schemas, rules and validation tools for contracts, invoices and receipts together. In production, it applies receipt tax rules to vendor contracts and drops line-item fields from invoices about 8% of the time. Each document is only ever one type, and the three types have very different rules. How should you restructure the system?",
    "options": [
      "Merge the three schemas into one combined JSON structure, so the agent fills in whichever subset of fields applies to each file.",
      "Add a coordinator that classifies each document and sends it to a dedicated contract, invoice or receipt subagent.",
      "Run all three extraction prompts in a chain on every document, with each stage overwriting only its own type's fields.",
      "Add separate rule sections and more worked examples for every cross-document edge case to the single agent's prompt."
    ],
    "optionNotes": [
      "One big schema keeps all three rule sets in the same context, which is where the mix-ups come from.",
      "Correct. Each specialist only sees the rules and schema for its own document type.",
      "Every document still meets every rule set, and the cost triples for no gain.",
      "A longer prompt keeps the rules competing in one context. The mix-ups continue."
    ],
    "correct": 1,
    "answer": "A coordinator classifies each incoming document and delegates it to a specialist subagent with only that type's rules, schema and tools. Keeping all three types in one schema or one ever-longer prompt keeps the interference, and chaining every specialist on every file wastes compute while still exposing each document to the wrong rules.",
    "doc": {
      "label": "Multiagent orchestration: What to delegate",
      "url": "https://platform.claude.com/docs/en/managed-agents/multiagent-orchestration#what-to-delegate"
    }
  },
  {
    "id": 573,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.4",
    "question": "Your extraction pipeline posts approved vendor invoices into the company's ERP through a post_erp_invoice tool. The system prompt tells Claude to check that line items plus tax equal the grand total before calling the tool. Still, 2% of multi-currency invoices reach the ERP with totals that don't match, and each one takes accounting about an hour to reverse. What control prevents these bad writes?",
    "options": [
      "Add a second instruction requiring Claude to write out its arithmetic in a reasoning block before it calls post_erp_invoice.",
      "Set temperature to zero and add five worked examples of multi-currency reconciliation to the system prompt.",
      "Add a validation gate in the orchestration code that checks the totals itself and blocks post_erp_invoice on a mismatch.",
      "Run an hourly audit job that finds new ERP invoices with mismatched totals and flags them for reversal."
    ],
    "optionNotes": [
      "Showing the work can reduce errors, but the write still happens whenever the model decides it should.",
      "Both make mistakes less likely. Neither stops a mismatched invoice from being posted.",
      "Correct. Checking the math in code before the write guarantees no mismatched invoice gets through.",
      "That finds bad invoices after they're posted, which is the costly reversal you want to avoid."
    ],
    "correct": 2,
    "answer": "A hard business rule like invoice reconciliation belongs in a programmatic gate, not a prompt. Summing line items and tax in code before allowing post_erp_invoice guarantees that no mismatched invoice is written. Asking for visible reasoning or lowering temperature still fails sometimes, and an audit after the write only finds the problem once it has happened.",
    "doc": {
      "label": "Claude Code best practices: Deterministic and non-deterministic instructions",
      "url": "https://code.claude.com/docs/en/best-practices#deterministic-and-non-deterministic-instructions"
    }
  },
  {
    "id": 574,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.5",
    "question": "Your extraction pipeline's extraction tool returns raw currency strings like \"EUR 1.250,50\" and dates like \"14-Mar-26\". The prompt tells Claude to normalize them, and it usually does. But every few hundred documents it misses one, and the warehouse loader rejects the whole record. The data team wants standard ISO dates and decimal amounts every time. How should you enforce this?",
    "options": [
      "Register a PostToolUse hook on the extraction tool that parses currency strings into decimals and dates into ISO 8601.",
      "Add a second model pass after every extraction call to rewrite dates and currency amounts into standard strings.",
      "Add regex patterns and locale conversion tables for every supported regional format to the extraction tool's description.",
      "Let the warehouse loader accept raw strings as text columns, and run nightly SQL queries to reformat the values."
    ],
    "optionNotes": [
      "Correct. Parsing in code produces the same standard output for every record.",
      "A second model pass is still probabilistic and adds cost.",
      "More instructions in a description still leave conversion to the model.",
      "That lets malformed values into downstream reports until the nightly job runs."
    ],
    "correct": 0,
    "answer": "A PostToolUse hook intercepts the extraction tool's output and runs deterministic parsing code that turns locale-formatted amounts into decimals and dates into ISO 8601 before anything moves downstream. A second model pass or richer tool descriptions stay probabilistic, and nightly SQL cleanup lets bad values spread first.",
    "doc": {
      "label": "Agent SDK hooks: Outputs",
      "url": "https://code.claude.com/docs/en/agent-sdk/hooks#outputs"
    }
  },
  {
    "id": 575,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "scenario": 6,
    "task": "1.7",
    "question": "Your extraction system runs a four-stage workflow, classify, extract, reconcile and export, across a 1,200-document audit packet. When the container restarted at document 840 last week, the workflow started again from document 1. It burned three hours of compute and wrote duplicate rows into the export target, which took a day to clean up. What design makes the workflow survive restarts?",
    "options": [
      "Raise the container's memory limit and idle timeout, so long audit packets finish within a single uninterrupted process.",
      "Keep the full agent conversation in an in-memory cache, and replay the message array from turn zero after a restart.",
      "Split the 1,200 documents into 12 separate cron jobs that run one per hour without sharing any completion state.",
      "Save each document's completed stage, extracted data and status to a structured manifest, and resume from unfinished items."
    ],
    "optionNotes": [
      "That makes restarts rarer, but they still happen, and the next one starts from zero again.",
      "Memory is lost on restart, and replaying from the start is the problem itself.",
      "Without shared state, no job knows what another finished, so duplicates remain.",
      "Correct. A manifest tells the restarted run exactly what's done and what's left."
    ],
    "correct": 3,
    "answer": "Saving structured state to a progress manifest after each document stage gives a restarted run an exact record of what's finished and what's pending, so it skips completed work and doesn't export duplicates. Larger containers only delay the problem, in-memory state disappears on restart, and independent cron jobs can't coordinate what's done.",
    "doc": {
      "label": "Prompting best practices: State management best practices",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#state-management-best-practices"
    }
  },
  {
    "id": 576,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 6,
    "task": "2.2",
    "question": "Your OCR and PDF-parser MCP server already sets isError true when parsing fails, but the response body only says \"parse failed\". So your extraction agent retries password-protected or corrupt PDFs until it hits the retry cap, while it escalates temporary OCR timeouts to a human on the first try. Reviewers are flooded with documents that would have parsed on a second attempt. How should the tool report errors?",
    "options": [
      "Set isError false on timeouts and return an empty string, so the agent treats a timeout as a blank page and moves on.",
      "Return structured metadata with isError true, including errorCategory and isRetryable, so timeouts retry and corrupt PDFs escalate.",
      "Retry every failure five times inside the server, and only return isError true after all five attempts have failed.",
      "Put an HTTP status code inside the error text, and tell the agent in the system prompt to read the number at the start."
    ],
    "optionNotes": [
      "That records real pages as blank and hides the failure.",
      "Correct. The agent can tell which failures are worth retrying.",
      "That wastes time retrying corrupt files that can never parse.",
      "That's a fragile text convention instead of a structured field."
    ],
    "correct": 1,
    "answer": "Structured error metadata with isError true, specifically errorCategory and isRetryable, lets the extraction agent retry transient OCR timeouts and escalate corrupt or locked PDFs at once. Clearing isError hides failures as empty pages, blind server retries waste time on files that will never parse, and status codes buried in text are fragile.",
    "doc": {
      "label": "Agent SDK custom tools: Handle errors",
      "url": "https://code.claude.com/docs/en/agent-sdk/custom-tools#handle-errors"
    }
  },
  {
    "id": 578,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 6,
    "task": "3.1",
    "question": "Six engineers use Claude Code to maintain your extraction system. Every new session forgets the repository's naming rule for nullable schema fields, the command that regenerates golden test fixtures, and the pytest validation suite that must pass before any commit. Engineers waste the first few minutes of each session restating these, and some forget. Where should these repository-wide conventions go?",
    "options": [
      "Document the naming rule, fixture command and pytest step in the repository's root CLAUDE.md.",
      "Create an on-demand skill in .claude/skills/ with the conventions, and ask engineers to call it before editing schemas.",
      "Store the conventions in each engineer's ~/.claude/CLAUDE.md, so every machine applies the same team rules.",
      "Add the conventions as a long comment at the top of the main extraction script, so Claude reads them when it opens it."
    ],
    "optionNotes": [
      "Correct. Rules every session needs belong in the shared root CLAUDE.md.",
      "Skills suit occasional procedures. These rules apply in every session.",
      "Six personal copies drift apart and miss new engineers.",
      "Sessions that don't open that file never see the comment."
    ],
    "correct": 0,
    "answer": "Conventions that apply to every session in the repository, like naming rules, fixture commands and required test suites, belong in the version-controlled root CLAUDE.md. Skills suit occasional procedures, personal files drift between teammates, and a file comment is missed whenever a session doesn't read that file.",
    "doc": {
      "label": "Memory and CLAUDE.md: When to add to CLAUDE.md",
      "url": "https://code.claude.com/docs/en/memory#when-to-add-to-claude-md"
    }
  },
  {
    "id": 579,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 6,
    "task": "3.4",
    "question": "Your extraction system needs to split a shared address string in its core JSON schema into separate street, city, postal_code and country fields. The change affects 34 downstream validators, normalizers and golden test fixtures. Previous Claude Code sessions that edited directly left broken imports and half-migrated validators, and it took two days to clean up. What workflow prevents partial refactors?",
    "options": [
      "Run Claude Code in auto-accept mode with a higher turn limit, so it can finish all 34 files without pausing.",
      "Edit the core schema first, commit the breaking change, then fix the failing validators one by one in follow-up prompts.",
      "Open four parallel sessions, each refactoring a different folder at the same time, without a shared spec.",
      "Start in plan mode to inspect all 34 affected files and review the migration order and test impact before editing."
    ],
    "optionNotes": [
      "More turns without a plan repeat the half-migrated state.",
      "That knowingly breaks the build and fixes it piecemeal.",
      "Uncoordinated sessions produce mismatched interfaces.",
      "Correct. A reviewed plan keeps a wide change coordinated."
    ],
    "correct": 3,
    "answer": "Plan mode is designed for multi-file changes with a wide reach: Claude Code reads all 34 affected files without changing them, proposes an ordered migration plan, and waits for approval before editing. Auto-accepting edits or splitting work across uncoordinated sessions risks mismatched interfaces, and committing the breaking schema first leaves the build broken.",
    "doc": {
      "label": "Manage costs: Work efficiently on complex tasks",
      "url": "https://code.claude.com/docs/en/costs#work-efficiently-on-complex-tasks"
    }
  },
  {
    "id": 580,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 6,
    "task": "3.6",
    "question": "Whenever engineers change an extraction prompt in a pull request, regressions on unusual invoices sometimes slip into production, like dropped tax lines on multi-currency invoices. You want CI to run Claude Code against a 50-document golden test set and fail the build automatically when accuracy drops below the current baseline. Nobody watches the CI runs. How should CI run Claude Code?",
    "options": [
      "Start an interactive Claude Code session in CI through a terminal wrapper, and grep its console output for the word \"pass\".",
      "Run Claude Code headless with -p and --output-format json, so CI reads structured accuracy figures to gate the build.",
      "Add a local git pre-commit hook that opens Claude Code interactively and asks the developer to check the results by eye.",
      "Run with -p and normal prose output, then use a shell regex to pull the percentages out of the sentences."
    ],
    "optionNotes": [
      "Interactive sessions can hang, and grepping console text is fragile.",
      "Correct. Non-interactive runs with machine-readable results.",
      "That depends on each developer and doesn't gate the build.",
      "Regex over prose breaks when the wording changes."
    ],
    "correct": 1,
    "answer": "Running Claude Code headless with -p and --output-format json, optionally with --json-schema, gives CI structured accuracy figures it can compare against the baseline to pass or fail the build. Scraping console text or prose is brittle, and an interactive local hook neither scales nor blocks merges.",
    "doc": {
      "label": "Run Claude Code programmatically: Get structured output",
      "url": "https://code.claude.com/docs/en/headless#get-structured-output"
    }
  },
  {
    "id": 582,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "Your extraction system parses international bills of lading with a strict tool schema, where broker_license_id is a required string and cargo_class is a five-value enum. Audits show Claude invents license numbers for direct shipments that used no broker, and forces lithium-battery cargo, which needs special handling, into \"general_freight\". Which TWO schema changes fix these failures? (Select TWO.)",
    "options": [
      "Make broker_license_id nullable or optional, so direct shipments can return null instead of an invented ID.",
      "Keep broker_license_id required, but add a pattern requiring ten digits so invented numbers follow real formats.",
      "Remove the cargo_class enum, and accept free text for every shipment to prevent wrong classifications.",
      "Add an \"other\" value to cargo_class with a nullable cargo_class_detail string for cargo outside the list.",
      "Set default values of \"general_freight\" for cargo_class and \"0000000000\" for broker_license_id when unsure."
    ],
    "optionNotes": [
      "Correct. Absence gets an honest answer.",
      "That makes the invented IDs look more convincing.",
      "That loses the categories downstream systems depend on.",
      "Correct. Unusual cargo gets an honest label plus a description.",
      "Defaults hide the problem and produce wrong data."
    ],
    "correct": [
      0,
      3
    ],
    "answer": "Making broker_license_id nullable lets Claude return null when there's no broker instead of inventing a string for a required field. Adding \"other\" with a nullable detail string to cargo_class keeps the enum's structure while capturing new cargo types accurately. Tighter patterns make fakes more convincing, free text loses structure, and defaults hide errors.",
    "doc": {
      "label": "Agent SDK structured outputs: Example: TODO tracking agent",
      "url": "https://code.claude.com/docs/en/agent-sdk/structured-outputs#example-todo-tracking-agent"
    }
  },
  {
    "id": 583,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.4",
    "question": "Your validator catches two kinds of failures on insurance claim forms. Some policy numbers are missing a required hyphen after the prefix. Some newly filed claims have no adjuster name, because no adjuster has been assigned yet. Right now, both kinds trigger three identical retries of the original prompt, which wastes tokens on the unassigned claims and repeats the formatting error. Which retry policy handles both cases?",
    "options": [
      "Retry format failures with the form, the failed extraction and the exact error, and skip retries for fields missing from the source.",
      "Raise the retry count to six for both kinds, and increase the temperature on each retry to get varied outputs.",
      "Skip retries for both kinds, and send every validation error straight to a human data-entry queue for manual keying.",
      "Send only the validation error message back on retry, without the source form, so the model fixes the JSON on its own."
    ],
    "optionNotes": [
      "Correct. Format errors can be fixed, an unassigned adjuster can't.",
      "More random tries don't fix the format, and can't find a name that isn't there.",
      "That gives up the easy automatic fix for the hyphen.",
      "Without the form, the model can't check the policy number."
    ],
    "correct": 0,
    "answer": "Validation-retry loops fix format errors when the follow-up includes the source document, the failed output and the exact validation error. No retry can recover information that isn't in the source, like an adjuster who hasn't been assigned, so those cases should skip retries. Higher temperature adds noise, sending everything to people wastes effort, and errors without the source can't be checked.",
    "doc": {
      "label": "Handle tool calls: Handling errors with is\\_error",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-errors-with-is-error"
    }
  },
  {
    "id": 584,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.4",
    "question": "Your expense-report pipeline uses strict tool schemas, so every record passes JSON validation. Even so, a quarterly audit finds reports where the itemized meals and lodging add up to $1,420, while the extracted stated_total reads $1,920 because of a blurry receipt scan. The audit team wants these mismatches caught before reimbursement. Which design catches them?",
    "options": [
      "Tighten the schema's number limits on stated_total, rejecting any report whose total is above a fixed dollar threshold.",
      "Switch tool_choice from \"any\" to the named extraction tool, so schema enforcement also checks the arithmetic.",
      "Add a prompt instruction reminding Claude to double-check its addition, without changing the schema at all.",
      "Extract a calculated_total from the items next to the stated_total, and flag any report where the two differ."
    ],
    "optionNotes": [
      "A fixed cap misses errors under the threshold and blocks large valid reports.",
      "No tool_choice setting checks arithmetic.",
      "A reminder isn't a check, and nothing would catch a miss.",
      "Correct. The mismatch becomes visible to code automatically."
    ],
    "correct": 3,
    "answer": "Strict tool schemas remove syntax and type errors, not mismatched values like items that disagree with a printed total. Extracting a calculated_total beside the stated_total and flagging differences makes arithmetic errors visible automatically. Fixed caps miss smaller errors, tool_choice can't check math, and a prompt reminder isn't verified.",
    "doc": {
      "label": "Structured outputs: Why use structured outputs",
      "url": "https://platform.claude.com/docs/en/build-with-claude/structured-outputs#why-use-structured-outputs"
    }
  },
  {
    "id": 585,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.5",
    "question": "Your extraction system sends 8,000 archived lease agreements to the Message Batches API each month. In the last run, 18 leases with many annexes failed for being larger than the request size limit. Separately, several finished extractions were saved to the wrong property rows in the database, and an analyst caught one rent figure on the wrong building. Which TWO changes make the batch pipeline reliable? (Select TWO.)",
    "options": [
      "Sort the input file by lease ID before sending, so the results file lines up row for row with the database keys.",
      "Match every finished result to its lease record by custom_id, not by its line in the results file.",
      "Resubmit all 8,000 leases after cutting every document down to its first ten pages, so no request can fail.",
      "Switch the archive from Message Batches to synchronous calls one at a time, so responses arrive in sending order.",
      "Find the 18 failures by custom_id, split those leases into smaller sections, and resubmit only them."
    ],
    "optionNotes": [
      "Results can come back in any order, whatever order they were sent in.",
      "Correct. That fixes results saved to the wrong rows.",
      "That loses content from every lease and redoes the ones that worked.",
      "That gives up the batch savings to fix a matching problem.",
      "Correct. Only the failures are fixed and sent again."
    ],
    "correct": [
      1,
      4
    ],
    "answer": "Batch results can come back out of order, so matching every result by custom_id prevents data landing on the wrong property. For the oversized documents, find them by custom_id, split only those leases into sections and resubmit just that subset. Sorting inputs doesn't fix result order, cutting every lease loses content, and synchronous calls give up the savings.",
    "doc": {
      "label": "Message Batches: Best practices for effective batching",
      "url": "https://platform.claude.com/docs/en/build-with-claude/batch-processing#best-practices-for-effective-batching"
    }
  },
  {
    "id": 586,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.2",
    "question": "Your extraction system processes scanned medical claims. Now and then, a handwritten edit crosses out a billed amount without initials, or two conflicting diagnosis codes are written side by side. Right now the agent guesses the more common value to keep the automation rate high. A compliance audit found 14 claims paid on guessed values, and the compliance lead wants a fix. What escalation design fixes this?",
    "options": [
      "Tell the agent to choose the lower billed amount on every conflicting claim, so overpayments never happen.",
      "Define explicit escalation rules for unreadable edits and conflicting values, and send those claims to people with both excerpts.",
      "Run each claim through Claude three times, and accept whichever code and amount appear in two of the three runs.",
      "Reject every claim with any handwriting on it, and email the provider to resubmit a typed digital form."
    ],
    "optionNotes": [
      "That's still a guess, just a cheaper one, and it underpays valid claims.",
      "Correct. Ambiguous sources go to a person instead of being guessed.",
      "A majority vote among guesses is still a guess.",
      "That rejects many claims whose handwriting is perfectly clear."
    ],
    "correct": 1,
    "answer": "When source documents are truly ambiguous or contradictory, the agent should escalate under explicit rules instead of guessing. Sending unreadable edits and conflicting codes to people, with the competing excerpts, protects compliance. Choosing the lower amount, voting across runs or rejecting all handwriting either keeps guessing or blocks valid claims.",
    "doc": {
      "label": "Ticket routing guide: Account specifically for expected edge cases",
      "url": "https://platform.claude.com/docs/en/about-claude/use-case-guides/ticket-routing#account-specifically-for-expected-edge-cases"
    }
  },
  {
    "id": 587,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.3",
    "question": "Your extraction job processes loan packets that contain PDF bank statements, Excel amortization schedules and scanned tax returns. Halfway through one packet, the spreadsheet parser service fails. Right now the pipeline stops the whole packet and throws away the PDF and tax fields it already extracted, so every failure means a full rerun. Underwriters are complaining about delays. What error-handling behavior is better?",
    "options": [
      "Return an empty array for the spreadsheet fields, and mark the whole packet as complete so underwriting isn't blocked.",
      "Pause the packet worker in a blocking loop until the spreadsheet parser recovers, holding all job connections open.",
      "Keep the finished PDF and tax fields, report partial progress, and mark the spreadsheet part as failed with error details.",
      "Pass the raw binary Excel bytes straight into Claude's text prompt, so the model tries to decode the spreadsheet itself."
    ],
    "optionNotes": [
      "Underwriters would see a packet that looks complete but isn't.",
      "That stalls the whole pipeline on one service.",
      "Correct. Only the failed part needs to be redone.",
      "Raw bytes aren't readable text, and the results would be unreliable."
    ],
    "correct": 2,
    "answer": "Good error handling keeps completed work from healthy parsers, reports partial progress and marks the failed spreadsheet part with its error details, so only that part needs recovery. Empty arrays marked complete hide missing data, blocking loops stall the pipeline, and raw binary bytes aren't a usable fallback.",
    "doc": {
      "label": "Handle tool calls: Handling errors with is\\_error",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-errors-with-is-error"
    }
  },
  {
    "id": 588,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.5",
    "question": "Your extraction system reports 97.4% overall field accuracy on a 4,000-document evaluation set that covers domestic invoices, credit memos and international customs declarations. Customs declarations are only 300 of the 4,000, and they include the hardest fields, such as tariff codes. Leadership wants to remove human review for all three document types next week. What must happen before automating approval?",
    "options": [
      "Break accuracy down by document type and by field, to check the average isn't hiding a failing segment.",
      "Expand the evaluation set to 10,000 domestic invoices, so the overall accuracy figure has a narrower confidence interval.",
      "Raise the model's self-reported confidence cutoff to 0.99 for all three types, without looking at error rates per field.",
      "Confirm that the 97.4% overall figure is above the team's 95% target, then turn off human review for every type."
    ],
    "optionNotes": [
      "Correct. Customs fields could be failing behind the average.",
      "More domestic invoices only make the average hide customs errors better.",
      "A cutoff without a breakdown still hides weak fields.",
      "That's the step that skips the check."
    ],
    "correct": 0,
    "answer": "An overall figure like 97.4% can hide serious failures in low-volume document types, such as customs declarations, or in hard fields like tariff codes, because easy, common fields dominate the average. Breaking accuracy down by document type and field has to come before reducing review. More domestic invoices, a higher cutoff or a target check don't show it.",
    "doc": {
      "label": "Ticket routing guide: Establish success criteria",
      "url": "https://platform.claude.com/docs/en/about-claude/use-case-guides/ticket-routing#establish-success-criteria"
    }
  },
  {
    "id": 589,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.5",
    "question": "Six months after automating high-confidence supplier invoices, the low-confidence review queue is quiet. Then finance discovers that a major supplier redesigned its invoice layout three weeks ago, and since then Claude has misread the discount on each subtotal while still reporting 0.96 confidence. Nothing in the current monitoring caught it. What ongoing QA practice detects this kind of silent drift?",
    "options": [
      "Watch the daily volume of the low-confidence review queue, and alert only when exceptions rise above normal.",
      "Rerun the original pre-launch evaluation set every week, to confirm accuracy on the old templates hasn't changed.",
      "Lower the automatic approval threshold from 0.95 to 0.90, so fewer invoices skip review when layouts vary slightly.",
      "Send a stratified random sample of extractions, including high-confidence ones across suppliers, to reviewers continuously."
    ],
    "optionNotes": [
      "Confident errors never enter that queue.",
      "The old templates didn't change. The live layout did.",
      "These errors were at 0.96, so a lower bar doesn't catch them.",
      "Correct. That checks the stream where the drift happened."
    ],
    "correct": 3,
    "answer": "Confident errors are invisible to exception queues and to fixed pre-launch test sets, because layout changes in live traffic can cause confident misreadings. Continuously sending a stratified random sample of production extractions, including high-confidence ones across suppliers, to people measures the real error rate and catches drift. A lower threshold misses errors at 0.96.",
    "doc": {
      "label": "Ticket routing guide: Establish success criteria",
      "url": "https://platform.claude.com/docs/en/about-claude/use-case-guides/ticket-routing#establish-success-criteria"
    }
  },
  {
    "id": 590,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "scenario": 6,
    "task": "5.6",
    "question": "Your extraction system pulls financial covenant metrics from 120-page quarterly filings for downstream risk models. External auditors require every metric to be traceable back to the filing text. Some filings leave out optional ratios, and some state different figures in the executive summary and the footnotes. Which TWO output design practices meet these requirements? (Select TWO.)",
    "options": [
      "Attach source details, including the exact quote and page number, to every extracted covenant metric.",
      "Store only the final normalized values in the output, and keep the filing PDF archived separately for manual lookup.",
      "Return explicit nulls for missing ratios, and record conflict markers holding both figures instead of picking one.",
      "Average the figures from the executive summary and footnotes into one metric, so downstream models get clean input.",
      "Calculate missing optional ratios from other balance sheet lines automatically, and write them into the same fields."
    ],
    "optionNotes": [
      "Correct. Auditors can trace each metric to its passage.",
      "Auditors would have to hunt for every figure by hand.",
      "Correct. Nothing is invented, and conflicts stay visible.",
      "The average appears nowhere in the filing.",
      "Calculated values would look as if the filing stated them."
    ],
    "correct": [
      0,
      2
    ],
    "answer": "Audit-ready extraction keeps provenance for each field, such as the exact quote and page number, so every metric traces to its source passage. Explicit nulls for missing ratios and conflict markers holding both figures prevent invented values. Storing only final values forces manual searches, averaging invents a figure, and calculated ratios hide that the filing didn't state them.",
    "doc": {
      "label": "Citations: Get structured data with citations",
      "url": "https://platform.claude.com/docs/en/build-with-claude/citations#get-structured-data-with-citations"
    }
  },
  {
    "id": 9001,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "Your project's CLAUDE.md says \"Never read .env files or anything under secrets/.\" During a debugging session last week, Claude still read .env and printed a database password into the transcript. The security team now wants it to be impossible, not just discouraged, for everyone who clones the repository. What should you change?",
    "options": [
      "Add deny rules Read(./.env) and Read(./secrets/**) under permissions in the committed .claude/settings.json.",
      "Move the instruction to the top of CLAUDE.md, in bold capitals, so it gets more attention.",
      "Create a .claude/rules/secrets.md file with paths for .env and secrets/** that repeats the rule.",
      "Ask each developer to add the same instruction to their own ~/.claude/CLAUDE.md."
    ],
    "optionNotes": [
      "Correct. A permission deny rule enforces the restriction for everyone.",
      "CLAUDE.md is context, not enforcement. Emphasis doesn't block a read.",
      "Path rules load guidance at the right time, but guidance isn't enforcement.",
      "That's still guidance, and it depends on every person doing it."
    ],
    "correct": 0,
    "answer": "CLAUDE.md and .claude/rules/ are context that shapes behavior, not enforcement. Anything that must never happen belongs in settings permissions, as a deny rule, or in a hook. The docs' own example blocks .env with Read(./.env) deny rules, and committing them in .claude/settings.json applies them to everyone who clones the repository.",
    "doc": {
      "label": "Claude Code best practices: Limit access with permission rules and the sandbox",
      "url": "https://code.claude.com/docs/en/best-practices#limit-access-with-permission-rules-and-the-sandbox"
    }
  },
  {
    "id": 9002,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "Your team's CLAUDE.md has grown to 500 lines, and you are cleaning it up. Some lines are preferences that are fine as guidance, and some must hold every time. Last month Claude force-pushed over a teammate's branch, and several files were committed without formatting, even though CLAUDE.md asked for both to be avoided. Which TWO items should move out of CLAUDE.md into settings permissions or hooks? (Select TWO.)",
    "options": [
      "Never run git push --force from a Claude session.",
      "Run Prettier on every file Claude edits.",
      "Prefer named exports over default exports in new modules.",
      "The test command is pnpm test --filter api.",
      "Commit messages should explain why the change was made."
    ],
    "optionNotes": [
      "Correct. A prohibition that must hold belongs in a deny rule or a PreToolUse hook.",
      "Correct. An action that must always run belongs in a PostToolUse hook.",
      "A style preference is fine as guidance in CLAUDE.md.",
      "Project context that every session needs stays in CLAUDE.md.",
      "A writing convention is fine as guidance."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Sort each line by one question: must it be guaranteed? Prohibitions go to permission deny rules or PreToolUse hooks, and actions that must always run go to hooks such as PostToolUse. Preferences, conventions and commands stay in CLAUDE.md. The memory docs say that if an instruction must run at a specific point, such as after each file edit, it should be a hook.",
    "doc": {
      "label": "Claude Code best practices: Enforce the rules that can't have exceptions",
      "url": "https://code.claude.com/docs/en/best-practices#enforce-the-rules-that-cant-have-exceptions"
    }
  },
  {
    "id": 9003,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "A developer's ~/.claude/settings.json allows Bash(npm publish *), because they publish personal packages from other projects. Your company's repository has a committed .claude/settings.json that denies Bash(npm publish *), so nobody publishes the internal package by accident. The developer opens this repository and asks Claude to publish. What happens when Claude tries to run npm publish in this project?",
    "options": [
      "It is blocked, because deny rules from any scope are checked first.",
      "It runs, because the developer's own user settings take priority over the project's settings.",
      "It runs after a confirmation prompt, because conflicting rules fall back to asking.",
      "It runs, because the more specific allow rule wins over the deny rule."
    ],
    "optionNotes": [
      "Correct. Rules merge across scopes, and deny is evaluated first.",
      "A deny in any scope wins over an allow in another.",
      "Conflicts don't fall back to ask. The deny applies.",
      "The two rules are equally specific, and deny wins regardless."
    ],
    "correct": 0,
    "answer": "Permission rules merge across user, project, local and managed settings, and they are evaluated in a fixed order: deny, then ask, then allow. The docs describe this exact case: if user settings allow something and project settings deny it, the deny rule blocks it.",
    "doc": {
      "label": "Permissions: Settings precedence",
      "url": "https://code.claude.com/docs/en/permissions#settings-precedence"
    }
  },
  {
    "id": 9004,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "Your security team requires that no developer's Claude Code session can ever read ~/.aws/credentials on company laptops. Developers must not be able to override this rule, even by mistake, and it has to apply in every repository, including personal side projects on company machines. IT already distributes managed configuration to every laptop. Where should the rule live?",
    "options": [
      "In managed settings, as a permissions.deny rule for that path.",
      "In a managed CLAUDE.md that every machine loads at the start of each session.",
      "In the root CLAUDE.md of every repository the company owns.",
      "In each developer's ~/.claude/settings.json, set up during onboarding."
    ],
    "optionNotes": [
      "Correct. Managed settings are enforced and can't be overridden by developers.",
      "CLAUDE.md is guidance, not enforcement, even when managed.",
      "That's guidance, and it misses repositories that don't have it.",
      "Developers can change their own user settings."
    ],
    "correct": 0,
    "answer": "Two questions decide where a rule goes: does it need enforcement, meaning settings or hooks rather than CLAUDE.md, and who must be unable to change it, meaning managed scope. The memory docs place \"block specific tools, commands or file paths\" under managed settings with permissions.deny, which the client enforces, while CLAUDE.md is not a hard enforcement layer.",
    "doc": {
      "label": "Claude Code best practices: Choose who a rule applies to",
      "url": "https://code.claude.com/docs/en/best-practices#choose-who-a-rule-applies-to"
    }
  },
  {
    "id": 9005,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 2,
    "task": "3.1",
    "question": "Your 600-line CLAUDE.md mixes four kinds of instruction: (1) never edit files in migrations/, (2) run make lint after every edit, (3) naming conventions for React components under src/components/, and (4) the build and test commands. Claude still edited a migration last week, and lint is often skipped. How should you restructure it?",
    "options": [
      "(1) a deny rule or PreToolUse hook, (2) a PostToolUse hook, (3) a path rule, (4) stays in CLAUDE.md.",
      "Keep all four in CLAUDE.md, but rewrite them as short numbered rules near the top of the file.",
      "Move all four into hooks, so every instruction is enforced deterministically.",
      "Move all four into separate .claude/rules/ files, so that none of them load until Claude opens a file that matches."
    ],
    "optionNotes": [
      "Correct. Each instruction goes to the mechanism that fits it.",
      "The first two must be guaranteed, and CLAUDE.md can't guarantee anything.",
      "Naming style and build commands aren't actions a hook can sensibly enforce.",
      "Rules are still guidance, and build commands are needed every session."
    ],
    "correct": 0,
    "answer": "Match the mechanism to the kind of instruction: hard prohibitions go to permission deny rules or PreToolUse hooks, actions that must run go to PostToolUse hooks, conventions for one kind of file go to path-scoped .claude/rules/ files, and project context every session needs stays in CLAUDE.md.",
    "doc": {
      "label": "Claude Code best practices: Enforce the rules that can't have exceptions",
      "url": "https://code.claude.com/docs/en/best-practices#enforce-the-rules-that-cant-have-exceptions"
    }
  },
  {
    "id": 9006,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "scenario": 4,
    "task": "3.1",
    "question": "To avoid constant permission prompts, your project settings allow every shell command with \"allow\": [\"Bash\"]. The repository also manages production infrastructure, and the team must make sure Claude never runs terraform destroy, under any circumstances. A teammate has already added a line about it to CLAUDE.md. Which TWO mechanisms guarantee that terraform destroy never runs? (Select TWO.)",
    "options": [
      "Add a deny rule, Bash(terraform destroy *), to the project settings.",
      "Add a PreToolUse hook on Bash that exits with code 2 when the command is terraform destroy.",
      "Add \"Never run terraform destroy\" to the root CLAUDE.md in bold.",
      "Add an ask rule, Bash(terraform destroy *), so each run needs someone's confirmation.",
      "Create a .claude/rules/terraform.md with paths for **/*.tf that forbids destroy."
    ],
    "optionNotes": [
      "Correct. A deny rule wins over any allow rule.",
      "Correct. A blocking hook stops the call before it runs.",
      "CLAUDE.md is guidance, not enforcement.",
      "Ask allows it once someone confirms. \"Never\" needs a block.",
      "Path rules are still guidance."
    ],
    "correct": [
      0,
      1
    ],
    "answer": "Deterministic enforcement in Claude Code comes from permission rules and hooks. A deny rule beats any allow rule, and a PreToolUse hook that exits with code 2 blocks the call. CLAUDE.md and path rules are guidance, and an ask rule still lets the command run after confirmation.",
    "doc": {
      "label": "Permissions: Precedence among rules, hooks, and mods",
      "url": "https://code.claude.com/docs/en/permissions#precedence-among-rules-hooks-and-mods"
    }
  },
  {
    "id": 9008,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "Your team is reviewing how different services get JSON from Claude. One relies on a prompt instruction alone, one starts the assistant's reply with a prefilled \"{\", and one uses tool use with a JSON schema. A downstream billing system needs every record to match the schema exactly. You're asked to rank the three methods by how strongly they enforce the schema. Which ranking is right, strongest first?",
    "options": [
      "Tool use with a JSON schema or structured outputs, then a prefilled \"{\", then a prompt instruction alone.",
      "A prefilled \"{\", then tool use with a JSON schema, then a prompt instruction alone.",
      "A detailed prompt instruction with an example, then tool use with a JSON schema, then a prefilled response.",
      "All three are equally strong once the temperature is set to 0."
    ],
    "optionNotes": [
      "Correct. Schema enforcement beats prefill, which beats a request in prose.",
      "A prefill sets the first character but doesn't enforce any fields.",
      "A prompt request is the weakest of the three.",
      "Temperature doesn't add schema enforcement."
    ],
    "correct": 0,
    "answer": "Pick the method by how strict compliance must be. Prompt-only formatting is fine when an occasional miss is acceptable. A prefill, on older models only, starts the reply in the right shape but doesn't enforce fields. Tool use with a JSON schema, or structured outputs with strict: true or output_config.format, is the reliable choice when downstream code depends on every field.",
    "doc": {
      "label": "Increase output consistency",
      "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/increase-consistency",
      "note": "Prefill is no longer supported on Claude 4.6 and later models."
    }
  },
  {
    "id": 9009,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "Your extraction pipeline, built on Claude Sonnet 4.5, prefills the assistant turn with \"{\" to get JSON back. After moving to Claude Opus 5.5, every request fails with a 400 error: \"This model does not support assistant message prefill.\" The importer downstream still needs schema-valid JSON for every document, and the team wants the change to be small. What should replace the prefill?",
    "options": [
      "Structured outputs: set output_config.format to a json_schema that describes the record.",
      "Move the \"{\" to the end of the last user message, so the model continues from it.",
      "Prefill with \"```json\" instead, which the newer models accept.",
      "Keep the prefill, and retry the request until it succeeds."
    ],
    "optionNotes": [
      "Correct. That's the documented replacement for format control.",
      "That doesn't control the reply's format or guarantee valid JSON.",
      "Newer models reject any prefill of the last assistant message.",
      "The model rejects prefill every time, so retries never succeed."
    ],
    "correct": 0,
    "answer": "Claude 4.6 and later models don't support prefilling the last assistant message, and the API returns a 400 invalid_request_error. The replacement for format control is structured outputs, output_config.format with a JSON schema, or strict tool use, which guarantee parseable, schema-compliant output. A different prefill is still rejected, and text in the user message doesn't enforce anything.",
    "doc": {
      "label": "Prompting best practices: Migrating away from prefilled responses",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#migrating-away-from-prefilled-responses"
    }
  },
  {
    "id": 9010,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "scenario": 6,
    "task": "4.3",
    "question": "On Claude Opus 5.5, your extraction request with tool_choice set to {\"type\": \"any\"} returns a 400 error. Every response must still be exactly one JSON object matching a schema, with no prose, because a parser reads it directly. The team needs a working fix on this model today. Which change meets that requirement?",
    "options": [
      "Drop the forced tool_choice, and set output_config.format to a json_schema for the record.",
      "Keep the extraction tool with strict: true and tool_choice auto, since strict guarantees a tool call every time.",
      "Switch to tool_choice {\"type\": \"tool\", \"name\": \"extract_record\"}, which these models accept.",
      "Prefill the assistant turn with \"{\", so the reply has to be JSON."
    ],
    "optionNotes": [
      "Correct. Structured outputs give a fixed JSON shape on these models.",
      "strict guarantees valid tool input, not that a tool is called at all.",
      "Forcing a named tool is rejected the same way as any.",
      "These models reject prefill too."
    ],
    "correct": 0,
    "answer": "Know both answers. The exam guide's answer for guaranteeing a tool call is tool_choice any or a forced tool. On models that reject forcing, Opus 5.5, Sonnet 5.5, Fable 5.x and Mythos 5.x, the docs say to use auto with strict tool use for schema-valid tool inputs, or structured outputs when the response itself must be a fixed JSON shape. Here, with no prose allowed, output_config.format fits.",
    "doc": {
      "label": "Define tools: Forcing tool use",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#forcing-tool-use"
    }
  },
  {
    "id": 9011,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "scenario": 4,
    "task": "2.5",
    "question": "You must explain how payment webhooks are processed in an unfamiliar 3,000-file monorepo, and the session's context has to last for the follow-up work of changing a handler. A first Grep for \"webhook\" returns 400 matches across tests, docs, and many services. Reading them all would use up most of the context. What is the best next step?",
    "options": [
      "Narrow the search to the handler registration, Read that entry point, and follow its imports.",
      "Read every file that matched \"webhook\", so that nothing related to payments is missed.",
      "Use Bash to cat every file under services/payments into the conversation, so the whole payment area is visible.",
      "Read the repository's files in alphabetical order until the webhook handling code turns up."
    ],
    "optionNotes": [
      "Correct. Search narrowly, start at the entry point, and read selectively.",
      "400 files would exhaust the context before the real work starts.",
      "That floods the context with code that has nothing to do with webhooks.",
      "Alphabetical order has nothing to do with where the code is."
    ],
    "correct": 0,
    "answer": "Systematic exploration means locating with Glob for paths and Grep for contents, starting from entry points, then reading selectively and following the trail, noting findings as you go. A broad match is a signal to refine the search, not to read everything. For very broad discovery, an Explore subagent keeps the noise out of the main context.",
    "doc": {
      "label": "Agent SDK loop: What consumes context",
      "url": "https://code.claude.com/docs/en/agent-sdk/agent-loop#what-consumes-context"
    }
  },
  {
    "id": 9012,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "task": "4.3",
    "question": "An invoice pipeline sent tool_choice {\"type\": \"tool\", \"name\": \"extract_invoice\"} on every request. After the team moved to Claude Sonnet 5.5, every request returns HTTP 400, and the accounts-payable queue has stopped. The team wants schema-valid output again with the least rework, keeping the existing extract_invoice tool definition if possible. Which change works?",
    "options": [
      "Prefill the assistant turn with an opening brace, so the reply starts as JSON.",
      "Keep the forced tool_choice, and add \"Always call extract_invoice\" to the system prompt as a backup.",
      "Change tool_choice to {\"type\": \"any\"}, so Claude still has to call one of the provided tools.",
      "Switch to tool_choice auto with strict: true on the tool, or use output_config.format."
    ],
    "optionNotes": [
      "Sonnet 5.5 also rejects prefill.",
      "The forced choice still triggers the 400.",
      "any is forced too, and is rejected the same way.",
      "Correct. That's the documented path on models that reject forcing."
    ],
    "correct": 3,
    "answer": "Sonnet 5.5 rejects forced tool choice. The docs point to auto plus strict tool use, or structured outputs, for schema-valid results. The exam guide (July 2026) still teaches forced tool_choice, so on the exam a model-agnostic question about guaranteeing a specific extraction tool is keyed to forced tool_choice. In real code on the newest models, use auto with strict or output_config.format.",
    "doc": {
      "label": "Define tools: Forcing tool use",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#forcing-tool-use"
    }
  },
  {
    "id": 9013,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "task": "4.3",
    "question": "Your internal tooling UI shows Claude's one-line explanation before each tool call, such as \"Checking the order history first\", and support staff rely on it to follow what the agent is doing. After you set tool_choice to {\"type\": \"any\"} to make sure a tool is always used, the explanations disappear, even though the prompt still asks for them. Why?",
    "options": [
      "With any or tool, the response starts with a tool call, so no text comes first.",
      "The responses hit max_tokens before Claude had a chance to write the explanation.",
      "any tells Claude to answer only in JSON, so the API filters out any prose.",
      "any turns on strict mode for every tool, and strict mode removes text blocks from responses."
    ],
    "optionNotes": [
      "Correct. The docs say Claude won't write text before tool_use blocks in this mode.",
      "The tool calls still arrive, so the length limit isn't the cause.",
      "any forces a tool call. It isn't a JSON-only mode.",
      "any doesn't turn on strict mode, and strict doesn't remove text."
    ],
    "correct": 0,
    "answer": "The docs say that with tool_choice any or tool, Claude doesn't write an explanation before tool_use blocks, even if asked, because the response begins with the tool call. If you need the text, use auto plus an instruction. Token limits, a JSON-only mode or strict mode aren't the cause.",
    "doc": {
      "label": "Define tools: Forcing tool use",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#forcing-tool-use"
    }
  },
  {
    "id": 9014,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "task": "4.3",
    "question": "Your structured-output schema has a status enum with the values \"Needs review\" and \"Auto approved\". Your routing code compares the value with an exact, case-sensitive check. Every few days, an item reaches no queue at all, though the response completed normally with no error. When you inspect one, the status reads \"Needs Review\", with a capital R. What is the best fix?",
    "options": [
      "Add a pattern of ^[A-Z] next to the enum, so the grammar enforces the capital letters.",
      "Switch from output_config.format to a prompt that tells Claude to keep the exact casing of each value.",
      "Set temperature to 0, so the enum values always come back exactly the same.",
      "Compare enum values without regard to case, since the capitalization of enum values isn't guaranteed."
    ],
    "optionNotes": [
      "That doesn't control the casing of later words.",
      "That gives up the schema to fix one comparison.",
      "The docs don't promise exact casing, whatever the temperature.",
      "Correct. The docs warn that casing can differ without any error."
    ],
    "correct": 3,
    "answer": "The docs warn that Claude may return an enum value with different capitalization, such as \"Needs Review\", with no error. Compare enum values case-insensitively, and avoid enum values that differ only in case. A pattern can't fix later words, giving up the schema is a bigger loss, and temperature doesn't guarantee casing.",
    "doc": {
      "label": "Structured outputs: Invalid outputs",
      "url": "https://platform.claude.com/docs/en/build-with-claude/structured-outputs#invalid-outputs"
    }
  },
  {
    "id": 9015,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "task": "4.4",
    "question": "Your extraction tool has strict: true, and since then every response has been valid JSON. But the accounts-payable team has found a few invoices whose line items don't add up to the total, and one was paid at the wrong amount. They ask you to change the design so these are caught before payment, without slowing down the invoices that are fine. What design catches this?",
    "options": [
      "Switch to a forced tool_choice, because a forced tool call also checks the arithmetic in the tool's input.",
      "Ask Claude to vouch for its own work with an is_correct boolean field on each invoice.",
      "Add \"minimum\": 0 to every amount field, so the schema rejects totals that disagree with the line items.",
      "Extract the stated_total and a calculated_total, compare them in code, and send mismatches to review."
    ],
    "optionNotes": [
      "Forcing a tool call doesn't check any values.",
      "A self-reported flag isn't an independent check.",
      "A minimum only rules out negatives. It can't compare fields.",
      "Correct. Code checks every invoice, and only mismatches slow down."
    ],
    "correct": 3,
    "answer": "Strict schemas fix syntax, not meaning. The guide's pattern is to extract both values and check them: a stated total and a calculated total, compared in code, with mismatches sent for review. Forced tool choice and schema constraints can't compare values, and a self-reported flag isn't a check.",
    "doc": {
      "label": "Structured outputs: Why use structured outputs",
      "url": "https://platform.claude.com/docs/en/build-with-claude/structured-outputs#why-use-structured-outputs"
    }
  },
  {
    "id": 9016,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "task": "2.3",
    "question": "At the end of each support case, your app sends one final request asking Claude to write a summary for the case record. That request must not call any tools. The tools list sits in the cached prompt prefix, and the team doesn't want to change it, because that would break the cache for every request after it. What is the cleanest choice for that final request?",
    "options": [
      "Send tool_choice set to {\"type\": \"any\"}, together with a dedicated summarize tool.",
      "Remove all the tools from that one request, so Claude has none it could call.",
      "Keep tool_choice on auto, and add \"don't use any tools\" to the user message.",
      "Send tool_choice set to {\"type\": \"none\"} for that request."
    ],
    "optionNotes": [
      "any forces a tool call, which is the opposite of what's needed.",
      "That changes the tools list and breaks the cached prefix.",
      "That's a request, not a guarantee. Claude may still call a tool.",
      "Correct. none prevents tool use while the tool definitions stay the same."
    ],
    "correct": 3,
    "answer": "tool_choice set to none stops Claude from using tools while the tool definitions stay exactly as they are, so the cached prefix is kept. Forcing any requires a tool call, removing the tools changes the prefix, and asking in the message is only a request.",
    "doc": {
      "label": "Define tools: Forcing tool use",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#forcing-tool-use"
    }
  },
  {
    "id": 9017,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "task": "4.3",
    "question": "A document pipeline asks for JSON in the prompt and gets parse failures on about 3% of documents: a missing closing brace, or a sentence of explanation before the JSON. The downstream system loads every record straight into a database and needs every one to match the schema. The team has tried adding examples, which helped a little. Which method is most reliable?",
    "options": [
      "Prefill the assistant turn with an opening brace, so every response starts as JSON.",
      "Use a tool with a JSON schema, with strict turned on where it's supported.",
      "Keep the prompt, and repair broken JSON with a regular expression before parsing it.",
      "Add two JSON examples to the prompt, and say \"respond only with valid JSON\"."
    ],
    "optionNotes": [
      "That only shapes the start, doesn't enforce fields, and isn't supported on newer models.",
      "Correct. Schema-enforced output beats prompt-based formatting.",
      "Regex repairs are fragile and can't fix missing fields.",
      "Still prompt-based, so some documents will keep failing."
    ],
    "correct": 1,
    "answer": "Schema-enforced output, a tool with a JSON schema or structured outputs, is more reliable than prompt-based formatting or prefilling. It removes syntax errors and enforces the fields. Prefill only shapes the first character, regex repair is fragile, and examples plus instructions still leave a failure rate.",
    "doc": {
      "label": "Strict tool use: Why strict tool use matters for agents",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use#why-strict-tool-use-matters-for-agents"
    }
  },
  {
    "id": 9018,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "task": "4.3",
    "question": "Your team is moving four Claude outputs from prompt-based JSON to tool schemas, to reduce parsing failures. They are: a refund decision that triggers process_refund automatically, a ticket category that code reads to pick a queue, invoice totals loaded straight into accounting, and a weekly summary that a manager reads, with three headed sections. Only one is read by a person rather than parsed by code. Which one can stay on prompt-based formatting?",
    "options": [
      "The refund decision that triggers process_refund automatically.",
      "The ticket category field that code reads to choose a queue.",
      "The invoice totals that are loaded straight into accounting.",
      "The weekly summary a manager reads, with three headed sections."
    ],
    "optionNotes": [
      "Code acts on it directly, so a format slip could cause a wrong refund.",
      "Routing code needs a reliable value every time.",
      "Accounting systems need exact, schema-valid data.",
      "Correct. A person can handle small format slips."
    ],
    "correct": 3,
    "answer": "A human reader tolerates small format slips, while strict schemas matter when code parses the output and acts on it. The refund decision, ticket category and invoice totals are all read by code, so they need schema enforcement. The manager's weekly summary can stay on prompt-based formatting.",
    "doc": {
      "label": "Agent SDK structured outputs: Why structured outputs?",
      "url": "https://code.claude.com/docs/en/agent-sdk/structured-outputs#why-structured-outputs"
    }
  },
  {
    "id": 9019,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "task": "2.3",
    "question": "Step 2 of your ticket pipeline must call classify_ticket, because step 3 reads the category from that tool's input. About one time in twenty, Claude answers in text instead, for example \"This looks like a billing issue\", and step 3 crashes. The team has already added a strong prompt instruction, which helped a little. Following the exam guide, how do you guarantee the call?",
    "options": [
      "Leave tool_choice on auto, and retry the request whenever the reply contains no tool call.",
      "Set tool_choice to {\"type\": \"none\"}, and parse the category out of Claude's text reply instead.",
      "Add \"You must always call classify_ticket\" to the system prompt in bold, at the start and the end.",
      "Set tool_choice to {\"type\": \"tool\", \"name\": \"classify_ticket\"} on the request for that one classification step."
    ],
    "optionNotes": [
      "Retrying fixes it after the failure. It doesn't guarantee the call.",
      "none blocks the tool, and parsing free text is the fragile path you want to avoid.",
      "A stronger instruction still leaves a text-reply path open.",
      "Correct. Per the guide, forcing the named tool removes the text-reply path."
    ],
    "correct": 3,
    "answer": "Per the exam guide, forcing the named tool with tool_choice removes the option of a text reply, so step 2 always produces a classify_ticket call. Retrying on auto, parsing text under none, or a louder instruction all leave the failure possible. The exam guide keys forced tool_choice for guaranteeing a call. The current docs say forced any or tool returns a 400 error on Opus 5.5, Sonnet 5.5, Fable 5.x and Mythos 5.x, where you'd use auto with strict tools plus a check in code. On the exam, pick the forced option when the question names no model.",
    "doc": {
      "label": "Define tools: Forcing tool use",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#forcing-tool-use",
      "note": "Forced tool_choice (any or a named tool) now returns a 400 error on the newest models (Opus 5.5, Sonnet 5.5, Fable and Mythos 5.x). Answer per the exam guide."
    }
  },
  {
    "id": 9020,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "task": "2.3",
    "question": "In your support system, every session must start by calling get_customer before any other tool, because every later tool needs the verified customer ID. After that first step, Claude should be free to choose the right tool for each turn, or to answer in plain text. In testing, Claude sometimes skips straight to lookup_order. Following the exam guide, how do you set up the first turn?",
    "options": [
      "Force get_customer with tool_choice on every turn of the conversation, so it is never skipped.",
      "Set tool_choice to any on the first turn, so that Claude picks the right first tool by itself.",
      "List get_customer first in the tools array, so that Claude calls it before the others.",
      "Force get_customer with tool_choice on the first request, then switch tool_choice to auto."
    ],
    "optionNotes": [
      "That blocks every other tool and every text reply for the whole session.",
      "any guarantees a tool call, but not that it's get_customer.",
      "Array order doesn't control which tool Claude calls.",
      "Correct. Per the guide, force the prerequisite first, then let Claude choose."
    ],
    "correct": 3,
    "answer": "Per the exam guide, force the prerequisite call with tool_choice on the first request, then switch to auto for the following turns so Claude chooses freely. Forcing it every turn blocks everything else, any doesn't pick the specific tool, and array order doesn't decide calls. The exam guide keys forced tool_choice for guaranteeing a call. The current docs say forced any or tool returns a 400 error on Opus 5.5, Sonnet 5.5, Fable 5.x and Mythos 5.x, where you'd use auto with strict tools plus a check in code. On the exam, pick the forced option when the question names no model.",
    "doc": {
      "label": "Define tools: Forcing tool use",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#forcing-tool-use",
      "note": "Forced tool_choice (any or a named tool) now returns a 400 error on the newest models (Opus 5.5, Sonnet 5.5, Fable and Mythos 5.x). Answer per the exam guide."
    }
  },
  {
    "id": 9021,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.5",
    "question": "Your company's account assistant has two tools: get_customer, which verifies who the caller is, and lookup_order. In logs, Claude sometimes calls lookup_order with an order ID it guessed from the customer's message before get_customer has returned, and twice it showed one customer another customer's order. The team has already tried prompt wording. What makes the order of calls reliable, whatever the prompt says?",
    "options": [
      "Use tool_choice set to any on every turn, so that Claude always calls some tool before it writes a reply.",
      "Make lookup_order's code reject calls until get_customer has succeeded for this session.",
      "Write in lookup_order's description that it must only be called after get_customer has returned.",
      "Merge get_customer and lookup_order into one tool with optional fields, so there is no order to get wrong."
    ],
    "optionNotes": [
      "That forces a tool call, not the right one in the right order.",
      "Correct. A prerequisite in code enforces the order, and the error tells Claude what to do first.",
      "That's guidance in a description, and the logs show guidance alone isn't enough.",
      "Merging hides the verification step instead of enforcing it."
    ],
    "correct": 1,
    "answer": "A programmatic prerequisite enforces the sequence: lookup_order refuses to run until get_customer has returned a verified customer, and its error tells Claude to verify first. tool_choice only controls whether some tool is called, a description is guidance, and merging the tools hides the step that must come first.",
    "doc": {
      "label": "Handle tool calls: Handling errors with is\\_error",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-errors-with-is-error"
    }
  },
  {
    "id": 9022,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "task": "3.1",
    "question": "Your team's committed .claude/settings.json sets the model everyone uses in this repository. One developer wants to try a different model only on their own machine for a week, without changing anything in git or affecting teammates. They also don't want it to apply in their other projects. Where should the setting go?",
    "options": [
      "In CLAUDE.local.md, with a line saying which model Claude should use.",
      "In ~/.claude/settings.json, because user settings outrank every project-level settings file.",
      "In .claude/settings.local.json, which is personal and outranks the shared project file.",
      "In .claude/settings.json, and ask teammates not to pull that change."
    ],
    "optionNotes": [
      "CLAUDE.md files are instructions to Claude, not settings.",
      "User settings rank below project settings, and they apply to every project.",
      "Correct. Local project settings stay out of git and override shared ones.",
      "That changes the shared file and relies on everyone avoiding a commit."
    ],
    "correct": 2,
    "answer": "Local project settings, .claude/settings.local.json, sit above shared project settings and are meant to stay out of git, so they're the place for a personal override in one repository. CLAUDE.local.md holds instructions, not settings, user settings apply everywhere and rank below project settings, and editing the shared file affects everyone.",
    "doc": {
      "label": "Settings: Keep personal settings out of a repository",
      "url": "https://code.claude.com/docs/en/settings#keep-personal-settings-out-of-a-repository"
    }
  },
  {
    "id": 9023,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.5",
    "question": "Your team's rule is that Claude Code must never write to db/migrations/, because applied migrations must not change. CLAUDE.md says so clearly, yet last week Claude edited an old migration while fixing a column type, and the change reached staging. The tech lead asks for a setup that blocks these writes every time. What enforces the rule?",
    "options": [
      "A PostToolUse hook on Write|Edit that exits with code 2 whenever a file in db/migrations/ was written.",
      "A PreToolUse hook on Write|Edit that exits with code 2 for any path under db/migrations/.",
      "Move the rule to the top of CLAUDE.md in capital letters, so Claude can't miss it during long sessions.",
      "A PreToolUse hook that exits with code 1 and prints an error message for any path under db/migrations/."
    ],
    "optionNotes": [
      "PostToolUse runs after the write, so the file has already changed.",
      "Correct. PreToolUse runs before the tool, and exit code 2 blocks the call.",
      "CLAUDE.md is context, not enforcement. Emphasis doesn't make it a block.",
      "Exit code 1 is a non-blocking error. The write still goes ahead."
    ],
    "correct": 1,
    "answer": "CLAUDE.md is context, not enforcement. A PreToolUse hook runs before the tool, and exiting with code 2 blocks the call and shows the reason to Claude. A PostToolUse hook runs too late to stop the write, and exit code 1 is treated as a non-blocking error, so the edit would still happen.",
    "doc": {
      "label": "Hooks guide: Block edits to protected files",
      "url": "https://code.claude.com/docs/en/hooks-guide#block-edits-to-protected-files"
    }
  },
  {
    "id": 9024,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.5",
    "question": "Your team added a PostToolUse hook that exits with code 2 whenever the Write tool touches a .env file, because those files hold local secrets. In testing, the hook fires as expected and Claude sees its message, yet the .env file is still changed every time. A teammate thinks the matcher is wrong. Why is the file still being changed?",
    "options": [
      "Exit code 2 is ignored unless the hook also prints a JSON object that includes a decision field.",
      "PostToolUse runs after the tool, so exit code 2 only shows the message to Claude.",
      "The matcher must be written in lower case, write, or the hook never matches the Write tool.",
      "Hooks never apply to the Write tool, because only Bash commands can be intercepted by hooks."
    ],
    "optionNotes": [
      "Exit code 2 works on its own. The problem is when the hook runs.",
      "Correct. Move the check to PreToolUse, or add a deny rule for the file.",
      "The hook fires as expected, so the matcher isn't the issue.",
      "Hooks can match Write, Edit and other tools, not only Bash."
    ],
    "correct": 1,
    "answer": "PostToolUse runs after the tool has already run, so exit code 2 there can only show stderr to Claude. It can't undo the write. Move the check to a PreToolUse hook, which runs before the tool and can block it, or add a permission deny rule for the .env file. The matcher works, and hooks do apply to Write.",
    "doc": {
      "label": "Hooks reference: Exit code 2 behavior per event",
      "url": "https://code.claude.com/docs/en/hooks#exit-code-2-behavior-per-event"
    }
  },
  {
    "id": 9025,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "task": "3.1",
    "question": "To reduce prompts, your team wrote a PreToolUse hook that returns permissionDecision \"allow\" for every npm command. Most npm commands now run without prompts, but npm publish is still blocked every time, and a developer spent an hour debugging the hook. The hook's logs show it does run and does return allow for npm publish. What is the most likely reason the command is still blocked?",
    "options": [
      "A deny rule matches npm publish, and a hook's allow can't override a deny rule.",
      "npm publish is a built-in protected command that no setting or hook can allow.",
      "Hooks only run in interactive sessions, so the allow never applies to commands run in CI.",
      "allow is only valid from PostToolUse hooks, so the PreToolUse hook's decision is ignored."
    ],
    "optionNotes": [
      "Correct. The permissions docs say a hook's allow doesn't bypass deny rules.",
      "There's no such built-in protection. A deny rule is the likely cause.",
      "The logs show the hook runs here, and hooks aren't limited to interactive use.",
      "PreToolUse is where permission decisions are made."
    ],
    "correct": 0,
    "answer": "The permissions docs say a hook returning allow doesn't bypass deny rules. If a deny rule in any settings scope matches npm publish, it still blocks the command. There's no built-in protection for npm publish, hooks aren't limited to interactive sessions, and permission decisions belong to PreToolUse.",
    "doc": {
      "label": "Permissions: Precedence among rules, hooks, and mods",
      "url": "https://code.claude.com/docs/en/permissions#precedence-among-rules-hooks-and-mods"
    }
  },
  {
    "id": 9026,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "task": "3.3",
    "question": "You add .claude/rules/api.md to your repository with paths: [\"src/api/**/*.ts\"] in its frontmatter. When you start a new Claude Code session and run /memory before doing anything, the rule doesn't appear in the loaded files. A teammate thinks the rule is broken and suggests importing it from CLAUDE.md. What is going on?",
    "options": [
      "This is expected: a path-scoped rule loads when Claude reads or edits a matching file.",
      "Glob patterns in paths must be written relative to your home folder, not the project.",
      "paths only works in managed settings, not in project rules under .claude/rules/.",
      "The rule has to be imported from CLAUDE.md with @.claude/rules/api.md before it can load."
    ],
    "optionNotes": [
      "Correct. Rules with paths load on demand, not at launch.",
      "Paths are matched from the project, not your home folder.",
      "paths is a standard field for project rule files.",
      "Importing it would load it every session, which defeats the scoping."
    ],
    "correct": 0,
    "answer": "Rules without paths load at launch, and rules with paths load on demand when Claude reads or edits a matching file. So the rule is working as designed: it will appear once Claude touches a file under src/api/. Paths are project-relative, work in project rules, and importing the rule would make it load all the time.",
    "doc": {
      "label": "Memory and CLAUDE.md: Path-specific rules",
      "url": "https://code.claude.com/docs/en/memory#path-specific-rules"
    }
  },
  {
    "id": 9027,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "task": "3.1",
    "question": "Your project's CLAUDE.md is 600 lines, and sessions feel slow to get going. A teammate moves most of the content into separate files, such as docs/style.md and docs/testing.md, and replaces it with @docs/style.md style imports. They tell the team this will \"save context\". Your lead asks whether it actually does. What does the change do?",
    "options": [
      "No context is saved, since imported files still load at launch.",
      "The imports fail, because CLAUDE.md can only import files stored inside the .claude/ folder.",
      "Imports are read only by subagents, so the main session's context gets shorter.",
      "Imported files only load when Claude opens a file inside the docs/ folder."
    ],
    "optionNotes": [
      "Correct. Imports organize the file, but the content still loads.",
      "Imports work from other paths too.",
      "Imports load in the main session, not only in subagents.",
      "That describes path-scoped rules, not imports."
    ],
    "correct": 0,
    "answer": "Imports help organize CLAUDE.md, but imported files load at launch along with it, so the context cost stays the same. To load conventions only when relevant, use path-scoped .claude/rules/ files or skills. Imports aren't limited to .claude/, aren't subagent-only, and don't load on demand.",
    "doc": {
      "label": "Memory and CLAUDE.md: My CLAUDE.md is too large",
      "url": "https://code.claude.com/docs/en/memory#my-claude-md-is-too-large"
    }
  },
  {
    "id": 9028,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "task": "3.2",
    "question": "Your team has an /audit-deps skill that reads hundreds of package manifest files and prints a long report on outdated and vulnerable dependencies. After running it, the main conversation is full of package listings, and the rest of the session feels sluggish and less focused. The team wants only the final summary to come back to the main conversation. Which frontmatter setting does this?",
    "options": [
      "disable-model-invocation: true, so that Claude can't start the skill on its own.",
      "context: fork, which runs the skill in a subagent with its own context.",
      "allowed-tools: Read, Grep, so the skill produces less output while it runs.",
      "argument-hint: [package], so the output is limited to one package at a time."
    ],
    "optionNotes": [
      "That controls who starts the skill, not where its output goes.",
      "Correct. The verbose work stays in the forked context.",
      "Tool settings don't stop the skill's output from filling the main context.",
      "argument-hint only prompts for arguments. It doesn't isolate output."
    ],
    "correct": 1,
    "answer": "context: fork runs the skill in a subagent, so its verbose reading and reporting stay out of the main conversation's context. The exam guide describes allowed-tools as a way to restrict tools during a skill; the current docs say it pre-approves the listed tools and disallowed-tools removes tools. If an exam question asks how to limit a skill's tools, the guide's answer is allowed-tools.",
    "doc": {
      "label": "Skills: Run skills in a subagent",
      "url": "https://code.claude.com/docs/en/skills#run-skills-in-a-subagent",
      "note": "allowed-tools now pre-approves the listed tools, and disallowed-tools is what blocks them. Answer per the exam guide."
    }
  },
  {
    "id": 9029,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "task": "3.1",
    "question": "Your project's CLAUDE.md has two lines a new teammate questions: \"Never read .env files\" and \"Use 2-space indentation\". Last week Claude read .env while debugging and printed an API key, though it has always followed the indentation rule. The teammate asks whether both lines should be treated the same way. How should the configuration be restructured?",
    "options": [
      "Move the .env rule to a deny rule, Read(./.env), and keep the indentation line in CLAUDE.md.",
      "Move both lines into a PreToolUse hook, so all project rules are enforced the same way.",
      "Keep both in CLAUDE.md, but put the .env rule first and write it in capital letters.",
      "Move both lines into CLAUDE.local.md, so they apply to every developer personally."
    ],
    "optionNotes": [
      "Correct. Must-never rules need enforcement, and style preferences are fine as guidance.",
      "A hook can't sensibly enforce indentation style, and it isn't needed for it.",
      "Emphasis is still guidance, and the .env rule already failed once.",
      "CLAUDE.local.md is personal and not shared, and it's still guidance."
    ],
    "correct": 0,
    "answer": "Rules that must never be broken need enforcement, so the .env rule becomes a permission deny rule. Style preferences like indentation work fine as guidance in CLAUDE.md. Hooks for style are overkill, emphasis doesn't enforce anything, and CLAUDE.local.md is personal and unshared.",
    "doc": {
      "label": "Claude Code best practices: Limit access with permission rules and the sandbox",
      "url": "https://code.claude.com/docs/en/best-practices#limit-access-with-permission-rules-and-the-sandbox"
    }
  },
  {
    "id": 9030,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.5",
    "question": "Your team wants Claude Code to run most Bash commands without asking, since builds, tests and git commands are constant. But any command that deletes files outside the build/ folder must be blocked, however it's written: rm -rf, find with -delete, a script, or a chained command. Permission patterns alone can't match every form. What is the most reliable setup?",
    "options": [
      "Add a deny rule for Bash(rm:*), so that every delete anywhere in the project is blocked.",
      "Add a PostToolUse hook that restores any deleted files from git after each command finishes.",
      "Add CLAUDE.md guidance that lists every unsafe rm command, so Claude knows which ones to avoid.",
      "Allow Bash, plus a PreToolUse hook that exits with code 2 on unsafe deletes."
    ],
    "optionNotes": [
      "That blocks legitimate deletes in build/ and still misses deletes written another way.",
      "Untracked files can't be restored, and the deletion has already happened.",
      "That's guidance, and a list can never cover every way to write a delete.",
      "Correct. The hook can check the real command in code and block what patterns can't express."
    ],
    "correct": 3,
    "answer": "The permissions docs describe this pattern: allow the tool, and let a PreToolUse hook reject what permission patterns can't express. The hook sees each full command and can block unsafe deletes in any form by exiting with code 2. A blanket rm deny is too broad and too narrow at once, restoring after the fact misses untracked files, and CLAUDE.md is guidance.",
    "doc": {
      "label": "Permissions: What a Bash rule doesn't match",
      "url": "https://code.claude.com/docs/en/permissions#bash-rule-limits"
    }
  },
  {
    "id": 9031,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "task": "2.5",
    "question": "Your developer-productivity agent runs Grep for \"chargeCard(\" across a payments service, to see how callers pass the currency argument before a change. The result comes back as a list of 23 file paths and nothing else. The agent now needs the matching lines themselves, to see what arguments each caller passes, without reading all 23 files in full. What should it change?",
    "options": [
      "Read every file in the result list in full, so it can see each call and its context.",
      "Set Grep's output_mode to \"content\", so the matching lines themselves come back with their file names.",
      "Use Glob with the pattern **/*chargeCard*, so it finds the files that contain the calls.",
      "Set Grep's output_mode to \"count\", so it sees how many calls are in each file."
    ],
    "optionNotes": [
      "That works, but it loads 23 whole files to see 23 lines.",
      "Correct. The default mode lists only file paths.",
      "Glob matches file names, not the calls inside files.",
      "Counts don't show the arguments passed."
    ],
    "correct": 1,
    "answer": "Grep's default output_mode, files_with_matches, returns only paths. Setting output_mode to \"content\" returns the matching lines, which shows how each caller passes its arguments. Reading every file wastes context, Glob matches names rather than contents, and counts don't show arguments.",
    "doc": {
      "label": "Tools reference: Grep tool behavior",
      "url": "https://code.claude.com/docs/en/tools-reference#grep-tool-behavior"
    }
  },
  {
    "id": 9032,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "task": "2.5",
    "question": "Before renaming a deprecated function, legacyAuth(), across a 600-file TypeScript service, you want to know which files call it most, so you can plan the order of changes and split the work into sensible pull requests. You don't need to see the calls yet, only how many there are in each file. Which single call gives you that fastest?",
    "options": [
      "Bash, running the test suite and looking for legacyAuth in the output.",
      "Grep with output_mode \"content\", then count the matching lines by eye.",
      "Glob for **/*.ts, then Read each file to count the calls.",
      "Run Grep on the codebase with output_mode \"count\" for the pattern legacyAuth\\(."
    ],
    "optionNotes": [
      "Tests only show code they exercise, and give no per-file counts.",
      "That returns every line when you only need the totals.",
      "That loads 600 files to produce a handful of numbers.",
      "Correct. count returns the number of matches per file plus a total."
    ],
    "correct": 3,
    "answer": "Grep's count mode returns matches per file and a total, which is exactly what's needed to plan the order of changes. Content mode returns every line when only numbers are wanted, reading every file wastes context, and the test suite only covers code it runs.",
    "doc": {
      "label": "Tools reference: Grep tool behavior",
      "url": "https://code.claude.com/docs/en/tools-reference#grep-tool-behavior"
    }
  },
  {
    "id": 9033,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "task": "2.5",
    "question": "You ask Claude Code to find where a feature flag key, checkout_v3_enabled, is set. Grep finds nothing, but you know it's in build/generated-config.json, because you saw it there this morning. The build/ folder is listed in .gitignore, since its files are generated during the build. The rest of the repository searches normally. What is happening, and what's the fix?",
    "options": [
      "The key contains an underscore, which Grep can't match unless it is escaped in the pattern.",
      "Grep only searches .ts and .js files unless you set the type to json.",
      "Grep skips gitignored files, so pass the file's path to Grep directly.",
      "JSON files have to be searched with Glob, because Grep can't read structured data."
    ],
    "optionNotes": [
      "Underscores are ordinary characters in a pattern.",
      "Grep searches all file types by default.",
      "Correct. The docs say to give a gitignored file's path explicitly.",
      "Glob matches file names. It doesn't search inside files at all."
    ],
    "correct": 2,
    "answer": "Grep respects .gitignore, so it skips files under build/. The docs say that to search a gitignored file, you pass its path directly. Underscores need no escaping, Grep isn't limited to code files, and Glob doesn't search file contents.",
    "doc": {
      "label": "Tools reference: Grep tool behavior",
      "url": "https://code.claude.com/docs/en/tools-reference#grep-tool-behavior"
    }
  },
  {
    "id": 9034,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "task": "2.5",
    "question": "Your developer-productivity agent is auditing a Go repository for uses of the empty interface type, interface{}, before a migration to generics. It runs Grep with the pattern interface{} and gets an error from the regex engine instead of results. A teammate suggests a looser pattern, but the audit needs exact matches only, since a broad pattern would return thousands of unrelated lines. What pattern should the agent use?",
    "options": [
      "interface.*, which matches the same uses more safely and avoids the error.",
      "interface\\{\\}, since braces have to be escaped in Grep's ripgrep patterns.",
      "\"interface{}\" in quotes, so that Grep treats the pattern as plain text.",
      "Switch to Glob with the pattern *interface{}*, so the braces are treated as plain text."
    ],
    "optionNotes": [
      "That matches every line containing \"interface\", not just the empty interface.",
      "Correct. Braces are special characters, so they need escaping.",
      "Quotes don't stop the regex engine from reading the braces.",
      "Glob matches file names, not code inside files."
    ],
    "correct": 1,
    "answer": "Grep uses ripgrep's regex syntax, where braces are special, so interface{} must be written as interface\\{\\}. The docs use this exact example. A looser pattern returns unrelated lines, quotes don't change the regex, and Glob matches paths rather than contents.",
    "doc": {
      "label": "Tools reference: Grep tool behavior",
      "url": "https://code.claude.com/docs/en/tools-reference#grep-tool-behavior"
    }
  },
  {
    "id": 9035,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "task": "2.5",
    "question": "During an incident, your developer-productivity agent tries to Read a 2 MB production log and gets an error saying the file is too large. It needs the lines just before and after a PaymentTimeout error, which appears a few times somewhere in the middle of the file. The on-call engineer wants an answer within a few minutes. What is the best next step?",
    "options": [
      "Grep the log for PaymentTimeout, then Read just that range using offset and limit.",
      "Read the log from line 1 in pages, one after another, until the PaymentTimeout error turns up.",
      "Glob for *.log, and Read the newest log file instead of this one.",
      "Write a trimmed copy of the log with the first half removed, then Read the copy."
    ],
    "optionNotes": [
      "Correct. Search first, then read only the part you need.",
      "That burns time and context paging through lines that don't matter.",
      "The newest log may not contain the incident at all.",
      "The error might be in the removed half, and it's extra work."
    ],
    "correct": 0,
    "answer": "Read refuses whole files over its size limit. The right move is to search first, then read the part you need: Grep for PaymentTimeout to find the line numbers, then Read that range with offset and limit. Paging from the top wastes context, another log may not hold the incident, and trimming a copy can cut out the error.",
    "doc": {
      "label": "Tools reference: Large files",
      "url": "https://code.claude.com/docs/en/tools-reference#large-files"
    }
  },
  {
    "id": 9036,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "task": "2.5",
    "question": "Your team is renaming a client in one config file: every use of oldClient must become apiClient. Claude's Edit call fails because the old text, oldClient, appears six times in the file. All six should change, and nothing else in the file should be touched. A teammate suggests overwriting the whole file instead. What is the right call?",
    "options": [
      "Add surrounding lines to old_string until each copy is unique, then run Edit six separate times.",
      "Overwrite the whole file with Write, using a corrected copy of its contents.",
      "Run Edit with replace_all set to true, since every occurrence should change.",
      "Use Bash to run sed -i on the file, replacing the name everywhere in one command."
    ],
    "optionNotes": [
      "That works, but it's six edits for a job one call can do.",
      "That rewrites everything to change six words, and risks other changes.",
      "Correct. replace_all is the documented option when every copy should change.",
      "That bypasses the built-in edit tool and its checks."
    ],
    "correct": 2,
    "answer": "replace_all is the documented way to change every occurrence of a string with Edit. Making each copy unique takes six calls, rewriting the whole file with Write is more than needed, and sed in Bash bypasses the built-in tool's safety checks.",
    "doc": {
      "label": "Tools reference: Edit tool behavior",
      "url": "https://code.claude.com/docs/en/tools-reference#edit-tool-behavior"
    }
  },
  {
    "id": 9037,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "task": "2.5",
    "question": "Your developer-productivity agent is tracing every caller of processPayment before changing its signature. It finds that payments/index.ts re-exports processPayment under the name charge, and most of the codebase imports charge, not processPayment. A Grep for \"processPayment(\" finds only 4 callers, though the team expects dozens. How should the agent trace all usage?",
    "options": [
      "Read the wrapper to list its exported names, then Grep for each name.",
      "Grep for processPayment again with multiline set to true, so wrapped calls are also matched.",
      "Conclude that the function is rarely used, and move on to changing the signature.",
      "Glob for **/*payment* and treat the files it finds as the callers."
    ],
    "optionNotes": [
      "Correct. Each exported alias needs its own search.",
      "Multiline mode doesn't find calls made under a different name.",
      "That ignores the alias and will break most callers.",
      "File names don't show who calls the function."
    ],
    "correct": 0,
    "answer": "The exam guide's approach: first identify every name the function is exported under, then search for each name. Here that means reading payments/index.ts, finding the charge alias, and grepping for it too. Multiline matching, giving up, or matching file names all miss callers that use the alias.",
    "doc": {
      "label": "Tools reference: Grep tool behavior",
      "url": "https://code.claude.com/docs/en/tools-reference#grep-tool-behavior"
    }
  },
  {
    "id": 9038,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "task": "2.5",
    "question": "You ask Claude Code to list the TypeScript source files in a web app before a refactor. Its Glob for **/*.ts returns over 9,000 paths, most of them from node_modules/ and dist/, which are both in .gitignore. You only care about your own code, all of which lives under src/. What is the simplest fix?",
    "options": [
      "Narrow the pattern to src/**/*.ts, since Glob doesn't skip gitignored files by default.",
      "Read node_modules/.gitignore first, so Glob learns which folders it should skip.",
      "Switch to Grep with the pattern \\.ts, so it lists the TypeScript files instead.",
      "Add node_modules and dist to CLAUDE.md as folders that are off-limits."
    ],
    "optionNotes": [
      "Correct. Glob finds gitignored files unless told otherwise, so narrow the pattern.",
      "Reading a file doesn't change how Glob behaves.",
      "Grep searches contents. It isn't a way to list files by name.",
      "Instructions in CLAUDE.md don't change what Glob returns."
    ],
    "correct": 0,
    "answer": "Unlike Grep, Glob doesn't skip gitignored files by default, so it returns everything under node_modules/ and dist/. The simplest fix is a narrower pattern such as src/**/*.ts. Reading a .gitignore file doesn't change Glob, Grep searches contents rather than listing names, and CLAUDE.md can't filter tool results.",
    "doc": {
      "label": "Tools reference: Glob patterns and results",
      "url": "https://code.claude.com/docs/en/tools-reference#glob-patterns-and-results"
    }
  },
  {
    "id": 9039,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "task": "2.5",
    "question": "Claude Code needs to change one setting in a large YAML config file, but its Edit call keeps failing. The block to change appears in several nearly identical sections, one per environment, and there's no nearby text that makes the right one unique. Three attempts have failed, and the change is small. Following the exam guide, what should Claude do?",
    "options": [
      "Keep retrying Edit with shorter old_string values until one of them is accepted.",
      "Read the whole file, then Write the corrected full contents back.",
      "Use Glob to find a copy of the file with fewer duplicate sections, and edit that one.",
      "Describe the change in CLAUDE.md, so Claude applies it at the start of the next session."
    ],
    "optionNotes": [
      "Shorter text is even less likely to be unique.",
      "Correct. The guide's fallback when Edit can't find a unique match.",
      "Editing a different file doesn't change the one that matters.",
      "That postpones the change and still faces the same problem."
    ],
    "correct": 1,
    "answer": "Read followed by Write is the exam guide's fallback when Edit can't find unique anchor text: load the full file, make the change, and write the corrected contents. Retrying with shorter text makes matching harder, editing another file misses the target, and deferring to CLAUDE.md doesn't solve anything.",
    "doc": {
      "label": "Tools reference: Write tool behavior",
      "url": "https://code.claude.com/docs/en/tools-reference#write-tool-behavior"
    }
  },
  {
    "id": 9040,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "task": "2.5",
    "question": "You've just joined a team with a large repository, about 4,000 files, and your manager asks you to explain how a refund request flows through the code by the end of the day. You'll keep using the same Claude Code session afterwards to make a change in that flow, so you want to save context. Which approach builds understanding while saving context?",
    "options": [
      "Ask Claude to describe a typical refund flow, and assume this repository works the same way.",
      "Grep for the refund entry point, Read it, then follow its imports step by step.",
      "Glob for every file and Read them all first, so nothing in the repository is missed later.",
      "Read the three largest files first, since big files usually hold the core logic."
    ],
    "optionNotes": [
      "That's a guess about generic code, not this codebase.",
      "Correct. Start from an entry point and trace outward.",
      "That exhausts the context before the change even starts.",
      "File size says nothing about where the refund flow lives."
    ],
    "correct": 1,
    "answer": "Start from an entry point and trace outward instead of loading everything: Grep for the refund handler, Read it, and follow its imports. That builds real understanding of this codebase while keeping context for the change. A generic description isn't evidence, reading everything wastes context, and file size isn't a guide to relevance.",
    "doc": {
      "label": "Common workflows: Find relevant code",
      "url": "https://code.claude.com/docs/en/common-workflows#find-relevant-code"
    }
  },
  {
    "id": 9041,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.3",
    "question": "Your team keeps naming rules for services and folders in the project's CLAUDE.md. You delegate a survey of a large, unfamiliar codebase to the built-in Explore subagent and ask it to suggest where new modules should go. Its findings ignore the naming rules completely, while the main session follows them without trouble. You confirm with /memory that CLAUDE.md is loaded in the main session. What is the best fix?",
    "options": [
      "Restart the session so CLAUDE.md is reloaded fresh before you delegate the survey to Explore again.",
      "Raise the subagent's turn limit, so it has enough turns to find and read CLAUDE.md on its own.",
      "Move the rules into CLAUDE.local.md, which every subagent reads automatically when it starts.",
      "Put the naming rules the survey needs into the prompt you give the subagent."
    ],
    "optionNotes": [
      "CLAUDE.md is already loaded in the main session. Reloading it doesn't reach Explore.",
      "More turns don't fix what the subagent starts with. Pass what it needs.",
      "There's no such rule for subagents. Moving the file only takes the rules out of version control.",
      "Correct. Explore starts without CLAUDE.md and only gets what you pass in its prompt."
    ],
    "correct": 3,
    "answer": "The built-in Explore and Plan subagents start without your CLAUDE.md, and subagents in general only get what the delegating prompt gives them. Put the naming rules the survey needs into that prompt. Restarting doesn't change what Explore loads, more turns don't add missing context, and CLAUDE.local.md is a personal, uncommitted file, not a subagent channel.",
    "doc": {
      "label": "Subagents: What loads at startup",
      "url": "https://code.claude.com/docs/en/sub-agents#what-loads-at-startup"
    }
  },
  {
    "id": 9042,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.7",
    "question": "Your platform team spent a long Agent SDK session analyzing an old authentication module. Now they want to try two different refactoring approaches, token-based and session-based, from that same starting point, and compare the results without either approach influencing the other. The analysis took most of the morning, so repeating it isn't an option. What does the Agent SDK offer for this?",
    "options": [
      "Resume the same session twice, since each resume automatically creates an independent copy of the history.",
      "Start two fresh sessions and paste the full transcript of the analysis into each one as the first message.",
      "Use continue, which branches the session automatically whenever a new approach is started.",
      "Resume with fork_session once for each approach, so each one gets its own copy of the history."
    ],
    "optionNotes": [
      "Resuming continues the same session. It doesn't make independent copies.",
      "Pasting a transcript is a rough copy and costs a lot of context.",
      "Continue picks up the most recent session. It doesn't branch.",
      "Correct. Each fork starts from the same history and then goes its own way."
    ],
    "correct": 3,
    "answer": "Forking creates a new session from the same history, so each approach starts from the full analysis and then develops independently. Resuming twice continues one session, pasting the transcript is a lossy and costly copy, and continue reopens the latest session rather than branching it.",
    "doc": {
      "label": "Agent SDK sessions: Fork to explore alternatives",
      "url": "https://code.claude.com/docs/en/agent-sdk/sessions#fork-to-explore-alternatives"
    }
  },
  {
    "id": 9043,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.7",
    "question": "After a long analysis, you forked an Agent SDK session to try approach B while approach A continued in the original session. Both sessions run against the same working directory. Later you notice that edits made in the approach A session show up in the files approach B is working on, and B's tests start failing for reasons unrelated to its design. Why is this happening?",
    "options": [
      "Forking branches the conversation history, not the files on disk, which both sessions still share and edit.",
      "fork_session must be set on both sessions, not just the new one, to keep their files separate.",
      "Forks copy only the last 10 messages of the original, so B doesn't know which files A changed.",
      "The edits were cached by prompt caching, which shares changes between sessions with the same prefix."
    ],
    "optionNotes": [
      "Correct. Both sessions edit the same files. Use checkpoints or separate worktrees for separate file states.",
      "No setting makes a fork copy the file system.",
      "Forks copy the conversation history. The problem is the shared files.",
      "Prompt caching doesn't touch files on disk."
    ],
    "correct": 0,
    "answer": "A fork branches the conversation, not the file system. Both sessions are still editing the same files, so A's edits appear in B's work. To keep separate file states, use file checkpointing or separate git worktrees for each branch. There's no setting that makes a fork copy files, forks aren't limited to recent messages, and prompt caching doesn't affect files.",
    "doc": {
      "label": "Agent SDK sessions: Fork to explore alternatives",
      "url": "https://code.claude.com/docs/en/agent-sdk/sessions#fork-to-explore-alternatives"
    }
  },
  {
    "id": 9044,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.7",
    "question": "You resume yesterday's session on the notifications service, but a teammate has since rewritten the module it analyzed: functions were renamed and two files merged into one. Claude keeps citing functions that no longer exist, and two of its suggested edits fail because the code they target is gone. Most of yesterday's design conclusions are still useful. What is the best approach?",
    "options": [
      "Run /compact so the old tool results are removed and Claude works only from current information.",
      "Start fresh with a short summary of the conclusions, and have Claude re-read the rewritten files.",
      "Fork the old session, since a fork gets a clean copy of the current file state.",
      "Keep resuming the old session, and tell Claude to ignore anything in it that is out of date."
    ],
    "optionNotes": [
      "/compact summarizes the history, including the stale reads. It doesn't refresh them.",
      "Correct. A fresh session with a summary beats resuming with stale tool results.",
      "A fork inherits the same stale history. It doesn't refresh files.",
      "Claude can't reliably tell which remembered details are outdated."
    ],
    "correct": 1,
    "answer": "The exam guide prefers starting fresh with a structured summary over resuming with stale tool results. Keep the design conclusions in the summary, then have Claude re-read the rewritten module. /compact still carries the stale reads in condensed form, a fork inherits them, and telling Claude to ignore outdated details asks it to spot what it can't see.",
    "doc": {
      "label": "Prompting best practices: Workflows across multiple context windows",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#workflows-across-multiple-context-windows"
    }
  },
  {
    "id": 9045,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "task": "5.1",
    "question": "Long support chats in your system are summarized to save space once they pass 30 turns. Since that change, the agent has twice refunded the wrong amount late in a conversation: once $180 instead of $118, and once on the wrong order entirely. Both figures were correct earlier in the chat. The support lead asks for a fix that keeps the summaries. What fixes this?",
    "options": [
      "Put every customer's order amounts into the system prompt, so they're always in view.",
      "Summarize less often, so fewer details are lost in each summary.",
      "Keep a case facts block with order IDs and amounts outside the summarized history.",
      "Ask the summarizer to write a longer, more detailed summary every time it runs."
    ],
    "optionNotes": [
      "That mixes all customers' data into every conversation.",
      "Exact values still pass through the lossy summary eventually.",
      "Correct. Exact values never go through the summary.",
      "Longer summaries still paraphrase and round off figures."
    ],
    "correct": 2,
    "answer": "Exact values shouldn't pass through lossy summaries. Keep IDs and amounts in a case facts block outside the summarized history, sent with every request, and keep summarizing the rest. Summarizing less or writing longer summaries still risks losing figures, and putting every customer's data in the system prompt is wrong in every way.",
    "doc": {
      "label": "Memory tool: Using with compaction",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool#using-with-compaction"
    }
  },
  {
    "id": 9046,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "task": "5.1",
    "question": "Your support agent's lookup_order tool returns 40 fields for each order, but the agent only ever needs 5 of them: order ID, status, items, total and delivery date. In long cases with many lookups, the context fills quickly and the agent starts losing track of earlier details. The team wants the fix in the place that stops the problem at its source. Where is the best place to fix this?",
    "options": [
      "Raise max_tokens on each request, so there's more room for the agent's responses.",
      "Tell Claude in the system prompt to ignore the other 35 fields in each result.",
      "Trim the tool's output to the needed fields before it enters the context.",
      "Summarize the whole conversation after every tool call, to free up space in the context."
    ],
    "optionNotes": [
      "max_tokens limits the reply, not how fast the context fills.",
      "The 35 fields still take up the context even if ignored.",
      "Correct. The noise never reaches the context.",
      "That loses detail and still lets bloated results in."
    ],
    "correct": 2,
    "answer": "Trimming verbose tool outputs before they enter the context is the guide's approach. It can be done in the tool itself, or with a hook that normalizes the output. max_tokens controls reply length, an instruction to ignore fields leaves them in context, and summarizing after every call loses detail.",
    "doc": {
      "label": "Define tools: Best practices for tool definitions",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#best-practices-for-tool-definitions"
    }
  },
  {
    "id": 9047,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "task": "5.4",
    "question": "Two hours into exploring an unfamiliar codebase with Claude Code, you ask how order refunds are processed. Claude answers \"services typically handle this with a dedicated handler\", even though an hour ago it found RefundProcessor and the ledger_entries table. A few answers later, it contradicts its earlier map of the payment flow. What helps most?",
    "options": [
      "Restart the session, and redo the whole exploration from the beginning.",
      "Ask Claude to be more specific in every answer from now on.",
      "Have Claude keep a scratchpad file of key findings to refer back to.",
      "Switch to a model with a larger context window, so the early findings stay visible."
    ],
    "optionNotes": [
      "That throws away two hours of findings.",
      "It can't name what it no longer reliably has in view.",
      "Correct. Findings stay exact outside the fading conversation.",
      "That delays the same degradation without fixing it."
    ],
    "correct": 2,
    "answer": "This is context degradation: specific findings fade in a long session and generic phrases replace them. A scratchpad file keeps key findings outside the conversation, so Claude can reread them. Restarting wastes the work, asking for specifics doesn't restore them, and a bigger window only delays the problem.",
    "doc": {
      "label": "Prompting best practices: State management best practices",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#state-management-best-practices"
    }
  },
  {
    "id": 9048,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "task": "5.4",
    "question": "Your team lead asks for a list of every test file in a large repository and which module each one covers, so the team can find gaps in coverage. You're in the middle of a Claude Code session working on a refactor plan. Doing the search in this session would fill the context with hundreds of search results and file listings. What is the best approach?",
    "options": [
      "Paste the test folder's file listing into CLAUDE.md, so it loads in every session.",
      "Run the searches in the main session, then ask Claude to forget the raw output.",
      "Hand it to a subagent such as Explore, and keep only its summary.",
      "Use Read on each test file in the main session, but only the first 20 lines of each."
    ],
    "optionNotes": [
      "That adds noise to every future session.",
      "Claude can't remove text from its context on request.",
      "Correct. The search output stays in the subagent's own context.",
      "Hundreds of partial reads still fill the main context."
    ],
    "correct": 2,
    "answer": "Subagents isolate noisy discovery, so the main session keeps the big picture. Explore can run the searches in its own context and return only the summary. CLAUDE.md is for lasting project rules, Claude can't forget text on request, and partial reads still crowd the main session.",
    "doc": {
      "label": "Subagents: Built-in subagents",
      "url": "https://code.claude.com/docs/en/sub-agents#built-in-subagents"
    }
  },
  {
    "id": 9049,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "task": "5.4",
    "question": "In your multi-agent code investigation, first-phase subagents mapped the payment modules: which services call which, where the ledger is written, and three places with suspicious retries. Now second-phase subagents will trace specific bugs in those modules. In a trial run, the second phase spent most of its time re-mapping the same modules. How should the second phase start?",
    "options": [
      "Start the second phase with no context, so it doesn't pick up any bias from the first phase.",
      "Put a summary of the first phase's key findings in each second-phase prompt.",
      "Let the second-phase subagents read the first phase's conversation history on their own.",
      "Give the second phase the raw tool output from every first-phase call, so nothing is lost."
    ],
    "optionNotes": [
      "That's what caused the re-mapping in the trial.",
      "Correct. Subagents only know what they're given.",
      "Subagents don't have access to other agents' histories.",
      "Raw output crowds out the second phase's own reasoning."
    ],
    "correct": 1,
    "answer": "Subagents only know what you give them, so put a summary of the first phase's key findings in each second-phase prompt. Starting empty repeats the work, subagents can't read other histories, and raw tool output crowds the context.",
    "doc": {
      "label": "Agent SDK subagents: What subagents inherit",
      "url": "https://code.claude.com/docs/en/agent-sdk/subagents#what-subagents-inherit"
    }
  },
  {
    "id": 9050,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "task": "5.4",
    "question": "You're in a long interactive Claude Code session exploring how authentication works across several services. The context is filling with long search results and file contents you no longer need in full, though the session's conclusions so far are useful and you want to keep working in it. Responses are getting slower and less focused. What is the quickest built-in fix?",
    "options": [
      "Raise max_tokens in settings, so more of the session fits.",
      "Open a second terminal, and continue there with the same session.",
      "Run /compact to summarize the conversation and free up context.",
      "Run /memory and delete CLAUDE.md, so there's less to load."
    ],
    "optionNotes": [
      "max_tokens limits the reply, not the context.",
      "The same session carries the same full context.",
      "Correct. It condenses the noise and keeps the conclusions.",
      "That removes project rules, not the search output."
    ],
    "correct": 2,
    "answer": "The guide names /compact for long exploration sessions: it summarizes the conversation and frees context while keeping what was concluded. max_tokens controls reply length, a second terminal on the same session changes nothing, and deleting CLAUDE.md removes the wrong thing.",
    "doc": {
      "label": "Context window: When your context fills up",
      "url": "https://code.claude.com/docs/en/context-window#when-your-context-fills-up"
    }
  },
  {
    "id": 9051,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "task": "5.4",
    "question": "A code audit run by a coordinator and four subagents crashed halfway through, after about 90 minutes. Two subagents had finished their modules, one was halfway, and one hadn't started. The team doesn't want to pay for the finished work again. How should the design let the audit resume without redoing finished work?",
    "options": [
      "Restart all four agents with the original prompt, and let them redo everything from the start.",
      "Ask the coordinator to remember what each agent had finished before the crash.",
      "Agents save state to known files, and the coordinator loads a manifest on restart.",
      "Resume each agent's session, and hope the crash didn't corrupt any of the history."
    ],
    "optionNotes": [
      "That pays for the finished work again.",
      "The coordinator's memory went down with the crash.",
      "Correct. The restart knows exactly what's already done.",
      "Hope isn't a recovery design."
    ],
    "correct": 2,
    "answer": "Structured state saved to known files, plus a manifest the coordinator loads on restart, is the guide's crash-recovery pattern. The coordinator then knows what's finished and restarts only the rest. Starting over wastes work, in-process memory is lost in a crash, and resuming sessions blindly isn't reliable.",
    "doc": {
      "label": "Memory tool: Multisession software development pattern",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool#multisession-software-development-pattern"
    }
  },
  {
    "id": 9052,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "task": "4.4",
    "question": "Your contract pipeline validates every extracted date. On one contract, due_date fails your validator because it came back as \"next Friday\", which is what the email in the contract literally says. The contract's signing date, also in the document, is March 3, 2026. The team wants the record fixed automatically, without a person stepping in. What is the best retry?",
    "options": [
      "Retry with a higher temperature, so Claude produces a different date string this time.",
      "Follow up with the specific validation error, and ask Claude to correct the date.",
      "Remove due_date from the schema, so the validator always passes on this kind of contract.",
      "Resend the identical request unchanged, since a second sample is usually valid on its own."
    ],
    "optionNotes": [
      "A different string isn't necessarily a valid or correct one.",
      "Correct. The error tells Claude exactly what to fix, and the document has what it needs.",
      "That loses the field the team needs.",
      "With nothing new, the same output is likely to come back."
    ],
    "correct": 1,
    "answer": "Retry with the specific validation error is the guide's pattern for format problems. Here the document has what Claude needs to resolve the date, so the error message is enough to drive a correction. Higher temperature or an identical resend add nothing, and removing the field loses data.",
    "doc": {
      "label": "Handle tool calls: Handling errors with is\\_error",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-errors-with-is-error"
    }
  },
  {
    "id": 9053,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "task": "4.4",
    "question": "Your pipeline extracts purchase orders, and po_number is a required field. Some orders, mostly from small suppliers, have no PO number at all. The pipeline retries three times on each of these, and sometimes Claude invents a plausible PO number on the third try, which then fails to match in the ERP system. What is the right design?",
    "options": [
      "Raise the retry count to five, so Claude has more chances to find the number on the page.",
      "Keep po_number required, so Claude is pushed to look harder through every page of the order.",
      "Make po_number nullable, return null when it's absent, and skip retries for that case.",
      "Ask Claude to work out the most likely PO number from the same vendor's earlier orders."
    ],
    "optionNotes": [
      "More tries can't find a number that isn't there, and raise the odds of an invented one.",
      "A required field is what pushes Claude to invent a value.",
      "Correct. Absence gets an honest answer, and no tokens are wasted.",
      "That's a guess presented as data."
    ],
    "correct": 2,
    "answer": "Retries help with format errors, not with information that isn't there. Make the field nullable so absence has an honest answer, and skip retries for that case. More retries, a required field or inferring from history all lead toward invented PO numbers.",
    "doc": {
      "label": "Agent SDK structured outputs: Error handling",
      "url": "https://code.claude.com/docs/en/agent-sdk/structured-outputs#error-handling"
    }
  },
  {
    "id": 9054,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "task": "5.5",
    "question": "Overall extraction accuracy is 97%, so the operations team wants to stop human review next month. Looking at the volume report, you notice handwritten receipts are a small share of the documents, only about 3%, but they're also the ones reviewers fix most often. The team asks whether 97% is good enough to go ahead. What should you do first?",
    "options": [
      "Sample the 50 most recent documents to confirm the 97% figure.",
      "Stop review for all document types, since 97% is above most targets.",
      "Measure accuracy per document type with a stratified sample.",
      "Keep reviewing every document forever, since any error is costly."
    ],
    "optionNotes": [
      "A small recent sample may include few or no handwritten receipts.",
      "The average can hide a failing segment.",
      "Correct. Handwritten receipts get measured on their own.",
      "That ignores where the risk actually is."
    ],
    "correct": 2,
    "answer": "An overall number can hide a weak segment, such as handwritten receipts. Measure accuracy per document type with a stratified sample, so small segments are measured properly, before reducing review. A small recent sample can miss them, and reviewing everything forever ignores where the risk is.",
    "doc": {
      "label": "Ticket routing guide: Establish success criteria",
      "url": "https://platform.claude.com/docs/en/about-claude/use-case-guides/ticket-routing#establish-success-criteria"
    }
  },
  {
    "id": 9055,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "task": "5.5",
    "question": "You asked Claude to add a confidence score to each extracted field, and fields below 0.8 now go to human review. But errors still slip through at high confidence: last week, three wrong tax amounts came back at 0.92 or higher. The team suspects the threshold, but nobody knows what 0.8 really means in terms of accuracy. What's missing?",
    "options": [
      "A single confidence score per document, instead of one per field.",
      "Calibrating the scores against a labeled set, and setting the threshold from that.",
      "Raising the review threshold to 0.99 on every field, so fewer errors slip through.",
      "Asking Claude to explain each confidence score in a sentence."
    ],
    "optionNotes": [
      "That loses the detail of which field is risky.",
      "Correct. Then the threshold means a known accuracy.",
      "Without calibration, that may still miss errors and floods review.",
      "An explanation doesn't make the number accurate."
    ],
    "correct": 1,
    "answer": "The guide asks for calibrated field-level confidence, not raw self-ratings. Check the scores against a labeled set, then set the threshold where accuracy meets your target. One score per document loses detail, a higher uncalibrated threshold is still a guess, and explanations don't calibrate anything.",
    "doc": {
      "label": "Define success and build evals: Eval design principles",
      "url": "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#eval-design-principles"
    }
  },
  {
    "id": 9056,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "task": "4.4",
    "question": "Your accounts-payable pipeline extracts amounts from invoices and their attached purchase orders. On one invoice, the invoice says $4,980, but the attached purchase order says $4,890. Your schema currently has one amount field, and the payment system pays whatever is in it. The controller wants any such case caught before money goes out. How should the extraction schema handle this?",
    "options": [
      "Record both values with where each came from, and set conflict_detected to true for review.",
      "Average the two amounts, and pay the average to settle the difference fairly.",
      "Ask Claude to decide which amount is correct, and return only that one value.",
      "Keep the invoice amount, since the invoice is usually the more up-to-date of the two documents."
    ],
    "optionNotes": [
      "Correct. The conflict is kept visible for a person to resolve.",
      "The average appears in neither document.",
      "That hides the conflict behind the model's guess.",
      "A rule of thumb quietly picks one side of a real discrepancy."
    ],
    "correct": 0,
    "answer": "Don't let the model silently pick one value. Record both values with their sources and set a conflict flag, so a person resolves the discrepancy before payment. Averaging invents a number, and both letting Claude choose and preferring the invoice hide the conflict.",
    "doc": null
  },
  {
    "id": 9057,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "task": "4.4",
    "question": "Reviewers dismiss many of the flags your automated code review posts on pull requests. The team wants to tune the review rules, but can't tell which rules cause the false positives, because the findings only contain a message and a line number. Last month's prompt changes made no measurable difference. What should each finding include?",
    "options": [
      "A longer explanation for each flag, so reviewers are convinced and dismiss fewer of them.",
      "Nothing new. Just lower the number of flags posted on each pull request.",
      "A severity score from 1 to 10 attached to every flag.",
      "A detected_pattern field that names the rule behind each flag."
    ],
    "optionNotes": [
      "That may change behavior, but it still doesn't show which rule is at fault.",
      "That drops flags without knowing which ones are wrong.",
      "Severity doesn't say which rule produced the flag.",
      "Correct. Dismissals can then be counted by rule."
    ],
    "correct": 3,
    "answer": "The guide uses a detected_pattern field to analyze which patterns get dismissed. Naming the rule behind each flag lets the team count dismissals per rule and fix the noisy ones. Longer explanations, fewer flags or severity scores don't show which rule is at fault.",
    "doc": {
      "label": "Code Review on pull requests: Severity levels",
      "url": "https://code.claude.com/docs/en/code-review-pull-requests#severity-levels"
    }
  },
  {
    "id": 9058,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "task": "5.5",
    "question": "Your extraction pipeline now approves high-confidence extractions automatically, and people review only the rest. Quality looked fine at launch. The quality lead worries that accuracy on the automated records could slip over the coming months, for example as suppliers change their forms, without anyone noticing. How do you catch quality drift over time?",
    "options": [
      "Rerun every approved item through Claude a second time, and compare the two results.",
      "Nothing extra is needed, because a high-confidence item is right.",
      "Audit only the items that customers complain about after approval.",
      "Keep auditing a stratified random sample of the approved items."
    ],
    "optionNotes": [
      "A consistent mistake looks the same both times.",
      "Confidence can stay high while accuracy drops.",
      "Many errors never get a complaint.",
      "Correct. Ongoing sampling finds drift that thresholds miss."
    ],
    "correct": 3,
    "answer": "Ongoing sampling of the automatically approved stream finds drift that thresholds miss. A second run repeats consistent mistakes, high confidence doesn't guarantee accuracy, and complaints only catch a fraction of errors.",
    "doc": {
      "label": "Ticket routing guide: Establish success criteria",
      "url": "https://platform.claude.com/docs/en/about-claude/use-case-guides/ticket-routing#establish-success-criteria"
    }
  },
  {
    "id": 9059,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "task": "4.2",
    "question": "A research platform extracts citations from uploaded papers. The papers cite sources in different ways: numbered reference lists, author-year citations in the text, and footnotes. Extraction works well for numbered lists but misses or garbles many author-year and footnote citations, and users have reported missing references in their exports. What helps most?",
    "options": [
      "Add two to four few-shot examples that cover each citation style.",
      "Tell Claude in the prompt to \"be careful with citations\" in every paper.",
      "Run each paper through extraction three times, and keep the longest output.",
      "Make the schema stricter, with more required fields for each citation."
    ],
    "optionNotes": [
      "Correct. Examples teach the model how to handle each format.",
      "A vague caution doesn't show how to handle each style.",
      "Longer isn't more accurate, and it may keep invented entries.",
      "Required fields push the model to invent values for missing parts."
    ],
    "correct": 0,
    "answer": "Few-shot examples covering numbered, author-year and footnote citations teach the model how to handle each format. A vague caution adds nothing actionable, keeping the longest of several runs can keep errors, and more required fields encourage fabrication.",
    "doc": {
      "label": "Prompting best practices: Use examples effectively",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#use-examples-effectively",
      "note": "The docs suggest 3 to 5 examples; the exam guide says 2 to 4."
    }
  },
  {
    "id": 9060,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "task": "5.5",
    "question": "Your team reviews a random 10% of extractions each day, but analysis shows most errors are still slipping through. The errors cluster in fields where the model gave low confidence, and in two document types known to be hard: handwritten forms and multi-currency invoices. The team can't add reviewers. Which routing works better?",
    "options": [
      "Raise the random sample to 25%, so more errors are caught.",
      "Route by low field confidence and known weak document types.",
      "Review only the longest documents, since length goes with errors.",
      "Stop reviewing, and rely on the strict schema to prevent errors."
    ],
    "optionNotes": [
      "That needs more reviewers, and still spreads review evenly.",
      "Correct. Review goes where the errors are.",
      "The errors cluster by confidence and type, not length.",
      "A schema checks format, not whether values are right."
    ],
    "correct": 1,
    "answer": "Route review by confidence, document characteristics and field ambiguity, not by chance. Low-confidence fields and known weak document types are where errors are, so review time should go there. A bigger random sample needs more people, length isn't the driver, and a schema doesn't check values.",
    "doc": null
  },
  {
    "id": 9061,
    "category": "Context Management & Reliability",
    "domain": "Context Management & Reliability",
    "task": "5.5",
    "question": "A new supplier starts sending invoices in a layout your extraction system has never seen, with the totals in a sidebar and line items split across two tables. Your pipeline approves high-confidence extractions automatically, and the first few of these came back at 0.93 confidence. The finance team asks how these invoices should be handled. How should routing treat them?",
    "options": [
      "Approve them automatically if the model's confidence is high.",
      "Reject them until the supplier switches to a layout you already know.",
      "Treat them like other invoices, since the schema is the same.",
      "Review them until accuracy on the new layout is measured."
    ],
    "optionNotes": [
      "Confidence on an unseen layout hasn't been measured.",
      "The supplier still needs to be paid.",
      "Same schema doesn't mean the same accuracy on a new layout.",
      "Correct. An unseen format is a reason to review."
    ],
    "correct": 3,
    "answer": "Document characteristics, such as an unseen format, are a routing signal. Send these invoices to review until accuracy on the new layout is measured. High confidence on an unmeasured layout isn't proof, rejecting them blocks payment, and the same schema doesn't guarantee the same accuracy.",
    "doc": {
      "label": "Ticket routing guide: Establish success criteria",
      "url": "https://platform.claude.com/docs/en/about-claude/use-case-guides/ticket-routing#establish-success-criteria"
    }
  },
  {
    "id": 9062,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "task": "4.3",
    "question": "Your mailroom pipeline classifies scanned documents with a document_type enum of \"invoice\", \"receipt\", \"credit_note\" and \"other\". Some scans are so blurry that nobody could tell the type, and the model labels them \"other\". Accounts payable now can't tell unreadable scans apart from real new document types, such as delivery notes, which need a different team. What is the best schema change?",
    "options": [
      "Add \"unclear\" for unreadable scans, and keep \"other\" plus detail for new types.",
      "Make document_type nullable, and leave it null for every hard case, whether blurry or new.",
      "Remove the enum entirely, and let Claude write any document type name it wants.",
      "Keep mapping blurry scans to \"other\", since that value already covers anything unknown."
    ],
    "optionNotes": [
      "Correct. \"Can't tell\" and \"something else\" are different answers, and each gets its own value.",
      "Null mixes both cases together again, so the teams still can't tell them apart.",
      "Free-form names break the routing that depends on known values.",
      "That's the current behavior, and it's what mixes the two cases."
    ],
    "correct": 0,
    "answer": "Separate \"can't tell\" from \"it's something else\", so neither has to be guessed. An \"unclear\" value covers unreadable scans, and \"other\" with a detail string covers genuinely new types. A null for every hard case mixes them again, and free text breaks routing.",
    "doc": {
      "label": "Reduce hallucinations: Basic hallucination minimization strategies",
      "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations#basic-hallucination-minimization-strategies"
    }
  },
  {
    "id": 9063,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "task": "4.4",
    "question": "Your contract extraction pipeline receives documents from offices in several countries. Dates arrive as \"03/04/26\", \"4 March 2026\" and \"2026-03-04\", and the billing system downstream needs one single format. Last month two renewals were billed a month early because a day and month were swapped. What is the best approach?",
    "options": [
      "Store each date exactly as it's written, and let the billing system work out the format later.",
      "Ask for ISO 8601 dates, and show a converted example of each source style.",
      "Ask Claude to use whichever date format each document mostly uses itself.",
      "Drop the date field from the schema, because the formats differ too much."
    ],
    "optionNotes": [
      "Billing would face the same guessing problem, with less context.",
      "Correct. A target format plus examples makes the output consistent.",
      "That keeps the mix of formats that caused the problem.",
      "Billing needs the dates."
    ],
    "correct": 1,
    "answer": "Normalization instructions plus examples of each source style make the output consistent. Ask for one target format, such as ISO 8601, and show how each style converts, including which day-month order applies. Storing raw text or keeping each document's own format leaves the problem in place, and dropping the field loses data.",
    "doc": {
      "label": "Increase output consistency: Constrain with examples",
      "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/increase-consistency#constrain-with-examples"
    }
  },
  {
    "id": 9064,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.1",
    "question": "You are building an agent loop for a warehouse inventory assistant on the Messages API. After running a check_stock tool, your code sends a user message whose content is two blocks in this order: a text block saying \"Here's the stock level you asked for\", then the tool_result block. The API returns a 400 error. A teammate removes the text block and the request works, but the product team wants that short note kept. Why did the first request fail?",
    "options": [
      "In that user message, the tool_result blocks must come first, and any text has to come after them.",
      "Tool_result blocks must be sent in an assistant message, not in a user message, so the role is what failed.",
      "The tool_result block needs is_error set to false written out, or the API rejects it as incomplete.",
      "Text can never be sent in the same message as a tool_result, so the note has to go in a separate user message."
    ],
    "optionNotes": [
      "Correct. Results must come first in the user message that answers a tool call. Text can follow them.",
      "Results always go back in a user message. The role was right, and the order was wrong.",
      "is_error is optional and only needed for failures. Its absence doesn't cause a 400.",
      "Text is allowed alongside results. It just has to come after the tool_result blocks."
    ],
    "correct": 0,
    "answer": "The tool_result blocks must come first in the content of the user message that answers a tool call, and that message must directly follow the assistant's tool_use message. Text is allowed after the results, so the note can stay if it is moved behind the tool_result. The role was correct, is_error is optional, and text isn't banned.",
    "doc": {
      "label": "Handle tool calls: Handling results from client tools",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-results-from-client-tools"
    }
  },
  {
    "id": 9065,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.1",
    "question": "A developer at a travel company is cutting costs on a booking assistant. Their loop now sends only the newest tool_result in each request, instead of the whole conversation. Right away, Claude loses track of which traveler it is helping, and some requests fail with errors that mention tool_use ids that have no matching call. The developer assumes the API keeps the earlier turns for a while. What is the real issue?",
    "options": [
      "The API keeps history for only five minutes, and these requests were sent too far apart to reach it.",
      "Tool ids reset on every turn, so the harness must generate new ids before it sends the results back.",
      "Only the system prompt has to be sent again each time, because the API keeps the rest of the conversation.",
      "The API is stateless, so every request has to include the full conversation history, both user and assistant turns."
    ],
    "optionNotes": [
      "The API keeps no conversation history at all, for any length of time.",
      "Ids come from Claude's tool_use blocks. They have to match the call each result answers.",
      "The system prompt isn't the only part that must be resent. Every turn has to be.",
      "Correct. Your app holds the conversation and resends it. Cut cost by trimming, not by dropping turns."
    ],
    "correct": 3,
    "answer": "The Messages API is stateless. Each request must carry the whole conversation, including the tool_use turns that each tool_result answers. Without them, Claude loses the traveler's details and results point at calls the API can't see. To cut cost, trim verbose tool output or use caching, but keep the history the API needs. There's no short-term memory on the API side and no id reset.",
    "doc": {
      "label": "Working with messages: Multiple conversational turns",
      "url": "https://platform.claude.com/docs/en/build-with-claude/working-with-messages#multiple-conversational-turns"
    }
  },
  {
    "id": 9066,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.1",
    "question": "Your team runs a nightly Agent SDK job that updates dependency versions across a monorepo, with max_turns set to 20. One morning the job's dashboard shows success, but engineers find half the packages untouched. Your wrapper code marked the run successful because it received a final ResultMessage and the last text said \"Updating the remaining packages next.\" Nothing raised an exception. What should the wrapper have checked before reporting success?",
    "options": [
      "Whether the session file exists on disk, which shows that the agent saved its progress before it stopped.",
      "Whether the final text block contains a word such as \"done\" or \"complete\", which shows the agent finished.",
      "Whether the agent made more than 20 tool calls, since going past max_turns means it did all of the work.",
      "The ResultMessage subtype, because error_max_turns means the run stopped at the limit, not that it succeeded."
    ],
    "optionNotes": [
      "A session file exists for finished and unfinished runs alike. It says nothing about the outcome.",
      "That's parsing text for completion, and the last message here clearly wasn't a finish.",
      "Tool call counts don't show completion. Turns and tool calls aren't the same measure either.",
      "Correct. Only the subtype \"success\" means the agent finished normally."
    ],
    "correct": 3,
    "answer": "The Agent SDK reports how a run ended in the ResultMessage subtype. \"success\" means the agent finished normally, and \"error_max_turns\" means it hit max_turns with work left. Check the subtype before reporting success. A session file, completion words, or a count of tool calls don't tell you whether the task was done.",
    "doc": {
      "label": "Agent SDK loop: Handle the result",
      "url": "https://code.claude.com/docs/en/agent-sdk/agent-loop#handle-the-result"
    }
  },
  {
    "id": 9067,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.1",
    "question": "A data team's internal agent cleans and loads spreadsheets into a warehouse. Its loop stops after five iterations no matter what, and the team finds that about one run in six quits with tables half loaded and no error raised. A short spreadsheet finishes in two iterations, while one with many sheets needs nine. The team wants runs to finish reliably without risking a loop that never ends. What should control when the loop ends?",
    "options": [
      "Stop when a response contains no text blocks at all, since a response with only tool calls means the work isn't done.",
      "stop_reason, tool_use versus end_turn, with a high iteration cap kept only as a safety net.",
      "Raise the cap to 20 iterations so that most spreadsheets have time to finish, and keep it as the main stop.",
      "Stop when the response text contains \"task complete\", and tell Claude to write that phrase when it finishes."
    ],
    "optionNotes": [
      "Whether text is present says nothing reliable about whether Claude is finished.",
      "Correct. stop_reason decides completion, and the high cap only catches runaway loops.",
      "A bigger cap still stops by count. A large enough workbook will hit it too.",
      "That parses natural language for control flow, which fails when Claude phrases things differently."
    ],
    "correct": 1,
    "answer": "An iteration cap as the main stop is an anti-pattern because it fires whether or not the task is finished. Use stop_reason: continue on \"tool_use\", stop on \"end_turn\". Keep a high cap only to guard against runaway loops. Checking for text blocks, raising the cap, or watching for a phrase all decide by something other than completion.",
    "doc": {
      "label": "How tool use works: The agentic loop (client tools)",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works#the-agentic-loop-client-tools"
    }
  },
  {
    "id": 9068,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.1",
    "question": "A retailer's chat app uses Claude to answer order questions. A customer asks about two orders, gets an answer about each, and then writes \"What about the second one, can I still change the address?\" Claude replies that it doesn't know which order they mean. The app's logs show it sends only the newest customer message with each request, plus the system prompt, to keep costs down. What is the fix?",
    "options": [
      "Add \"remember the previous messages in this chat\" to the system prompt so Claude keeps the earlier turns in mind.",
      "Turn on prompt caching, so the earlier turns are kept on the server and reused by later requests.",
      "Send the full conversation, with every earlier user and assistant turn, in each new request to the API.",
      "Pass a conversation_id with each request, so the API can look up the earlier turns for that customer."
    ],
    "optionNotes": [
      "Claude can only use what's in the request. A prompt can't bring back turns that weren't sent.",
      "Caching reuses content you send. It doesn't hold a conversation you stopped sending.",
      "Correct. The API is stateless, so your app keeps the conversation and resends it each time.",
      "The Messages API has no conversation lookup. History only exists in what you send."
    ],
    "correct": 2,
    "answer": "The Messages API is stateless. Your app holds the conversation and resends it with each request, which is how Claude knows what \"the second one\" means. A prompt instruction can't recover unsent turns, caching only speeds up content you still send, and there's no conversation_id lookup.",
    "doc": {
      "label": "Working with messages: Multiple conversational turns",
      "url": "https://platform.claude.com/docs/en/build-with-claude/working-with-messages#multiple-conversational-turns"
    }
  },
  {
    "id": 9069,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.6",
    "question": "Your platform team runs the same review on every pull request: first a security check, then a style check, then a short summary for the author. The steps never change and always run in that order, whatever the pull request contains. One engineer proposes a coordinator agent that invents review subtasks for each pull request. Another suggests one large prompt. Which pattern fits this review best?",
    "options": [
      "One large prompt that does the security check, the style check and the summary all at once.",
      "Dynamic decomposition, letting a coordinator invent new subtasks for each pull request it receives.",
      "A subagent per changed file, each writing its own comments, with no summary step at the end.",
      "Prompt chaining, a fixed sequence of focused steps run in the same order every time."
    ],
    "optionNotes": [
      "Mixing three distinct checks in one prompt makes each one weaker and harder to verify.",
      "There's nothing to discover here. The steps are known in advance.",
      "That drops the summary step the review requires.",
      "Correct. When the steps are known ahead, a fixed chain is simpler and more reliable."
    ],
    "correct": 3,
    "answer": "When the steps are known in advance and never change, prompt chaining fits: a fixed sequence of focused steps, each with its own clear job. Dynamic decomposition is for open-ended work, one big prompt weakens each check, and per-file subagents without a summary skip a required step.",
    "doc": {
      "label": "Prompting best practices: Chain complex prompts",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#chain-complex-prompts"
    }
  },
  {
    "id": 9070,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.6",
    "question": "A strategy team asks its research agent, \"Is there room for a new player in home battery storage in Southeast Asia?\" What's worth searching depends on what the first results show. If early sources point to subsidy changes in one country, that country needs a closer look. If they show a crowded market, the agent should look at niches instead. Which approach fits this question?",
    "options": [
      "Dynamic decomposition that adds subtasks based on what each round of results shows.",
      "Ask the user to list every subtask before starting, so the agent knows exactly what to search.",
      "One subagent that keeps searching until it reaches its max_turns limit, then reports what it has.",
      "A fixed five-step chain of searches, written before any results come in."
    ],
    "optionNotes": [
      "Correct. The next search depends on the last one, so the plan has to adapt.",
      "The user can't know the subtasks either. They depend on what the research finds.",
      "A turn limit isn't a plan. It stops by count, not by coverage.",
      "A fixed chain can't follow leads that only appear in the results."
    ],
    "correct": 0,
    "answer": "Adapting the plan to findings is the point of dynamic decomposition. When what's worth searching depends on what the first results show, the agent has to add and drop subtasks as it learns. Asking the user for every subtask, searching until a turn limit, or fixing five searches in advance all ignore the evidence as it arrives.",
    "doc": {
      "label": "Prompting best practices: Research and information gathering",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#research-and-information-gathering"
    }
  },
  {
    "id": 9071,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.3",
    "question": "A due-diligence coordinator has to check four independent sources about a company before a deal review: court records, a news archive, a patent database and a credit report. None of the checks depends on another, and each takes about a minute. In the current traces, the coordinator waits for each check to finish before starting the next, so the step takes four minutes. Which way of starting the subagents is fastest?",
    "options": [
      "Emit four subagent calls in the same coordinator response, so the four checks run in parallel.",
      "Give all four sources to one subagent with a single prompt, so it can work through them inside one context.",
      "Make one subagent call per turn and wait for each result, so the coordinator can adjust each check to the last one.",
      "Ask the first subagent to start the next one when it finishes, so the chain runs without the coordinator."
    ],
    "optionNotes": [
      "Correct. Several Task calls in one response start the subagents together.",
      "One subagent still works through the sources one after another, and its context fills with all four.",
      "That's today's four-minute design. Nothing here depends on an earlier result.",
      "Subagents shouldn't start other subagents, and a chain is still sequential."
    ],
    "correct": 0,
    "answer": "Several subagent calls emitted in one coordinator response run in parallel, so four independent checks take about as long as the slowest one. The exam guide calls the subagent tool Task and says allowedTools must include \"Task\"; in the current SDK the tool is named Agent and allowedTools only pre-approves tools. On the exam, go with the guide. One subagent for everything, one call per turn, or a chain of subagents all keep the work sequential.",
    "doc": {
      "label": "Agent SDK subagents: Benefits of using subagents",
      "url": "https://code.claude.com/docs/en/agent-sdk/subagents#benefits-of-using-subagents",
      "note": "The docs now call this tool Agent, and allowedTools only auto-approves tools. Answer per the exam guide."
    }
  },
  {
    "id": 9072,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.3",
    "question": "Your market-research coordinator runs three search subagents, each covering one region, and then a synthesis subagent. The coordinator starts synthesis with only \"Write the final summary.\" The summary is fluent, but it ignores almost everything the search subagents found and instead gives general facts about the industry. All three search results are visible in the coordinator's own trace. What is wrong?",
    "options": [
      "Subagents share memory only when they run in parallel, and synthesis ran after the searches had already finished.",
      "The search subagents should have written their results into CLAUDE.md, which the synthesis subagent reads when it starts.",
      "Subagents don't see the coordinator's history, so the coordinator must pass the search findings in the synthesis prompt.",
      "The synthesis subagent needs a higher max_turns value, so it has time to find the earlier results on its own."
    ],
    "optionNotes": [
      "Subagents never share memory, whether they run in parallel or in sequence.",
      "CLAUDE.md is for project instructions, not a channel for passing results between agents.",
      "Correct. A subagent works only from what its prompt gives it.",
      "More turns don't help. The results aren't anywhere the synthesis subagent can reach."
    ],
    "correct": 2,
    "answer": "Subagents start with an isolated context. The synthesis subagent never saw the search results because the coordinator didn't put them in its prompt. Pass the findings explicitly, ideally as structured data with sources. There is no shared memory between subagents, CLAUDE.md isn't a results channel, and more turns can't reach data the subagent was never given.",
    "doc": {
      "label": "Agent SDK subagents: What subagents inherit",
      "url": "https://code.claude.com/docs/en/agent-sdk/subagents#what-subagents-inherit"
    }
  },
  {
    "id": 9073,
    "category": "Agentic Architecture & Orchestration",
    "domain": "Agentic Architecture & Orchestration",
    "task": "1.6",
    "question": "Halfway through a research task on European rail regulation, your coordinator learns that the most important sources, the original regulatory filings, are only published in German. The plan written at the start assumed English sources only, and the report is due tomorrow. The coordinator was designed to decompose tasks dynamically. What should it do?",
    "options": [
      "Drop the German sources, since they weren't part of the original plan and would slow the report down.",
      "Finish the original plan unchanged, and mention the German sources at the end as a gap for the reader.",
      "Stop and restart the whole research task from scratch, with a new plan that includes German sources.",
      "Add a translation subtask for the German filings, then continue the research with the results."
    ],
    "optionNotes": [
      "That throws away the most important evidence to protect a plan that's now out of date.",
      "That knowingly delivers a weaker report when the gap can be filled now.",
      "Restarting throws away the work that's already done and still valid.",
      "Correct. Dynamic decomposition adds subtasks as new findings come in."
    ],
    "correct": 3,
    "answer": "Adapting subtasks to new findings is the point of dynamic decomposition. The coordinator adds a translation step for the German filings and carries on with the rest of the plan. Dropping the sources or noting them as a gap weakens the report, and restarting wastes the work already done.",
    "doc": {
      "label": "Agent SDK loop: The loop at a glance",
      "url": "https://code.claude.com/docs/en/agent-sdk/agent-loop#the-loop-at-a-glance"
    }
  },
  {
    "id": 9074,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "task": "2.2",
    "question": "In your company's order-tracking assistant, the lookup_order tool times out because the order database is slow during a sale. Your harness code currently catches the timeout and does nothing, so the next request has no result for that tool call, and the API rejects it. The team wants the assistant to keep the conversation going and tell the customer what's happening. How should your code report this timeout to Claude?",
    "options": [
      "Skip the tool_result and send a new user message explaining that the database is slow right now.",
      "Send a tool_result with is_error set to true and a short, clear error message.",
      "Send an empty result, so Claude concludes that the customer has no matching order.",
      "Raise an exception and end the conversation, so the customer can try again later."
    ],
    "optionNotes": [
      "The tool_use still has no result, so the request is still rejected.",
      "Correct. is_error marks the failed call, and the message lets Claude decide what to do.",
      "That turns a timeout into a false \"no order found\".",
      "That drops the customer instead of handling a temporary problem."
    ],
    "correct": 1,
    "answer": "Send a tool_result with is_error set to true and a clear error message. That marks the client tool call as failed while keeping the tool_use and tool_result paired, and lets Claude decide whether to retry, tell the customer, or escalate. Skipping the result breaks the request, an empty result misleads Claude, and ending the conversation drops the customer.",
    "doc": {
      "label": "Handle tool calls: Handling errors with is\\_error",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls#handling-errors-with-is-error"
    }
  },
  {
    "id": 9075,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "task": "2.2",
    "question": "Your newsroom's research assistant uses a search_archive tool. It returns an empty list both when nothing in the archive matches and when the archive database is unreachable. During last month's maintenance window, Claude told reporters \"no earlier coverage exists\" on stories the paper had covered many times. An editor caught it just before publication. What is the fix?",
    "options": [
      "Retry every empty result three times, so that a database outage is less likely to slip through.",
      "Return a placeholder source marked \"unavailable\" whenever the database is down, so Claude sees something.",
      "Return an error for access failures, and keep the empty list for real empty searches.",
      "Tell Claude in the system prompt that an empty list might mean the archive was down."
    ],
    "optionNotes": [
      "That wastes calls on real empty results and still can't tell the two cases apart.",
      "A fake source can be cited as if it were real.",
      "Correct. The two cases need different signals.",
      "Claude still can't tell which case it's in."
    ],
    "correct": 2,
    "answer": "The exam guide separates access failures from valid empty results. Return an error when the archive can't be reached, and keep the empty list for a search that worked but matched nothing. Blind retries waste calls, a placeholder source can be cited, and a prompt warning leaves Claude guessing.",
    "doc": {
      "label": "Agent SDK custom tools: Handle errors",
      "url": "https://code.claude.com/docs/en/agent-sdk/custom-tools#handle-errors"
    }
  },
  {
    "id": 9076,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "task": "2.1",
    "question": "Your company's support assistant has a search_kb tool for help articles and a lookup_order tool for order status. After someone added \"Always check the knowledge base first\" to the system prompt, the agent calls search_kb even for questions like \"Where is my order 5512?\", wastes a turn, then calls lookup_order. Average handling time has gone up by 20%. What is the best fix?",
    "options": [
      "Add more examples of knowledge-base questions, so the agent learns which questions belong to search_kb.",
      "Remove search_kb, since it is getting in the way of order lookups.",
      "Force lookup_order with tool_choice on every turn whose message mentions an order.",
      "Say in the prompt when the instruction applies, and sharpen both tool descriptions."
    ],
    "optionNotes": [
      "Examples don't remove the blanket rule that sends everything to search_kb first.",
      "Help-article questions still need it.",
      "That's a keyword router outside the model, and it breaks mixed questions.",
      "Correct. Clear conditions plus clear descriptions fix the routing."
    ],
    "correct": 3,
    "answer": "A keyword-heavy system prompt line like \"always check the knowledge base first\" can bias tool choice and override good descriptions. Limit the instruction to the situations it was meant for, such as policy or how-to questions, and make both tool descriptions say clearly when each applies. More examples don't remove the blanket rule, removing search_kb loses a capability, and forcing tools by keyword bypasses the model.",
    "doc": {
      "label": "Tool use overview: When Claude uses tools",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview#when-claude-uses-tools"
    }
  },
  {
    "id": 9077,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "task": "2.3",
    "question": "Your research system gives each of its five subagents all 18 tools in the system. The traces show them often picking tools meant for other roles: the analysis subagent fetches web pages, and the writer calls the citation checker in a loop. Runs are slower and reports less consistent than when the system had fewer tools. What should you do?",
    "options": [
      "Set tool_choice to any for every subagent, so a tool is always used on each turn.",
      "Give each subagent only the four or five tools its role needs.",
      "Merge all 18 tools into one do_anything tool, so there is only one tool to choose.",
      "Write longer, more detailed descriptions for all 18 tools, so each subagent chooses more carefully."
    ],
    "optionNotes": [
      "That forces calls without improving which tool gets chosen.",
      "Correct. Fewer, role-relevant tools improve selection and stop off-role use.",
      "That hides every decision inside one opaque tool.",
      "Better descriptions help, but every subagent still sees 18 options, most irrelevant."
    ],
    "correct": 1,
    "answer": "Fewer, role-relevant tools improve selection. Give each subagent only the tools its role needs. Forcing calls doesn't improve the choice, one catch-all tool hides decisions, and longer descriptions can't remove the extra options.",
    "doc": {
      "label": "Agent SDK subagents: Tool restrictions",
      "url": "https://code.claude.com/docs/en/agent-sdk/subagents#tool-restrictions"
    }
  },
  {
    "id": 9078,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "task": "2.1",
    "question": "Your finance assistant has two tools, search_orders and search_invoices, and both take a free-text query parameter. Claude often picks the wrong one, for example searching invoices when a user asks \"Has order 7731 shipped?\", and searching orders when a user asks about a payment due date. Each mistake costs an extra turn. What fixes the selection best?",
    "options": [
      "Rename them tool_a and tool_b, so Claude has to read the descriptions more closely before choosing.",
      "Put both tools last in the tools array, so Claude considers the other tools first.",
      "Add use-case examples, input formats and \"use this, not that\" notes to both descriptions.",
      "Add \"choose tools carefully\" to the system prompt, so Claude slows down on these two."
    ],
    "optionNotes": [
      "Meaningless names remove a helpful signal.",
      "Order in the list isn't how Claude decides between tools.",
      "Correct. That's what tells two similar tools apart.",
      "A general warning adds no information about which tool fits."
    ],
    "correct": 2,
    "answer": "Use-case examples, input format details and explicit notes on when to use one tool instead of the other are the fix for similar tools. Meaningless names remove a signal, tool order doesn't drive selection, and a general warning adds nothing Claude can use to tell the tools apart.",
    "doc": {
      "label": "Troubleshooting tool use: Claude calls the wrong tool",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/troubleshooting-tool-use#claude-calls-the-wrong-tool"
    }
  },
  {
    "id": 9079,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "task": "2.2",
    "question": "An internal MCP tool that updates user permissions returns the plain text \"Error\" whenever it fails. In logs, the agent retries a permission-denied call five times in a row, each time getting the same \"Error\", and then tells the user that the system is down. The real cause is that the agent's service account isn't allowed to change admin roles. What should the tool return instead?",
    "options": [
      "A structured error with a category, a not-retryable flag, and a suggested next step.",
      "The same \"Error\" text, but with the agent's retry limit lowered from five to one.",
      "An empty result, so the agent moves on to its next task without retrying.",
      "A full stack trace, so the agent can debug the permission server on its own."
    ],
    "optionNotes": [
      "Correct. The agent stops retrying and can escalate or explain the real cause.",
      "Fewer retries is less waste, but the agent still doesn't know why it failed.",
      "That hides the failure. The user thinks the change worked.",
      "The agent can't fix the server, and the trace doesn't tell it what to do."
    ],
    "correct": 0,
    "answer": "A typed error that says what kind of failure it is and whether a retry can work lets the agent stop retrying and escalate or explain. errorCategory and isRetryable are field names from the exam guide's design pattern, not fixed API fields; the MCP result itself just marks isError. A lower retry limit, an empty result or a stack trace don't tell the agent what happened.",
    "doc": {
      "label": "Agent SDK custom tools: Handle errors",
      "url": "https://code.claude.com/docs/en/agent-sdk/custom-tools#handle-errors"
    }
  },
  {
    "id": 9080,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "task": "3.4",
    "question": "Your team's Claude Code backlog has four tasks for today, and you want to use plan mode only where it adds value. The tasks are: moving 40 services from REST to gRPC, changing a database schema used by three teams, fixing a typo in one error message, and choosing how to split the monolith into modules. Which one should you run with direct execution instead of starting in plan mode?",
    "options": [
      "Moving 40 services from REST to gRPC.",
      "Changing the database schema used by three teams.",
      "Fixing a typo in one error message.",
      "Choosing how to split the monolith into modules."
    ],
    "optionNotes": [
      "A large, cross-service change benefits from a plan.",
      "Shared schema changes need design and agreement first.",
      "Correct. Small, clear and easy to undo, so plan mode adds nothing.",
      "That's an architectural decision, which is what plan mode is for."
    ],
    "correct": 2,
    "answer": "A typo fix in one message is small, clear and easy to undo, so plan mode adds nothing. The other three are large, shared or architectural changes where exploring and agreeing on a plan before editing saves rework.",
    "doc": {
      "label": "Manage costs: Work efficiently on complex tasks",
      "url": "https://code.claude.com/docs/en/costs#work-efficiently-on-complex-tasks"
    }
  },
  {
    "id": 9081,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "task": "3.4",
    "question": "A planned change to the login and session-handling flow needs sign-off from the security team before any code is written, because a previous unreviewed change caused an incident. The security team reviews written plans on Thursdays. You want Claude Code to do the investigation and propose the approach. How should you use Claude Code?",
    "options": [
      "Use plan mode, share the plan with security for review, then implement it.",
      "Implement it directly on a branch, and ask security to review the finished diff.",
      "Write the plan into CLAUDE.md, so the security team sees it in their next session.",
      "Ask Claude to implement it and summarize its choices as it goes."
    ],
    "optionNotes": [
      "Correct. Review before implementation is a reason to use plan mode.",
      "That writes code before the required sign-off.",
      "CLAUDE.md is for standing instructions, not a review channel.",
      "The code would exist before anyone approved the approach."
    ],
    "correct": 0,
    "answer": "Needing a stakeholder's review before implementation is a reason to use plan mode: Claude explores and proposes a plan without changing code, you share it with the security team, and you implement once it's approved. Implementing first skips the sign-off, and CLAUDE.md isn't a place for one-off plans.",
    "doc": {
      "label": "Permission modes: Review and approve a plan",
      "url": "https://code.claude.com/docs/en/permission-modes#review-and-approve-a-plan"
    }
  },
  {
    "id": 9082,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "task": "3.5",
    "question": "Claude generated a database migration for your inventory service, and your review finds five problems: wrong column types, a missing index, an incorrect default, a broken foreign key and a bad rollback step. All five come from the same wrong assumption, that the warehouse_id column is a string when it's actually an integer. How should you give feedback?",
    "options": [
      "Describe all five together in one message, with the expected output for each one.",
      "Say \"this is wrong, try again\", and let Claude find the problems for itself.",
      "Start a new session and give the original request again, with no feedback at all.",
      "Report one problem per message, and wait for each fix before sending the next."
    ],
    "optionNotes": [
      "Correct. Problems with one cause can be fixed together in one pass.",
      "That throws away your review and invites another wrong guess.",
      "The same wrong assumption is likely to come back.",
      "Five rounds for one shared cause, with fixes that may conflict."
    ],
    "correct": 0,
    "answer": "Related problems sent together let Claude find and fix the shared cause, the wrong type for warehouse_id, in one pass. Vague feedback discards what you found, a fresh start repeats the assumption, and one-at-a-time fixes take longer and can conflict.",
    "doc": {
      "label": "Large codebases: Scope and plan changes that span packages",
      "url": "https://code.claude.com/docs/en/large-codebases#scope-and-plan-changes-that-span-packages"
    }
  },
  {
    "id": 9083,
    "category": "Prompt Engineering & Structured Output",
    "domain": "Prompt Engineering & Structured Output",
    "task": "4.5",
    "question": "You send 10,000 extraction requests to the Message Batches API as one batch, each with a custom_id. When results are ready, your loader writes them into database rows in the order they appear in the results file. Spot checks show some rows hold the wrong document's data, though every individual extraction looks correct on its own. Why is this happening?",
    "options": [
      "Batches over 5,000 requests get shuffled, so the job should be split into smaller batches.",
      "Structured outputs don't work correctly when they're sent as part of a batch.",
      "Results can come back in any order, so they should be matched by custom_id.",
      "Results are sorted by completion time, so the loader should sort them by created_at first."
    ],
    "optionNotes": [
      "There's no such threshold. Order isn't guaranteed at any size.",
      "Each extraction is correct, so structured output is working.",
      "Correct. That's what custom_id is for.",
      "Sorting by time still doesn't tie a result to its document."
    ],
    "correct": 2,
    "answer": "Batch results can come back in any order, so writing them by position mixes up documents. Match each result to its request by custom_id, which is what the field is for. Smaller batches or sorting by time don't guarantee order, and the extractions themselves are fine.",
    "doc": {
      "label": "Message Batches: Retrieving batch results",
      "url": "https://platform.claude.com/docs/en/build-with-claude/batch-processing#retrieving-batch-results"
    }
  },
  {
    "id": 9084,
    "category": "Claude Code Configuration & Workflows",
    "domain": "Claude Code Configuration & Workflows",
    "task": "3.6",
    "question": "A nightly CI step runs claude -p --output-format json --json-schema schema.json and reads the result's structured_output field to update a findings database. Most nights it works. One night the step crashes with an error about a missing key, and the database update is half done. The logs show the run ended without producing valid structured output. What should the script do?",
    "options": [
      "Run without -p, so the output is interactive and someone can fix the problem when it happens.",
      "Parse the free-text result field instead of structured_output on every run, since it's always present.",
      "Check that structured_output exists before using it, and fail clearly if it doesn't.",
      "Add --verbose to the command, so the structured_output field is always included in the result."
    ],
    "optionNotes": [
      "Nobody is there at night, and interactive runs can hang.",
      "That gives up the schema guarantee on every run to handle a rare case.",
      "Correct. The field is missing when a run ends without valid output.",
      "--verbose adds logging. It doesn't guarantee the field."
    ],
    "correct": 2,
    "answer": "The structured_output field is missing when a run ends without valid output, so the script should check for it before use and fail with a clear error instead of crashing partway through an update. Running interactively doesn't suit CI, parsing free text gives up the schema, and --verbose doesn't change what's returned.",
    "doc": {
      "label": "Run Claude Code programmatically: Get structured output",
      "url": "https://code.claude.com/docs/en/headless#get-structured-output"
    }
  },
  {
    "id": 9085,
    "category": "Tool Design & MCP Integration",
    "domain": "Tool Design & MCP Integration",
    "task": "2.4",
    "question": "A product team wants everyone who clones their repository to get the same Jira MCP server in Claude Code automatically, without setup steps. Each person has their own Jira API token, which must stay private, and the repository is visible to the whole company. A new hire last month spent a morning working out how to add the server by hand. What is the right setup?",
    "options": [
      "Put the token directly in .mcp.json, and rely on the repository being private to the company.",
      "Have each developer add the server at user scope by hand, following a page in the team wiki.",
      "A shared .mcp.json that uses ${JIRA_TOKEN}, with each developer setting the variable locally.",
      "Put the server definition and the token in CLAUDE.md, so Claude reads both at the start of each session."
    ],
    "optionNotes": [
      "Company-wide visibility still exposes everyone's token.",
      "That's the manual setup that cost the new hire a morning.",
      "Correct. The server comes from git, and each token stays on the developer's machine.",
      "CLAUDE.md doesn't configure MCP servers, and it would expose the token."
    ],
    "correct": 2,
    "answer": ".mcp.json is shared through git and supports environment variable expansion, so a committed file with ${JIRA_TOKEN} gives everyone the same server while each person's token stays in their own environment. Committing the token exposes it, user-scope setup is manual, and CLAUDE.md isn't for server configuration.",
    "doc": {
      "label": "Claude Code MCP: Environment variable expansion in .mcp.json",
      "url": "https://code.claude.com/docs/en/mcp#environment-variable-expansion-in-mcp-json"
    }
  }
];
