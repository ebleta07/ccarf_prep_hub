# Claude Certified Architect – Foundations: Study Plan & Tracker

*Single source of truth — supersedes the earlier standalone study plan and course tracker.*

---

## 1. Exam Snapshot — ✅ Confirmed against the official Exam Guide PDF

|               |                                                                                                            |
| ------------- | ---------------------------------------------------------------------------------------------------------- |
| Format        | 60 items — multiple-choice**and multiple-response** (each item states how many responses to select) |
| Time          | 120 minutes, no pause                                                                                      |
| Passing score | Scaled 720 / 1000                                                                                          |
| Delivery      | Proctored — no Claude, no docs, no external tools                                                         |
| Fee           | $125                                                                                                       |
| Structure     | 6 production scenarios written, 4 randomly selected per sitting; all questions anchor to those 4 scenarios |
| Retake policy | 14 / 30 / 90-day waiting periods after 1st/2nd/3rd fail; max 4 attempts per rolling 12 months              |
| Validity      | 12 months, free on-time renewal assessment                                                                 |

**Domain weights**

| Domain                                    | Weight |
| ----------------------------------------- | ------ |
| 1. Agentic Architecture & Orchestration   | 27%    |
| 2. Tool Design & MCP Integration          | 18%    |
| 3. Claude Code Configuration & Workflows  | 20%    |
| 4. Prompt Engineering & Structured Output | 20%    |
| 5. Context Management & Reliability       | 15%    |

---

## 2. Where you stand — personal experience + confirmed course coverage

| Domain                                              | Weight | Personal-project evidence                                                                                                                                             | Course evidence (confirmed from syllabi)                                                                                                                                                                                                                         | Revised gap rating                                                                                                                                                                                                    |
| --------------------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. Agentic Architecture**                   | 27%    | Gent framework (DAG-based multi-agent orchestration, FastAPI execution layer), CSS Adoption Assistant's LangGraph agent, trading bot's Claude/Codex/Gemini role split | "Agents and workflows" module (conceptual patterns only). "Claude Code in Action" has a full "Hooks and the SDK" section incl. "The Claude Code SDK" — strong candidate to cover`Task` tool/`AgentDefinition`/`fork_session`, **not yet confirmed** | 🟡**Medium** (revised up from "Low") — real architectural instinct doesn't guarantee Anthropic's specific Agent SDK vocabulary/API surface is known. Don't treat as vocabulary-polish only.                    |
| **2. Tool Design & MCP**                      | 18%    | n8n Report Hub, Gent's tool/execution layer — custom tool-calling, not MCP primitives specifically                                                                   | "Introduction to MCP" syllabus reviewed lesson-by-lesson: strong on tools/resources/architecture. "MCP servers with Claude Code" lesson likely closes config-scoping gap                                                                                         | 🟢**Low-Medium** (revised down from "highest gap") — down to 2 specific task-statement gaps, not a broad blind spot: (a) structured error responses (`isError`), (b) `.mcp.json` scoping — likely closing |
| **3. Claude Code Config**                     | 20%    | Claude Code skills built for the trading bot (edge-validator-check, gate-audit, ladder-stop-exit), postmortems encoded as skill files                                 | Intro to Agent Skills (✅ Complete). "Claude Code in Action" syllabus strong on setup/context/commands/MCP/CI                                                                                                                                                    | 🟡**Medium** — 2 confirmed gaps with no matching lesson: plan mode vs. direct execution (3.4), iterative refinement patterns (3.5)                                                                             |
| **4. Prompt Engineering & Structured Output** | 20%    | SD-WAN LoRA fine-tuning Q&A dataset design, CSS Adoption Assistant's structured DistilBERT/RAG output                                                                 | Base course's "Structured data" lesson teaches prefill+stop-sequence,**not** `tool_use`/JSON-schema. **New lead:** Bedrock course's "JSON Schema for tools" / "Structured data with tools" lessons may close this — unconfirmed                   | 🟢**Low-Medium, likely closing** — verify the Bedrock lessons next                                                                                                                                             |
| **5. Context Management & Reliability**       | 15%    | ChromaDB RAG pipeline, edge_validator.py monotonicity checks, AUTHORITY_TIER2 bypass postmortem (a textbook reliability failure)                                      | Only "Multi-turn conversations" lesson confirmed so far — no scratchpad files, position-effects, error propagation, or provenance content seen yet                                                                                                              | 🟡**Low-Medium** — your postmortem is genuinely exam-shaped material; course coverage is thin, so lean on your own case study here                                                                             |

