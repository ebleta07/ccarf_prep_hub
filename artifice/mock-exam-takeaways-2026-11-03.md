# Mock Exam Quick Takeaways — Nov 3, 2026

**Score:** 39 / 60 (65%) • **Missed:** 21 (including 1 multiple-response "Select TWO" item) • **Format:** Scenario Exam (Scenarios 6, 2, 4, 1)

| Domain | Score | % | Missed |
| --- | --- | --- | --- |
| 1. Agentic Architecture & Orchestration | 15 / 16 | 94% | 1 |
| 2. Tool Design & MCP Integration | 5 / 11 | 45% | 6 |
| 3. Claude Code Configuration & Workflows | 5 / 12 | 42% | 7 |
| 4. Prompt Engineering & Structured Output | 9 / 12 | 75% | 3 |
| 5. Context Management & Reliability | 5 / 9 | 56% | 4 |

---

## Domain 1: Agentic Architecture & Orchestration (1 missed)

### Quick Exam Takeaway: Model-Driven Multi-Tool Reasoning vs. Keyword Decision Trees

• **Why hardcoded trees break on compound requests:** Keyword-triggered decision trees (`"refund"` → `process_refund`) match only one predefined branch at a time.
• **Advantage of full-context reasoning:** Letting Claude reason over the entire conversation context lets it recognize when a compound message (cancel + refund + shipment check) requires calling multiple tools together.
• **Trap to avoid:** Splitting compound messages into separate single-intent requests discards the shared customer and order context tying the actions together.
*Objective 1.1 (Model-Driven Tool Loops) — Exam Q#58 (Bank ID #96)*

---

## Domain 2: Tool Design & MCP Integration (6 missed)

### Quick Exam Takeaway: Specifying Identifier Formats and Edge Cases in Descriptions

• **Why vague descriptions fail unpredictably:** A one-line description like `"Looks up a customer account"` leaves the model guessing which ID types work and how collisions behave.
• **What to document:** Include accepted input formats (email, customer ID, phone), example queries, and edge-case handling such as multiple-match or no-match behavior.
• **Trap to avoid:** Renaming the tool to `lookup_customer_account_by_identifier` improves discoverability without telling the model which identifier formats are actually accepted.
*Objective 2.1 (Tool Description Completeness) — Exam Q#50 (Bank ID #137)*

### Quick Exam Takeaway: Eliminating Overlapping Tool Descriptions

• **Cause of random tool selection:** Exposing `summarize_document` (`"Summarizes a document"`) and `extract_key_points` (`"Extracts key points from a document"`) gives the model no clear distinction between them.
• **How to resolve:** Differentiate the tool descriptions with clear boundaries and distinct intended outputs (or consolidate if redundant) so selection is unambiguous.
• **Trap to avoid:** Requiring both tools to be called together on every request forces redundant work when only one operation is needed.
*Objective 2.1 (Differentiating Overlapping Tools) — Exam Q#11 (Bank ID #138)*

### Quick Exam Takeaway: Why Uniform "Operation failed" Errors Break Recovery

• **What uniform errors destroy:** Returning `"Operation failed"` for every error hides whether the failure is a transient timeout, a policy rejection, or a permission issue.
• **Impact on agent recovery:** Without retryability and failure-category signals, the agent retries non-retryable policy rejections and gives up on transient timeouts that would succeed on retry.
• **Trap to avoid:** Increasing retry backoff delay does nothing when the agent still cannot tell which failures are worth retrying at all.
*Objective 2.2 (Retryable vs. Non-Retryable Errors) — Exam Q#56 (Bank ID #146)*

### Quick Exam Takeaway: Model-Driven Tool Calling vs. List Order

• **What governs tool invocation:** Defining a tool in the request makes it available, not mandatory—Claude chooses whether and which tool to call based on the request and each tool's name and description.
• **Troubleshooting missed calls:** If the agent answers `"Where is my order?"` without calling `lookup_order`, strengthen the description/boundaries (or force `tool_choice` if required) rather than tweaking list order.
• **Trap to avoid:** Assuming tools are invoked in the order they are listed—tool selection is driven by semantic relevance, not array position.
*Objective 2.3 (Model-Driven Tool Selection) — Exam Q#55 (Bank ID #43)*

### Quick Exam Takeaway: Scoping Agent Tool Sets to Prevent Tool Overload

• **Why 18-tool agents misroute:** Tool-selection reliability degrades as the candidate set grows because every extra unrelated tool (e.g., deployment tools during code review) adds another wrong choice.
• **Most effective first move:** Scope each specialized agent's tool set to the ~4–5 tools its role actually needs rather than exposing all 18 to every agent.
• **Trap to avoid:** Setting `tool_choice: "any"` forces the model to call a tool on every turn without improving its ability to pick the right one from 18 options.
*Objective 2.3 (Least-Privilege Agent Tool Budgets) — Exam Q#37 (Bank ID #313)*

