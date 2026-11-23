# Mock Exam Quick Takeaways — Nov 23, 2026

**Score:** 32 / 60 (53%) • **Missed:** 28 (including 6 multiple-response "Select TWO" items) • **Format:** Scenario Exam (Scenarios 5, 4, 3, 2)

| Domain | Score | % | Missed |
| --- | --- | --- | --- |
| 1. Agentic Architecture & Orchestration | 8 / 16 | 50% | 8 |
| 2. Tool Design & MCP Integration | 4 / 11 | 36% | 7 |
| 3. Claude Code Configuration & Workflows | 8 / 12 | 67% | 4 |
| 4. Prompt Engineering & Structured Output | 8 / 12 | 67% | 4 |
| 5. Context Management & Reliability | 4 / 9 | 44% | 5 |

---

## Domain 1: Agentic Architecture & Orchestration (8 missed)

### Quick Exam Takeaway: Agentic Loop Stopping Anti-Patterns

• **Authoritative termination:** Keying off `stop_reason` (`"tool_use"` to continue, `"end_turn"` to stop) and appending `tool_result` blocks is the core agentic loop working as designed.
• **Two anti-patterns to avoid (Select TWO):** Never scan assistant text for completion phrases like `"done"` or `"finished"` (narration trips the check), and never rely on a fixed iteration cap as the primary stopping mechanism (it cuts complex tasks short and runs broken ones to the limit).
• **Trap to avoid:** Treating `stop_reason` (`"tool_use"` vs. `"end_turn"`) as an anti-pattern—it is the designed API termination signal.
*Objective 1.1 (Agentic Loop Termination) — Exam Q#26 (Bank ID #325)*

### Quick Exam Takeaway: Coordinator Scope Partitioning & Gap Refinement

• **Two root causes in multi-agent research:** Subagents citing the same sources is a partitioning failure, while broad topics returning with coverage holes is a refinement failure.
• **How to fix both (Select TWO):** Partition scope explicitly by assigning each subagent distinct subtopics or source types, and have the coordinator evaluate the synthesis for gaps and re-delegate targeted follow-up queries until coverage is sufficient.
• **Trap to avoid:** Increasing subagents to a fixed larger number (like eight) just repeats the same unpartitioned overlap at greater cost.
*Objective 1.2 (Coordinator-Subagent Orchestration) — Exam Q#34 (Bank ID #379)*

### Quick Exam Takeaway: Adaptive Investigation Plans vs. Fixed Checklists

• **Why fixed checklists waste work:** A rigid step-by-step checklist runs irrelevant checks against unrelated systems even after an early step reveals the root cause.
• **Correct pattern:** Use an adaptive investigation plan where the agent dynamically generates next steps based on what is actually discovered at each step.
• **Trap to avoid:** Adding a `"stop early if root cause is found"` rule to a fixed checklist only helps when the root cause happens to be on the list and still cannot reach novel causes.
*Objective 1.3 (Adaptive Task Planning) — Exam Q#19 (Bank ID #124)*

### Quick Exam Takeaway: Fork-Based Session Management for Parallel Hypotheses

• **Preserving expensive baselines:** When an agent has completed a costly initial codebase analysis and needs to test multiple follow-up hypotheses independently, re-running analysis or mixing traces in one session breaks isolation or wastes work.
• **How to branch safely:** Use fork-based session management so each subagent branches off the shared analysis baseline in its own isolated context without cross-contamination.
• **Trap to avoid:** Spawning each subagent from a completely fresh session discards the completed analysis and forces every branch to pay for it again.
*Objective 1.3 (Subagent Session Forking) — Exam Q#24 (Bank ID #109)*

### Quick Exam Takeaway: Subagent Memory Isolation

• **Default behavior:** Subagents = isolated context (they only know what is in their system prompt + the task prompt passed at spawn time).
• **How to share state:** Pass structured findings explicitly in the spawn prompt, or have subagents write/read from shared scratchpad files on disk.
• **Trap to avoid:** Nothing was silently dropped by a Task tool context size limit—the synthesis subagent produced generic prose because the prior findings were never passed in its prompt.
*Objective 1.3 (Subagent Context Passing) — Exam Q#35 (Bank ID #82)*

### Quick Exam Takeaway: PostToolUse Hooks for Deterministic Normalization

• **Where format mismatches fail:** Leaving the model to reconcile heterogeneous tool outputs (such as Unix timestamps vs. ISO 8601 strings) leaves event ordering to probabilistic reasoning.
• **Deterministic fix:** Add a `PostToolUse` hook that intercepts tool results and converts every timestamp into a single canonical format before the agent ever sees them.
• **Trap to avoid:** Asking the agent to restate timestamps in ISO 8601 before reasoning still relies on probabilistic conversion by the model.
*Objective 1.5 (Agent SDK Hooks & Normalization) — Exam Q#14 (Bank ID #436)*