**Bottom line:** No domain is a true blind spot anymore. The pattern across all five: your project experience gives you the *judgment*, but each domain has specific Anthropic vocabulary/mechanics (Agent SDK terms, `tool_use` schemas, `isError` flags, `.mcp.json` scoping, plan mode) that needs direct confirmation against course material or docs — not assumed from general competence.

---

## 3. Course syllabus mapping (confirmed from actual lesson lists)

### Building with the Claude API

| Chapter                                        | Domain(s)                                      | Notes                                                                 |
| ---------------------------------------------- | ---------------------------------------------- | --------------------------------------------------------------------- |
| Accessing Claude with the API                  | Prerequisite                                   | Basic mechanics                                                       |
| Prompt evaluation                              | Not in blueprint                               | Useful general skill, not tested                                      |
| Prompt engineering techniques                  | Domain 4 (light)                               | Foundational only                                                     |
| **Tool use with Claude**                 | **Domain 1 (loop mechanics) + Domain 2** | Strong — schemas, message blocks, multi-turn tool loops              |
| RAG and Agentic Search                         | ⚠️ Out of scope                              | Embeddings/vector DB explicitly excluded                              |
| Features of Claude                             | Mostly out of scope                            | See §4                                                               |
| **Model Context Protocol**               | **Domain 2**                             | Strong — servers/clients/tools/resources                             |
| Anthropic apps – Claude Code and computer use | Domain 3 (light) + ⚠️ Computer use excluded  |                                                                       |
| **Agents and workflows**                 | **Domain 1 (conceptual)**                | Routing/chaining/parallelization — good foundation, not SDK-specific |

### Introduction to MCP (full syllabus reviewed)

| Lesson                                  | Task statement                                   | Status                                                   |
| --------------------------------------- | ------------------------------------------------ | -------------------------------------------------------- |
| Introducing MCP / MCP clients           | 2.4                                              | ✅ Covered                                               |
| Project setup / Defining tools with MCP | 2.1                                              | 🟡 Confirm description-quality depth                     |
| Implementing a client                   | 2.4                                              | ✅ Covered                                               |
| Defining/Accessing resources            | 2.4 (content catalogs)                           | ✅ Covered — strong                                     |
| Defining prompts / Prompts in client    | Not in blueprint Appendix                        | ⚪ Low priority                                          |
| *(none)*                              | **2.2 — structured error responses**      | 🔴 Confirmed gap                                         |
| *(none)*                              | **2.4 — `.mcp.json` scoping, env vars** | 🔴 Confirmed gap — likely closes via Claude Code course |

### Claude Code in Action (full syllabus reviewed)

| Lesson                        | Task statement                                                       | Status                                        |
| ----------------------------- | -------------------------------------------------------------------- | --------------------------------------------- |
| Claude Code / Project setup   | 3.1                                                                  | ✅ Likely covered                             |
| Adding / Controlling context  | 3.1, possibly 3.3 & Domain 5 (`/compact`)                          | 🟡 Confirm depth                              |
| Custom commands               | 3.2                                                                  | ✅ Likely covered                             |
| MCP servers with Claude Code  | 2.4                                                                  | 🟢 Likely closes gap — confirm               |
| Github integration            | 3.6 (`-p`, `--output-format json`)                               | 🟡 Confirm specific flags                     |
| Hooks section (5 lessons)     | 1.5 (`PostToolUse`)                                                | 🟢 Strong candidate                           |
| **The Claude Code SDK** | 1.2, 1.3, 1.7 (`Task` tool, `AgentDefinition`, `fork_session`) | 🟡**Highest-priority lesson to verify** |
| *(none)*                    | **3.4 — plan mode vs. direct execution**                      | 🔴 Confirmed gap                              |
| *(none)*                    | **3.5 — iterative refinement**                                | 🔴 Confirmed gap                              |

