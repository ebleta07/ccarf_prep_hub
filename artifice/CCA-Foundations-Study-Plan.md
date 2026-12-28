# Claude Certified Architect – Foundations: Study Plan & Tracker

*Unofficial study notes. Not affiliated with or endorsed by Anthropic. Check the official Exam Guide for current details.*

---

## 1. Exam Snapshot (from the official Exam Guide PDF)

|               |                                                                                                            |
| ------------- | ---------------------------------------------------------------------------------------------------------- |
| Format        | 60 items, multiple-choice **and multiple-response** (each item states how many responses to select)        |
| Time          | 120 minutes, no pause                                                                                      |
| Passing score | Scaled 720 / 1000                                                                                          |
| Delivery      | Proctored, no Claude, no docs, no external tools                                                           |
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

## 2. What each domain really tests

| Domain | Mechanics to know cold |
| ------ | ---------------------- |
| **1. Agentic Architecture** | Agentic loop and `stop_reason`, `Task` tool and `AgentDefinition`, subagents start with isolated context, parallel `Task` calls in one response, `fork_session`, `--resume`, hooks for hard rules |
| **2. Tool Design & MCP** | Tool descriptions with formats and boundaries, structured errors (`isError`, error category, retryable), `.mcp.json` vs user scope, resources vs tools, built-in tools (Grep, Glob, Read, Edit) |
| **3. Claude Code Config** | CLAUDE.md hierarchy, `.claude/rules/` with `paths` globs, skills frontmatter (`context: fork`, `allowed-tools`, `argument-hint`), plan mode vs direct execution, iterative refinement, `-p` in CI |
| **4. Prompt Engineering & Structured Output** | `tool_use` with JSON schema and `tool_choice`, nullable fields and "unclear" enums, retry with error feedback, Message Batches API and `custom_id`, independent review instance |
| **5. Context Management & Reliability** | Trimming tool results, scratchpad files, case facts outside summaries, lost-in-the-middle, escalation criteria, provenance and dates, stratified accuracy checks |

**Pattern across all five:** general experience gives you judgment, but each domain has specific Anthropic mechanics. Confirm them against course material or docs instead of assuming.

---

## 3. Course syllabus mapping (from the lesson lists)

### Building with the Claude API

| Chapter                                        | Domain(s)                                      | Notes                                                                 |
| ---------------------------------------------- | ---------------------------------------------- | --------------------------------------------------------------------- |
| Accessing Claude with the API                  | Prerequisite                                   | Basic mechanics                                                       |
| Prompt evaluation                              | Not in blueprint                               | Useful general skill, not tested                                      |
| Prompt engineering techniques                  | Domain 4 (light)                               | Foundational only                                                     |
| **Tool use with Claude**                       | **Domain 1 (loop mechanics) + Domain 2**       | Strong: schemas, message blocks, multi-turn tool loops                |
| RAG and Agentic Search                         | Out of scope                                   | Embeddings/vector DB explicitly excluded                              |
| Features of Claude                             | Mostly out of scope                            | See section 4                                                         |
| **Model Context Protocol**                     | **Domain 2**                                   | Strong: servers, clients, tools, resources                            |
| Anthropic apps: Claude Code and computer use   | Domain 3 (light); computer use excluded        |                                                                       |
| **Agents and workflows**                       | **Domain 1 (conceptual)**                      | Routing, chaining, parallelization; good foundation, not SDK-specific |

### Introduction to MCP

| Lesson                                  | Task statement                         | Status                                           |
| --------------------------------------- | -------------------------------------- | ------------------------------------------------ |
| Introducing MCP / MCP clients           | 2.4                                    | Covered                                          |
| Project setup / Defining tools with MCP | 2.1                                    | Check description-quality depth                  |
| Implementing a client                   | 2.4                                    | Covered                                          |
| Defining/Accessing resources            | 2.4 (content catalogs)                 | Covered, strong                                  |
| Defining prompts / Prompts in client    | Not in blueprint appendix              | Low priority                                     |
| *(none)*                                | **2.2: structured error responses**    | Gap: study from docs                             |
| *(none)*                                | **2.4: `.mcp.json` scoping, env vars** | Gap: covered by "MCP servers with Claude Code"   |

### Claude Code in Action

