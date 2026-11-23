# Mock Exam Quick Takeaways — Aug 22, 2026

**Score:** 37 / 60 (62%) • **Missed:** 23 (including 10 multiple-response "Select TWO" items) • **Format:** Scenario Exam (Scenarios 1, 3, 2, 6)

| Domain | Score | % | Missed |
| --- | --- | --- | --- |
| 1. Agentic Architecture & Orchestration | 10 / 16 | 62% | 6 |
| 2. Tool Design & MCP Integration | 5 / 10 | 50% | 5 |
| 3. Claude Code Configuration & Workflows | 9 / 13 | 69% | 4 |
| 4. Prompt Engineering & Structured Output | 7 / 13 | 54% | 6 |
| 5. Context Management & Reliability | 6 / 8 | 75% | 2 |

---

## Domain 1: Agentic Architecture & Orchestration (6 missed)

### Quick Exam Takeaway: Hub-and-Spoke Observability vs. Direct Subagent Channels

• **What hub-and-spoke buys:** Routing every subagent input and output through the coordinator gives controlled information flow and a single place to observe and handle inter-agent errors.
• **Two properties lost with a direct channel (Select TWO):** Giving search and analysis subagents a direct channel sacrifices controlled information flow (the coordinator deciding what each subagent receives) and a single consistent place to observe and handle inter-agent errors.
• **Trap to avoid:** Thinking a direct side channel changes the requirement that `allowedTools` include `"Task"` to spawn subagents—spawning rules are unchanged.
*Objective 1.2 (Hub-and-Spoke Orchestration) — Exam Q#24 (Bank ID #378)*

### Quick Exam Takeaway: Explicit Context Passing to Synthesis Subagents

• **Why synthesis turns generic:** Subagents do not inherit the coordinator's conversation history, so a prompt referencing `"the research findings"` names material the subagent has never seen.
• **Two facts covering cause and fix (Select TWO):** Subagents do not inherit the coordinator's conversation history, and the coordinator must pass the actual findings explicitly inside the synthesis subagent's prompt.
• **Trap to avoid:** Enabling extended thinking on the synthesis subagent gives more reasoning over empty input and still yields generic prose—the missing ingredient is data.
*Objective 1.3 (Subagent Context Passing) — Exam Q#23 (Bank ID #380)*

### Quick Exam Takeaway: Parallel Subagent Invocation via Single-Turn Task Calls

• **How concurrency works:** Subagent parallelism comes from emitting multiple `Task` `tool_use` calls inside a single coordinator response rather than one per turn.
• **How to fix 4x sequential latency:** Emit multiple `Task` tool calls in one coordinator response so independent subagents run concurrently instead of queuing behind each other.
• **Trap to avoid:** Using `fork_session` branches the coordinator into divergent exploration threads rather than fanning out independent subtasks in parallel.
*Objective 1.3 (Parallel Subagent Spawning) — Exam Q#30 (Bank ID #307)*

### Quick Exam Takeaway: Deterministic Enforcement of Refund Verification

• **Why prompts aren't enough for financial controls:** Prompt rules and examples leave a non-zero failure rate where the agent skips `get_customer` and calls `process_refund` on a stated name alone.
• **Two deterministic guarantees (Select TWO):** Add a programmatic prerequisite blocking `process_refund` until `get_customer` returns a verified ID, and use a hook that intercepts outgoing `process_refund` calls and rejects them without a verified ID in session state.
• **Trap to avoid:** Relying on few-shot examples showing `get_customer` first improves odds without giving the hard guarantee a financial control requires.
*Objective 1.4 (Programmatic Prerequisites & Gates) — Exam Q#5 (Bank ID #382)*

### Quick Exam Takeaway: Two-Way Agent SDK Hooks (Outgoing Gates & Incoming Normalization)