### Platform-variant courses (Vertex AI / Amazon Bedrock) — cherry-picked, not full re-takes

These largely duplicate "Building with the Claude API" (same core curriculum, cloud-specific setup). Only the lessons *not* present in the base course are worth separate attention:

| New lesson                                                                    | Course           | Likely relevance                                                                                                 | Status                                                  |
| ----------------------------------------------------------------------------- | ---------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| JSON Schema for tools / Structured data with tools / Flexible tool extraction | Bedrock          | **Domain 4 — may close the `tool_use`/JSON-schema gap** (base course only taught prefill+stop-sequence) | 🟢**High-priority to verify — check this first** |
| Batch tool use                                                                | Bedrock          | Domain 4 (Task 4.5, Message Batches API) — or could just mean multi-tool calls in one turn                      | 🟡 Ambiguous from title, confirm which                  |
| Parallelizing Claude Code / Automated debugging                               | Vertex + Bedrock | Domain 1 (task decomposition, 1.6) or Domain 3                                                                   | 🟡 Confirm relevance when taken                         |
| Qualities of agents                                                           | Bedrock          | Domain 1 (replaces "Workflows vs agents")                                                                        | 🟡 Confirm — may be duplicate framing                  |

**AI Fluency Framework Foundations** — ⚠️ **Correction:** this is officially listed on Anthropic's own CCAR-F prep courses page, so don't skip it on my earlier advice. That said, its syllabus (Delegation/Description/Discernment/Diligence — the "4D" framework) doesn't map to any of the five graded blueprint domains, so completing it likely won't move domain-coverage percentages — treat it as a probable prerequisite/eligibility item rather than tested material, unless proven otherwise.

### Introduction to Agent Skills

✅ Complete — covers Task 3.2 (`.claude/skills/`, `SKILL.md` frontmatter, `context: fork`, `allowed-tools`, `argument-hint`)

---

## 4. Explicitly out-of-scope content (don't over-invest time here)

Per Exam Guide Section 17:

- **RAG and Agentic Search** (entire module) — embeddings/vector DB implementation excluded
- **Image support** — vision/image analysis excluded
- **Prompt caching implementation** — beyond knowing it exists, excluded
- **Computer use** — explicitly excluded
- **Citations, Code execution & Files API** — not named in blueprint

---

## 5. Confirmed gaps requiring dedicated attention

1. **Domain 1 (27%, largest domain):** Agent SDK mechanics — `Task` tool, `AgentDefinition`, `PostToolUse` hooks, `fork_session`, `--resume`. Verify via "The Claude Code SDK" lesson first.
2. **Domain 2:** Structured error responses (`isError`, error categories) — not seen in any course yet.
3. **Domain 3:** Plan mode vs. direct execution (3.4); iterative refinement — TDD iteration, interview pattern (3.5).
4. **Domain 4:** `tool_use` + JSON schema as the primary structured-output method (vs. prefill/stop-sequence taught in course).
5. **Domain 5:** Scratchpad files, position-aware context ordering, structured error propagation, claim-source provenance.

---

## 6. Study materials — status check

**✅ Confirmed complete official list (7 courses)**, per Anthropic's own CCAR-F prep courses page — all showing "Registered":