### Quick Exam Takeaway: Resuming a Session vs. Starting Fresh with a Summary

• **Decision criterion:** Choosing between resuming a prior Claude Code session and starting fresh with an injected summary turns on whether the prior context (tool results and file state) is still mostly valid versus having gone stale.
• **How to decide:** Resume when prior context is still largely true; start fresh with a structured summary when significant time or file edits have invalidated prior tool results.
• **Trap to avoid:** Assuming injected summaries are strictly more reliable—summaries discard fine-grained detail that valid resumed context retains.
*Objective 1.7 (Session State & Resumption) — Exam Q#48 (Bank ID #132)*

### Quick Exam Takeaway: Handling Stale Files in a Resumed Session

• **No automatic re-verification:** Resuming a session leaves previously read tool results in context as though they are still accurate; Claude Code does not re-verify files automatically.
• **Two sound responses (Select TWO):** On heavy churn, start a fresh session seeded with a structured summary of prior conclusions (discarding stale tool results); on light churn (only a couple of files changed), resume and explicitly name the changed files so the agent re-reads them.
• **Trap to avoid:** Resuming as-is under the assumption that Claude Code automatically re-verifies every previously read file before answering.
*Objective 1.7 (Stale Context on Resume) — Exam Q#53 (Bank ID #388)*

---

## Domain 2: Tool Design & MCP Integration (7 missed)

### Quick Exam Takeaway: Fixing Tool Misrouting Beyond Descriptions

• **When good descriptions still misroute:** Even accurate tool descriptions can be overridden by generic tool names or broad keyword-sensitive phrasing in the system prompt (such as `"analyze anything"`).
• **Two appropriate fixes (Select TWO):** Rename the web-facing tool to something territory-specific (such as `extract_web_results`) with a web-only description, and audit the system prompt for keyword-sensitive wording that overrides tool descriptions.
• **Trap to avoid:** Adding a keyword-matching pre-routing layer bypasses the model's language understanding and over-engineers a wording problem.
*Objective 2.1 (Tool Naming & Prompt Boundaries) — Exam Q#38 (Bank ID #391)*

### Quick Exam Takeaway: Distinguishing Access Failures from Valid Empty Results

• **Why conflated responses mislead:** Returning the same empty shape for both an unreachable backend and a query with zero matches causes agents to report outages as `"no sources were found"`.
• **Required error contract:** MCP tool responses must clearly distinguish access failures (which may warrant a retry decision) from valid empty results (a successful query that found no matches).
• **Trap to avoid:** Flagging queries below a minimum result count as failures still makes a genuinely sparse topic indistinguishable from a broken backend.
*Objective 2.2 (Structured MCP Error Responses) — Exam Q#36 (Bank ID #151)*

### Quick Exam Takeaway: Simultaneous Availability Across Connected MCP Servers

• **Default MCP tool visibility:** Tools from every connected MCP server are simultaneously available in the model's tool list and selectable based on the model's judgment of relevance.
• **Expected behavior:** Once a new MCP server is connected, the agent may call its tools even for tasks unrelated to why you added that server, alongside tools from existing servers.
• **Trap to avoid:** Attributing this cross-server selection to `tool_choice` defaulting to `"any"`—it is simply how simultaneous tool availability works.
*Objective 2.3 (MCP Tool Distribution & Selection) — Exam Q#18 (Bank ID #170)*

### Quick Exam Takeaway: User-Scoped ~/.claude.json vs. Project-Scoped .mcp.json

• **Config scoping boundary:** Project-scoped `.mcp.json` is committed and shared across the team, whereas user-scoped `~/.claude.json` stays private to your local machine.
• **Where to test unstable servers:** Put personal or experimental MCP servers in `~/.claude.json` so you can iterate without affecting teammates or polluting shared repository configuration.
• **Trap to avoid:** Adding the server to `.mcp.json` with an `"experimental"` flag still commits and distributes that configuration to everyone on the team.
*Objective 2.4 (MCP Configuration Scoping) — Exam Q#21 (Bank ID #166)*

### Quick Exam Takeaway: Reducing MCP Discovery Overhead

• **Eliminating exploratory tool calls:** Subagents waste turns probing schemas and listing collections when content catalogs aren't directly visible and tool outputs aren't clearly documented.
• **Two MCP-side fixes (Select TWO):** Expose content catalogs (collection hierarchies, schema listings) as MCP resources for direct lookup, and expand tool descriptions to state explicitly what each tool returns.
• **Trap to avoid:** Removing discovery tools from the subagent trades wasted calls for blindness instead of turning discovery into a clean lookup.
*Objective 2.4 (MCP Resources & Tool Clarity) — Exam Q#37 (Bank ID #396)*

