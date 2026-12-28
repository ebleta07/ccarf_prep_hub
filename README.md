# Claude Certified Architect – Foundations: Prep Portal

A static study portal for the **CCAR-F** exam. No framework, no build step, no dependencies — `index.html` loads `questions.js` and `app.js` as plain script tags, and all progress lives in your browser's `localStorage`.

Run it locally by opening `index.html`, or serve it:

```bash
python3 -m http.server 8000    # then visit localhost:8000
```

---

## Codebase

| File | Role |
|---|---|
| `index.html` | Structure, layouts, cheat sheets, inline SVG icons |
| `styles.css` | Design system |
| `app.js` | State machine, `localStorage` sync, flashcards, and the proportional mock exam engine |
| `questions.js` | **What the browser actually reads.** The question bank wrapped in `const EXAM_QUESTIONS = [...]` |
| `questions.json` | The same bank as raw JSON — the file you edit |
| `CLAUDE.md` | Notes for Claude Code, incl. schema invariants and a data-loss trap in the Python scripts |

The bank currently holds **470 questions**, of which 16 are marked out of scope (see below).

---

## The exam blueprint drives everything

The authoritative spec is the official exam guide PDF, kept in `artifice/` — **which is gitignored on purpose. See the warning at the bottom.**

The mock exam sampler does not draw randomly. It groups questions by `domain` and draws to the official weights, so every practice exam mirrors the real distribution:

| Domain | Weight | Items on a 60-question exam |
|---|---|---|
| Agentic Architecture & Orchestration | 27% | 16 |
| Claude Code Configuration & Workflows | 20% | 12 |
| Prompt Engineering & Structured Output | 20% | 12 |
| Tool Design & MCP Integration | 18% | 11 |
| Context Management & Reliability | 15% | 9 |

The real exam also frames questions inside 4 scenarios drawn from a bank of 6, so questions carry an optional `scenario` tag.

---

## Question schema

```jsonc
{
  "id": 449,
  "category": "Tool Design & MCP Integration",  // topic label, used by the browse filter
  "domain":   "Tool Design & MCP Integration",  // one of the 5 domains, or "Out of Scope"
  "scenario": 1,          // optional — which of the 6 blueprint scenarios
  "task": "2.2",          // optional — which task statement it tests
  "question": "...",
  "options": ["...", "...", "...", "..."],
  "correct": [0, 1],      // an int for single-answer; an ARRAY for multiple-response
  "answer": "..."         // explanation covering why each wrong option fails
}
```

Three rules that are easy to break:

1. **`questions.json` and `questions.js` must always match.** Editing one without the other means the site quietly serves stale questions. Change both, every time.
2. **A question with no `domain` never appears in a mock exam.** Missing or unrecognized values are treated as `Out of Scope`. This fails silently — no error, site still loads.
3. **`correct` is an int *or* an array.** Never compare it with `===`. Use the helpers at the top of `app.js` (`isSelectionCorrect`, `correctIndices`, `applySelection`, …), which handle both. Multiple-response items are graded all-or-nothing.

**Every question in the bank is on-blueprint.** 59 off-blueprint questions (prompt caching, RAG/embeddings/BM25, token pricing, extended thinking, citations, vision, raw API mechanics, Computer Use — none of which appear in any of the exam's 30 task statements) were deleted rather than hidden, so nothing you study is material the exam won't ask about. They're listed in `excluded_questions.json`, which `parse_mock_exam.py` respects so they can't be re-imported. To bring one back, remove its entry and re-run the importer.

The `"Out of Scope"` domain value still exists in `app.js` as a safety net: a question with a missing or unrecognized `domain` falls back to it and is excluded from exams rather than silently landing in the wrong pool.

---

## Adding or editing questions

**Quick fix:** edit `questions.json`, then mirror the identical change into `questions.js` (inside `const EXAM_QUESTIONS = <HERE>;`). Refresh the page.

**Batch import from markdown:** `parse_mock_exam.py` pulls questions out of
`Building_with_the_Claude_API/build_with_claude_api_mock_exam.md`. It is append-only and safe to re-run.

```bash
python3 parse_mock_exam.py --dry-run   # preview — always start here
python3 parse_mock_exam.py             # append new questions
```

It won't overwrite existing questions (the bank has hand-expanded option text the markdown doesn't have, so a re-parse would revert it — pass `--update-existing` if you really want that), and it won't downgrade multiple-response questions back to single-answer. Anything it appends has **no `domain` yet**, so those questions stay out of mock exams until you assign one — it prints a warning listing them.

The ad-hoc scripts in `scratch/` have not been updated and still assume the old six-field schema. Treat them as unsafe.

**Validate after any change to the bank:**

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
D.forEach(d=>console.log(pool[d]>=need[d]?'ok   ':'SHORT', d, pool[d], '/', need[d]));
"
```

Every domain pool must hold at least its 60-question quota, or the sampler silently returns a short exam.

---

## Deploying

Vercel deploys automatically from `main`. Pushing goes live at
[arch-cert-practice.vercel.app](https://arch-cert-practice.vercel.app/) in about 15 seconds — so **`main` is production.**

```bash
git add <the files you changed>
git commit -m "..."
git push origin main
```

Stage files explicitly. Avoid `git add .` and `git add -A` — see below for why.

---

## ⚠️ A private GitHub repo does NOT make the site private

The GitHub repository is private, but **Vercel publishes the repo's files as a public static site.** Anything you commit becomes downloadable by anyone with the URL. This is not hypothetical — every committed file is served:

```
$ curl -o /dev/null -w "%{http_code}" https://arch-cert-practice.vercel.app/parse_mock_exam.py
200
```

Source files, JSON, everything. Private-on-GitHub protects the *source repo*; it does nothing for the *deployed site*.

This is why **`artifice/` is gitignored**. It holds the proprietary exam guide PDF, and committing it would republish Anthropic's certification material at a public URL. Keep it ignored, keep staging files explicitly, and don't commit anything into the repo you wouldn't hand to a stranger.

Note that `questions.json` is already public by this same mechanism — fine for a personal study tool, just be aware the answer key is served openly.