| Material                               | Status                                                                                                       |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Building with the Claude API           | 🔄 In progress — syllabus fully reviewed                                                                    |
| Introduction to Model Context Protocol | Syllabus reviewed, not yet taken                                                                             |
| Claude Code in Action                  | Syllabus reviewed, not yet taken                                                                             |
| Claude with Google Cloud's Vertex AI   | Cherry-picked new lessons identified (see §3)                                                               |
| Claude with Amazon Bedrock             | Cherry-picked new lessons identified (see §3) —**priority: Tool Use section may close Domain 4 gap** |
| AI Fluency: Framework & Foundations    | Registered, not started — official prep material, doesn't map to graded domains (see note above)            |
| Claude 101                             | Registered, not started — likely baseline/orientation, probable skim                                        |
| Introduction to Agent Skills           | ✅ Complete (Domain 3, Task 3.2) —*not on the official 7-course list, but directly relevant*              |
| Official Exam Guide PDF                | ✅ In hand, cross-referenced throughout this doc                                                             |

*Resolved: "MCP: Advanced Topics" and "Sub-agents course," flagged as unconfirmed in an earlier version of this doc, are not on Anthropic's official 7-course prep list — treat as not part of the confirmed path.*

---

## 7. Study plan (updated)

**Week 1 — Close the SDK & MCP config gaps**

- Take "Claude Code in Action" hooks section + "The Claude Code SDK" lesson — this is your single highest-leverage session (Domain 1)
- Take "Introduction to MCP" in full; confirm the `isError` gap
- Take "Claude Code in Action" through "MCP servers with Claude Code"; confirm it closes the `.mcp.json` scoping gap
- Deliverable: rebuild one existing Gent tool integration as a real MCP server

**Week 2 — Structured output, plan mode, iterative refinement**

- Bridge your structured-output instincts (LoRA/DistilBERT work) to `tool_use` + JSON schema specifically
- Research plan mode vs. direct execution and the iterative refinement patterns (3.4/3.5) — no course lesson covers these yet, so this needs docs or hands-on practice
- Write up the AUTHORITY_TIER2 bypass postmortem as a scenario + correct architectural call

**Week 3 — Scenario drilling + mock conditions**

- Daily scenario practice
- One full 60-item, 120-minute timed mock, closed-book
- Target: consistently above 85% before registering
- Register and sit the exam

---

## 8. Practice question log

| Date | Domain | Question type | Got it? | Note |
| ---- | ------ | ------------- | ------- | ---- |
|      |        |               |         |      |

---

*Last updated: merged from standalone study plan + course tracker after confirming Building with the Claude API, Introduction to MCP, and Claude Code in Action syllabi. Next update pending actual lesson content (not just syllabus titles) from the hooks/SDK section*

# Claude Certified Architect – Foundations: Study Plan & Tracker

*Single source of truth — supersedes the earlier standalone study plan and course tracker.*

---

## 1. Exam Snapshot — ✅ Confirmed against the official Exam Guide PDF

|               |                                                                                                            |
| ------------- | ---------------------------------------------------------------------------------------------------------- |
| Format        | 60 items — multiple-choice**and multiple-response** (each item states how many responses to select) |
| Time          | 120 minutes, no pause                                                                                      |
| Passing score | Scaled 720 / 1000                                                                                          |
| Delivery      | Proctored — no Claude, no docs, no external tools                                                         |
| Fee           | $125                                                                                                       |
| Structure     | 6 production scenarios written, 4 randomly selected per sitting; all questions anchor to those 4 scenarios |
| Retake policy | 14 / 30 / 90-day waiting periods after 1st/2nd/3rd fail; max 4 attempts per rolling 12 months              |
| Validity      | 12 months, free on-time renewal assessment                                                                 |

**Domain weights**

| Domain                                    | Weight |
| ----------------------------------------- | ------ |
| 1. Agentic Architecture & Orchestration   | 27%    |
| 2. Tool Design & MCP Integration          | 18%    |
| 3. Claude Code Configuration & Workflows  | 20%    |
| 4. Prompt Engineering & Structured Output | 20%    |
| 5. Context Management & Reliability       | 15%    |

---