### Quick Exam Takeaway: Built-In Tools — Glob for Filename Patterns

• **Pattern vs. content matching:** Matching files by naming pattern anywhere in a directory tree (such as `**/*.config.json`) is a filename lookup, not a text-content search.
• **Right built-in tool:** Use `Glob` for filename pattern matching, rather than `Grep` (which searches file contents).
• **Trap to avoid:** Using `Bash` against a hardcoded list of expected configuration paths breaks as soon as a new config file is added to the monorepo.
*Objective 2.5 (Built-In Tool Selection: Glob) — Exam Q#25 (Bank ID #176)*

### Quick Exam Takeaway: Built-In Tools — Edit for Targeted Modifications

• **Targeted edits:** Changing a single line in a large configuration file while leaving the rest untouched is the exact purpose of the `Edit` tool.
• **Why Edit wins:** `Edit` applies targeted modifications via unique text matching without needing to rewrite the entire file.
• **Trap to avoid:** `Read` followed by `Write` rewrites the whole file and is only a fallback when `Edit` cannot find a unique anchor, not the first choice for a single-line change.
*Objective 2.5 (Built-In Tool Selection: Edit) — Exam Q#47 (Bank ID #173)*

---

## Domain 3: Claude Code Configuration & Workflows (4 missed)

### Quick Exam Takeaway: Valid Project-Level CLAUDE.md Locations

• **Project-level discovery:** Claude Code recognizes project-level instructions at multiple standard repository locations, distinct from user-level configuration in the home directory.
• **Where to place it:** A project-level `CLAUDE.md` can live either directly at the repository root (`CLAUDE.md`) or inside `.claude/CLAUDE.md`—both are valid.
• **Trap to avoid:** Thinking project-level `CLAUDE.md` must live inside `.claude/` and that a root-level file is ignored.
*Objective 3.1 (CLAUDE.md Scoping & Placement) — Exam Q#55 (Bank ID #188)*

### Quick Exam Takeaway: Prompting for Required Skill Parameters

• **Interactive parameter enforcement:** When a custom skill (like `/triage`) requires an argument such as a ticket number, prose alone does not make the UI prompt for missing input.
• **Frontmatter option to use:** Configure `argument-hint` in the skill's frontmatter so Claude Code prompts developers for the required parameters when invoked without arguments.
• **Trap to avoid:** Putting a `"required"` note in the skill's description only documents the expectation in text and does not trigger an input prompt.
*Objective 3.2 (Skill Frontmatter & argument-hint) — Exam Q#58 (Bank ID #194)*

### Quick Exam Takeaway: Path-Specific Rules & Glob Matching

• **How rule loading works:** Path-scoped rule files live under `.claude/rules/` and load conditionally only when the edited file path matches the rule's `paths` glob pattern.
• **How to fix silent misses:** Ensure the `paths` glob covers where the files actually live in the repo (e.g., `**/*.tf` instead of an anchored `terraform/**/*` when files sit in `infra/terraform/` or `modules/networking/`).
• **Trap to avoid:** Moving the rule file into the `terraform/` directory—rules belong in `.claude/rules/` and are scoped by their glob pattern, not by their own directory location.
*Objective 3.3 (Path-Specific Rules & Globs) — Exam Q#60 (Bank ID #374)*

### Quick Exam Takeaway: Avoiding Duplicate CI Test Generation

• **Why CI generates duplicates:** Without visibility into existing tests, Claude Code naturally proposes test scenarios that already exist in the suite.
• **What to supply in context:** Provide the existing test files in context so test generation sees what is already covered and avoids duplicate suggestions.
• **Trap to avoid:** Narrowing test generation scope to one function at a time still gives the model no visibility into the existing test suite.
*Objective 3.6 (CI/CD Test Generation Context) — Exam Q#13 (Bank ID #221)*

---

## Domain 4: Prompt Engineering & Structured Output (4 missed)

### Quick Exam Takeaway: Containing High False-Positive Review Categories

• **Contagious trust loss:** A noisy review category (e.g., 70% false positives) conditions developers to dismiss accurate findings in every other category too.
• **Two appropriate responses (Select TWO):** Temporarily disable the offending category to protect trust in accurate categories, and rewrite its criteria with concrete examples of what does and does not qualify before re-enabling it.
• **Trap to avoid:** Renaming the category and relabeling its findings changes only the cosmetic label while continuing to ship the exact same false positives.
*Objective 4.1 (Explicit Criteria & Precision) — Exam Q#2 (Bank ID #409)*

### Quick Exam Takeaway: Confidence-Ranked Verification Passes for Human Review

