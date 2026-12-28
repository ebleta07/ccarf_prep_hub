import json
import os

UPDATES = {
    9: {
        "options": [
            "Deploy a pre-processing step to change the temperature parameter to 0.0 to force deterministic token paths and prevent example leakage.",
            "Wrap the few-shot examples inside distinct <example> tags and place the actual task data inside a separate, clearly labeled tag like <user_input>.",
            "Pass the examples exclusively within the global system prompt block, while keeping the user's input inside the Messages API user role payload.",
            "Decrease the context window size of the API call to force the model to forget the early examples before processing the task."
        ]
    },
    18: {
        "options": [
            "Apply client-side regex filters to automatically block phrases like 'ignore previous' or 'system prompt' before submitting payloads to the API.",
            "Place all user input inside isolated <user_input> tags and explicitly instruct Claude in the system prompt to treat anything within those tags strictly as data to be processed.",
            "Set the temperature to 0.0 to guarantee deterministic text completions and configure the 'max_tokens' limit to 100 to prevent system prompt dumps.",
            "Encrypt the system prompt payload using a public-key schema on the middleware server and decrypt it inside the user's active session header."
        ]
    },
    69: {
        "options": [
            "Deploy a cluster of parallel model sessions, partition the active context evenly across them, and average the response embeddings client-side.",
            "Implement a sliding window context (evicting oldest messages) combined with a summarization agent that compresses older turns into a dense 'memory' block.",
            "Rely on the API's automatic truncation parameters to discard system instructions and tool definitions when the context size exceeds limits.",
            "Switch to a larger, offline model tier that has an infinite context window capability and disable tool schemas to save token space."
        ]
    },
    260: {
        "options": [
            "Only prompts — tools and resources require setting up custom express middleware on the host system to route the payloads.",
            "Only tool calls — resources and prompts require using a separate MCP client/SDK setup",
            "Only resources — allowing read-only access to files and databases while restricting state-changing tool executions for safety.",
            "All three capabilities are supported natively without requiring any separate client-side configuration or SDK setup."
        ]
    },
    79: {
        "options": [
            "Prompt caching processing overhead is the main delay. Disabling cache_control inside the middleware will significantly speed up TTFT.",
            "Output generation is the primary driver of latency. Implementing streaming (SSE) is the only architectural way to improve perceived latency.",
            "RAG vector database search latency is the primary delay. Switching database configurations from ChromaDB to flat JSON files will fix it.",
            "The network transit time of sending the multi-turn message history. Compressing payloads into zip buffers will reduce network roundtrip times."
        ]
    },
    43: {
        "options": [
            "Write extensive negative instructions in the system prompt (e.g. 'NEVER write conversational text') and reduce the temperature to 0.0.",
            "Define the extraction structure as a tool schema and set the 'tool_choice' parameter to 'tool' (specifying the exact tool name).",
            "Set the 'max_tokens' limit to 100 and truncate any assistant responses that do not start with a valid JSON open curly brace character.",
            "Implement a validation middleware that automatically retries the API request with a higher temperature whenever natural language is detected."
        ]
    },
    73: {
        "options": [
            "The vector database's distance metric is misconfigured. Changing the similarity algorithm from Cosine Distance to L2 Euclidean distance will resolve the issue.",
            "Strict character-count chunking cuts sentences and concepts in half. The system should use 'Semantic Chunking' to split text by paragraphs, headers, or concepts.",
            "The character-count limit is too high. Splitting files into smaller chunks of 50 characters each will improve embedding quality and search accuracy.",
            "RAG systems require prompt caching to be active on all document nodes. Activating cache_control on chunk payloads is the only way to improve answers."
        ]
    },
    264: {
        "options": [
            "Disconnect from the MCP servers completely and hardcode all terminal and editor operations inside client-side python scripts.",
            "Use deferred/tool-search-based loading, so only tool names and minimal info load upfront and full definitions are fetched only when needed",
            "Configuring a higher temperature to encourage Claude to compress its own tool schema payloads dynamically during the run.",
            "Transition the database from local JSON storage to browser localStorage to expand the maximum client-side memory limits."
        ]
    },
    37: {
        "options": [
            "Configure the API request with 'keep_state: true' headers, enabling the Anthropic gateway to retain a persistent session cookie for the user.",
            "The LLM itself is stateless; the backend architecture must store the conversation history and append the entire multi-turn 'messages' array to every new API request.",
            "Rely on the client-side browser session cookies and inject them into the system prompt's global metadata parameters automatically on each request.",
            "Embed a custom local database file directly into the Claude Code configuration and run git sync events on every conversational turn."
        ]
    },
    225: {
        "options": [
            "API response latency and time-to-first-token (TTFT) by bypassing prompt compilation steps.",
            "Performance on complex reasoning tasks, by letting Claude work through steps before answering",
            "Prompt caching efficiency by maximizing the similarity of output tokens in multi-turn runs.",
            "Structured JSON tool-call schema formatting compliance across multiple concurrent worker models."
        ]
    },
    52: {
        "options": [
            "Implement a client-side routing filter that automatically catches missing date fields and throws a standard HTTP 400 error back to Claude.",
            "Mark the parameter as 'required' in the JSON Schema, and add explicit instructions in the tool description to ask the user first.",
            "Set the model temperature to 0.0 to force deterministic token paths and write negative prompt rules in the global system instruction.",
            "Truncate the flight tool definition schema to omit the departure parameter completely and pass dates via a separate user message turn."
        ]
    },
    38: {
        "options": [
            "Evaluating 'input_tokens' only, as tool schemas and execution results are computed on the client side without cost.",
            "Evaluating 'output_tokens' only, as the system prompt and tool definitions are covered by flat-rate subscription models.",
            "Summing the 'input_tokens' (including tool schemas and system prompt) and the 'output_tokens'.",
            "Applying a fixed database query surcharge multiplied by the total duration of the session execution in seconds."
        ]
    },
    78: {
        "options": [
            "Because output tokens are being generated progressively slower due to server-side throttling rules on high-volume conversations.",
            "The time to first token (TTFT) increases as the input context grows. Even with caching, processing massive arrays requires more compute time.",
            "Because network rate limits (HTTP 429) enforce artificial delays on message payloads that exceed 100,000 characters.",
            "Because the database indexing speed of local vector storage scales exponentially as the conversation history grows."
        ]
    },
    272: {
        "options": [
            "Multiple independent subtasks are run concurrently (e.g., via parallel tool calls or parallel API requests), then results are aggregated",
            "It requires submitting asynchronous text jobs via the Batch API with a strict 24-hour turnaround SLA.",
            "It completely disables tool usage and forces Claude to output a comma-separated list of image base64 arrays.",
            "It utilizes multiple sub-prompts executed sequentially where each step's output is validated by a human-in-the-loop."
        ]
    },
    87: {
        "options": [
            "An agent is hosted locally on the developer's computer and has access to Claude Code skills, while a chatbot must run on an enterprise server cluster.",
            "An agent operates in a continuous loop of Reasoning, Acting (Tool Use), and Observing to achieve a goal autonomously, whereas a chatbot only responds linearly.",
            "There is no technical difference; 'agent' is a marketing term for chatbots that are configured with a system prompt larger than 2,000 tokens.",
            "An agent relies exclusively on prompt caching to maintain its state, while a chatbot uses stateless sliding window context truncation."
        ]
    },
    54: {
        "options": [
            "Configure the API call to use Claude 3.5 Sonnet, which automatically compresses any incoming tool results that exceed 10,000 characters.",
            "The application should intercept the large payload, summarize/paginate it, or store it locally and return only a summary or success confirmation.",
            "Set 'max_tokens' to its absolute maximum limit of 128,000 tokens to ensure the entire JSON array fits in the response payload.",
            "Enable prompt caching on the tool_result block so that the 50,000 rows do not consume any active context window tokens."
        ]
    }
}

def update_questions():
    db_file = '/home/ebleta/Scripts/claude_test/questions.json'
    if not os.path.exists(db_file):
        print("Database not found.")
        return
        
    with open(db_file, 'r', encoding='utf-8') as f:
        questions = json.load(f)
        
    updated_count = 0
    for q in questions:
        q_id = q.get('id')
        if q_id in UPDATES:
            q['options'] = UPDATES[q_id]['options']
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
            
        print(f"Successfully balanced and robustified {updated_count} questions in the database!")
    else:
        print("No updates made.")

if __name__ == '__main__':
    update_questions()