## 2. Where you stand — personal experience + confirmed course coverage

| Domain                                              | Weight | Personal-project evidence                                                                                                                                             | Course evidence (confirmed from syllabi)                                                                                                                                                                                                                         | Revised gap rating                                                                                                                                                                                                    |
| --------------------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. Agentic Architecture**                   | 27%    | Gent framework (DAG-based multi-agent orchestration, FastAPI execution layer), CSS Adoption Assistant's LangGraph agent, trading bot's Claude/Codex/Gemini role split | "Agents and workflows" module (conceptual patterns only). "Claude Code in Action" has a full "Hooks and the SDK" section incl. "The Claude Code SDK" — strong candidate to cover`Task` tool/`AgentDefinition`/`fork_session`, **not yet confirmed** | 🟡**Medium** (revised up from "Low") — real architectural instinct doesn't guarantee Anthropic's specific Agent SDK vocabulary/API surface is known. Don't treat as vocabulary-polish only.                    |
| **2. Tool Design & MCP**                      | 18%    | n8n Report Hub, Gent's tool/execution layer — custom tool-calling, not MCP primitives specifically                                                                   | "Introduction to MCP" syllabus reviewed lesson-by-lesson: strong on tools/resources/architecture. "MCP servers with Claude Code" lesson likely closes config-scoping gap                                                                                         | 🟢**Low-Medium** (revised down from "highest gap") — down to 2 specific task-statement gaps, not a broad blind spot: (a) structured error responses (`isError`), (b) `.mcp.json` scoping — likely closing |
| **3. Claude Code Config**                     | 20%    | Claude Code skills built for the trading bot (edge-validator-check, gate-audit, ladder-stop-exit), postmortems encoded as skill files                                 | Intro to Agent Skills (✅ Complete). "Claude Code in Action" syllabus strong on setup/context/commands/MCP/CI                                                                                                                                                    | 🟡**Medium** — 2 confirmed gaps with no matching lesson: plan mode vs. direct execution (3.4), iterative refinement patterns (3.5)                                                                             |
| **4. Prompt Engineering & Structured Output** | 20%    | SD-WAN LoRA fine-tuning Q&A dataset design, CSS Adoption Assistant's structured DistilBERT/RAG output                                                                 | "Structured data" lesson teaches prefill+stop-sequence,**not** the `tool_use`/JSON-schema method the exam tests. "Prompt engineering techniques" module is foundational, not scenario-specific                                                           | 🟡**Low-Medium** — technique mismatch to bridge: your instinct for structured output is real, but map it to `tool_use` schemas specifically                                                                  |
| **5. Context Management & Reliability**       | 15%    | ChromaDB RAG pipeline, edge_validator.py monotonicity checks, AUTHORITY_TIER2 bypass postmortem (a textbook reliability failure)                                      | Only "Multi-turn conversations" lesson confirmed so far — no scratchpad files, position-effects, error propagation, or provenance content seen yet                                                                                                              | 🟡**Low-Medium** — your postmortem is genuinely exam-shaped material; course coverage is thin, so lean on your own case study here                                                                             |

**Bottom line:** No domain is a true blind spot anymore. The pattern across all five: your project experience gives you the *judgment*, but each domain has specific Anthropic vocabulary/mechanics (Agent SDK terms, `tool_use` schemas, `isError` flags, `.mcp.json` scoping, plan mode) that needs direct confirmation against course material or docs — not assumed from general competence.

---

## 3. Course syllabus mapping (confirmed from actual lesson lists)

### Building with the Claude API