• **Two hook directions:** Hooks enforce hard rules on outgoing tool calls before execution and transform incoming tool results deterministically before the model reasons over them.
• **Two hook usages needed (Select TWO):** Intercept outgoing `process_refund` calls to block any above $500 and redirect to human escalation, and use a `PostToolUse` hook to normalize each backend's date representation before the model reads it.
• **Trap to avoid:** Stating both rules in the system prompt with few-shot examples leaves enforcement and normalization probabilistic, which fails financial guarantees.
*Objective 1.5 (Pre-Execution & PostToolUse Hooks) — Exam Q#7 (Bank ID #329)*

### Quick Exam Takeaway: Enforcing Compliance at the Outgoing Tool Boundary

• **Where PII compliance must live:** Because the rule forbids sending customer PII to a third-party summarizer, enforcement must happen before the outgoing call leaves your system.
• **Deterministic enforcement:** Intercept the outgoing tool call with a hook and block or redact PII before the call executes.
• **Trap to avoid:** Adding `"never send PII to the summarizer"` to the system prompt with few-shot examples leaves a residual failure rate where a single leak violates compliance.
*Objective 1.5 (Outgoing Boundary Enforcement) — Exam Q#15 (Bank ID #328)*

---

## Domain 2: Tool Design & MCP Integration (5 missed)

### Quick Exam Takeaway: Discriminating Descriptions for Overlapping Tools

• **Root cause of misrouting:** When `get_customer` and `lookup_order` have minimal one-line descriptions and similar identifiers, the model lacks discriminating boundaries to choose reliably.
• **Two description fixes (Select TWO):** Document each tool's expected input formats with example queries it is meant to handle, and add explicit boundary language stating when to use each versus the other.
• **Trap to avoid:** Prefixing descriptions with `"IMPORTANT:"` adds emphasis weight without adding any information that differentiates the two tools.
*Objective 2.1 (Tool Description Boundaries) — Exam Q#13 (Bank ID #390)*

### Quick Exam Takeaway: Fixing Tool Misrouting Beyond Descriptions

• **When good descriptions still misroute:** Even accurate descriptions get overridden by broad keyword-sensitive wording in the system prompt (like `"analyze anything"`) and generic tool names.
• **Two appropriate fixes (Select TWO):** Rename the web-facing tool to something specific (such as `extract_web_results`) with a web-only description, and review the system prompt for keyword-sensitive wording that overrides descriptions.
• **Trap to avoid:** Adding a keyword-matching pre-routing layer bypasses the model's language understanding and over-engineers a wording problem.
*Objective 2.1 (Tool Naming & Prompt Boundaries) — Exam Q#17 (Bank ID #391) • Repeat miss (also missed Nov 23)*

### Quick Exam Takeaway: Structured MCP Error Payloads for Recovery Decisions

• **Why generic errors break retry logic:** Returning `"Operation failed"` for timeouts, policy rejections, and permission errors alike makes the agent retry every failure identically.
• **Two required payload fields (Select TWO):** Include `errorCategory` (distinguishing transient, validation, business, and permission failures) and an `isRetryable` boolean stating whether retrying could succeed.
• **Trap to avoid:** Returning an `attemptCount` caps bad retry loops without telling the agent whether retrying this failure was ever appropriate.
*Objective 2.2 (Structured Error Payloads) — Exam Q#14 (Bank ID #300)*

### Quick Exam Takeaway: Least-Privilege Scoped Tools for High-Frequency Subtasks

• **Balancing latency and isolation:** Routing 85% simple fact-checks from synthesis back through the coordinator adds 2–3 round trips and 40% latency, while giving full web search breaks separation of concerns.
• **Recommended architecture:** Give the synthesis agent a narrowly scoped `verify_fact` tool for simple lookups, while continuing to delegate complex verifications to the web search agent via the coordinator.
• **Trap to avoid:** Batching all verification needs to return at the end of synthesis creates blocking dependencies for facts needed mid-synthesis.
*Objective 2.3 (Least-Privilege Tool Scoping) — Exam Q#16 (Bank ID #63)*

### Quick Exam Takeaway: How tool_choice Controls Selection ("any" vs. Forced Named Tool)

