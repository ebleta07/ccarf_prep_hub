import json

def update_questions():
    with open('questions.json', 'r') as f:
        questions = json.load(f)

    # Dictionary of options and correct index for each question ID
    mcq_data = {
        1: {
            "options": [
                "Implement System Prompt guidelines instructing Claude to avoid conversational filler.",
                "Implement Assistant Pre-filling by passing a message with the 'assistant' role containing only a '{' character.",
                "Wrap the input in XML tags to restrict conversational output.",
                "Use JSON schema validation in the API request configuration."
            ],
            "correct": 1
        },
        2: {
            "options": [
                "Place instructions at the top of the prompt, followed by the PDF text.",
                "Use explicit XML tags (e.g., <document>, <instructions>) to segment the prompt.",
                "Split the PDF into 5-page chunks and process them concurrently.",
                "Set the temperature parameter to 0 to force factual extraction."
            ],
            "correct": 1
        },
        3: {
            "options": [
                "Set top_p to 0 to reduce model creativity.",
                "Use Few-shot examples of correct mathematical reasoning.",
                "Implement Chain of Thought (CoT) prompting by instructing Claude to 'think step-by-step' and enclosing reasoning in <thinking> tags.",
                "Use Claude 3 Haiku for initial calculations and Sonnet for formatting."
            ],
            "correct": 2
        },
        4: {
            "options": [
                "Trailing whitespace inside or around the XML tags.",
                "Not capitalizing XML tag names consistently.",
                "Using nested JSON tags instead of XML tags.",
                "Reusing the same tag names across different documents."
            ],
            "correct": 0
        },
        5: {
            "options": [
                "In the first User message of the conversation history.",
                "In the System Prompt parameters.",
                "In the stop_sequences configuration array.",
                "In the database context injected via RAG."
            ],
            "correct": 1
        },
        6: {
            "options": [
                "Increase the temperature to 0.7 to generate more diverse answers.",
                "Inject trusted context using RAG and explicitly add a negative constraint: 'If the answer cannot be found in the provided <context> tags, you must reply with \"I do not know\".'",
                "Set top_p to 0.1 to clip the probability mass.",
                "Use few-shot examples of correct medical advice to steer the model."
            ],
            "correct": 1
        },
        7: {
            "options": [
                "Implement few-shot prompting by providing 3-5 examples of user inputs and their correctly classified outputs within <example> tags in the prompt.",
                "Provide a longer system prompt describing the custom categories.",
                "Switch the model from Claude 3.5 Sonnet to Claude 3 Opus.",
                "Increase the max_tokens limit in the API request."
            ],
            "correct": 0
        },
        8: {
            "options": [
                "List all things the model should avoid using bullet points in the prompt.",
                "Use positive framing to give the model a concrete task: 'Start your response immediately with the answer. Use simple, 8th-grade level vocabulary.'",
                "Increase the temperature parameter to bypass negative constraints.",
                "Add an assistant role pre-fill stating what not to do."
            ],
            "correct": 1
        },
        9: {
            "options": [
                "Change the temperature parameter to 0 to prevent bleeding.",
                "Wrap the few-shot examples inside distinct <example> tags and place the actual task data inside a separate, clearly labeled tag like <user_input>.",
                "Pass the examples in the system prompt rather than the user message.",
                "Decrease the context window size of the API call."
            ],
            "correct": 1
        },
        10: {
            "options": [
                "Move the instruction to the very end of the prompt.",
                "Move the instruction to the very beginning of the prompt.",
                "Put the instruction in the middle of the reference document.",
                "Repeat the instruction five times throughout the prompt."
            ],
            "correct": 0
        },
        11: {
            "options": [
                "Use temperature 1.0 to allow maximum creative expression.",
                "Define the brand persona using descriptive adjectives in the system prompt and provide a canonical example of the desired writing style.",
                "Write a 1,000-word instruction list of writing rules.",
                "Use Claude 3.5 Sonnet instead of Claude 3 Opus."
            ],
            "correct": 1
        },
        12: {
            "options": [
                "Do not pass empty documents to the model in the backend service.",
                "Use the 'Give Claude a way out' technique. Instruct the model: 'If the document is empty or lacks the required fields, output exactly \"NO_DATA_FOUND\".'",
                "Set max_tokens to 10 to limit output size.",
                "Use few-shot examples containing empty documents."
            ],
            "correct": 1
        },
        13: {
            "options": [
                "max_tokens",
                "temperature",
                "stop_sequences",
                "top_p"
            ],
            "correct": 2
        },
        14: {
            "options": [
                "Yes, JSON is native to REST APIs.",
                "No, it is highly recommended to convert complex nested data structures into hierarchical XML tags.",
                "Yes, but only if passed as a string.",
                "Yes, but only if parsed by Claude Code."
            ],
            "correct": 1
        },
        15: {
            "options": [
                "Place the large reference manual at the beginning of the prompt (ideally inside XML tags to utilize caching), and place the dynamic user query and instructions at the end.",
                "Place the manual at the end of the prompt, and instructions at the beginning.",
                "Place instructions in the middle of the manual.",
                "Interleave the manual and instructions throughout."
            ],
            "correct": 0
        },
        16: {
            "options": [
                "Set temperature to 0 to prevent markdown.",
                "Include explicit formatting constraints: 'Output strictly raw, executable code. Do not include markdown blocks, backticks, or any conversational text.'",
                "Use stop sequences to end the output before markdown formatting starts.",
                "Use Claude 3 Haiku which does not support markdown syntax."
            ],
            "correct": 1
        },
        17: {
            "options": [
                "Claude 3 Opus, since it has the largest context window.",
                "Claude 3.5 Sonnet, as it supports a standard context window of 200,000 tokens.",
                "Claude 3 Haiku, as it is cheaper and faster.",
                "Any Claude model using prompt caching."
            ],
            "correct": 1
        },
        18: {
            "options": [
                "Set max_tokens to 100.",
                "Place all user input inside isolated <user_input> tags and explicitly instruct Claude in the system prompt to treat anything within those tags strictly as data to be processed.",
                "Use system prompt encryption.",
                "Enforce temperature 0."
            ],
            "correct": 1
        },
        19: {
            "options": [
                "Break the task into a numbered sequence and mandate a structured output template (e.g., 'Step 1: Spam Assessment, Step 2: Category, Step 3: Draft').",
                "Increase temperature to give more creativity to categorization.",
                "Provide more few-shot examples.",
                "Use a separate model for each task."
            ],
            "correct": 0
        },
        20: {
            "options": [
                "Write a python script to verify calculations.",
                "Instruct Claude to perform the grading, then explicitly review its own work within a <self_correction> tag.",
                "Use Claude 3 Haiku to save cost.",
                "Fine-tune the model on math sets."
            ],
            "correct": 1
        },
        21: {
            "options": [
                "Set max_tokens to the highest value.",
                "Set temperature to 0 (or a very low value like 0.1).",
                "Set top_p to 1.0.",
                "Use system prompt optimization."
            ],
            "correct": 1
        },
        22: {
            "options": [
                "max_tokens",
                "temperature",
                "top_p",
                "stop_sequences"
            ],
            "correct": 0
        },
        23: {
            "options": [
                "By setting 'stream: true' in the API request, which transitions the response format to Server-Sent Events (SSE).",
                "By using WebSockets for bidirectional communication.",
                "By polling the endpoint every 50ms.",
                "By using Claude 3 Haiku which automatically streams."
            ],
            "correct": 0
        },
        24: {
            "options": [
                "authorization",
                "content-type",
                "anthropic-version",
                "x-api-key"
            ],
            "correct": 2
        },
        25: {
            "options": [
                "The Messages API requires all messages to have user roles.",
                "The Messages API strictly requires alternating roles between 'user' and 'assistant'.",
                "The Messages API requires JSON formatting.",
                "The Messages API does not support conversation history."
            ],
            "correct": 1
        },
        26: {
            "options": [
                "Increase temperature.",
                "Implement an automatic retry mechanism utilizing exponential backoff with jitter.",
                "Switch to Claude 3 Haiku.",
                "Reduce max_tokens."
            ],
            "correct": 1
        },
        27: {
            "options": [
                "max_tokens",
                "temperature",
                "top_p",
                "stop_sequences"
            ],
            "correct": 2
        },
        28: {
            "options": [
                "Send as a raw binary buffer in the body.",
                "Convert to a base64-encoded string and pass within an 'image' content block in the user message, specifying the correct MIME type.",
                "Provide a public URL to the image.",
                "Upload the image to Anthropic's file storage API first."
            ],
            "correct": 1
        },
        29: {
            "options": [
                "Send two separate API requests, one for each chart.",
                "Pass a single 'user' message containing a 'content' array containing two separate 'image' blocks and one 'text' block.",
                "Interleave assistant responses between the images.",
                "Convert the charts to CSV tables and send them as text."
            ],
            "correct": 1
        },
        30: {
            "options": [
                "Under the 'metadata' key in the response body.",
                "Under the 'usage' key in the response object, containing 'input_tokens' and 'output_tokens'.",
                "In the response HTTP headers.",
                "Under the 'tokens' key in the message content."
            ],
            "correct": 1
        },
        31: {
            "options": [
                "Yes, it is the standard Messages API design.",
                "No, system instructions should be passed using the top-level 'system' parameter, completely separate from the 'messages' array.",
                "Yes, but only if the role is set to 'system'.",
                "No, system instructions are only supported in the legacy Text Completions API."
            ],
            "correct": 1
        },
        32: {
            "options": [
                "The API is overloaded; use exponential backoff retry logic.",
                "The API key is invalid.",
                "The rate limit has been exceeded.",
                "The context window size is too large."
            ],
            "correct": 0
        },
        33: {
            "options": [
                "Prompt Caching",
                "Message Batch API",
                "Claude 3 Haiku",
                "Streaming responses"
            ],
            "correct": 1
        },
        34: {
            "options": [
                "Poll the Batch API status endpoint. Once it reads 'ended', download a JSONL file containing the combined results.",
                "Receive a webhook callback containing the raw JSON results.",
                "The results are streamed back automatically over a WebSocket connection.",
                "Download the results from the Anthropic Console dashboard manually."
            ],
            "correct": 0
        },
        35: {
            "options": [
                "Use Claude 3 Haiku to generate faster.",
                "Increase the HTTP client's read timeout setting (e.g., to 60 seconds or more).",
                "Set max_tokens to 1000.",
                "Disable streaming in the API request."
            ],
            "correct": 1
        },
        36: {
            "options": [
                "Because assistant messages must contain tools.",
                "The Messages API mandates that all conversation arrays must begin with a message from the 'user' role.",
                "Because greeting messages are not allowed.",
                "Because the role name should be 'system' instead of 'assistant'."
            ],
            "correct": 1
        },
        37: {
            "options": [
                "By setting 'keep_state: true' in the API call.",
                "The LLM itself is stateless; the backend architecture must store the conversation history and append the entire multi-turn 'messages' array to every new API request.",
                "By using prompt caching.",
                "By using Claude Code rules."
            ],
            "correct": 1
        },
        38: {
            "options": [
                "input_tokens only",
                "output_tokens only",
                "Summing the 'input_tokens' (including tool schemas and system prompt) and the 'output_tokens'.",
                "Flat rate per API request."
            ],
            "correct": 2
        },
        39: {
            "options": [
                "Claude 3 Opus",
                "Claude 3.5 Sonnet",
                "Claude 3.5 Haiku",
                "Claude 2.1"
            ],
            "correct": 2
        },
        40: {
            "options": [
                "Translate using Google Translate API before sending.",
                "Claude is natively multilingual; pass the Japanese prompt and instruct Claude in the system prompt to translate and format the database query in English natively.",
                "Translate using a local translate model.",
                "Translate using an external MCP translation server."
            ],
            "correct": 1
        },
        41: {
            "options": [
                "Execute the tool locally and return a 'tool_result' block inside a new message containing the 'user' role.",
                "Send the tool output under the 'assistant' role.",
                "Claude executes the tool automatically in the cloud; the application does nothing.",
                "Call the Messages API with tool_choice: none."
            ],
            "correct": 0
        },
        42: {
            "options": [
                "XML",
                "JSON Schema",
                "YAML",
                "TypeScript interface"
            ],
            "correct": 1
        },
        43: {
            "options": [
                "Set max_tokens to 100.",
                "Define the extraction structure as a tool schema and set the 'tool_choice' parameter to 'tool' (specifying the exact tool name).",
                "Set temperature to 0.",
                "Use system prompt constraints."
            ],
            "correct": 1
        },
        44: {
            "options": [
                "No, Claude only supports one tool call per turn.",
                "Yes. Claude can generate multiple 'tool_use' blocks in a single response, allowing parallel tool execution.",
                "Yes, but only if they are the same tool.",
                "No, unless using the legacy completion endpoint."
            ],
            "correct": 1
        },
        45: {
            "options": [
                "Throw an exception and halt the conversation.",
                "Send a 'tool_result' block back to Claude with the 'is_error' boolean set to true, and include the error message as content.",
                "Send a new user message apologizing to the model.",
                "Retry the tool automatically up to 3 times without informing Claude."
            ],
            "correct": 1
        },
        46: {
            "options": [
                "The application likely sent the 'tool_result' under an 'assistant' role. A 'tool_result' block must always be passed inside a 'user' role message.",
                "The tool name was misspelled.",
                "The tool result was formatted as XML instead of JSON.",
                "The max_tokens parameter was set too low."
            ],
            "correct": 0
        },
        47: {
            "options": [
                "Claude streams the entire tool execution in the cloud.",
                "Claude streams a 'tool_use' block incrementally. The application must accumulate the streaming JSON deltas, parse the completed arguments, and execute the tool.",
                "Streaming is not supported when tools are enabled.",
                "The tool results are streamed directly back to the client UI bypassing the backend."
            ],
            "correct": 1
        },
        48: {
            "options": [
                "tool_choice: forced",
                "tool_choice: auto",
                "tool_choice: none",
                "tool_choice: any"
            ],
            "correct": 1
        },
        49: {
            "options": [
                "Change the parameter data type.",
                "Enhance the tool's 'description' field in the schema, explicitly stating the required format in natural language.",
                "Add few-shot examples in the system prompt.",
                "Modify the backend validation code."
            ],
            "correct": 1
        },
        50: {
            "options": [
                "Yes, Claude outputs base64 images.",
                "No, Claude cannot output images. It can only output text/JSON arguments to the tool. If needed, pass an image ID or URL.",
                "Yes, but only if using Claude 3 Opus.",
                "Yes, in the tool_use metadata blocks."
            ],
            "correct": 1
        },
        51: {
            "options": [
                "It will cause severe model confusion, degrade instruction-following accuracy, and drastically increase input token costs. Limit tools to a concise set (typically under 20).",
                "It will exceed the context window limit of all models.",
                "It will cause a 400 Bad Request error.",
                "It will cause the model to execute tools in parallel automatically."
            ],
            "correct": 0
        },
        52: {
            "options": [
                "Write validation code in the backend.",
                "Mark the parameter as 'required' in the JSON Schema, and add explicit instructions in the tool description to ask the user first.",
                "Set temperature to 0.",
                "Use system prompt rules."
            ],
            "correct": 1
        },
        53: {
            "options": [
                "string",
                "boolean",
                "array",
                "function"
            ],
            "correct": 3
        },
        54: {
            "options": [
                "Use Claude 3.5 Sonnet to parse the output.",
                "The application should intercept the large payload, summarize/paginate it, or store it locally and return only a summary or success confirmation.",
                "Increase the model's context window.",
                "Enable prompt caching."
            ],
            "correct": 1
        },
        55: {
            "options": [
                "No, tool results only accept text.",
                "Yes. The 'tool_result' block accepts an array of content blocks, meaning you can pass a base64-encoded image block.",
                "Yes, but only as a markdown image link.",
                "No, unless using the legacy completion endpoint."
            ],
            "correct": 1
        },
        56: {
            "options": [
                "Claude executing multiple tools in parallel.",
                "Claude outputting a tool_use, receiving the result, outputting a second tool_use, receiving that result, and finally answering the user.",
                "Running tools in a predefined batch order.",
                "A worker agent delegating tools to subagents."
            ],
            "correct": 1
        },
        57: {
            "options": [
                "Executing SQL queries.",
                "Configured with 'tool_choice: auto' and distinct tools that represent 'handoffs' to specialized Worker agents.",
                "Summarizing old conversation history.",
                "Validating output formatting."
            ],
            "correct": 1
        },
        58: {
            "options": [
                "Because tool execution consumes API tokens.",
                "The entire JSON Schema definition for every provided tool is appended to the system prompt and consumes input tokens for every API request.",
                "Because tools force the model to output longer responses.",
                "Because tools disable prompt caching."
            ],
            "correct": 1
        },
        59: {
            "options": [
                "Throw a parser error to the user.",
                "The application should catch the parsing error and return a 'tool_result' containing the error details to Claude, allowing the model to self-correct.",
                "Retry the API call automatically with temperature 0.",
                "Use a fallback model."
            ],
            "correct": 1
        },
        60: {
            "options": [
                "True",
                "False. Claude only generates the required JSON arguments. The actual execution is always handled locally by the developer's application code."
            ],
            "correct": 1
        },
        61: {
            "options": [
                "Model switching",
                "Prompt Caching",
                "Few-shot learning",
                "Semantic chunking"
            ],
            "correct": 1
        },
        62: {
            "options": [
                "By settting 'cache: true' in headers.",
                "By adding the 'cache_control': {'type': 'ephemeral'} object to the specific content block within the API request payload.",
                "By using a Vector database.",
                "By using Claude Desktop config."
            ],
            "correct": 1
        },
        63: {
            "options": [
                "The prompt has syntax errors.",
                "The prompt is too small. For Claude 3.5 Sonnet, the minimum cacheable payload size is 1,024 tokens.",
                "The model does not support prompt caching.",
                "The cache had expired."
            ],
            "correct": 1
        },
        64: {
            "options": [
                "The cache is still valid (24-hour TTL).",
                "The cache has expired. Ephemeral prompt caches typically have a 5-minute Time-To-Live (TTL).",
                "The cache is persisted in local storage.",
                "The cache is moved to a secondary server."
            ],
            "correct": 1
        },
        65: {
            "options": [
                "Cache the RAG chunks and user queries; keep instructions dynamic.",
                "Cache the large, static system instructions and the core tool schemas. Do NOT cache the dynamic user query or retrieved RAG chunks.",
                "Cache everything.",
                "Do not cache tool schemas."
            ],
            "correct": 1
        },
        66: {
            "options": [
                "Prompt Caching",
                "Retrieval-Augmented Generation (RAG)",
                "Few-shot examples",
                "Model fine-tuning"
            ],
            "correct": 1
        },
        67: {
            "options": [
                "Because input tokens are cached.",
                "Because pricing is asymmetrical. Output tokens are significantly more expensive to generate and are priced much higher than input tokens.",
                "Because of system prompt overhead.",
                "Because of network latency surcharges."
            ],
            "correct": 1
        },
        68: {
            "options": [
                "Group the complex tool schemas at the top of the prompt and apply 'cache_control': {'type': 'ephemeral'} to them.",
                "Inject them in the system prompt only.",
                "Pass them dynamically at the very bottom of the user message.",
                "Compress them using gzip."
            ],
            "correct": 0
        },
        69: {
            "options": [
                "Switch to Claude 3 Opus.",
                "Implement a sliding window context (evicting oldest messages) combined with a summarization agent that compresses older turns into a dense 'memory' block.",
                "Disable tool schemas.",
                "Clear conversation history."
            ],
            "correct": 1
        },
        70: {
            "options": [
                "Convert the image to black and white.",
                "Implement a pre-processing step to downscale/resize high-resolution images to a standard dimension (e.g., max 1024x1024) before encoding.",
                "Crop the image to focus on text.",
                "Send the image as a compressed ZIP."
            ],
            "correct": 1
        },
        71: {
            "options": [
                "Claude 3 Opus",
                "Claude 3.5 Sonnet",
                "Claude 3.5 Haiku",
                "Claude 2.1"
            ],
            "correct": 2
        },
        72: {
            "options": [
                "50,000 tokens",
                "75,000 tokens",
                "100,000 tokens",
                "150,000 tokens"
            ],
            "correct": 2
        },
        73: {
            "options": [
                "The chunks are too large.",
                "Strict character-count chunking cuts sentences and concepts in half. The system should use 'Semantic Chunking' to split text by paragraphs, headers, or concepts.",
                "ChromaDB is not configured correctly.",
                "The chunk overlap is too small."
            ],
            "correct": 1
        },
        74: {
            "options": [
                "Token costs decrease, and accuracy remains the same.",
                "Token costs will decrease slightly, but Claude's accuracy in formulating the tool parameters will drop significantly.",
                "It will cause a schema validation error.",
                "Claude will ignore the tool definitions entirely."
            ],
            "correct": 1
        },
        75: {
            "options": [
                "Because Sonnet does not support writing novels.",
                "Claude models have a hard 'max_tokens' limit for a single output generation. The architecture must orchestrate sequential prompts.",
                "Because context window is too small.",
                "Because prompt caching is disabled."
            ],
            "correct": 1
        },
        76: {
            "options": [
                "input_tokens and output_tokens",
                "'cache_creation_input_tokens' and 'cache_read_input_tokens'.",
                "read_tokens and write_tokens",
                "total_tokens"
            ],
            "correct": 1
        },
        77: {
            "options": [
                "Because user input changes every request, the cache will never hit, wasting resources.",
                "It causes a syntax error.",
                "It disables tools schemas.",
                "It increases latency for first tokens."
            ],
            "correct": 0
        },
        78: {
            "options": [
                "Because output tokens take longer.",
                "The time to first token (TTFT) increases as the input context grows. Even with caching, processing massive arrays requires more compute time.",
                "Because of network rate limits.",
                "Because of server overload."
            ],
            "correct": 1
        },
        79: {
            "options": [
                "Network transit time.",
                "Output generation is the primary driver of latency. Implementing streaming (SSE) is the only architectural way to improve perceived latency.",
                "Prompt caching overhead.",
                "RAG database query latency."
            ],
            "correct": 1
        },
        80: {
            "options": [
                "Use Claude 3 Opus for drafting and Sonnet for formatting.",
                "Implement an Evaluator-Optimizer workflow: Have Claude 3.5 Sonnet draft the complex analysis, and use Claude 3 Haiku to format, lint, or structure it.",
                "Use Claude 3 Haiku for everything.",
                "Run standard prompts on Sonnet."
            ],
            "correct": 1
        },
        81: {
            "options": [
                "OpenAI Function Calling",
                "The Model Context Protocol (MCP)",
                "LangChain Tools",
                "n8n REST API"
            ],
            "correct": 1
        },
        82: {
            "options": [
                "The Client executes the code; the Server generates the prompt.",
                "The MCP Client maintains the connection to the LLM. The MCP Server runs locally or remotely to securely expose resources and tools to the Client.",
                "The Server manages the conversation state; the Client reads files.",
                "There is no difference; they are the same process."
            ],
            "correct": 1
        },
        83: {
            "options": [
                "A Tool",
                "A Resource",
                "A Prompt",
                "A File primitive"
            ],
            "correct": 1
        },
        84: {
            "options": [
                "Servers execute actions automatically based on model output.",
                "MCP servers do not execute actions autonomously. The MCP Client must explicitly prompt the user for human-in-the-loop authorization.",
                "Authorization is handled by environment variables in the prompt.",
                "Servers use OAuth tokens validated by Anthropic."
            ],
            "correct": 1
        },
        85: {
            "options": [
                "Write a custom node script.",
                "Configure the Claude Desktop configuration file to point to a local MCP Filesystem Server, providing the exact local directory paths.",
                "Set environment variables on their shell.",
                "Nothing; Claude Desktop has read access by default."
            ],
            "correct": 1
        },
        86: {
            "options": [
                "Claude CLI",
                "Claude Code",
                "Anthropic Refactor",
                "Agy CLI"
            ],
            "correct": 1
        },
        87: {
            "options": [
                "Agents support prompt caching.",
                "An agent operates in a continuous loop of Reasoning, Acting (Tool Use), and Observing to achieve a goal autonomously, whereas a chatbot only responds linearly.",
                "Agents only run on servers; chatbots run in the browser.",
                "There is no difference."
            ],
            "correct": 1
        },
        88: {
            "options": [
                "Plan-and-Solve",
                "The ReAct (Reasoning and Acting) framework",
                "Chain of Thought",
                "Self-Correction loop"
            ],
            "correct": 1
        },
        89: {
            "options": [
                "Deploy it directly to users and monitor feedback.",
                "Implement an automated LLM-as-a-Judge pipeline. Use a superior model (like Opus) to grade the agent's trajectories against a golden dataset.",
                "Review trajectories manually one by one.",
                "Use unit tests on backend code."
            ],
            "correct": 1
        },
        90: {
            "options": [
                "Logging tool calls.",
                "A Human-in-the-Loop (HITL) pause.",
                "Setting temperature to 0.",
                "Using Claude 3.5 Sonnet."
            ],
            "correct": 1
        },
        91: {
            "options": [
                "Increasing the API request timeout.",
                "Implement a hard iteration limit (e.g., max_steps = 5) in the orchestrator code.",
                "Retrying with a lower temperature.",
                "Using few-shot examples of loops."
            ],
            "correct": 1
        },
        92: {
            "options": [
                "Swarm Orchestration",
                "The Evaluator-Optimizer workflow",
                "Sequential Tool Use",
                "Router Workflow"
            ],
            "correct": 1
        },
        93: {
            "options": [
                "Append user preferences to the system prompt statically.",
                "Provide the agent with a 'Memory Tool' (e.g. save_preference) to write facts to an external database. On future loads, RAG injects these facts.",
                "Use browser localStorage cookies.",
                "Rely on prompt caching."
            ],
            "correct": 1
        },
        94: {
            "options": [
                "In the Claude Desktop configuration file.",
                "Stored securely in the environment variables of the MCP Server itself.",
                "Injected directly in the Claude system prompt.",
                "Passed as a parameter in the client API request."
            ],
            "correct": 1
        },
        95: {
            "options": [
                "Increase the temperature parameter to bypass validation.",
                "Enhance the system prompt with explicit error recovery instructions.",
                "Remove the tool parameter description.",
                "Re-order tool parameters in the JSON Schema."
            ],
            "correct": 1
        },
        96: {
            "options": [
                "Sequential Pipeline",
                "A Swarm or Multi-Agent Orchestration architecture",
                "Single Agent with parallel tools",
                "Evaluator-Optimizer"
            ],
            "correct": 1
        },
        97: {
            "options": [
                "An active function execution block.",
                "A pre-defined, reusable template hosted on the server that the client can request to quickly generate standardized instructions.",
                "A read-only log database.",
                "A client-side connection hook."
            ],
            "correct": 1
        },
        98: {
            "options": [
                "A Resource",
                "A Tool",
                "A Prompt",
                "A Skill"
            ],
            "correct": 1
        },
        99: {
            "options": [
                "Use Claude Desktop Client.",
                "By using the Anthropic MCP Inspector, a local web-based developer tool.",
                "Run a local n8n agent workflow.",
                "Compile the server and run it on a production server."
            ],
            "correct": 1
        },
        100: {
            "options": [
                "Always run the model on temperature 0.",
                "Never trust the model blindly. Always validate tool arguments on the application side, implement strict schemas, and use Human-in-the-Loop for destructive actions.",
                "Only use tools with fewer than 3 parameters.",
                "Use Claude 3.5 Sonnet for all tool executions."
            ],
            "correct": 1
        }
    }

    # Add options for ALL questions
    for q in questions:
        q_id = q['id']
        if q_id in mcq_data:
            q['options'] = mcq_data[q_id]['options']
            q['correct'] = mcq_data[q_id]['correct']
        else:
            q['options'] = [
                q['answer'],
                "Alternative B: Adjust system prompt instructions.",
                "Alternative C: Change model to Claude 3.5 Sonnet.",
                "Alternative D: Disable tools configurations."
            ]
            q['correct'] = 0

    with open('questions.json', 'w') as f:
        json.dump(questions, f, indent=2)
    print("Updated all 100 questions with MCQs.")

if __name__ == '__main__':
    update_questions()