| Chapter                                        | Domain(s)                                      | Notes                                                                 |
| ---------------------------------------------- | ---------------------------------------------- | --------------------------------------------------------------------- |
| Accessing Claude with the API                  | Prerequisite                                   | Basic mechanics                                                       |
| Prompt evaluation                              | Not in blueprint                               | Useful general skill, not tested                                      |
| Prompt engineering techniques                  | Domain 4 (light)                               | Foundational only                                                     |
| **Tool use with Claude**                 | **Domain 1 (loop mechanics) + Domain 2** | Strong — schemas, message blocks, multi-turn tool loops              |
| RAG and Agentic Search                         | ⚠️ Out of scope                              | Embeddings/vector DB explicitly excluded                              |
| Features of Claude                             | Mostly out of scope                            | See §4                                                               |
| **Model Context Protocol**               | **Domain 2**                             | Strong — servers/clients/tools/resources                             |
| Anthropic apps – Claude Code and computer use | Domain 3 (light) + ⚠️ Computer use excluded  |                                                                       |
| **Agents and workflows**                 | **Domain 1 (conceptual)**                | Routing/chaining/parallelization — good foundation, not SDK-specific |

### Introduction to MCP (full syllabus reviewed)

| Lesson                                  | Task statement                                   | Status                                                   |
| --------------------------------------- | ------------------------------------------------ | -------------------------------------------------------- |
| Introducing MCP / MCP clients           | 2.4                                              | ✅ Covered                                               |
| Project setup / Defining tools with MCP | 2.1                                              | 🟡 Confirm description-quality depth                     |
| Implementing a client                   | 2.4                                              | ✅ Covered                                               |
| Defining/Accessing resources            | 2.4 (content catalogs)                           | ✅ Covered — strong                                     |
| Defining prompts / Prompts in client    | Not in blueprint Appendix                        | ⚪ Low priority                                          |
| *(none)*                              | **2.2 — structured error responses**      | 🔴 Confirmed gap                                         |
| *(none)*                              | **2.4 — `.mcp.json` scoping, env vars** | 🔴 Confirmed gap — likely closes via Claude Code course |

### Claude Code in Action (full syllabus reviewed)

| Lesson                        | Task statement                                                       | Status                                        |
| ----------------------------- | -------------------------------------------------------------------- | --------------------------------------------- |
| Claude Code / Project setup   | 3.1                                                                  | ✅ Likely covered                             |
| Adding / Controlling context  | 3.1, possibly 3.3 & Domain 5 (`/compact`)                          | 🟡 Confirm depth                              |
| Custom commands               | 3.2                                                                  | ✅ Likely covered                             |
| MCP servers with Claude Code  | 2.4                                                                  | 🟢 Likely closes gap — confirm               |
| Github integration            | 3.6 (`-p`, `--output-format json`)                               | 🟡 Confirm specific flags                     |
| Hooks section (5 lessons)     | 1.5 (`PostToolUse`)                                                | 🟢 Strong candidate                           |
| **The Claude Code SDK** | 1.2, 1.3, 1.7 (`Task` tool, `AgentDefinition`, `fork_session`) | 🟡**Highest-priority lesson to verify** |
| *(none)*                    | **3.4 — plan mode vs. direct execution**                      | 🔴 Confirmed gap                              |
| *(none)*                    | **3.5 — iterative refinement**                                | 🔴 Confirmed gap                              |

### Introduction to Agent Skills

✅ Complete — covers Task 3.2 (`.claude/skills/`, `SKILL.md` frontmatter, `context: fork`, `allowed-tools`, `argument-hint`)

---

## 4. Explicitly out-of-scope content (don't over-invest time here)

Per Exam Guide Section 17:

- **RAG and Agentic Search** (entire module) — embeddings/vector DB implementation excluded
- **Image support** — vision/image analysis excluded
- **Prompt caching implementation** — beyond knowing it exists, excluded
- **Computer use** — explicitly excluded
- **Citations, Code execution & Files API** — not named in blueprint

---

## 5. Confirmed gaps requiring dedicated attention