### Quick Exam Takeaway: Read + Write Fallback When Edit Lacks a Unique Anchor

• **When `Edit` hits repeated boilerplate:** `Edit` requires unique anchor text to target a replacement safely and will fail when identical boilerplate repeats throughout the file.
• **Recommended two-step fallback:** Use `Read` to load the full file contents, then use `Write` to save the modified version back.
• **Trap to avoid:** Running a `Bash` regex find-and-replace across the whole file is error-prone compared to a controlled `Read` then `Write`.
*Objective 2.5 (Built-In Tool Fallback: Read + Write) — Exam Q#26 (Bank ID #177)*

---

## Domain 3: Claude Code Configuration & Workflows (7 missed)

### Quick Exam Takeaway: Project Skills for Periodic Multi-Step Workflows

• **Skills vs. `CLAUDE.md`:** `CLAUDE.md` holds universal standards loaded into every session, whereas project skills hold task-specific procedures invoked on demand.
• **Where to put a 12-step monthly workflow:** Package it as a version-controlled project skill in `.claude/skills/` so it loads only when someone adds a document type instead of bloating every session.
• **Trap to avoid:** Putting a shared team workflow in each developer's `~/.claude/CLAUDE.md` keeps it out of version control and causes drift across machines.
*Objective 3.2 (Skills vs. CLAUDE.md Scoping) — Exam Q#8 (Bank ID #457)*

### Quick Exam Takeaway: Prompting for Required Skill Arguments with argument-hint

• **Preventing missing-argument guesses:** When a skill like `/replay-ticket` requires an ID, invoking it bare shouldn't silently guess or pick an arbitrary fallback.
• **Frontmatter fix:** Add `argument-hint` to the skill's `SKILL.md` frontmatter so developers are prompted for the required ticket ID when omitted.
• **Trap to avoid:** Adding a reminder note in `CLAUDE.md` relies on developers remembering syntax rather than prompting them automatically at invocation time.
*Objective 3.2 (Skill Frontmatter & argument-hint) — Exam Q#54 (Bank ID #450)*

### Quick Exam Takeaway: Path-Specific Rules vs. Subdirectory CLAUDE.md

• **Scope boundary:** A subdirectory `CLAUDE.md` applies only inside its own folder subtree, whereas a `.claude/rules/` rule with a `paths` glob (like `**/*.test.tsx`) follows matching files across the entire repository.
• **Why choose path rules:** Use `.claude/rules/` whenever a convention applies by file type regardless of which directory those files live in.
• **Trap to avoid:** Thinking rule files are chosen because they support extra settings like priorities or per-rule tool permissions—the real distinction is glob-based cross-directory scope.
*Objective 3.3 (Path Rules vs. Directory CLAUDE.md) — Exam Q#22 (Bank ID #373)*

### Quick Exam Takeaway: Coordinating Large Refactors with Plan Mode + Explore

• **Matching modes to phases:** Large refactors combine noisy codebase discovery, architectural decision-making, and mechanical edits—each benefits from a different workflow mode.
• **Two fitting approaches (Select TWO):** Delegate verbose discovery to the `Explore` subagent (returning a summary instead of transcripts), and use plan mode for design decisions before switching to direct execution once the approach is settled.
• **Trap to avoid:** Staying in plan mode for mechanical file edits after the plan is settled adds unnecessary ceremony.
*Objective 3.4 (Plan Mode & Explore Subagent) — Exam Q#40 (Bank ID #405)*

### Quick Exam Takeaway: Direct Execution for Clear, Single-Function Bug Fixes

• **When to skip plan mode:** Plan mode is built for multi-file or ambiguous architectural changes, not isolated bugs with an exact stack trace.
• **Right mode:** Use direct execution—ask Claude to add the negative-amount validation check to that known function along with a covering test.
• **Trap to avoid:** Entering plan mode to explore the entire refund flow adds multi-step planning overhead to a straightforward one-line fix.
*Objective 3.4 (Direct Execution vs. Plan Mode) — Exam Q#51 (Bank ID #451)*

### Quick Exam Takeaway: Test-Driven Iteration Order (Tests First, Code Second)

• **Why test-first works:** Writing the test suite first (expected behavior, edge cases, performance) locks in an unbiased definition of correctness and turns failures into mechanical feedback.
• **Correct workflow:** Author the test suite before implementation, then iterate by feeding test failures back to Claude.
• **Trap to avoid:** Asking Claude to generate tests and implementation together in one request lets each be shaped to fit the other rather than the true requirement.
*Objective 3.5 (Test-Driven Iteration) — Exam Q#18 (Bank ID #358)*

### Quick Exam Takeaway: Feeding Exact Test Failures into the Next Iteration

