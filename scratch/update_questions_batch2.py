import json
import os

UPDATES_BATCH2 = {
    97: {
        "options": [
            "An active API gateway interface that intercepts Claude's responses and enforces schema-strict format validations.",
            "A pre-defined, reusable template hosted on the server that the client can request to quickly generate standardized instructions.",
            "A passive, read-only data catalog on the server that stores vector embeddings of codebase schemas and documentation.",
            "An event-driven execution hook on the client that automatically triggers a local bash search on file modifications."
        ]
    },
    59: {
        "options": [
            "The application must crash immediately to prevent execution state leakage, and notify the user to restart their terminal session.",
            "The application should catch the parsing error and return a 'tool_result' containing the error details to Claude, allowing the model to self-correct.",
            "The middleware should automatically increase the temperature to 1.0 and resubmit the identical request to Claude to retry generation.",
            "The API client should automatically substitute default mock arguments that fit the JSON Schema and execute the tool anyway."
        ]
    },
    276: {
        "options": [
            "Always default to a multi-agent routing workflow for any commercial application, because it is cheaper to run and has lower token overhead.",
            "Start with the simplest architecture that solves the problem, and add orchestration complexity only when a single agent genuinely can't handle the task's scope or need for parallel/specialized work",
            "Use single-agent architectures only for read-only static scripts, and switch to multi-agent loops when write tools are required.",
            "Avoid single-agent designs entirely, as modern models can only handle tool definitions if they are split into distinct worker models."
        ]
    },
    255: {
        "options": [
            "It allows the agent to bypass the network entirely, serving previously compiled tool results locally with sub-millisecond response latencies.",
            "Each iterative call reuses a large, unchanged prefix (system prompt, tool definitions, prior history), so caching avoids reprocessing that prefix every time",
            "It automatically runs parallel worker subagents, sharing a single cached context pool to reduce client-side memory usage.",
            "It expands the physical context window limit of the model dynamically by storing excess historical tokens in an external vector cache."
        ]
    },
    67: {
        "options": [
            "Because the Anthropic API applies flat-rate surcharges per request, irrespective of whether the tokens are input or output.",
            "Because pricing is asymmetrical. Output tokens are significantly more expensive to generate and are priced much higher than input tokens.",
            "Because prompt caching automatically subtracts 90% of the cost of any output tokens that are generated in multi-turn sessions.",
            "Because network transit latencies scale exponentially when sending high-volume payloads, leading to dynamic bandwidth fees."
        ]
    },
    70: {
        "options": [
            "Convert the 4K image to a flat black-and-white color space, as reducing the color channels to 1 reduces the image token count by 66%.",
            "Implement a pre-processing step to downscale/resize high-resolution images to a standard dimension (e.g., max 1024x1024) before encoding.",
            "Pack the high-resolution image into a compressed ZIP archive and send the binary buffer directly to the API within a tool_result block.",
            "Slice the 4K image into 100 separate 10x10 cropped image fragments and feed them sequentially across multiple parallel API calls."
        ]
    },
    239: {
        "options": [
            "Vector search indexes require highly compressed embeddings. Contextual retrieval reduces the physical storage requirements of vector dimensions by 50%.",
            "Isolated chunks often lose surrounding context, causing retrieval misses; adding brief context to each chunk before embedding improves retrieval accuracy",
            "Standard search queries suffer from network latencies. Adding context pre-compiles search queries locally, bypassing the vector database.",
            "BM25 keyword search is incompatible with semantic embeddings. Contextual retrieval replaces the need for embedding models entirely."
        ]
    },
    93: {
        "options": [
            "Hardcode the user's preferences statically inside the model's global system prompt file and update it via automated git commits on every message.",
            "Provide the agent with a 'Memory Tool' (e.g. save_preference) to write facts to an external database. On future loads, RAG injects these facts.",
            "Store preferences in browser cookies (localStorage) and rely on prompt caching to keep the active token sequence persistent for up to 30 days.",
            "Have the agent write local text files on its server and use Claude Code rules to load those text files on every single user greeting turn."
        ]
    },
    62: {
        "options": [
            "By setting 'X-Cache-Control: true' inside the HTTP request header of the Messages API call.",
            "By adding the 'cache_control': {'type': 'ephemeral'} object to the specific content block within the API request payload.",
            "By configuring a local Redis caching layer to intercept and cache the raw JSON payloads before they are sent to the gateway.",
            "By declaring a 'cache' parameter as a required field inside the global system prompt's JSON schema definition."
        ]
    },
    100: {
        "options": [
            "Enforce safety by configuring the model's temperature to exactly 0.0 and only executing tool schemas that have fewer than 3 parameters.",
            "Never trust the model blindly. Always validate tool arguments on the application side, implement strict schemas, and use Human-in-the-Loop for destructive actions.",
            "Rely on the API's internal guardrails to automatically validate database strings, preventing any SQL injection attacks without custom code.",
            "Design tools to run asynchronously via the Batch API, as synchronous tool calls are vulnerable to real-time prompt injection."
        ]
    },
    26: {
        "options": [
            "Set the temperature to 0.0 inside the middleware to reduce model reasoning complexity and save server tokens.",
            "Implement an automatic retry mechanism utilizing exponential backoff with jitter.",
            "Switch the active model tier to Claude 3 Haiku, as Haiku is immune to API rate limits and has a separate request buffer.",
            "Configure the 'max_tokens' limit to 100 and truncate any message histories that exceed 5,000 characters before submitting."
        ]
    },
    57: {
        "options": [
            "Responsible for executing raw SQL queries on backend databases and returning clean tabular JSON data to the user.",
            "Configured with 'tool_choice: auto' and distinct tools that represent 'handoffs' to specialized Worker agents.",
            "An offline process that monitors rate limits and automatically balances traffic across separate Anthropic API keys.",
            "A specialized worker agent that converts unstructured user text into strict ISO 8601 formatting schemas."
        ]
    },
    273: {
        "options": [
            "It guarantees 100% correct code generation and completely eliminates the need for system prompt instructions.",
            "Catching errors early prevents them from compounding through later steps, and each step can be programmatically checked before proceeding",
            "It reduces the total number of API requests to exactly one, as all steps are compiled into a single token stream.",
            "It enables the model to automatically cache its own output tokens without requiring cache_control objects in the payload."
        ]
    },
    268: {
        "options": [
            "An internal process within the Anthropic API gateway that executes shell commands on a remote container without client code.",
            "A cycle where your application sends Claude's requested actions to the environment, then returns results (screenshots, outputs) back to Claude, repeating until the task completes",
            "A rate-limiting mechanism that restricts Claude Code from making more than 10 consecutive file modifications per minute.",
            "An optimal prompt caching design that retains desktop screenshot buffers in memory for exactly 5 minutes."
        ]
    },
    80: {
        "options": [
            "Deploy an asynchronous batch pipeline that feeds all queries to Claude 3 Opus, since Opus has a lower per-token rate than Sonnet.",
            "Implement an Evaluator-Optimizer workflow: Have Claude 3.5 Sonnet draft the complex analysis, and use Claude 3 Haiku to format, lint, or structure it.",
            "Run standard prompts on Claude 3 Haiku exclusively and use prompt caching to bypass any analytical reasoning overhead.",
            "Establish a multi-agent network where 10 parallel Claude 3.5 Sonnet instances vote on the stock's performance using Cosine similarity."
        ]
    }
}

def update_questions_batch2():
    db_file = '/home/ebleta/Scripts/claude_test/questions.json'
    if not os.path.exists(db_file):
        print("Database not found.")
        return
        
    with open(db_file, 'r', encoding='utf-8') as f:
        questions = json.load(f)
        
    updated_count = 0
    for q in questions:
        q_id = q.get('id')
        if q_id in UPDATES_BATCH2:
            q['options'] = UPDATES_BATCH2[q_id]['options']
            updated_count += 1
            
    if updated_count > 0:
        # Save to JSON
        with open('questions.json', 'w', encoding='utf-8') as f:
            json.dump(questions, f, indent=2)
            
        # Save to JS
        with open('questions.js', 'w', encoding='utf-8') as f:
            f.write('const EXAM_QUESTIONS = ')
            json.dump(questions, f, indent=2)
            f.write(';\n')
            
        print(f"Successfully balanced and robustified {updated_count} questions in Batch 2!")
    else:
        print("No updates made in Batch 2.")

if __name__ == '__main__':
    update_questions_batch2()