| Lesson                        | Task statement                                                   | Status                       |
| ----------------------------- | ---------------------------------------------------------------- | ---------------------------- |
| Claude Code / Project setup   | 3.1                                                              | Covered                      |
| Adding / Controlling context  | 3.1, possibly 3.3 and Domain 5 (`/compact`)                      | Check depth                  |
| Custom commands               | 3.2                                                              | Covered                      |
| MCP servers with Claude Code  | 2.4                                                              | Covered                      |
| Github integration            | 3.6 (`-p`, `--output-format json`)                               | Check specific flags         |
| Hooks section (5 lessons)     | 1.5 (`PreToolUse`, `PostToolUse`)                                | Strong                       |
| **The Claude Code SDK**       | 1.2, 1.3, 1.7 (`Task` tool, `AgentDefinition`, `fork_session`)   | Highest-priority lesson      |
| *(none)*                      | **3.4: plan mode vs direct execution**                           | Gap: study from docs         |
| *(none)*                      | **3.5: iterative refinement**                                    | Gap: study from docs         |

### Platform courses (Vertex AI / Amazon Bedrock): cherry-pick only

These mostly repeat "Building with the Claude API". Lessons worth a look:

| New lesson                                                                    | Course           | Likely relevance                                         |
| ----------------------------------------------------------------------------- | ---------------- | -------------------------------------------------------- |
| JSON Schema for tools / Structured data with tools / Flexible tool extraction | Bedrock          | Domain 4: `tool_use` with JSON schema                    |
| Batch tool use                                                                | Bedrock          | Domain 4 (Message Batches) or multiple tool calls per turn |
| Parallelizing Claude Code / Automated debugging                               | Vertex + Bedrock | Domain 1 (task decomposition) or Domain 3                |
| Qualities of agents                                                           | Bedrock          | Domain 1                                                 |

**AI Fluency: Framework & Foundations** is on Anthropic's official prep list, but its 4D framework doesn't map to a graded domain.

### Introduction to Agent Skills

Covers Task 3.2 (`.claude/skills/`, `SKILL.md` frontmatter, `context: fork`, `allowed-tools`, `argument-hint`).

---

## 4. Out of scope (don't over-invest)

Per Exam Guide section 17:

- **RAG and Agentic Search:** embeddings/vector DB implementation excluded
- **Image support:** vision/image analysis excluded
- **Prompt caching implementation:** beyond knowing it exists, excluded
- **Computer use:** excluded
- **Citations, Code execution and Files API:** not named in the blueprint

---

## 5. Gaps that need docs, not just courses

1. **Domain 1 (27%):** Agent SDK mechanics: `Task` tool, `AgentDefinition`, hooks, `fork_session`, `--resume`.
2. **Domain 2:** Structured error responses (`isError`, error categories, retryable).
3. **Domain 3:** Plan mode vs direct execution (3.4); iterative refinement: TDD iteration, interview pattern (3.5).
4. **Domain 4:** `tool_use` with JSON schema as the main structured-output method (not prefill or stop sequences).
5. **Domain 5:** Scratchpad files, position-aware context ordering, structured error propagation, claim-source provenance.

---

## 6. Official prep courses (7)

| Material                               | Notes                                          |
| -------------------------------------- | ---------------------------------------------- |
| Building with the Claude API           | Flagship course                                |
| Introduction to Model Context Protocol | Take in full                                   |
| Claude Code in Action                  | Hooks and SDK sections are the most valuable   |
| Claude with Google Cloud's Vertex AI   | Cherry-pick (section 3)                        |
| Claude with Amazon Bedrock             | Cherry-pick, especially the tool use lessons   |
| AI Fluency: Framework & Foundations    | On the official list, not a graded domain      |
| Claude 101                             | Baseline, skim                                 |
| Introduction to Agent Skills           | Not on the official list, but directly relevant |
| Official Exam Guide PDF                | Read before you start                          |

---

## 7. Three-week plan

**Week 1: SDK and MCP config**

- "Claude Code in Action" hooks section + "The Claude Code SDK" lesson (highest leverage, Domain 1)
- "Introduction to MCP" in full; study structured errors from the docs
- "MCP servers with Claude Code" for `.mcp.json` scoping
- Hands-on: build one small MCP server

**Week 2: Structured output, plan mode, iterative refinement**

- `tool_use` with JSON schema and `tool_choice`
- Plan mode vs direct execution and iterative refinement patterns (docs plus hands-on)
- Write up one real failure you've debugged as a scenario with the correct architectural call

**Week 3: Scenario drilling under exam conditions**

- Daily scenario practice
- Full 60-item, 120-minute timed mock, closed book
- Target: steady 75 to 80% on questions you've never seen before booking

---

## 8. Practice question log

| Date | Domain | Question type | Got it? | Note |
| ---- | ------ | ------------- | ------- | ---- |
|      |        |               |         |      |
