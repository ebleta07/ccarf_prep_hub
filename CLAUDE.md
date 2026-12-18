# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A static study portal for the **Claude Certified Architect – Foundations (CCAR-F)** exam. No build step, no framework, no package.json — `index.html` loads `questions.js` then `app.js` as plain `<script>` tags, and all user state lives in `localStorage`.

Run it locally by opening `index.html` directly, or:

```bash
python3 -m http.server 8000    # then visit localhost:8000
```

Vercel deploys automatically from `main`. Any push goes live at arch-cert-practice.vercel.app within ~15s, so treat `main` as production.

## The exam blueprint is the source of truth

The authoritative spec is the official exam guide PDF (kept in the gitignored `artifice/`). It defines five weighted domains, six scenarios, and ~30 task statements, and it states that exam items are written against those objectives. When adding or judging a question, check it against a task statement — not against the training courses, and not against intuition.

| Domain                                 | Weight | Items on a 60-q exam |
| -------------------------------------- | ------ | -------------------- |
| Agentic Architecture & Orchestration   | 27%    | 16                   |
| Claude Code Configuration & Workflows  | 20%    | 12                   |
| Prompt Engineering & Structured Output | 20%    | 12                   |
| Tool Design & MCP Integration          | 18%    | 11                   |
| Context Management & Reliability       | 15%    | 9                    |

## Question data model

`questions.json` is the database; `questions.js` is the same array wrapped in `const EXAM_QUESTIONS = [...];`. **The browser only ever reads `questions.js`.**

```jsonc
{
  "id": 449,
  "category": "Tool Design & MCP Integration",  // fine-grained topic label, used for the browse filter
  "domain":   "Tool Design & MCP Integration",  // one of the 5 blueprint domains, or "Out of Scope"
  "scenario": 1,          // optional: which of the 6 blueprint scenarios (1-6); drives the Scenario Exam
  "task": "2.2",          // optional: which of the 30 task statements the item tests
  "question": "...",
  "options": ["...", "...", "...", "..."],
  "optionNotes": ["...", "...", "...", "..."],  // optional; parallel to options, shown in review
  "correct": [0, 1],      // int for single-answer; array for multiple-response
  "answer": "...",        // explanation; says why each wrong option fails
  "doc": {                // the official doc section that teaches why the answer is right
    "label": "Common workflows: Delegate research to subagents",
    "url": "https://code.claude.com/docs/en/common-workflows#delegate-research-to-subagents",
    "note": "..."         // optional; where the current docs differ from the exam guide
  }                       // or null when no official page teaches it (exam-guide practice)
}
```

`doc` is the "Learn" link under each explanation (`questionDocLink()` in `app.js`). Pick it per
question: the most specific section, with its `#anchor`, whose text explains why the correct answer
is right, and check the anchor exists as an `id` in the live page's HTML (code.claude.com keeps some
older ids after a heading is renamed, so derive anchors from the HTML, not from the heading). A
question with no `doc` field falls back to its objective's `TASK_DOCS` page; `doc: null` shows a
line saying no official page teaches it. Every item in the bank has the field.

`optionNotes` is a per-option "why this is right or wrong". `renderAnswer()` builds every
explanation (flashcard back and exam review) from them, option by option: why your pick
fails, why the other distractors fail, why the right answer works. The prose `answer` sits
folded underneath as "Full explanation", so each note has to stand on its own as the reason
for its option. It is **parallel to `options`**, so anything that
reorders one must reorder the other — `withShuffledOptions()` already does. Every item
in the bank carries `optionNotes`. Notes on correct options open with "Correct." and
the merge script enforces that the prefix matches `correct`, which is a cheap guard
against a mis-paired array.

**Never write an option letter into `answer` or `optionNotes`.** Exam options are
shuffled per attempt, so "Option B" names whichever option happened to be second when
the question was written. The UI derives the correct-option label from the live indices
via `describeOptions()`. 141 explanations had to be rewritten to remove letter
references before shuffling could be turned on; do not reintroduce them.

`task` maps a question to one of the exam guide's 30 task statements (e.g. "2.2",
"5.6"). Every item in the bank is tagged with its task statement. The task's first
digit must match the question's domain (1→Agentic, 2→Tool Design, 3→Claude Code,
4→Prompt Eng, 5→Context Mgmt). Use these tags to find under-covered objectives
before writing new questions — every objective currently has at least 11.