• **What `tool_choice` scopes:** Forced or constrained `tool_choice` settings apply to the current request, not permanently across the rest of the conversation, while `"auto"` (the default) allows plain text replies.
• **Two accurate statements (Select TWO):** `"any"` requires the model to call some tool while leaving which tool to the model, and forcing a named tool guarantees that specific tool runs (useful for sequencing prerequisite extraction before enrichment).
• **Trap to avoid:** Believing that forcing a named tool locks out all other tools for the remainder of the conversation—it only pins that request.
*Objective 2.3 (Configuring tool_choice) — Exam Q#28 (Bank ID #394)*

---

## Domain 3: Claude Code Configuration & Workflows (4 missed)

### Quick Exam Takeaway: Directory-Level CLAUDE.md for Subtree Conventions

• **Why root CLAUDE.md leaks scope:** Putting `/frontend`-only rules in the root `CLAUDE.md` loads them into every session, including backend-only tasks where they confuse Claude.
• **Correct placement:** Move frontend-specific conventions into a directory-level `CLAUDE.md` inside `/frontend` so they load only when working there.
• **Trap to avoid:** Adding a comment in the root `CLAUDE.md` saying `"frontend-only"` still loads those conventions into every session regardless of directory.
*Objective 3.1 (Directory-Scoped CLAUDE.md) — Exam Q#36 (Bank ID #184)*

### Quick Exam Takeaway: Path-Specific Rules for File-Type Conventions

• **Keeping infra rules out of app work:** Conventions for specific file types (such as Terraform files) distract the model when loaded globally into unrelated frontend sessions.
• **How to scope conditionally:** Create a `.claude/rules/` file with YAML frontmatter specifying a `paths` glob (e.g., `terraform/**/*`) so it loads only when editing matching files.
• **Trap to avoid:** Relying on a manually invoked slash command forces developers to remember to load conventions that should trigger automatically by file path.
*Objective 3.1 (Conditional Rule Scoping) — Exam Q#40 (Bank ID #197)*

### Quick Exam Takeaway: Restarting Sessions to Pick Up New Skills

• **When skill directories are scanned:** Claude Code scans for available skills only at session startup, not continuously mid-session.
• **Troubleshooting step:** After creating, updating, or removing a skill directory and `SKILL.md`, restart the Claude Code session to trigger the startup scan.
• **Trap to avoid:** Registering the skill in `CLAUDE.md` is unnecessary—skill discovery works via directory scanning at startup.
*Objective 3.2 (Skill Discovery Lifecycle) — Exam Q#34 (Bank ID #115)*

### Quick Exam Takeaway: Grouping Coupled Issues vs. Independent Fixes in Refinement

• **Interaction drives batching:** Issues sharing a root cause must be fixed together to avoid inconsistent intermediate states, while unrelated issues belong in separate passes.
• **Two sound practices (Select TWO):** Report the two related problems together in one message so fixing one doesn't leave the system inconsistent, and raise the unrelated formatting issue separately so each change stays attributable.
• **Trap to avoid:** Reporting every issue strictly one at a time forces coupled fixes through an incoherent middle state.
*Objective 3.5 (Iterative Refinement Grouping) — Exam Q#31 (Bank ID #407)*

---

## Domain 4: Prompt Engineering & Structured Output (6 missed)

### Quick Exam Takeaway: tool_choice "any" for Unknown Multi-Schema Extraction

• **Choosing schemas dynamically:** When every incoming document needs structured extraction but documents aren't pre-labeled by type, you need guaranteed tool use without hardcoding one schema.
• **Right setting:** Set `tool_choice: "any"`, which guarantees Claude invokes one of the extraction tools rather than replying in plain text while letting it pick the schema that matches the document.
• **Trap to avoid:** Using `tool_choice: "auto"` permits the model to answer with conversational plain text instead of calling an extraction schema.
*Objective 4.3 (Multi-Schema Selection with tool_choice) — Exam Q#57 (Bank ID #244)*

### Quick Exam Takeaway: Enum Escape Hatches for Ambiguous Categories