1. **Domain 1 (27%, largest domain):** Agent SDK mechanics — `Task` tool, `AgentDefinition`, `PostToolUse` hooks, `fork_session`, `--resume`. Verify via "The Claude Code SDK" lesson first.
2. **Domain 2:** Structured error responses (`isError`, error categories) — not seen in any course yet.
3. **Domain 3:** Plan mode vs. direct execution (3.4); iterative refinement — TDD iteration, interview pattern (3.5).
4. **Domain 4:** `tool_use` + JSON schema as the primary structured-output method (vs. prefill/stop-sequence taught in course).
5. **Domain 5:** Scratchpad files, position-aware context ordering, structured error propagation, claim-source provenance.

---

## 6. Study materials — status check

| Material                     | Status                                                                                                                                       |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Building with the Claude API | 🔄 In progress — syllabus fully reviewed                                                                                                    |
| Introduction to MCP          | Syllabus reviewed, not yet taken                                                                                                             |
| Claude Code in Action        | Syllabus reviewed, not yet taken                                                                                                             |
| Introduction to Agent Skills | ✅ Complete                                                                                                                                  |
| "MCP: Advanced Topics"       | ⚠️**Unconfirmed** — not in the official 4-course certifications listing you screenshotted. Verify it exists before allocating time. |
| "Sub-agents course"          | ⚠️**Unconfirmed** — same caveat                                                                                                     |
| Official Exam Guide PDF      | ✅ In hand, cross-referenced throughout this doc                                                                                             |
| CPN Learning Path            | Not yet checked                                                                                                                              |

---

## 7. Study plan (updated)

**Week 1 — Close the SDK & MCP config gaps**

- Take "Claude Code in Action" hooks section + "The Claude Code SDK" lesson — this is your single highest-leverage session (Domain 1)
- Take "Introduction to MCP" in full; confirm the `isError` gap
- Take "Claude Code in Action" through "MCP servers with Claude Code"; confirm it closes the `.mcp.json` scoping gap
- Deliverable: rebuild one existing Gent tool integration as a real MCP server

**Week 2 — Structured output, plan mode, iterative refinement**

- Bridge your structured-output instincts (LoRA/DistilBERT work) to `tool_use` + JSON schema specifically
- Research plan mode vs. direct execution and the iterative refinement patterns (3.4/3.5) — no course lesson covers these yet, so this needs docs or hands-on practice
- Write up the AUTHORITY_TIER2 bypass postmortem as a scenario + correct architectural call

**Week 3 — Scenario drilling + mock conditions**

- Daily scenario practice
- One full 60-item, 120-minute timed mock, closed-book
- Target: consistently above 85% before registering
- Register and sit the exam

---

## 8. Practice question log

| Date | Domain | Question type | Got it? | Note |
| ---- | ------ | ------------- | ------- | ---- |
|      |        |               |         |      |

---

*Last updated: merged from standalone study plan + course tracker after confirming Building with the Claude API, Introduction to MCP, and Claude Code in Action syllabi. Next update pending actual lesson content (not just syllabus titles) from the hooks/SDK section*

# Claude Certified Architect – Foundations: Study Plan

