# Cross-Exam Recurring Mistakes & 8 Habits

**Scope:** 180 answered questions across 3 full 60-question exams ([Aug 22](./mock-exam-takeaways-2026-08-22.md): `37/60` = 62%, [Nov 3](./mock-exam-takeaways-2026-11-03.md): `39/60` = 65%, [Nov 23](./mock-exam-takeaways-2026-11-23.md): `32/60` = 53%) plus [Jul 14](./mock-exam-takeaways-2026-07-14.md) (`7/10` = 70%).

---

## 1. The "Select TWO" Partial-Hit Pattern

- **Single-answer accuracy:** `89 / 144` (**61.8%**)
- **Multi-response accuracy:** `19 / 36` (**52.8%**)
- **17 of 17 missed multi-response items (100%) were 1-of-2 partial hits** (`0` zero-of-two misses).

You consistently identify the primary rule, then lose the entire point under all-or-nothing grading on the second choice to a recurring distractor (prompt-only fixes, keyword pre-routers, or fixed fan-outs/caps).

---

## 2. Exact Same Questions Missed Twice (3 Repeats + 1 Regression)

| Bank ID | Objective | Exams | What happened |
| --- | --- | --- | --- |
| **#391** | 2.1 | Aug 22 & Nov 23 | Picked the **exact same distractor twice**: adding a keyword-matching pre-routing layer instead of renaming the web tool and auditing prompt wording. |
| **#459** | 4.6 | Nov 3 & Nov 23 | Picked the **exact same distractor twice**: wrapping file paths in `<file>` XML tags in the same session instead of running code review in an independent Claude instance. |
| **#23** | 5.1 | Nov 3 & Nov 23 | Missed twice with two different non-code mitigations (compact CSV on Nov 3, prompt `LIMIT 100` on Nov 23) instead of intercepting the oversized payload in application code. |