• **Preventing forced binary guesses:** When a schema forces `"positive"` vs. `"negative"` on neutral or mixed-sentiment documents, the model is forced into arbitrary misclassification.
• **Schema fix:** Add an explicit enum value such as `"unclear"` (or `"neutral"`/`"mixed"`) to represent genuinely ambiguous cases honestly.
• **Trap to avoid:** Requiring a numeric confidence score alongside the binary choice records uncertainty but still forces an inaccurate binary label.
*Objective 4.3 (Ambiguous Enum Design) — Exam Q#58 (Bank ID #248)*

### Quick Exam Takeaway: Detecting Absent Source Data in Retry Loops

• **Limits of retry-with-error-feedback:** Error feedback fixes formatting and structural mistakes when data exists in the document, but cannot conjure a required field that is absent from the source.
• **What to conclude:** Recognize that retries cannot recover absent source information; detect that case and route those documents out of the retry loop (e.g., to human review or null).
• **Trap to avoid:** Adding few-shot examples on how to locate hard-to-find fields does not help when inspection already showed the field does not exist in the document.
*Objective 4.4 (Validation Retry Loop Limits) — Exam Q#49 (Bank ID #317)*

### Quick Exam Takeaway: Stopping Futile Retries on Genuinely Missing Fields

• **Distinguishing absent data from format errors:** Repeating error-feedback retries when a field isn't in the source document burns tokens without converging.
• **Correct handling:** Recognize retries are ineffective for genuinely absent information and leave the field null or flag the document for human review.
• **Trap to avoid:** Continuing to retry with increasingly explicit prompts cannot make missing source data appear.
*Objective 4.4 (Handling Missing Source Data) — Exam Q#52 (Bank ID #251)*

### Quick Exam Takeaway: Correlating Async Batch Responses with custom_id

• **Out-of-order batch results:** Message Batches API responses may return in a different order than the 200 requests were submitted.
• **Correlation mechanism:** Assign a unique `custom_id` to each batch request at submission time to match every returned result back to its exact source document.
• **Trap to avoid:** Expecting a per-document polling endpoint to retrieve individual results—batch results are correlated via `custom_id`.
*Objective 4.5 (Batch Request Correlation) — Exam Q#48 (Bank ID #261)*

### Quick Exam Takeaway: Ideal Workloads for the Message Batches API

• **The batch trade-off:** The Message Batches API gives ~50% cost savings with up to a 24-hour processing window and no latency SLA, fitting non-blocking workloads where nobody waits on results.
• **Two good batch fits (Select TWO):** A weekly compliance audit sweeping signed-contract archives and an overnight job summarizing 20,000 support tickets into a morning report.
• **Trap to avoid:** Putting a blocking CI pre-merge check on the Batches API—pipeline-gating checks cannot absorb a 24-hour window with no latency guarantee.
*Objective 4.5 (Batch Workload Fit) — Exam Q#55 (Bank ID #318)*

---

## Domain 5: Context Management & Reliability (2 missed)

### Quick Exam Takeaway: Handing Off Phase-1 Findings to Phase-2 Subagents

• **No automatic retrieval across phases:** Second-phase subagents start with isolated contexts and have no access to what first-phase subagents discovered unless explicitly passed.
• **How to bridge phases:** Summarize the first phase's key findings and inject that structured summary into the second phase subagents' initial context.
• **Trap to avoid:** Assuming second-phase subagents automatically pull first-phase findings from the coordinator's context leaves them blind to Phase 1.
*Objective 5.4 (Multi-Phase Context Handoff) — Exam Q#18 (Bank ID #290)*

### Quick Exam Takeaway: Segment-Level Accuracy Audits Before Cutting Human Review

• **Why aggregate numbers mislead:** High overall accuracy can conceal severe failure rates on rare document types or specific fields.
• **Required verification:** Analyze accuracy broken down by document type and field to confirm consistent performance across every segment before reducing human review.
• **Trap to avoid:** Gradually cutting review volume and monitoring customer complaints uses downstream user harm as your safety net.
*Objective 5.5 (Stratified Accuracy Calibration) — Exam Q#46 (Bank ID #440)*