• **Ranking vs. filtering:** Self-reported model confidence is poorly calibrated as an autonomous drop filter, but it reliably ranks findings to prioritize scarce human review time.
• **Architecture to use:** Add a verification pass where the model reports a confidence level alongside each finding, and use that score to route human attention toward findings most likely to be genuine.
• **Trap to avoid:** Routing purely by severity label measures potential impact if true, not how likely a finding is to be a real positive.
*Objective 4.6 (Confidence-Guided Verification) — Exam Q#5 (Bank ID #369)*

### Quick Exam Takeaway: Per-File + Integration Passes to Avoid Attention Dilution

• **Underlying mechanism:** Evaluating a large multi-file diff in one pass dilutes model attention across all files, causing uneven depth.
• **Why two pass types help:** Splitting into per-file passes gives every file undiluted focus, while a dedicated integration pass specifically catches cross-file concerns.
• **Trap to avoid:** Assuming the split is mainly to produce shorter, more digestible output for human readers rather than improving analysis quality.
*Objective 4.6 (Multi-Pass Review Architecture) — Exam Q#11 (Bank ID #266)*

### Quick Exam Takeaway: Independent Claude Instance for Code Review

• **Self-confirmation bias:** An interactive session that just implemented code retains its generation reasoning context, making it much less likely to question its own design choices or spot bugs.
• **Reliable fix:** Run the code review in a separate, independent Claude instance that carries no generation reasoning history.
• **Trap to avoid:** Wrapping file paths in `<file>` XML tags and re-running in the same session does nothing to clear the generator's carried-over reasoning context.
*Objective 4.6 (Multi-Instance Independent Review) — Exam Q#52 (Bank ID #459)*

---

## Domain 5: Context Management & Reliability (5 missed)

### Quick Exam Takeaway: Intercepting Oversized Tool Payloads at the Application Layer

• **Hard guardrail over prompt rules:** Unbounded MCP tool outputs (such as 50,000 SQL rows) can overflow the context window in a single turn.
• **Best architectural mitigation:** Intercept oversized payloads at the application layer—summarize, paginate, or store them locally—and return only a summary or confirmation string in the `tool_result` block.
• **Trap to avoid:** Adding a system-prompt rule telling the model to always add `LIMIT 100` is only followed probabilistically and leaves no real guard when a huge payload arrives.
*Objective 5.1 (Context Window Protection) — Exam Q#23 (Bank ID #23)*

### Quick Exam Takeaway: Scratchpad Files for Long Codebase Investigations

• **Preventing long-session drift:** Hours into investigating an unfamiliar codebase, conversation context degrades and earlier specifics get lost.
• **Durable mechanism:** Have the agent record key findings into scratchpad files on disk as it discovers them so it can reference that explicit record for subsequent questions.
• **Trap to avoid:** Increasing the session's context window only delays saturation rather than giving the agent a durable, structured record against context degradation.
*Objective 5.4 (Scratchpad Files in Investigations) — Exam Q#20 (Bank ID #287)*

### Quick Exam Takeaway: fork_session for Competing Exploratory Fixes

• **Isolating parallel fix paths:** Once a session has built a detailed codebase map, testing two conflicting fixes in one linear thread pollutes later attempts with verbose trace history from the first.
• **Feature designed for this:** Use `fork_session` to branch two independent explorations from the shared baseline—one per fix—without cross-contamination.
• **Trap to avoid:** Saving a named session and using `--resume <name>` continues a single linear thread rather than creating parallel isolated branches from one baseline.
*Objective 5.4 (Branching Explorations with fork_session) — Exam Q#49 (Bank ID #68)*

### Quick Exam Takeaway: Delegating Discovery to Subagents vs. Frequent /compact

• **Protecting the coordinator's context:** Verbose directory listings and full file dumps during discovery crowd out the main session's multi-phase refactoring plan.
• **Right structure:** Delegate discovery questions to subagents that perform exploration in isolated contexts and return concise summaries to the main agent.
• **Trap to avoid:** Running `/compact` after every tool call constantly churns and destroys working state mid-task instead of keeping verbose discovery out of the main session.
*Objective 5.4 (Subagent Discovery Delegation) — Exam Q#54 (Bank ID #345)*

### Quick Exam Takeaway: Publication Dates in Multi-Source Synthesis

• **Temporal discrepancies without dates:** When subagents extract statistics without publication or collection dates, two numbers from different years look identical in recency.
• **How it gets misread:** A synthesis agent can misinterpret an outdated-versus-current difference as a genuine contradiction between sources.
• **Trap to avoid:** Blindly excluding the older source regardless of what changed discards data that may still be valid and relevant as historical context.
*Objective 5.6 (Provenance & Temporal Context) — Exam Q#39 (Bank ID #297)*