• **Closing the TDD feedback loop:** When an initial implementation fails one specific test case, Claude needs the concrete failure signal to target the gap accurately.
• **Recommended next step:** Share the specific test failure output directly with Claude to guide the next iteration.
• **Trap to avoid:** Asking Claude to speculate in prose about why a test might be failing without showing the actual failure output forces guesswork.
*Objective 3.5 (Failure-Guided Refinement) — Exam Q#24 (Bank ID #217)*

---

## Domain 4: Prompt Engineering & Structured Output (3 missed)

### Quick Exam Takeaway: Synchronous Interactive Forms vs. Async Batch Backlogs

• **Latency vs. throughput split:** Message Batches run asynchronously with up to a 24-hour window and no priority queue, trading latency for ~50% lower cost on bulk jobs.
• **Right workload split:** Use the Message Batches API for the 40,000 archived contracts backlog, and keep the interactive user-waiting intake form on synchronous requests.
• **Trap to avoid:** Sending the interactive intake form to Message Batches hoping for priority processing—batching has no latency guarantee and delays waiting users.
*Objective 4.5 (Sync vs. Message Batches Routing) — Exam Q#5 (Bank ID #45)*

### Quick Exam Takeaway: Batch Correlation Support for Scheduled Scans

• **Scheduling fit + correlation:** Latency-tolerant scheduled jobs (like a weekly deprecation scan for Monday planning) match the Batches API's 24-hour window and 50% discount, while IDE helpers stay synchronous.
• **How batch results map back:** Every batch request supports a `custom_id` field that correlates each response back to its exact source repository.
• **Trap to avoid:** Rejecting the Message Batches API on the false assumption that it cannot correlate results back to individual repositories.
*Objective 4.5 (Batch Fit & custom_id Correlation) — Exam Q#44 (Bank ID #463)*

### Quick Exam Takeaway: Independent Claude Instance for Code Review

• **Self-confirmation bias:** An interactive session that just implemented an auth module retains its generation reasoning context, making it blind to flaws in its own design choices.
• **Reliable fix:** Run the security review in a separate, independent Claude instance with no carried-over generation context.
• **Trap to avoid:** Wrapping file paths in `<file>` XML tags and re-running the review inside the same session does not remove generation bias.
*Objective 4.6 (Multi-Instance Independent Review) — Exam Q#27 (Bank ID #459) • Repeat miss (also missed Nov 23)*

---

## Domain 5: Context Management & Reliability (4 missed)

### Quick Exam Takeaway: Trimming Verbose Tool Results Before Context Entry

• **Signal-to-noise in multi-step lookups:** When `lookup_purchase_order` returns 60 fields per order and matching only uses 5, 55 irrelevant fields per call bloat context and degrade accuracy.
• **What to change:** Trim each lookup result down to the five matching-relevant fields in application/hook logic before it enters the agent's context window.
• **Trap to avoid:** Capping lookups at three POs per invoice artificially breaks invoices that legitimately reference more than three purchase orders.
*Objective 5.1 (Pre-Context Tool Output Trimming) — Exam Q#9 (Bank ID #449)*

### Quick Exam Takeaway: Intercepting Oversized Tool Payloads at the Application Layer

• **Handling 50,000-row outputs:** Oversized MCP results overflow context regardless of serialization format; the application must prevent raw bulk payloads from entering `tool_result`.
• **Best architectural mitigation:** Intercept large payloads in the application—summarize, paginate, or store them locally—and return only a summary or confirmation string to Claude.
• **Trap to avoid:** Switching from JSON to compact CSV trims tokens per row, but 50,000 rows still overwhelms both the agent's reasoning and the context window.
*Objective 5.1 (Context Window Protection) — Exam Q#43 (Bank ID #23) • Repeat miss (also missed Nov 23)*

### Quick Exam Takeaway: Context Accumulation Out of Proportion to Relevance

• **The underlying context failure:** Returning 40+ fields when only 5 matter causes tool results to accumulate in context disproportionately to their actual relevance, crowding out key state.
• **How to prevent it:** Filter or trim tool responses to only relevant fields before they enter conversation history.
• **Trap to avoid:** Instructing the model to summarize each tool result after receiving it still forces all 40+ raw fields into context first.
*Objective 5.1 (Tool Result Context Bloat) — Exam Q#57 (Bank ID #270)*

### Quick Exam Takeaway: Valid Human Escalation Triggers vs. Mere Complexity

• **Separating true triggers from noise:** Escalation criteria should capture situations the agent genuinely cannot resolve, not simply cases that feel complex or carry negative tone.
• **Three valid escalation triggers:** Escalate on explicit customer requests for a human, genuine policy gaps/exceptions, and inability to make meaningful progress.
• **Trap to avoid:** Escalating whenever a customer's message contains negative-sounding language over-escalates resolvable issues and bloats human queue volume.
*Objective 5.2 (Escalation Criteria Design) — Exam Q#60 (Bank ID #275)*