`scenario` maps a question to one of the exam guide's six production scenarios. ~84% of the
bank is tagged; the rest are set in a system none of the six scenarios describes (a banking
agent, an HR assistant, a routing front door) and are deliberately left untagged — tagging one of
those makes a scenario block read as a grab-bag. A tagged question's stem must be written *inside*
its scenario ("Your support agent…", "Your CI job…"), the way the guide's sample questions are — a
generic stem under a scenario banner is what reads as unclear.

**Every stem is a situation, untagged ones included.** The exam has no recall items ("What is this
MCP primitive called?"); it describes a system, an observation, and asks for the best change. Write
second person, give concrete evidence (a figure, a log line, a trace), and keep distractors
plausible — no "use Claude 3 Haiku" or "add a nineteenth tool" options a reader can dismiss
unread. Questions 55–66 are the exam guide's own sample questions, verbatim: never reword them.

The guide lists "primary" domains per scenario (S1 Agentic/Tool/Context, S2 Claude Code/Context,
S3 Agentic/Tool/Context, S4 Tool/Claude Code/Agentic, S5 Claude Code/Prompt, S6 Prompt/Context),
but they are **not exclusive**. The blueprint weights hold whichever 4 scenarios are drawn, so
every domain must be reachable from scenarios outside its primary list — otherwise a draw
without S5 and S6 has no Prompt Engineering at all. A small, deliberate set of off-primary tags
exists for this (Prompt in S1–S4, Agentic in S2/S5/S6, Tool in S2/S6, Claude Code in S1/S3/S4/S6). Do not
strip them: the Scenario Exam can produce exact blueprint counts for all 15 four-scenario
combinations only because of them. A full-length practice set written against the guide places
domains across scenarios the same way.

Four invariants that are easy to break:

- **`questions.json` and `questions.js` must stay byte-identical** in content. Editing one without the other means the site silently serves stale questions. Always write both.
- **`domain` drives the mock exam.** `startMockExam()` groups by domain and draws to the weight table above. A question with a missing or unrecognized `domain` is treated as `Out of Scope` and **never appears in any exam**.
- **`scenario` drives the Scenario Exam.** `drawScenarioExam()` picks 4 of the 6 scenarios, gives each a 15-question block, and uses `allocateScenarioSeats()` (a max-flow over scenario × domain) to hit the blueprint's 16/11/12/12/9 exactly. It draws only from combinations that can reach those counts, so if retagging leaves a combination short, that combination silently stops appearing and the scenario mix is no longer uniform. After changing tags, check that all 15 combinations still place 60 seats. An untagged question never appears in that mode. Pool *depth* governs how repetitive the mode feels; Scenario 5 (54 questions) is the thinnest and the one to deepen next.
- **`task` spreads every draw across the 30 objectives, and `maxAnswerOverlap()` prevents sibling answers.** `takeWithResponseCap()` gives each seat to the question whose task statement is least used on the exam so far, penalizes candidates whose correct answer shares `>= 32%` content-word Jaccard overlap with an already-chosen question, and breaks remaining ties by coverage order. `drawScenarioExam()` allocates seats against task-capped supply so a scenario × domain cell that is one objective deep cannot take a whole domain's quota. Without this, one sitting carried 7 items on 3.6 and 7 on 1.6 and read as repeated answers. Task *breadth* inside each scenario × domain cell is what limits Scenario-mode variety now — when adding scenario-tagged questions, prefer objectives the cell does not already cover.
- **Multiple-response items are capped** at 20% of any mock exam (`MAX_MULTI_RESPONSE_SHARE`). A full-length practice set written by someone who sat the exam has 11 in 60 and calls single-answer the most common format; uncapped, the scenario pools put up to 26 multiple-response items on one exam.
- **`correct` is an int OR an array.** Never compare it with `===`. Use the helpers at the top of `app.js` (`isSelectionCorrect`, `correctIndices`, `selectionIndices`, `applySelection`, `hasSelection`, `describeOptions`) — they normalize both shapes. Multiple-response items are graded all-or-nothing.

**Every question in the bank is on-blueprint.** Off-blueprint material was deleted, not tagged and hidden, so `domain` is always one of the five. The `"Out of Scope"` value still exists in `app.js` as a safety net — a question with a missing or unrecognized domain falls back to it and is excluded from exams — but nothing in the bank should carry it.

Judge scope against the **task statements**, not a domain's name. That distinction has already caused one mis-tagging: Domain 5 is called "Context Management & Reliability", which sounds like it covers caching and retrieval, but its task statements only cover conversation context, escalation, error propagation, codebase exploration, human review, and provenance. Nothing in the 30 task statements mentions any of the following, so **do not add questions on**:

- prompt caching (`cache_control`, TTLs, cache hit rates, cache savings)
- RAG and retrieval mechanics (chunking, embeddings, BM25, contextual retrieval)
- token pricing and cost math
- extended thinking, citations, vision/image handling
- raw API mechanics (version headers, 401/429 codes, image encoding, SSE events)
- Computer Use
- `max_tokens` limits, latency/TTFT, streaming

`excluded_questions.json` records the 163 questions deleted on these grounds. `parse_mock_exam.py` consults it and refuses to re-import them — without that, deleting a markdown-sourced question is futile, since the importer identifies questions by text and would treat the deletion as a new question to append. To restore one, delete its entry and re-run the importer.

## parse_mock_exam.py

Imports `Building_with_the_Claude_API/build_with_claude_api_mock_exam.md` into the bank. It is **append-only by default** and safe to re-run (idempotent). Always `--dry-run` first.

```bash
python3 parse_mock_exam.py --dry-run          # preview, writes nothing
python3 parse_mock_exam.py                    # append new questions only
python3 parse_mock_exam.py --update-existing  # ALSO overwrite existing ones from markdown
```

Two things it deliberately refuses to do, because both would destroy work:

- **It does not overwrite existing questions** unless you pass `--update-existing`. The bank has diverged from the markdown on purpose — option text on several questions was expanded well past what the source file contains — so a re-parse would *revert* those improvements, not apply them. It reports which questions have diverged and leaves them alone.
- **It skips questions that are now multiple-response.** The markdown only encodes a single correct letter, so re-parsing would silently downgrade an array-valued `correct` back to an int.

It matches questions **by normalized question text, not by id.** An earlier renumbering pass broke any correspondence between the markdown's Q-numbers and the ids in the bank, so position cannot identify a question. Don't reintroduce id-based matching.

A consequence worth knowing: **question text is the identity key, so editing a question's wording in the bank makes the importer treat it as new** and re-append the markdown's original version as a duplicate. `reworded_questions.json` records the old stem of every rewritten question, and the importer skips those exactly as it skips `excluded_questions.json`. When you reword a question, add its old normalized stem there.

Newly appended questions have **no `domain`**, which means they will not appear in any mock exam until you assign one. The script prints a loud warning listing them.

The ad-hoc scripts in `scratch/` have *not* been updated and still assume the old six-field schema. Treat them as unsafe.

## Validating a change to the bank

There is no test suite. After touching questions or grading logic, check the things that actually break:

```bash
node --check app.js

node -e "
const Q=require('./questions.json'), fs=require('fs');
const js=JSON.parse(fs.readFileSync('questions.js','utf8').replace(/^const EXAM_QUESTIONS = /,'').replace(/;\s*\$/,''));
console.log('js/json in sync:', JSON.stringify(js)===JSON.stringify(Q));
const D=['Agentic Architecture & Orchestration','Claude Code Configuration & Workflows','Prompt Engineering & Structured Output','Tool Design & MCP Integration','Context Management & Reliability'];
const need={[D[0]]:16,[D[1]]:12,[D[2]]:12,[D[3]]:11,[D[4]]:9};
const pool={}; D.forEach(d=>pool[d]=0);
Q.forEach(q=>{ if(pool[q.domain]!==undefined) pool[q.domain]++; });
D.forEach(d=>console.log((pool[d]>=need[d]?'ok  ':'SHORT') , d, pool[d], '/', need[d]));
"
```

Every domain pool must hold at least its 60-question quota or the stratified draw silently returns a short exam.

```bash
node check_answer_lengths.js --list
```

This reports how often the correct option is the longest one, per scenario, next to the exam guide's own samples (17%). Every scenario sits under 10%. Above ~25% "pick the longest" starts scoring, which teaches a habit that fails on the real exam. When writing or editing an item, develop the wrong options into plausible "good but not best" choices rather than padding the right one, and keep each option's note in step with its text.

To exercise the UI without a browser, `jsdom` can load `index.html` and dispatch real clicks — `const` declarations in `app.js` are script-scoped, so reach them with `w.eval('state')` rather than `window.state`.

## Do not commit `artifice/`

It holds the proprietary exam guide PDF. The repo is served as a public static site, so anything committed there becomes publicly downloadable. It is gitignored — keep it that way, and avoid `git add .` / `git add -A` habits that could sweep in similar material.