**Exam snapshot** (per Anthropic's official pages, current as of July 2026 — confirm against the official Exam Guide PDF once the July 13 relaunch posts final materials)

|               |                                                                                                          |
| ------------- | -------------------------------------------------------------------------------------------------------- |
| Format        | 60 scenario-based multiple-choice questions                                                              |
| Time          | 120 minutes, no pause allowed                                                                            |
| Passing score | ~720 / 1000                                                                                              |
| Delivery      | Proctored — no Claude, no docs, no external tools                                                       |
| Fee           | $125                                                                                                     |
| Structure     | 6 production scenarios written, 4 randomly selected per sitting; all questions anchor to those scenarios |

**Domain weights**

| Domain                                 | Weight |
| -------------------------------------- | ------ |
| Agentic Architecture & Orchestration   | 27%    |
| Claude Code Configuration & Workflows  | 20%    |
| Prompt Engineering & Structured Output | 20%    |
| Tool Design & MCP Integration          | 18%    |
| Context Management & Reliability       | 15%    |

---

## Where you already stand, by domain

| Domain                                                 | Your evidence                                                                                                                                                         | Gap to close                                                                                                                                                         |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Agentic Architecture (27%)**                   | Gent framework (DAG-based multi-agent orchestration, FastAPI execution layer), CSS Adoption Assistant's LangGraph agent, trading bot's Claude/Codex/Gemini role split | Low — mostly vocabulary/framing to match Anthropic's terminology for orchestration patterns                                                                         |
| **Claude Code Config & Workflows (20%)**         | Claude Code skills built for the trading bot (edge-validator-check, gate-audit, ladder-stop-exit), postmortems encoded as skill files                                 | Medium — you've built skills organically; worth reviewing Anthropic's formal CLAUDE.md / skill-authoring conventions so your instincts match their "correct answer" |
| **Prompt Engineering & Structured Output (20%)** | SD-WAN LoRA fine-tuning Q&A dataset design, CSS Adoption Assistant's structured DistilBERT/RAG output                                                                 | Low-Medium                                                                                                                                                           |
| **Tool Design & MCP Integration (18%)**          | n8n Report Hub, Gent's tool/execution layer — but this is custom tool-calling, not necessarily the MCP protocol specifically (tools/resources/prompts primitives)    | **Highest gap** — dedicate real course time here                                                                                                              |
| **Context Management & Reliability (15%)**       | ChromaDB RAG pipeline, edge_validator.py monotonicity checks, the AUTHORITY_TIER2 bypass postmortem (a textbook reliability failure)                                  | Low — you've already debugged the exact failure mode this domain tests                                                                                              |

**Bottom line:** MCP specifically is your one real blind spot. Everything else is closer to "translate what you've built into exam vocabulary" than "learn from scratch."

---

## Official free materials (Anthropic Academy, via Skilljar)

Start here — all free, hosted at `anthropic-partners.skilljar.com`:

1. **Claude 101** — skip or skim; baseline only
2. **Building with the Claude API** (~8 hrs) — flagship course, covers agentic architectures + RAG pipelines
3. **Introduction to Model Context Protocol** — do this in full, don't skim
4. **Model Context Protocol: Advanced Topics** (building MCP servers/clients) — this is your priority course
5. **Claude Code in Action**
6. **Introduction to Agent Skills**
7. Sub-agents course (context management, delegation)
8. **CPN Learning Path** — Anthropic's suggested course order for the certification track specifically

Also pull down before you study, not just before the exam:

- **Exam Guide (PDF)** — linked from the Architect – Foundations certification page
- **Certification Exam Policy (PDF)** — same page

---

## 3-Week Plan

**Week 1 — Fill the MCP gap + formalize what you know**

- Complete: Intro to MCP + MCP Advanced Topics (build a small MCP server from scratch, even a toy one — hands-on beats reading)
- Complete: Claude Code in Action + Agent Skills course
- Skim: Building with the Claude API, focusing on agentic architecture sections
- Deliverable: rewrite one of your existing Gent tool integrations as a proper MCP server, just to feel the difference between "custom tool calling" and "MCP primitives"

**Week 2 — Prompt engineering, structured output, context management**

- Review your CSS Adoption Assistant's structured-output design against Anthropic's documented best practices (JSON schema constraints, fallback loop design — flagged by candidates as a recurring exam theme)
- Review context window management theory against your ChromaDB RAG work and the LangGraph agent's context handling
- Write up your AUTHORITY_TIER2 bypass postmortem as a "scenario + correct architectural call" — this is literally the exam's format, and you already lived it

**Week 3 — Scenario drilling + mock conditions**

- Daily scenario practice with me (see below)
- One full 60-question, 120-minute timed mock, closed-book, no assistance — simulate real conditions exactly
- Target: consistently above 85% before you register for the real thing
- Register and sit the exam

---

## Practice question log

Track weak spots here as we go — update after each study-buddy session.

| Date | Domain | Question type | Got it? | Note |
| ---- | ------ | ------------- | ------- | ---- |
|      |        |               |         |      |
