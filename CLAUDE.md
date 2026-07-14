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

| Domain | Weight | Items on a 60-q exam |
|---|---|---|
| Agentic Architecture & Orchestration | 27% | 16 |
| Claude Code Configuration & Workflows | 20% | 12 |
| Prompt Engineering & Structured Output | 20% | 12 |
| Tool Design & MCP Integration | 18% | 11 |
| Context Management & Reliability | 15% | 9 |

## Question data model

`questions.json` is the database; `questions.js` is the same array wrapped in `const EXAM_QUESTIONS = [...];`. **The browser only ever reads `questions.js`.**

```jsonc
{
  "id": 449,
  "category": "Tool Design & MCP Integration",  // fine-grained topic label, used for the browse filter
  "domain":   "Tool Design & MCP Integration",  // one of the 5 blueprint domains, or "Out of Scope"
  "scenario": 1,          // optional: which of the 6 blueprint scenarios (1-6)
  "task": "2.2",          // optional: which task statement the item tests
  "question": "...",
  "options": ["...", "...", "...", "..."],
  "correct": [0, 1],      // int for single-answer; array for multiple-response
  "answer": "..."         // explanation; says why each wrong option fails
}
```

Three invariants that are easy to break:

- **`questions.json` and `questions.js` must stay byte-identical** in content. Editing one without the other means the site silently serves stale questions. Always write both.
- **`domain` drives the mock exam.** `startMockExam()` groups by domain and draws to the weight table above. A question with a missing or unrecognized `domain` is treated as `Out of Scope` and **never appears in any exam**.
- **`correct` is an int OR an array.** Never compare it with `===`. Use the helpers at the top of `app.js` (`isSelectionCorrect`, `correctIndices`, `selectionIndices`, `applySelection`, `hasSelection`, `describeOptions`) — they normalize both shapes. Multiple-response items are graded all-or-nothing.

`"Out of Scope"` marks material the blueprint does not test — raw API mechanics (version headers, 401/429 status codes, image encoding, SSE stream events) and Computer Use. These stay browsable in flashcard mode but are deliberately excluded from mock exams so the pools reflect the real exam.

## Careful: the Python scripts predate the current schema

`parse_mock_exam.py` compiles `Building_with_the_Claude_API/build_with_claude_api_mock_exam.md` into the question bank. **As written, running it destroys data**: it replaces matched questions wholesale (`questions[idx] = nq`) with a freshly-parsed dict containing only the six original fields, stripping `domain`, `scenario`, and `task` from ~76 questions in the id 201-276 range. Those questions then fall out of every mock exam silently. It also re-serializes with `ensure_ascii=True`, churning the ~300 questions containing non-ASCII characters.

If you need to run it, teach it to merge into the existing dict rather than replace it, and write with `ensure_ascii=False`. The same caution applies to the ad-hoc scripts in `scratch/` — they were written against the older six-field schema.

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

To exercise the UI without a browser, `jsdom` can load `index.html` and dispatch real clicks — `const` declarations in `app.js` are script-scoped, so reach them with `w.eval('state')` rather than `window.state`.

## Do not commit `artifice/`

It holds the proprietary exam guide PDF. The repo is served as a public static site, so anything committed there becomes publicly downloadable. It is gitignored — keep it that way, and avoid `git add .` / `git add -A` habits that could sweep in similar material.