*(Regression: **#396** on Obj 2.4 — MCP catalogs as resources + richer tool descriptions — was answered right on Aug 22 and missed on Nov 23.)*

---

## 3. The 8 Recurring Mistake Habits

### 1. Reaching for a prompt/format tweak instead of deterministic code/hooks
• **The habit:** On compliance rules, financial gates, heterogeneous timestamp normalization, or huge tool payloads, reaching for few-shot examples, system-prompt rules, compact CSV, or post-hoc model summarization.
• **Exam rule:** Whenever a single slip breaks compliance, financial correctness, ordering, or context budget, enforce it deterministically in code or hooks (`PostToolUse` normalization, outgoing pre-execution hooks, programmatic prerequisites, application-layer payload interception/trimming)—never a probabilistic prompt rule.
• **Where it bit you (7 misses):** Aug 22 `#382`, `#329`, `#328`; Nov 3 `#23`, `#270`; Nov 23 `#436`, `#23`.

### 2. Confusing `tool_choice` & tool-selection mechanics (`Obj 2.1`: 17%, `Obj 2.3`: 29%)
• **The habit:** Treating `tool_choice: "any"` as a fix for 18-tool overload or as the cause of cross-MCP-server calls, under-using `"any"` when dynamic schema selection is needed, thinking forced tools persist across turns, or reaching for keyword pre-routers and tool renames instead of clear descriptions + scoped budgets.
• **Exam rule:** Tools from all connected MCP servers are simultaneously available; scope each agent to ~4–5 role-specific tools with clear boundaries, formats, and edge cases; `"any"` forces *some* tool call while letting the model choose which schema/tool; forcing a named tool applies only to that single request; never build a brittle keyword pre-router.
• **Where it bit you (10 misses):** Aug 22 `#244`, `#394`, `#390`, `#391`; Nov 3 `#313`, `#137`, `#138`, `#43`; Nov 23 `#170`, `#391`.

### 3. Multi-instance & multi-pass code review (`Obj 4.6`: 0/4 = 0%)
• **The habit:** Treating review bias as a prompt-formatting issue (XML tags), splitting passes as human-readability formatting, and ranking review findings by severity instead of confidence.
• **Exam rule:** Always review generated code in a **separate, independent Claude instance** to eliminate generation self-confirmation bias; split large reviews into per-file + integration passes to prevent **attention dilution**; use a confidence-reporting verification pass to **prioritize scarce human attention** (not severity, and not to autonomously drop findings).
• **Where it bit you (4 misses):** Nov 3 `#459`; Nov 23 `#459`, `#266`, `#369`.

### 4. Subagent memory isolation & `fork_session` inversion (`Obj 1.3` & `5.4`: 9/18 = 50%)
• **The habit:** Assuming subagents inherit or fetch coordinator context automatically, and inverting when to use parallel `Task` calls versus `fork_session`.
• **Exam rule:** Subagents start with isolated context and only know their system prompt + spawn prompt—pass structured findings explicitly or via scratchpad files. Emit **multiple `Task` calls in one coordinator turn** to parallelize independent subtasks; use **`fork_session`** to branch divergent exploratory paths (e.g., competing fixes/hypotheses) from a shared baseline; delegate verbose discovery to subagents instead of running `/compact` every turn.
• **Where it bit you (9 misses):** Aug 22 `#290`, `#380`, `#307`; Nov 3 (0 misses here); Nov 23 `#82`, `#109`, `#68`, `#132`, `#388`, `#345`.

### 5. Claude Code config scoping & skill frontmatter (9 misses)
• **The habit:** Missing `argument-hint` for required skill parameters and mixing up where project vs. user vs. path-scoped configs live.
• **Exam rule:** Use `argument-hint` in `SKILL.md` frontmatter to prompt for missing arguments; place project `CLAUDE.md` at repo root **or** `.claude/CLAUDE.md`; use subdirectory `CLAUDE.md` for folder-subtree rules and `.claude/rules/` with `paths` globs (inside `.claude/rules/`, matching where files actually live) for cross-directory file types; put shared monthly workflows in `.claude/skills/` and private/experimental MCP servers in `~/.claude.json` (not `.mcp.json`).
• **Where it bit you (9 misses):** Aug 22 `#184`, `#197`, `#115`; Nov 3 `#457`, `#450`, `#373`; Nov 23 `#188`, `#194`, `#374`, `#166`.

### 6. Built-in tools inverted: `Edit` vs. `Read`+`Write` vs. `Glob` vs. `Bash` (`Obj 2.5`: 2/5 = 40%)
• **The habit:** Picking `Bash` regex or hardcoded `Bash` paths instead of built-in file tools, and swapping `Edit` with `Read`+`Write`.
• **Exam rule:** Use `Edit` for targeted single-line changes via unique text matching; fall back to `Read` + `Write` only when repeated boilerplate prevents a unique `Edit` anchor; use `Glob` for filename pattern matching (e.g., `**/*.config.json`) and `Grep` for content searches.
• **Where it bit you (3 misses):** Nov 3 `#177`; Nov 23 `#173`, `#176`.

### 7. Message Batches API fit & `custom_id` (`Obj 4.5`: 3/7 = 43%)
• **The habit:** Routing latency-sensitive/blocking work to Message Batches for "priority" or rejecting batches over a perceived lack of response correlation.
• **Exam rule:** Message Batches trade up to a 24-hour processing window (with no latency SLA) for ~50% cost savings—use them strictly for non-blocking bulk/scheduled jobs (weekly audits, overnight reports), never interactive forms or blocking CI checks; correlate every batch result back via `custom_id`.
• **Where it bit you (4 misses):** Aug 22 `#261`, `#318`; Nov 3 `#45`, `#463`.

### 8. Structured error contracts & futile retries on absent data
• **The habit:** Allowing generic/conflated tool responses or retry thresholds/backoff tweaks instead of clear error semantics, and keeping retry loops running when fields do not exist in the source.
• **Exam rule:** MCP errors must include `errorCategory` and `isRetryable` and clearly separate access failures (retryable) from valid empty results (0 matches); validation retries fix format/structure errors only—detect genuinely absent source info and route it to `null` or human review instead of looping.
• **Where it bit you (5 misses):** Aug 22 `#300`, `#317`, `#251`; Nov 3 `#146`; Nov 23 `#151`.

---

## 4. Highest-Leverage Study Targets (7 Objectives ≤ 50%)

| Priority | Objective | Cumulative Score | Focus |
| --- | --- | --- | --- |
| 1 | **4.6** Multi-instance & multi-pass review | `0 / 4` (**0%**) | Independent instance, attention dilution, confidence ranking |
| 2 | **2.1** Tool descriptions & boundaries | `1 / 6` (**17%**) | Input formats/edge cases, specific names, prompt keyword audit (no keyword routers) |
| 3 | **2.3** Tool distribution & `tool_choice` | `2 / 7` (**29%**) | 4–5 tools/agent, `"auto"` vs `"any"` vs forced (single-turn), multi-MCP availability |
| 4 | **5.1** Context & payload management | `2 / 6` (**33%**) | Trim fields & intercept huge payloads in app code *before* context |
| 5 | **2.5** Built-in tools | `2 / 5` (**40%**) | `Edit` (targeted) → `Read`+`Write` (repeated boilerplate fallback); `Glob` (names) vs `Grep` (content) |
| 6 | **4.5** Message Batches API | `3 / 7` (**43%**) | Async/non-blocking only (24h, 50% off) + `custom_id` correlation |
| 7 | **1.3 / 5.4** Subagents & session forking | `9 / 18` (**50%**) | Isolated context (explicit prompt/scratchpad), parallel `Task` calls vs `fork_session` |

**Already-strong objectives:** Obj 1.4 (`87.5%`), Obj 4.3 (`77.8%`), Obj 4.1 & 5.6 (`75.0%`), Obj 1.1, 1.7 & 4.4 (`71.4%`). Closing just the 7 objectives above puts 60-question scores comfortably above the **72%** passing bar.
