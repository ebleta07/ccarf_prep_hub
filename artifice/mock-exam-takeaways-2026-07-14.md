# Mock Exam Quick Takeaways — Jul 14, 2026

**Score:** 7 / 10 (70%) • **Missed:** 3 (deduplicated from 3 identical 7/10 records; a separate 10/10 Jul 14 attempt had 0 misses) • **Format:** 10-question practice exam

| Domain | Score | % | Missed |
| --- | --- | --- | --- |
| 1. Agentic Architecture & Orchestration | 2 / 3 | 67% | 1 |
| 2. Tool Design & MCP Integration | 2 / 2 | 100% | 0 |
| 3. Claude Code Configuration & Workflows | 1 / 2 | 50% | 1 |
| 4. Prompt Engineering & Structured Output | 1 / 2 | 50% | 1 |
| 5. Context Management & Reliability | 1 / 1 | 100% | 0 |

---

## Domain 1: Agentic Architecture & Orchestration (1 missed)

### Quick Exam Takeaway: Model Selection for High-Volume, Low-Latency Routing

• **Speed-cost fit for simple classification:** When routing logic is straightforward but volume is massive and requires sub-second latency, using a heavier reasoning model adds unnecessary delay and cost.
• **Best architectural choice:** Use Claude 3.5 Haiku, which is designed as the fastest and most cost-effective model for lightweight, high-volume classification and routing tasks.
• **Trap to avoid:** Picking Claude 3.5 Sonnet trades away sub-second latency and cost efficiency on simple routing that does not need deeper reasoning.
*Objective 1.2 (Coordinator Routing & Model Fit) — Exam Q#6 (Bank ID #39)*

---

## Domain 3: Claude Code Configuration & Workflows (1 missed)

### Quick Exam Takeaway: Batching Interacting Fixes vs. Separating Unrelated Ones

• **Grouping criterion:** Whether two code-review fixes belong in one message depends on whether they interact—coupled changes fixed apart risk interfering with each other.
• **How to communicate fixes:** Send the validation bug and its root-cause-linked type error together in one detailed message, and handle the unrelated formatting inconsistency in a separate message.
• **Trap to avoid:** Splitting all three issues into three completely separate messages risks having one coupled fix break or conflict with the other.
*Objective 3.5 (Iterative Refinement Grouping) — Exam Q#5 (Bank ID #351)*

---

## Domain 4: Prompt Engineering & Structured Output (1 missed)

### Quick Exam Takeaway: Optional/Nullable Schema Fields Prevent Fabrication

• **Why models fabricate values:** Marking every extraction field as `required` pressures the model to invent plausible-sounding placeholders whenever a source document genuinely omits that field.
• **Schema design fix:** Define fields that may legitimately be absent in source documents as optional or nullable rather than required.
• **Trap to avoid:** Adding a post-extraction validation step to flag likely fabrications treats the symptom downstream instead of removing the schema pressure that caused fabrication.
*Objective 4.4 (Schema Design & Absent Fields) — Exam Q#7 (Bank ID #387)*
