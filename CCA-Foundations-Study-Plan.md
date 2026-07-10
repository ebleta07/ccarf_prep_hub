# Claude Certified Architect – Foundations: Study Plan

**Exam snapshot** (per Anthropic's official pages, current as of July 2026 — confirm against the official Exam Guide PDF once the July 13 relaunch posts final materials)

| | |
|---|---|
| Format | 60 scenario-based multiple-choice questions |
| Time | 120 minutes, no pause allowed |
| Passing score | ~720 / 1000 |
| Delivery | Proctored — no Claude, no docs, no external tools |
| Fee | $125 |
| Structure | 6 production scenarios written, 4 randomly selected per sitting; all questions anchor to those scenarios |

**Domain weights**

| Domain | Weight |
|---|---|
| Agentic Architecture & Orchestration | 27% |
| Claude Code Configuration & Workflows | 20% |
| Prompt Engineering & Structured Output | 20% |
| Tool Design & MCP Integration | 18% |
| Context Management & Reliability | 15% |

---

## Where you already stand, by domain

| Domain | Your evidence | Gap to close |
|---|---|---|
| **Agentic Architecture (27%)** | Gent framework (DAG-based multi-agent orchestration, FastAPI execution layer), CSS Adoption Assistant's LangGraph agent, trading bot's Claude/Codex/Gemini role split | Low — mostly vocabulary/framing to match Anthropic's terminology for orchestration patterns |
| **Claude Code Config & Workflows (20%)** | Claude Code skills built for the trading bot (edge-validator-check, gate-audit, ladder-stop-exit), postmortems encoded as skill files | Medium — you've built skills organically; worth reviewing Anthropic's formal CLAUDE.md / skill-authoring conventions so your instincts match their "correct answer" |
| **Prompt Engineering & Structured Output (20%)** | SD-WAN LoRA fine-tuning Q&A dataset design, CSS Adoption Assistant's structured DistilBERT/RAG output | Low-Medium |
| **Tool Design & MCP Integration (18%)** | n8n Report Hub, Gent's tool/execution layer — but this is custom tool-calling, not necessarily the MCP protocol specifically (tools/resources/prompts primitives) | **Highest gap** — dedicate real course time here |
| **Context Management & Reliability (15%)** | ChromaDB RAG pipeline, edge_validator.py monotonicity checks, the AUTHORITY_TIER2 bypass postmortem (a textbook reliability failure) | Low — you've already debugged the exact failure mode this domain tests |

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
|---|---|---|---|---|
| | | | | |
