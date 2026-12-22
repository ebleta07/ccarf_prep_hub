// Study Portal Application State
let state = {
    activeTab: 'dashboard',
    streakCount: 3,
    studyTasks: {},      // Checked tasks in Study Plan (taskId: boolean)
    bookmarks: {},       // Bookmarked cards (questionId: boolean)
    mastered: {},        // Mastered cards (questionId: boolean)
    grades: {},          // Self-study grades from flashcards (questionId: score 1/3/5)
    examGrades: {},      // Grades earned under exam conditions (questionId: 5 correct / 1 wrong).
                         // Kept apart from `grades` because mastery and domain readiness are
                         // measured on exam performance, not on self-graded flashcard drilling.
    drillGrades: {},     // Latest answer in Practice/drill MCQ mode (5 correct / 1 wrong). Counts toward
                         // the study-plan scores until an exam answers the same question.
    examScores: [],      // History of mock exam scores (numbers)
    examAttempts: [],    // Full history of detailed mock exam attempts
    
    // Flashcard State
    filteredCards: [],
    currentCardIndex: 0,
    isFlipped: false,
    flashcardMode: 'flip', // 'flip', 'recall', or 'mcq'
    flashcardMcqAnswered: false,
    flashcardMcqSelection: null,
    
    // Mock Exam State
    isExamActive: false,
    isExamReviewMode: false,
    examMode: 'domain',     // 'domain' (blueprint-weighted draw) or 'scenario' (4 of 6 scenarios)
    examScenarioOrder: [],  // scenario ids in the order their blocks appear, for the banner
    reviewReturnTo: null,   // 'results' (reviewing what you just sat) or 'start' (reviewing history)
    examQuestions: [],
    currentExamIndex: 0,
    examUserSelections: {}, // index -> choice index, or array of them for multiple-response
    examUserGrades: {},     // (index: score 0 or 1)
    examTimer: null,
    examTimeRemaining: 0,   // seconds
    examTotalTime: 0,
    
    // Study Partner State
    chatHistory: [],
    waitingForQuizResponse: false,
    activeQuizQuestion: null
};

// Questions carry their blueprint domain in the data (see questions.json).
// OUT_OF_SCOPE marks material the exam guide does not test — raw API mechanics
// (headers, status codes, image encoding, SSE events) and Computer Use. These stay
// available for study but are never drawn into a mock exam.
const OUT_OF_SCOPE = "Out of Scope";

function getQuestionDomain(question) {
    return question.domain || OUT_OF_SCOPE;
}

// The exam mixes single-answer and multiple-response items. A question is
// multiple-response when `correct` is an array of option indices; a user's
// selection is stored the same shape as the question's answer.
function isMultiResponse(question) {
    return Array.isArray(question.correct);
}

function correctIndices(question) {
    return isMultiResponse(question) ? question.correct : [question.correct];
}

function selectionIndices(selection) {
    if (selection === undefined || selection === null) return [];
    return Array.isArray(selection) ? selection : [selection];
}

// Multiple-response items are graded all-or-nothing: every correct option and no
// incorrect one, matching how the exam states "select N".
function isSelectionCorrect(question, selection) {
    const want = correctIndices(question);
    const got = selectionIndices(selection);
    return got.length === want.length && want.every(i => got.includes(i));
}

function hasSelection(selection) {
    return selectionIndices(selection).length > 0;
}

// "Option C" / "Options A and B" / "Options A, B and D" — pluralized on how many
// options are actually being named, not on the question's type.
function describeOptions(indices) {
    const letters = [...indices].sort((a, b) => a - b)
        .map(i => String.fromCharCode(65 + i));
    if (letters.length === 1) return `Option ${letters[0]}`;
    const list = `${letters.slice(0, -1).join(', ')} and ${letters[letters.length - 1]}`;
    return `Options ${list}`;
}

// Toggle for multiple-response, replace for single-answer.
function applySelection(question, selection, choiceIdx) {
    if (!isMultiResponse(question)) return choiceIdx;
    const current = selectionIndices(selection);
    return current.includes(choiceIdx)
        ? current.filter(i => i !== choiceIdx)
        : [...current, choiceIdx];
}

// "Select 2." banner shown above the options for multiple-response items.
function renderSelectHint(container, question) {
    if (!isMultiResponse(question)) return;
    const hint = document.createElement('div');
    hint.className = 'select-count-hint';
    hint.textContent = `Select ${question.correct.length}.`;
    container.appendChild(hint);
}

// Answer text mixes formatting tags (<strong>, <br>) with literal XML tag names
// the card is teaching (<thinking>, <user_input>, ...). Escape everything, then
// re-enable only the formatting tags so the literal ones stay visible.
const ANSWER_FORMAT_TAGS = /&lt;(\/?(?:strong|em|b|i|u|code|br))\s*\/?&gt;/gi;

// The explanation is laid out from the reader's side: why the option they picked fails, why the
// remaining distractors fail, then why the right answer works — each option quoted next to its
// optionNote. `selection` is what the reader picked (int, array, or null when they flipped the
// card or skipped); with nothing picked, the right answer leads. The prose `answer` stays
// available, folded, underneath.
//
// Option letters come from the live indices, never from stored text: exam options are shuffled
// per attempt, so a letter written into the data would name the wrong option.
function renderAnswer(el, text, question, selection) {
    const escaped = String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(ANSWER_FORMAT_TAGS, '<$1>');

    let body;
    if (question && Array.isArray(question.options) && Array.isArray(question.optionNotes)) {
        body = renderOptionBreakdown(question, selection)
            + `<details class="answer-full"><summary>Full explanation</summary><div>${escaped}</div></details>`;
    } else {
        // No per-option notes to break down: fall back to naming the correct option(s) above
        // the prose explanation.
        const label = question
            ? `<strong>Correct ${describeOptions(correctIndices(question))}</strong><br><br>`
            : '';
        body = label + escaped;
    }

    // Cite the objective the item is written against, plus the doc section that teaches its answer.
    let objective = '';
    if (question && TASK_STATEMENTS[question.task]) {
        objective = `<div class="answer-objective">`
            + `<span>Objective ${escapeHtml(question.task)}</span>${escapeHtml(TASK_STATEMENTS[question.task])}`
            + questionDocLink(question)
            + `</div>`;
    }

    el.innerHTML = body + objective;
}

// The "Learn" link under an explanation. Each question carries its own `doc`: the official doc
// section that teaches why its answer is right. `doc: null` means no official page teaches it
// (an exam-guide practice), which is better said plainly than covered with a loose link. A
// question without the field (e.g. newly imported) falls back to its objective's page.
function questionDocLink(question) {
    const doc = question.doc !== undefined
        ? question.doc
        : (TASK_DOCS[question.task] ? { label: TASK_DOCS[question.task][0], url: TASK_DOCS[question.task][1] } : null);
    if (!doc) {
        return question.doc === null
            ? `<span class="answer-doc-none">No official doc page teaches this one; it comes from the exam guide.</span>`
            : '';
    }
    const note = doc.note
        ? `<span class="answer-doc-note">Docs vs exam guide: ${escapeHtml(doc.note)}</span>`
        : '';
    return `<a class="answer-doc" href="${escapeHtml(doc.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(doc.label)} &#8599;</a>` + note;
}

function renderOptionBreakdown(question, selection) {
    const answers = correctIndices(question);
    const picked = selectionIndices(selection);
    const multi = isMultiResponse(question);
    const wrong = question.options.map((_, i) => i).filter(i => !answers.includes(i));
    const wrongPicked = wrong.filter(i => picked.includes(i));
    const otherWrong = wrong.filter(i => !picked.includes(i));

    const item = (i, tag = '') => {
        // A correct option's note opens with "Correct." — redundant under a heading that
        // already says why it works.
        const note = String(question.optionNotes[i] || '').replace(/^Correct\.\s*/, '');
        return `<li class="why-item">`
            + `<span class="why-badge">${String.fromCharCode(65 + i)}</span>`
            + `<div class="why-body">`
            + `<div class="why-option">${tag}${formatQuestionText(question.options[i])}</div>`
            + (note ? `<div class="why-reason">${formatQuestionText(note)}</div>` : '')
            + `</div></li>`;
    };
    const section = (kind, title, indices, tagFor = () => '') => indices.length
        ? `<section class="why-section ${kind}"><h4>${title}</h4>`
            + `<ul>${indices.map(i => item(i, tagFor(i))).join('')}</ul></section>`
        : '';
    const s = (n, one, many) => (n === 1 ? one : many);

    const rightTitle = s(answers.length, 'Why the right answer works', 'Why the right answers work');

    if (picked.length === 0) {
        return section('right', rightTitle, answers)
            + section('others', s(otherWrong.length, 'Why the distractor fails', 'Why the distractors fail'), otherWrong);
    }

    if (isSelectionCorrect(question, selection)) {
        return section('right', s(answers.length, 'Why your pick works', 'Why your picks work'), answers)
            + section('others', s(otherWrong.length, 'Why the distractor fails', 'Why the distractors fail'), otherWrong);
    }

    // Wrong: lead with the reader's own mistake. On a multiple-response item they may have
    // picked some right options too, so mark which correct ones they had and which they missed.
    const tagFor = i => !multi ? ''
        : picked.includes(i)
            ? '<span class="option-pick-tag picked-correct">✓ Your pick</span>'
            : '<span class="option-pick-tag missed">Missed</span>';
    return section('pick', s(wrongPicked.length, 'Why your pick fails', 'Why your picks fail'), wrongPicked)
        + section('others', wrongPicked.length
            ? s(otherWrong.length, 'Why the other distractor fails', 'Why the other distractors fail')
            : s(otherWrong.length, 'Why the distractor fails', 'Why the distractors fail'), otherWrong)
        + section('right', rightTitle, answers, tagFor);
}

function escapeHtml(text) {
    return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Highlight technical identifiers (paths, flags, SDK fields, slash commands, literal XML tags)
// as inline code pills across question stems, options, and option notes. Operates on escaped
// HTML in a single alternation pass so <example> stays literal text and <code> never nests.
const QUESTION_CODE_TOKEN_RE = new RegExp(
    [
        '```[a-zA-Z0-9_-]*',
        '`([^`\\n]{1,120})`',
        '&lt;\\/?[a-zA-Z_][a-zA-Z0-9_-]*&gt;',
        '(?:~\\/|\\*\\*\\/|\\*\\.|\\.[a-z]+\\/)[a-zA-Z0-9_.*\\/-]*[a-zA-Z0-9_*\\/]',
        '[a-zA-Z0-9_.-]+\\/(?:[a-zA-Z0-9_*.-]+\\/)+[a-zA-Z0-9_*.-]*',
        '\\b(?:CLAUDE\\.md|SKILL\\.md|claude_desktop_config\\.json)\\b|(?<=^|[\\s(\\[\\\'"])\\.mcp\\.json\\b|(?<=^|[\\s(\\[\\\'"])\\.claude(?:\\/[a-zA-Z0-9_.*\\/-]+)?',
        '\\b(?:PostToolUse|PreToolUse|AgentDefinition|allowedTools|isError|isRetryable|errorCategory|computeTax|allowed-tools|argument-hint)\\b',
        '\\b[a-z][a-z0-9]*(?:_[a-z0-9]+)+\\b',
        '(?<=^|[\\s(\\[\\\'"])(?:--[a-z][a-z0-9-]*|-p)(?![a-zA-Z0-9_-])',
        '(?<=^|[\\s(\\[\\\'"])\\/(?:compact|memory|clear|review|standup|triage|replay-ticket|command|init)\\b',
        '\\b[A-Za-z0-9_.-]+\\.(?:tsx?|py|tf|json)\\b'
    ].join('|'),
    'g'
);

function formatQuestionText(text) {
    return escapeHtml(text).replace(QUESTION_CODE_TOKEN_RE, (match, backtickInner) => {
        const inner = backtickInner !== undefined ? backtickInner : match;
        return `<code class="inline-code">${inner}</code>`;
    });
}

// The exam guide's 30 task statements (section 6), which every item is written against. A
// question's `task` field is therefore already a citation — this turns "4.3" into the objective
// it names, so the explanation can say what the item is actually testing rather than leaving
// the reader to map a number back to the guide.
const TASK_STATEMENTS = {
    "1.1": "Design and implement agentic loops for autonomous task execution",
    "1.2": "Orchestrate multi-agent systems with coordinator-subagent patterns",
    "1.3": "Configure subagent invocation, context passing, and spawning",
    "1.4": "Implement multi-step workflows with enforcement and handoff patterns",
    "1.5": "Apply Agent SDK hooks for tool call interception and data normalization",
    "1.6": "Design task decomposition strategies for complex workflows",
    "1.7": "Manage session state, resumption, and forking",
    "2.1": "Design effective tool interfaces with clear descriptions and boundaries",
    "2.2": "Implement structured error responses for MCP tools",
    "2.3": "Distribute tools appropriately across agents and configure tool choice",
    "2.4": "Integrate MCP servers into Claude Code and agent workflows",
    "2.5": "Select and apply built-in tools (Read, Write, Edit, Bash, Grep, Glob) effectively",
    "3.1": "Configure CLAUDE.md files with appropriate hierarchy, scoping, and modular organization",
    "3.2": "Create and configure custom slash commands and skills",
    "3.3": "Apply path-specific rules for conditional convention loading",
    "3.4": "Determine when to use plan mode vs direct execution",
    "3.5": "Apply iterative refinement techniques for progressive improvement",
    "3.6": "Integrate Claude Code into CI/CD pipelines",
    "4.1": "Design prompts with explicit criteria to improve precision and reduce false positives",
    "4.2": "Apply few-shot prompting to improve output consistency and quality",
    "4.3": "Enforce structured output using tool use and JSON schemas",
    "4.4": "Implement validation, retry, and feedback loops for extraction quality",
    "4.5": "Design efficient batch processing strategies",
    "4.6": "Design multi-instance and multi-pass review architectures",
    "5.1": "Manage conversation context to preserve critical information across long interactions",
    "5.2": "Design effective escalation and ambiguity resolution patterns",
    "5.3": "Implement error propagation strategies across multi-agent systems",
    "5.4": "Manage context effectively in large codebase exploration",
    "5.5": "Design human review workflows and confidence calibration",
    "5.6": "Preserve information provenance and handle uncertainty in multi-source synthesis"
};

// Compact domain labels for narrow UI (the Needs Review rows, chips).
const DOMAIN_SHORT = {
    "Agentic Architecture & Orchestration": "Agentic",
    "Claude Code Configuration & Workflows": "Claude Code",
    "Prompt Engineering & Structured Output": "Prompt Eng",
    "Tool Design & MCP Integration": "Tool Design",
    "Context Management & Reliability": "Context"
};

// Official documentation for each objective, as [label, url]. Every URL was checked to resolve
// before being added — a citation that 404s is worse than no citation.
//
// Objectives 5.2 (escalation), 5.5 (human review and confidence calibration) and 5.6
// (provenance in multi-source synthesis) are deliberately absent: they are exam-tested
// practices rather than documented product features, and inventing a plausible-looking link
// for them would be worse than leaving the reader to the exam guide.
const TASK_DOCS = {
    "1.1": ["Agent SDK: the agent loop", "https://code.claude.com/docs/en/agent-sdk/agent-loop"],
    "1.2": ["Claude Code: subagents", "https://code.claude.com/docs/en/sub-agents"],
    "1.3": ["Agent SDK: subagents", "https://code.claude.com/docs/en/agent-sdk/subagents"],
    "1.4": ["Claude Code: hooks guide", "https://code.claude.com/docs/en/hooks-guide"],
    "1.5": ["Agent SDK: hooks", "https://code.claude.com/docs/en/agent-sdk/hooks"],
    "1.6": ["Claude Code: common workflows", "https://code.claude.com/docs/en/common-workflows"],
    "1.7": ["Agent SDK: sessions", "https://code.claude.com/docs/en/agent-sdk/sessions"],
    "2.1": ["Tool use overview", "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview"],
    "2.2": ["Claude Code: MCP", "https://code.claude.com/docs/en/mcp"],
    "2.3": ["Define tools: Forcing tool use", "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#forcing-tool-use"],
    "2.4": ["Claude Code: MCP", "https://code.claude.com/docs/en/mcp"],
    "2.5": ["Claude Code: tools reference", "https://code.claude.com/docs/en/tools-reference"],
    "3.1": ["Claude Code: memory and CLAUDE.md", "https://code.claude.com/docs/en/memory"],
    "3.2": ["Claude Code: skills", "https://code.claude.com/docs/en/skills"],
    "3.3": ["Claude Code: path-specific rules", "https://code.claude.com/docs/en/memory"],
    "3.4": ["Claude Code: permission modes", "https://code.claude.com/docs/en/permission-modes"],
    "3.5": ["Claude Code: best practices", "https://code.claude.com/docs/en/best-practices"],
    "3.6": ["Claude Code: headless mode", "https://code.claude.com/docs/en/headless"],
    "4.1": ["Claude prompting best practices", "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"],
    "4.2": ["Claude prompting best practices", "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"],
    "4.3": ["Structured outputs", "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"],
    "4.4": ["Structured outputs", "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"],
    "4.5": ["Message Batches API", "https://platform.claude.com/docs/en/build-with-claude/batch-processing"],
    "4.6": ["Claude Code: code review", "https://code.claude.com/docs/en/code-review"],
    "5.1": ["Context windows", "https://platform.claude.com/docs/en/build-with-claude/context-windows"],
    "5.3": ["Agent SDK: subagents", "https://code.claude.com/docs/en/agent-sdk/subagents"],
    "5.4": ["Common workflows: Delegate research to subagents", "https://code.claude.com/docs/en/common-workflows#delegate-research-to-subagents"]
};

const DOMAINS_LIST = [
    "Agentic Architecture & Orchestration",
    "Claude Code Configuration & Workflows",
    "Prompt Engineering & Structured Output",
    "Tool Design & MCP Integration",
    "Context Management & Reliability"
];

// Official blueprint weights (exam guide section 4). These drive every mock exam draw.
const DOMAIN_WEIGHTS = {
    "Agentic Architecture & Orchestration": 27,
    "Claude Code Configuration & Workflows": 20,
    "Prompt Engineering & Structured Output": 20,
    "Tool Design & MCP Integration": 18,
    "Context Management & Reliability": 15
};

// The exam guide's six scenarios (section 5). The live exam draws 4 of these at random and
// frames roughly 15 questions with each one's production context, so a scenario exam is a
// different shape from a domain-weighted drill even at the same item count.
//
// `context` is the guide's own framing text, shown above every question in its block.
// The guide lists "primary" domains per scenario, but they are not exclusive: the live exam
// keeps blueprint proportions whichever 4 scenarios come up, so every domain has to be
// reachable from other scenarios too (see drawScenarioExam).
const SCENARIO_CONTEXTS = {
    1: {
        name: "Customer Support Resolution Agent",
        context: "You are building a customer support resolution agent using the Claude Agent SDK. It handles high-ambiguity requests like returns, billing disputes, and account issues, reaching your backend through custom MCP tools (get_customer, lookup_order, process_refund, escalate_to_human). Your target is 80%+ first-contact resolution while knowing when to escalate."
    },
    2: {
        name: "Code Generation with Claude Code",
        context: "You are using Claude Code to accelerate software development. Your team uses it for code generation, refactoring, debugging, and documentation, and you need to integrate it into the development workflow with custom slash commands and CLAUDE.md configuration — including knowing when to use plan mode over direct execution."
    },
    3: {
        name: "Multi-Agent Research System",
        context: "You are building a multi-agent research system using the Claude Agent SDK. A coordinator agent delegates to specialized subagents: one searches the web, one analyzes documents, one synthesizes findings, and one generates reports. The system researches topics and produces comprehensive, cited reports."
    },
    4: {
        name: "Developer Productivity with Claude",
        context: "You are building developer productivity tools using the Claude Agent SDK. The agent helps engineers explore unfamiliar codebases, understand legacy systems, generate boilerplate code, and automate repetitive tasks. It uses the built-in tools (Read, Write, Bash, Grep, Glob) and integrates with MCP servers."
    },
    5: {
        name: "Claude Code for Continuous Integration",
        context: "You are integrating Claude Code into your CI/CD pipeline. The system runs automated code reviews, generates test cases, and provides feedback on pull requests. You need to design prompts that provide actionable feedback and minimize false positives."
    },
    6: {
        name: "Structured Data Extraction",
        context: "You are building a structured data extraction system using Claude. The system extracts information from unstructured documents, validates the output using JSON schemas, and maintains high accuracy. It must handle edge cases gracefully and integrate with downstream systems."
    }
};

const SCENARIO_IDS = [1, 2, 3, 4, 5, 6];

// The live exam presents 4 scenarios, not all 6, with roughly 15 questions framed by each.
const SCENARIOS_PER_EXAM = 4;
const SCENARIO_EXAM_SIZE = 60;

// Only ~60% of the bank carries a scenario tag; the rest are mechanics questions with no
// production context to frame them. A scenario exam draws exclusively from the tagged pool.
function getQuestionScenario(question) {
    return SCENARIO_CONTEXTS[question.scenario] ? question.scenario : null;
}

// Largest-remainder apportionment over arbitrary weighted buckets: floor each exact share,
// then hand leftover seats to whoever was rounded down hardest, so the counts always sum to
// `total`. Unlike getDomainTargets there is no minimum-of-one rule — a scenario block may
// legitimately skip a domain the scenario does not frame.
function largestRemainder(total, entries) {
    const sum = entries.reduce((acc, e) => acc + e.weight, 0);
    if (!entries.length || sum <= 0) return {};

    const exact = entries.map(e => ({ key: e.key, share: (e.weight / sum) * total }));
    const out = {};
    exact.forEach(e => out[e.key] = Math.floor(e.share));

    let allocated = Object.values(out).reduce((a, b) => a + b, 0);
    const byRemainder = [...exact].sort((a, b) =>
        (b.share - Math.floor(b.share)) - (a.share - Math.floor(a.share)));

    let i = 0;
    while (allocated < total) {
        out[byRemainder[i % byRemainder.length].key]++;
        allocated++;
        i++;
    }
    return out;
}

// Apportion `total` questions across the five domains by weight.
//
// Largest-remainder (Hamilton) apportionment: floor each domain's exact share, then hand
// the leftover seats to whoever was rounded down hardest. This makes the counts sum to
// `total` exactly at any size, and every domain is guaranteed at least one question, so a
// short exam can no longer skip a domain entirely the way a 10-question draw once left
// Context Management with a single slot or none.
function getDomainTargets(total) {
    const exact = DOMAINS_LIST.map(d => ({ domain: d, share: (DOMAIN_WEIGHTS[d] / 100) * total }));

    // Floor, but never below one — every domain appears on every exam.
    const targets = {};
    exact.forEach(e => targets[e.domain] = Math.max(1, Math.floor(e.share)));

    let allocated = Object.values(targets).reduce((a, b) => a + b, 0);

    // Hand out the remaining seats by largest fractional remainder.
    const byRemainder = [...exact].sort((a, b) =>
        (b.share - Math.floor(b.share)) - (a.share - Math.floor(a.share)));
    let i = 0;
    while (allocated < total) {
        targets[byRemainder[i % byRemainder.length].domain]++;
        allocated++;
        i++;
    }

    // If the minimum-of-one rule overshot (only possible for total < 5), trim the
    // most over-allocated domains back down.
    while (allocated > total) {
        const over = DOMAINS_LIST
            .filter(d => targets[d] > 1)
            .sort((a, b) => (targets[b] / DOMAIN_WEIGHTS[b]) - (targets[a] / DOMAIN_WEIGHTS[a]));
        if (!over.length) break;
        targets[over[0]]--;
        allocated--;
    }

    return targets;
}

// Fisher-Yates. The obvious `sort(() => 0.5 - Math.random())` is not a shuffle: the comparator
// is inconsistent, so the permutation it produces is heavily biased toward the original order.
// Measured over 200k runs on a 10-element array, the first element landed first 19.3% of the
// time and the last only 6.4% — which systematically under-drew whatever had been appended to
// the end of the bank most recently, exactly the newest material a study tool should surface.
function shuffled(arr) {
    const out = [...arr];
    for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
}

// Order a pool so successive exams work through the bank rather than resampling the same
// questions. Three tiers, shuffled within each so the order is still unpredictable:
//
//   1. never tested   — new material, drawn first until the pool is exhausted
//   2. answered wrong — your mistakes, revisited before anything already known
//   3. answered right — only once there is nothing newer or weaker left
//
// Take the first N and you get new questions until you have covered the pool, then a
// natural second pass weighted toward what you got wrong.
function orderByCoverage(pool) {
    const unseen = [], wrong = [], correct = [];
    pool.forEach(q => {
        const grade = latestGrade(q.id);
        if (grade === undefined) unseen.push(q);
        else if (grade === 5) correct.push(q);
        else wrong.push(q);
    });
    return [...shuffled(unseen), ...shuffled(wrong), ...shuffled(correct)];
}

// Multiple-response items are the minority format: the guide says each item states how many to
// select, and a full-length practice set written against the guide carries 11 in 60. Left
// alone, the scenario pools put anywhere from 4 to 26 on an exam, so every draw caps them.
const MAX_MULTI_RESPONSE_SHARE = 0.2;

function multiResponseBudget(questionCount) {
    return { left: Math.floor(questionCount * MAX_MULTI_RESPONSE_SHARE) };
}

// The guide says "exam items are written against these objectives" — the 30 task statements —
// so an exam should sample across them, not stack one. Without this, a scenario block draws
// from whatever its pool is deepest in: one sitting put 7 CI-flag items (task 3.6) and 7
// decomposition items (task 1.6) on the same exam, and the same lesson read as a repeat.
// An untagged question counts as its own objective so it never crowds out anything.
function taskKey(q) {
    return q.task || ('id:' + q.id);
}

// Content words from a question's correct option(s). Even inside one task statement, the bank
// holds sibling items that test the same sub-skill (e.g., single-answer and multiple-response
// variants on `-p` + `--output-format json`, or two framings of retained reasoning context in
// self-review). Scoring candidates by their max Jaccard overlap against already-chosen correct
// answers lets `takeWithResponseCap` prefer a fresh sub-skill whenever one is available.
const ANSWER_STOP_WORDS = new Set([
    'the','and','for','that','with','from','this','into','when','only','each','both','are','was',
    'were','have','has','had','not','but','can','will','its','their','they','them','than','then',
    'also','more','most','some','such','what','which','where','while','after','before','between',
    'through','during','without','within','across','using','used','use','make','makes','made'
]);

function answerTokens(q) {
    const text = correctIndices(q).map(i => q.options[i] || '').join(' ').toLowerCase();
    const words = text.match(/[a-z0-9_]{3,}/g) || [];
    return new Set(words.filter(w => !ANSWER_STOP_WORDS.has(w)));
}

function maxAnswerOverlap(q, chosenSets) {
    if (!chosenSets || !chosenSets.length) return 0;
    const a = answerTokens(q);
    if (!a.size) return 0;
    let max = 0;
    for (const b of chosenSets) {
        if (!b.size) continue;
        let inter = 0;
        for (const w of a) if (b.has(w)) inter++;
        const jaccard = inter / (a.size + b.size - inter);
        if (jaccard > max) max = jaccard;
    }
    return max;
}

// Take up to `want` questions from `ordered` (already in coverage order), letting through only
// as many multiple-response items as `budget.left` allows. A multiple-response item is used
// past the cap only when nothing else is left, so the cap can never leave a seat empty.
//
// `taskUse` counts how many items of each task statement the exam already holds, and
// `taskUse._answers` tracks the token sets of correct answers already on the exam. Candidates
// whose correct answer strongly overlaps (>= 0.32 Jaccard) an already-picked answer receive a
// soft penalty (+10 effective task use) so the draw picks a distinct sub-skill first, while
// still falling back to them if nothing else can fill the seat.
//
// Coverage comes before spread: a never-tested question beats one already answered,
// and a missed one beats one answered right. Task use and answer overlap only choose among
// questions of the same coverage tier. Before this, the spread penalty outranked coverage,
// so a seen question on a fresh task could take a seat an unseen question could have filled,
// and about half of a 60-question exam was repeats while 85 of the bank were still unseen.
const COVERAGE_TIER_WEIGHT = 1000;
// The one limit coverage does not override: once an exam holds this many items of one task
// statement, a repeat from another task is preferred over a fifth new item on the same one.
const MAX_SAME_TASK_BEFORE_REPEATS = 4;

function coverageTier(q) {
    const grade = latestGrade(q.id);
    if (grade === undefined) return 0;
    return grade === 5 ? 2 : 1;
}

function takeWithResponseCap(ordered, want, budget, taken, taskUse = {}) {
    const picked = [];
    const deferred = [];
    const chosenSets = taskUse._answers || (taskUse._answers = []);
    const remaining = ordered.filter(q => !taken.has(q.id));
    while (picked.length < want) {
        let bestIdx = -1;
        let bestScore = Infinity;
        remaining.forEach((q, i) => {
            if (isMultiResponse(q) && budget.left <= 0) return;
            const use = taskUse[taskKey(q)] || 0;
            const simPenalty = maxAnswerOverlap(q, chosenSets) >= 0.32 ? 10 : 0;
            const crowded = use >= MAX_SAME_TASK_BEFORE_REPEATS ? 3 * COVERAGE_TIER_WEIGHT : 0;
            const score = coverageTier(q) * COVERAGE_TIER_WEIGHT + crowded + use + simPenalty;
            if (score < bestScore) { bestScore = score; bestIdx = i; }
        });
        if (bestIdx < 0) break;
        const [q] = remaining.splice(bestIdx, 1);
        if (isMultiResponse(q)) budget.left--;
        picked.push(q);
        taken.add(q.id);
        taskUse[taskKey(q)] = (taskUse[taskKey(q)] || 0) + 1;
        chosenSets.push(answerTokens(q));
    }
    // Over the cap: only multiple-response items are left, so take them least-used task first.
    remaining.forEach(q => { if (isMultiResponse(q)) deferred.push(q); });
    deferred.sort((a, b) => (taskUse[taskKey(a)] || 0) - (taskUse[taskKey(b)] || 0));
    for (const q of deferred) {
        if (picked.length >= want) break;
        picked.push(q);
        taken.add(q.id);
        taskUse[taskKey(q)] = (taskUse[taskKey(q)] || 0) + 1;
        chosenSets.push(answerTokens(q));
    }
    return picked;
}

// Split a scenario exam's seats into a scenario x domain grid that hits the blueprint's domain
// counts exactly, without asking any scenario for more questions of a domain than it holds.
//
// This is a transportation problem, solved as max-flow: source -> scenario (block size) ->
// domain (questions available) -> sink (blueprint quota). It starts from a proportional
// allocation — each block takes a share of a domain in proportion to how much of that domain it
// holds — and augmenting paths then reroute seats until every quota is met or provably cannot
// be. Starting proportional keeps blocks mixed instead of the lopsided answer a bare max-flow
// tends to find.
//
// Returns { cells: {scenario: {domain: n}}, placed } where `placed` < sum of quotas means the
// chosen scenarios cannot reproduce the blueprint.
function allocateScenarioSeats(chosen, blockSizes, quotas, avail) {
    const cells = {};
    chosen.forEach(s => {
        cells[s] = {};
        DOMAINS_LIST.forEach(d => cells[s][d] = 0);
    });

    DOMAINS_LIST.forEach(d => {
        const supply = chosen.reduce((sum, s) => sum + (avail[s][d] || 0), 0);
        if (!supply) return;
        chosen.forEach(s => {
            cells[s][d] = Math.min(avail[s][d] || 0,
                Math.floor(quotas[d] * (avail[s][d] || 0) / supply));
        });
    });
    chosen.forEach(s => {
        let over = DOMAINS_LIST.reduce((sum, d) => sum + cells[s][d], 0) - blockSizes[s];
        while (over > 0) {
            const biggest = DOMAINS_LIST.reduce((a, b) => cells[s][a] >= cells[s][b] ? a : b);
            cells[s][biggest]--;
            over--;
        }
    });

    const blockUsed = s => DOMAINS_LIST.reduce((sum, d) => sum + cells[s][d], 0);
    const domainUsed = d => chosen.reduce((sum, s) => sum + cells[s][d], 0);

    // Augmenting path search over the residual graph. A path runs
    //   source -> s0 -> d0 <- s1 -> d1 <- s2 ... -> dk -> sink
    // where each "<-" moves an existing seat of that domain off a scenario so the scenario can
    // take a seat of the next domain instead. Scenarios and domains are visited in random order
    // so repeated exams over the same scenarios do not always settle on the same grid.
    const augment = () => {
        const prev = new Map();
        const seen = new Set();
        const queue = [];
        shuffled(chosen).forEach(s => {
            if (blockUsed(s) < blockSizes[s]) {
                queue.push(['s', s]);
                seen.add('s' + s);
            }
        });
        while (queue.length) {
            const [kind, node] = queue.shift();
            if (kind === 's') {
                for (const d of shuffled(DOMAINS_LIST)) {
                    if (seen.has('d' + d) || cells[node][d] >= (avail[node][d] || 0)) continue;
                    seen.add('d' + d);
                    prev.set('d' + d, node);
                    if (domainUsed(d) < quotas[d]) {
                        // Walk back, applying +1 on forward edges and -1 on reverse edges.
                        let dom = d;
                        let sc = node;
                        while (true) {
                            cells[sc][dom]++;
                            const back = prev.get('s' + sc);
                            if (back === undefined) return true;
                            cells[sc][back]--;
                            dom = back;
                            sc = prev.get('d' + back);
                        }
                    }
                    queue.push(['d', d]);
                }
            } else {
                for (const s of shuffled(chosen)) {
                    if (seen.has('s' + s) || cells[s][node] <= 0) continue;
                    seen.add('s' + s);
                    prev.set('s' + s, node);
                    queue.push(['s', s]);
                }
            }
        }
        return false;
    };
    while (augment()) { /* keep rerouting until no path remains */ }

    const placed = chosen.reduce((sum, s) => sum + blockUsed(s), 0);
    return { cells, placed };
}

function choose(arr, k) {
    if (k === 0) return [[]];
    if (arr.length < k) return [];
    const [head, ...rest] = arr;
    return [...choose(rest, k - 1).map(c => [head, ...c]), ...choose(rest, k)];
}

// Build a scenario exam the way the guide describes the live one: 4 of the 6 scenarios, about
// 15 questions framed by each, and the five domains in blueprint proportion (16/11/12/12/9 at
// 60 items) — the guide's weights are "the approximate proportion of scored items drawn from
// each domain", whichever scenarios come up.
//
// Which scenarios can supply which domains depends on how the bank is tagged, and a
// combination with no Prompt Engineering in any of its pools cannot produce a blueprint exam.
// So the 4 scenarios are drawn at random from the combinations that can reproduce the
// blueprint exactly, falling back to the closest combinations only if none can.
//
// Blocks stay contiguous — the live exam frames a run of questions with one scenario, and
// answering them together is the thing this mode exists to rehearse.
//
// Returns { questions, scenarioOrder }.
function drawScenarioExam(questionCount) {
    const pools = {};
    SCENARIO_IDS.forEach(id => pools[id] = []);
    EXAM_QUESTIONS.forEach(q => {
        const scenario = getQuestionScenario(q);
        // A question with no recognized domain is out of scope and never drawn, exactly as
        // in the domain-weighted draw.
        if (scenario && DOMAIN_WEIGHTS[getQuestionDomain(q)]) pools[scenario].push(q);
    });

    const avail = {};
    const byScenarioDomain = {};
    SCENARIO_IDS.forEach(id => {
        avail[id] = {};
        byScenarioDomain[id] = {};
        pools[id].forEach(q => {
            const d = getQuestionDomain(q);
            (byScenarioDomain[id][d] = byScenarioDomain[id][d] || []).push(q);
            avail[id][d] = (avail[id][d] || 0) + 1;
        });
    });

    const stocked = SCENARIO_IDS.filter(id => pools[id].length > 0);
    const perExam = Math.min(SCENARIOS_PER_EXAM, stocked.length);
    if (!perExam) return { questions: [], scenarioOrder: [] };

    const quotas = getDomainTargets(questionCount);
    // Seats are allocated against task-capped supply: a cell counts at most `cap` questions per
    // task statement. Some cells are one objective deep — Scenario 5's Claude Code pool is all
    // task 3.6 — and allocating against raw counts let such a cell take 6-7 seats of the same
    // lesson. Capping makes the max-flow route those seats to a scenario with more objectives
    // instead. Each combination uses the tightest cap that still places every seat, so the cap
    // never removes a combination from the draw.
    const cappedAvail = cap => {
        const out = {};
        SCENARIO_IDS.forEach(id => {
            out[id] = {};
            Object.entries(byScenarioDomain[id]).forEach(([d, qs]) => {
                const perTask = {};
                qs.forEach(q => perTask[taskKey(q)] = (perTask[taskKey(q)] || 0) + 1);
                out[id][d] = Object.values(perTask).reduce((sum, n) => sum + Math.min(n, cap), 0);
            });
        });
        return out;
    };
    // Unseen supply per cell, counting at most UNSEEN_TASK_CAP per task statement, so routing
    // seats toward new questions cannot pile one objective onto the exam.
    const UNSEEN_TASK_CAP = 3;
    const unseenAvail = {};
    SCENARIO_IDS.forEach(id => {
        unseenAvail[id] = {};
        Object.entries(byScenarioDomain[id]).forEach(([d, qs]) => {
            const perTask = {};
            qs.filter(q => latestGrade(q.id) === undefined)
                .forEach(q => perTask[taskKey(q)] = (perTask[taskKey(q)] || 0) + 1);
            unseenAvail[id][d] = Object.values(perTask).reduce((sum, n) => sum + Math.min(n, UNSEEN_TASK_CAP), 0);
        });
    });
    const TASK_CAPS = [2, 3, 4, 5, Infinity];
    const availByCap = TASK_CAPS.map(cap => cap === Infinity ? avail : cappedAvail(cap));
    const plans = choose(stocked, perExam).map(combo => {
        const sizes = largestRemainder(questionCount, shuffled(combo).map(id => ({ key: id, weight: 1 })));
        let plan;
        for (const a of availByCap) {
            plan = { combo, sizes, ...allocateScenarioSeats(combo, sizes, quotas, a) };
            if (plan.placed === questionCount) break;
        }
        // Reroute seats toward never-tested questions: first place as many seats as the
        // unseen supply can fill, then fill the rest of each block and quota from whatever is
        // left. Kept only if it still places every seat the plain plan placed.
        const first = allocateScenarioSeats(combo, sizes, quotas, unseenAvail);
        const restQuotas = {}, restSizes = {}, restAvail = {};
        DOMAINS_LIST.forEach(d => restQuotas[d] = (quotas[d] || 0) - combo.reduce((n, id) => n + first.cells[id][d], 0));
        SCENARIO_IDS.forEach(id => {
            restAvail[id] = {};
            DOMAINS_LIST.forEach(d => restAvail[id][d] = (avail[id][d] || 0) - (first.cells[id] ? first.cells[id][d] : 0));
        });
        combo.forEach(id => restSizes[id] = sizes[id] - DOMAINS_LIST.reduce((n, d) => n + first.cells[id][d], 0));
        const rest = allocateScenarioSeats(combo, restSizes, restQuotas, restAvail);
        if (first.placed + rest.placed >= plan.placed) {
            const cells = {};
            combo.forEach(id => {
                cells[id] = {};
                DOMAINS_LIST.forEach(d => cells[id][d] = first.cells[id][d] + rest.cells[id][d]);
            });
            plan = { combo, sizes, cells, placed: first.placed + rest.placed };
        }
        return plan;
    });
    const best = Math.max(...plans.map(p => p.placed));
    // Among the combinations that place every seat, prefer the ones whose seats can be filled
    // with the most never-tested questions, so the scenario choice also works through the bank.
    const unseenSeats = p => p.combo.reduce((sum, id) => sum + DOMAINS_LIST.reduce((n, d) =>
        n + Math.min(p.cells[id][d] || 0, unseenAvail[id][d] || 0), 0), 0);
    const placedBest = plans.filter(p => p.placed === best);
    const mostUnseen = Math.max(...placedBest.map(unseenSeats));
    const plan = shuffled(placedBest.filter(p => unseenSeats(p) === mostUnseen))[0];
    const chosen = shuffled(plan.combo);

    const budget = multiResponseBudget(questionCount);
    const taken = new Set();
    const taskUse = {};
    const questions = [];
    chosen.forEach((id, i) => {
        // Spread the multiple-response allowance over the blocks so one scenario cannot take it all.
        const blockBudget = { left: Math.floor(budget.left / (chosen.length - i)) };
        const spent = blockBudget.left;
        const block = [];
        DOMAINS_LIST.forEach(d => {
            const want = plan.cells[id][d];
            if (want) block.push(...takeWithResponseCap(orderByCoverage(byScenarioDomain[id][d]), want, blockBudget, taken, taskUse));
        });

        // Only reached when the bank cannot reproduce the blueprint: fill the block from
        // whatever else the scenario holds rather than shorten the exam.
        if (block.length < plan.sizes[id]) {
            block.push(...takeWithResponseCap(orderByCoverage(pools[id]), plan.sizes[id] - block.length, blockBudget, taken, taskUse));
        }

        budget.left -= spent - blockBudget.left;
        questions.push(...shuffled(block));
    });

    return { questions, scenarioOrder: chosen };
}

// Return a copy of `question` with its options in a fresh random order and `correct` remapped
// through the same permutation. Sat repeatedly, a fixed option order lets an exam be answered
// from position rather than reasoning, which quietly inflates the coverage statistics.
//
// The copy matters: EXAM_QUESTIONS is shared with flashcards, browse and the study partner, so
// the source array is never reordered in place. `id` is preserved, which is what bookmarks,
// mastery and examGrades are keyed on.
function withShuffledOptions(question) {
    const order = shuffled(question.options.map((_, i) => i));
    const position = new Map(order.map((original, next) => [original, next]));
    const correct = isMultiResponse(question)
        ? question.correct.map(i => position.get(i)).sort((a, b) => a - b)
        : position.get(question.correct);

    const shuffledQuestion = { ...question, options: order.map(i => question.options[i]), correct };

    // optionNotes is parallel to options, so it has to travel through the same permutation —
    // otherwise every note would end up attached to whichever option took its old position.
    if (Array.isArray(question.optionNotes)) {
        shuffledQuestion.optionNotes = order.map(i => question.optionNotes[i]);
    }

    return shuffledQuestion;
}

// A question's current result: its latest answer, from a drill or from an exam. An exam
// answer deletes the drill result (see recordExamGrade), so whichever is newer wins.
function latestGrade(id) {
    return state.drillGrades[id] !== undefined ? state.drillGrades[id] : state.examGrades[id];
}

// How much of the bank has been seen under exam conditions.
function getCoverage() {
    const tested = EXAM_QUESTIONS.filter(q => latestGrade(q.id) !== undefined).length;
    const missed = EXAM_QUESTIONS.filter(q => latestGrade(q.id) === 1).length;
    return { tested, missed, total: EXAM_QUESTIONS.length };
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    loadLocalStorage();
    initNavigation();
    initStudyPlan();
    initFlashcards();
    initMockExams();
    initCheatSheets();
    initStudyBuddy();
    initProgressBackup();
    
    updateDashboardStats();
    
    // Keep Study Partner greeting count in sync with actual pool size
    const buddyCountEl = document.getElementById('buddy-q-count');
    if (buddyCountEl) buddyCountEl.textContent = EXAM_QUESTIONS.length;
    
    // Set active tab to dashboard
    switchTab('dashboard');
});

// --- Local Storage Functions ---
const ID_MAP_464 = {"2":1,"3":2,"7":3,"8":4,"9":5,"10":6,"11":7,"12":8,"16":9,"18":10,"19":11,"33":12,"34":13,"37":14,"41":15,"43":16,"44":17,"45":18,"48":19,"49":20,"51":21,"52":22,"54":23,"57":24,"59":25,"60":26,"69":27,"74":28,"81":29,"83":30,"90":31,"98":32,"104":33,"108":34,"113":35,"114":36,"116":37,"117":38,"122":39,"138":40,"141":41,"143":42,"144":43,"146":44,"147":45,"158":46,"161":47,"166":48,"167":49,"168":50,"169":51,"170":52,"171":53,"176":54,"177":55,"178":56,"179":57,"180":58,"181":59,"182":60,"183":61,"184":62,"185":63,"186":64,"187":65,"188":66,"189":67,"190":68,"191":69,"202":70,"203":71,"204":72,"206":73,"209":74,"210":75,"211":76,"212":77,"213":78,"214":79,"215":80,"216":81,"217":82,"218":83,"219":84,"220":85,"221":86,"222":87,"223":88,"224":89,"225":90,"226":91,"227":92,"228":93,"229":94,"230":95,"231":96,"232":97,"233":98,"234":99,"235":100,"236":101,"237":102,"238":103,"239":104,"240":105,"241":106,"242":107,"243":108,"244":109,"245":110,"246":111,"247":112,"248":113,"249":114,"250":115,"251":116,"252":117,"253":118,"254":119,"255":120,"256":121,"257":122,"258":123,"260":124,"261":125,"262":126,"263":127,"264":128,"265":129,"266":130,"267":131,"268":132,"269":133,"270":134,"271":135,"272":136,"273":137,"274":138,"275":139,"276":140,"277":141,"278":142,"279":143,"280":144,"281":145,"282":146,"283":147,"284":148,"285":149,"286":150,"287":151,"288":152,"289":153,"290":154,"291":155,"292":156,"293":157,"294":158,"295":159,"296":160,"297":161,"298":162,"299":163,"300":164,"301":165,"302":166,"303":167,"304":168,"305":169,"306":170,"307":171,"308":172,"309":173,"310":174,"311":175,"312":176,"313":177,"314":178,"315":179,"316":180,"317":181,"318":182,"319":183,"320":184,"321":185,"322":186,"323":187,"324":188,"325":189,"326":190,"327":191,"329":192,"330":193,"331":194,"332":195,"333":196,"334":197,"335":198,"336":199,"339":200,"340":201,"341":202,"342":203,"343":204,"344":205,"345":206,"346":207,"347":208,"348":209,"349":210,"350":211,"351":212,"352":213,"353":214,"354":215,"355":216,"356":217,"359":218,"360":219,"361":220,"362":221,"363":222,"364":223,"365":224,"366":225,"367":226,"368":227,"369":228,"370":229,"371":230,"372":231,"373":232,"374":233,"375":234,"376":235,"377":236,"378":237,"379":238,"380":239,"381":240,"382":241,"383":242,"384":243,"385":244,"386":245,"387":246,"388":247,"389":248,"390":249,"391":250,"392":251,"393":252,"394":253,"395":254,"396":255,"397":256,"398":257,"399":258,"400":259,"401":260,"402":261,"403":262,"404":263,"405":264,"406":265,"411":266,"412":267,"413":268,"414":269,"415":270,"416":271,"417":272,"418":273,"419":274,"420":275,"421":276,"422":277,"423":278,"424":279,"425":280,"426":281,"427":282,"428":283,"429":284,"430":285,"431":286,"432":287,"433":288,"434":289,"436":290,"438":291,"439":292,"441":293,"443":294,"444":295,"445":296,"446":297,"447":298,"448":299,"449":300,"450":301,"451":302,"452":303,"453":304,"454":305,"455":306,"456":307,"457":308,"458":309,"459":310,"460":311,"461":312,"462":313,"463":314,"464":315,"466":316,"467":317,"468":318,"469":319,"470":320,"471":321,"472":322,"473":323,"474":324,"475":325,"476":326,"477":327,"478":328,"479":329,"480":330,"481":331,"483":332,"484":333,"485":334,"487":335,"488":336,"489":337,"490":338,"491":339,"492":340,"493":341,"494":342,"495":343,"496":344,"497":345,"498":346,"499":347,"500":348,"501":349,"502":350,"503":351,"504":352,"505":353,"506":354,"507":355,"508":356,"509":357,"510":358,"511":359,"512":360,"513":361,"514":362,"515":363,"516":364,"517":365,"518":366,"519":367,"520":368,"521":369,"522":370,"523":371,"524":372,"525":373,"526":374,"527":375,"528":376,"529":377,"530":378,"531":379,"532":380,"533":381,"534":382,"535":383,"536":384,"537":385,"538":386,"539":387,"540":388,"541":389,"542":390,"543":391,"544":392,"545":393,"546":394,"547":395,"548":396,"549":397,"550":398,"551":399,"552":400,"553":401,"554":402,"555":403,"556":404,"557":405,"558":406,"559":407,"561":408,"562":409,"563":410,"564":411,"565":412,"566":413,"567":414,"568":415,"569":416,"570":417,"571":418,"572":419,"573":420,"574":421,"575":422,"576":423,"577":424,"578":425,"579":426,"580":427,"581":428,"582":429,"583":430,"584":431,"585":432,"586":433,"587":434,"588":435,"589":436,"590":437,"591":438,"592":439,"593":440,"594":441,"595":442,"596":443,"597":444,"598":445,"599":446,"600":447,"601":448,"602":449,"603":450,"604":451,"605":452,"606":453,"607":454,"608":455,"609":456,"610":457,"611":458,"612":459,"613":460,"614":461,"615":462,"616":463,"617":464};

function migrateRenumberedIds() {
    if (localStorage.getItem('study_ids_renumbered_464')) return;
    const remapObj = (obj) => {
        const next = {};
        Object.entries(obj || {}).forEach(([k, v]) => {
            const mapped = ID_MAP_464[k];
            if (mapped !== undefined) next[mapped] = v;
        });
        return next;
    };
    state.bookmarks = remapObj(state.bookmarks);
    state.mastered = remapObj(state.mastered);
    state.grades = remapObj(state.grades);
    state.examGrades = remapObj(state.examGrades);
    state.drillGrades = remapObj(state.drillGrades);

    const byText = new Map(EXAM_QUESTIONS.map(q => [q.question, q.id]));
    (state.examAttempts || []).forEach(attempt => {
        (attempt.questions || []).forEach(q => {
            const byStem = byText.get(q.question);
            if (byStem !== undefined) q.id = byStem;
            else if (ID_MAP_464[q.id] !== undefined) q.id = ID_MAP_464[q.id];
        });
    });

    saveToStorage('study_bookmarks', state.bookmarks);
    saveToStorage('study_mastered', state.mastered);
    saveToStorage('study_grades', state.grades);
    saveToStorage('study_exam_grades', state.examGrades);
    saveToStorage('study_exam_attempts', state.examAttempts);
    localStorage.setItem('study_ids_renumbered_464', '1');
}

function loadLocalStorage() {
    state.studyTasks = JSON.parse(localStorage.getItem('study_tasks')) || {};
    state.bookmarks = JSON.parse(localStorage.getItem('study_bookmarks')) || {};
    state.mastered = JSON.parse(localStorage.getItem('study_mastered')) || {};
    state.grades = JSON.parse(localStorage.getItem('study_grades')) || {};
    state.examGrades = JSON.parse(localStorage.getItem('study_exam_grades')) || {};
    state.drillGrades = JSON.parse(localStorage.getItem('study_drill_grades')) || {};
    state.examScores = JSON.parse(localStorage.getItem('study_exam_scores')) || [];
    state.examAttempts = JSON.parse(localStorage.getItem('study_exam_attempts')) || [];

    migrateRenumberedIds();
    backfillExamGrades();
    repairSkippedGrades();
    calculateStreak();
}

// Submitting an exam used to record every unanswered question as wrong, so one abandoned
// attempt could mark dozens of questions "wrong" that were never actually answered. Replay
// the saved attempts once, oldest first, and make each question's grade its most recent
// *answered* result. Questions that were only ever skipped go back to unseen, and the
// "needs review" flag and mastery the skip set on them are cleared with it. Questions with
// no attempt record are left exactly as they are.
function repairSkippedGrades() {
    if (localStorage.getItem('study_skipped_grades_repaired')) return;
    if (state.examAttempts && state.examAttempts.length) {
        const { answered, skipped } = replayAttempts(state.examAttempts);

        skipped.forEach(id => {
            if (id in answered) return;
            delete state.examGrades[id];
            delete state.mastered[id];
            delete state.bookmarks[id];
        });
        Object.entries(answered).forEach(([id, isCorrect]) => {
            if (state.examGrades[id] === 1 && isCorrect) state.bookmarks[id] = false;
            state.examGrades[id] = isCorrect ? 5 : 1;
            state.mastered[id] = isCorrect;
        });

        saveToStorage('study_exam_grades', state.examGrades);
        saveToStorage('study_mastered', state.mastered);
        saveToStorage('study_bookmarks', state.bookmarks);
    }
    localStorage.setItem('study_skipped_grades_repaired', '1');
}

// Walk saved attempts oldest first. `answered` maps each question id to whether its most
// recent *answered* appearance was correct; `skipped` holds every id that was left blank
// at least once (it may also be in `answered`).
function replayAttempts(attempts) {
    const answered = {};
    const skipped = new Set();
    attempts.forEach(attempt => {
        (attempt.questions || []).forEach((q, idx) => {
            const selection = (attempt.userSelections || {})[idx];
            if (hasSelection(selection)) answered[q.id] = isSelectionCorrect(q, selection);
            else skipped.add(q.id);
        });
    });
    return { answered, skipped };
}

// Remove an attempt from history and take its answers out of mastery. Each question it
// contained falls back to its result in the remaining attempts, or to unseen if no other
// attempt answered it. The attempt's score leaves the average too.
function deleteExamAttempt(attemptIdx) {
    const attempt = state.examAttempts[attemptIdx];
    if (!attempt) return;
    const label = `${attempt.dateStr || new Date(attempt.timestamp).toLocaleString()} (${attempt.earnedPoints}/${attempt.totalQuestions})`;
    if (!confirm(`Delete the ${label} attempt? Its answers stop counting toward mastery and the gap analysis. This cannot be undone.`)) return;

    state.examAttempts.splice(attemptIdx, 1);
    // examScores predates attempt records and is not index-aligned with them, so remove the
    // most recent matching score rather than the one at this index.
    const scoreIdx = state.examScores.lastIndexOf(attempt.score);
    if (scoreIdx !== -1) state.examScores.splice(scoreIdx, 1);

    const { answered } = replayAttempts(state.examAttempts);
    (attempt.questions || []).forEach(q => {
        if (q.id in answered) {
            const isCorrect = answered[q.id];
            state.examGrades[q.id] = isCorrect ? 5 : 1;
            state.mastered[q.id] = isCorrect;
            state.bookmarks[q.id] = !isCorrect;
        } else {
            delete state.examGrades[q.id];
            delete state.mastered[q.id];
            delete state.bookmarks[q.id];
        }
    });

    saveToStorage('study_exam_attempts', state.examAttempts);
    saveToStorage('study_exam_scores', state.examScores);
    saveToStorage('study_exam_grades', state.examGrades);
    saveToStorage('study_mastered', state.mastered);
    saveToStorage('study_bookmarks', state.bookmarks);
    renderExamHistory();
    updateDashboardStats();
}

// Legacy attempts are bare scores with no question record, so deleting one only removes it
// from the history and the average.
function deleteLegacyScore(scoreIdx) {
    if (!confirm(`Delete legacy attempt ${scoreIdx + 1} (${state.examScores[scoreIdx]}%)? This cannot be undone.`)) return;
    state.examScores.splice(scoreIdx, 1);
    saveToStorage('study_exam_scores', state.examScores);
    renderExamHistory();
    updateDashboardStats();
}

// Exam grades used to be mixed in with flashcard grades. Rebuild them from the saved
// attempt history, which records the questions and the answers given, so past exams still
// count toward domain readiness for anyone upgrading with existing progress.
function backfillExamGrades() {
    if (Object.keys(state.examGrades).length > 0) return;
    if (!state.examAttempts || !state.examAttempts.length) return;

    state.examAttempts.forEach(attempt => {
        (attempt.questions || []).forEach((q, idx) => {
            const selection = (attempt.userSelections || {})[idx];
            if (!hasSelection(selection)) return;
            state.examGrades[q.id] = isSelectionCorrect(q, selection) ? 5 : 1;
        });
    });
    saveToStorage('study_exam_grades', state.examGrades);
}

function calculateStreak() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const lastVisitStr = localStorage.getItem('study_last_visit');
    let streak = parseInt(localStorage.getItem('study_streak')) || 0;
    
    if (!lastVisitStr) {
        streak = 1;
        localStorage.setItem('study_last_visit', today.toISOString());
        localStorage.setItem('study_streak', streak);
    } else {
        const lastVisit = new Date(lastVisitStr);
        lastVisit.setHours(0, 0, 0, 0);
        
        const diffTime = today.getTime() - lastVisit.getTime();
        const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
            streak += 1;
            localStorage.setItem('study_last_visit', today.toISOString());
            localStorage.setItem('study_streak', streak);
        } else if (diffDays > 1) {
            streak = 1;
            localStorage.setItem('study_last_visit', today.toISOString());
            localStorage.setItem('study_streak', streak);
        } else if (diffDays === 0) {
            if (streak === 0) streak = 1;
        }
    }
    
    state.streakCount = streak;
    document.getElementById('streak-count').textContent = state.streakCount;
}

function saveToStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// --- Progress Export / Import ---
const STUDY_STORAGE_PREFIX = 'study_';

function safeJsonParse(str, fallback) {
    if (typeof str !== 'string' || !str) return fallback;
    try {
        const parsed = JSON.parse(str);
        return parsed === null || parsed === undefined ? fallback : parsed;
    } catch {
        return fallback;
    }
}

function collectStudyStorage() {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(STUDY_STORAGE_PREFIX)) {
            data[key] = localStorage.getItem(key);
        }
    }
    return data;
}

function buildExportPayload() {
    return {
        format: 'ccarf-study-backup',
        version: 1,
        exportedAt: new Date().toISOString(),
        data: collectStudyStorage()
    };
}

function exportProgress() {
    const payload = buildExportPayload();
    const json = JSON.stringify(payload, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const now = new Date();
    const stamp = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, '0'),
        String(now.getDate()).padStart(2, '0')
    ].join('-');

    const link = document.createElement('a');
    link.href = url;
    link.download = `ccarf-study-backup-${stamp}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function parseBackupData(rawText) {
    const parsed = safeJsonParse(rawText, null);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;

    const source = (parsed.format === 'ccarf-study-backup' && parsed.data && typeof parsed.data === 'object' && !Array.isArray(parsed.data))
        ? parsed.data
        : (parsed.data && typeof parsed.data === 'object' && !Array.isArray(parsed.data) ? parsed.data : parsed);

    const normalized = {};
    Object.entries(source).forEach(([key, value]) => {
        if (!key.startsWith(STUDY_STORAGE_PREFIX) || value === null || value === undefined) return;
        normalized[key] = typeof value === 'string' ? value : JSON.stringify(value);
    });

    return Object.keys(normalized).length > 0 ? normalized : null;
}

function attemptKey(attempt) {
    if (attempt && attempt.id) return String(attempt.id);
    return `${attempt && attempt.timestamp ? attempt.timestamp : 0}:${attempt ? attempt.score : ''}:${attempt ? attempt.totalQuestions : ''}`;
}

function mergeStudyStorage(incomingData) {
    const existingData = collectStudyStorage();

    const existingAttempts = safeJsonParse(existingData.study_exam_attempts, []);
    const incomingAttempts = safeJsonParse(incomingData.study_exam_attempts, []);
    const seen = new Set();
    const mergedAttempts = [];
    let addedAttempts = 0;

    (Array.isArray(existingAttempts) ? existingAttempts : []).forEach(a => {
        const key = attemptKey(a);
        if (!seen.has(key)) {
            seen.add(key);
            mergedAttempts.push(a);
        }
    });
    (Array.isArray(incomingAttempts) ? incomingAttempts : []).forEach(a => {
        const key = attemptKey(a);
        if (!seen.has(key)) {
            seen.add(key);
            mergedAttempts.push(a);
            addedAttempts += 1;
        }
    });
    mergedAttempts.sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0));

    const existingScores = safeJsonParse(existingData.study_exam_scores, []);
    const incomingScores = safeJsonParse(incomingData.study_exam_scores, []);
    const existingLegacy = Array.isArray(existingScores)
        ? existingScores.slice(0, Math.max(0, existingScores.length - (Array.isArray(existingAttempts) ? existingAttempts.length : 0)))
        : [];
    const incomingLegacy = Array.isArray(incomingScores)
        ? incomingScores.slice(0, Math.max(0, incomingScores.length - (Array.isArray(incomingAttempts) ? incomingAttempts.length : 0)))
        : [];
    const legacyScores = existingLegacy.length >= incomingLegacy.length ? existingLegacy : incomingLegacy;
    const mergedScores = [...legacyScores, ...mergedAttempts.map(a => a.score)];

    const existingTasks = safeJsonParse(existingData.study_tasks, {});
    const incomingTasks = safeJsonParse(incomingData.study_tasks, {});
    const mergedTasks = { ...incomingTasks, ...existingTasks };
    Object.keys(mergedTasks).forEach(k => {
        mergedTasks[k] = Boolean((existingTasks && existingTasks[k]) || (incomingTasks && incomingTasks[k]));
    });

    const existingGrades = safeJsonParse(existingData.study_grades, {});
    const incomingGrades = safeJsonParse(incomingData.study_grades, {});
    const mergedGrades = { ...incomingGrades, ...existingGrades };

    const existingBookmarks = safeJsonParse(existingData.study_bookmarks, {});
    const incomingBookmarks = safeJsonParse(incomingData.study_bookmarks, {});
    const mergedBookmarks = { ...incomingBookmarks, ...existingBookmarks };

    const existingMastered = safeJsonParse(existingData.study_mastered, {});
    const incomingMastered = safeJsonParse(incomingData.study_mastered, {});
    const mergedMastered = { ...incomingMastered, ...existingMastered };

    const existingExamGrades = safeJsonParse(existingData.study_exam_grades, {});
    const incomingExamGrades = safeJsonParse(incomingData.study_exam_grades, {});
    const mergedExamGrades = { ...incomingExamGrades, ...existingExamGrades };

    const mergedDrill = { ...safeJsonParse(incomingData.study_drill_grades, {}), ...safeJsonParse(existingData.study_drill_grades, {}) };
    const { answered } = replayAttempts(mergedAttempts);
    Object.entries(answered).forEach(([id, isCorrect]) => {
        mergedExamGrades[id] = isCorrect ? 5 : 1;
        mergedMastered[id] = isCorrect;
        mergedBookmarks[id] = !isCorrect;
    });

    const existingStreak = parseInt(existingData.study_streak, 10) || 0;
    const incomingStreak = parseInt(incomingData.study_streak, 10) || 0;
    const mergedStreak = Math.max(existingStreak, incomingStreak);

    const existingVisit = existingData.study_last_visit;
    const incomingVisit = incomingData.study_last_visit;
    const existingVisitMs = existingVisit ? Date.parse(existingVisit) : NaN;
    const incomingVisitMs = incomingVisit ? Date.parse(incomingVisit) : NaN;
    let mergedVisit = existingVisit || incomingVisit || null;
    if (!Number.isNaN(existingVisitMs) && !Number.isNaN(incomingVisitMs)) {
        mergedVisit = incomingVisitMs > existingVisitMs ? incomingVisit : existingVisit;
    }

    saveToStorage('study_exam_attempts', mergedAttempts);
    saveToStorage('study_exam_scores', mergedScores);
    saveToStorage('study_tasks', mergedTasks);
    saveToStorage('study_grades', mergedGrades);
    saveToStorage('study_bookmarks', mergedBookmarks);
    saveToStorage('study_mastered', mergedMastered);
    saveToStorage('study_exam_grades', mergedExamGrades);
    saveToStorage('study_drill_grades', mergedDrill);
    if (mergedStreak > 0) localStorage.setItem('study_streak', String(mergedStreak));
    if (mergedVisit) localStorage.setItem('study_last_visit', mergedVisit);

    const inProgress = existingData[EXAM_PROGRESS_KEY] || incomingData[EXAM_PROGRESS_KEY];
    if (inProgress) localStorage.setItem(EXAM_PROGRESS_KEY, inProgress);

    if (existingData.study_ids_renumbered_464 || incomingData.study_ids_renumbered_464) {
        localStorage.setItem('study_ids_renumbered_464', '1');
    }
    if (existingData.study_skipped_grades_repaired || incomingData.study_skipped_grades_repaired) {
        localStorage.setItem('study_skipped_grades_repaired', '1');
    }

    return { mode: 'merge', totalAttempts: mergedAttempts.length, addedAttempts };
}

function replaceStudyStorage(incomingData) {
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(STUDY_STORAGE_PREFIX)) {
            keysToRemove.push(key);
        }
    }
    keysToRemove.forEach(key => localStorage.removeItem(key));
    Object.entries(incomingData).forEach(([key, value]) => {
        localStorage.setItem(key, value);
    });
    const attempts = safeJsonParse(incomingData.study_exam_attempts, []);
    return {
        mode: 'replace',
        totalAttempts: Array.isArray(attempts) ? attempts.length : 0
    };
}

function refreshAfterImport() {
    loadLocalStorage();
    renderStudyPlan();
    renderExamHistory();
    renderActiveCard();
    updateDashboardStats();
}

async function handleImportFile(file) {
    const rawText = await file.text();
    const incomingData = parseBackupData(rawText);
    if (!incomingData) {
        alert('Invalid backup file: no study progress data found.');
        return;
    }

    if (state.isExamActive) {
        const proceed = confirm('A mock exam is currently active. Importing progress will cancel it. Continue?');
        if (!proceed) return;
        cancelMockExam();
    }

    const incomingAttemptsList = safeJsonParse(incomingData.study_exam_attempts, []);
    const incomingAttempts = Array.isArray(incomingAttemptsList) ? incomingAttemptsList.length : 0;
    const hasLocalData =
        (state.examAttempts && state.examAttempts.length > 0) ||
        (state.examScores && state.examScores.length > 0) ||
        Object.keys(state.studyTasks || {}).length > 0;

    if (!hasLocalData) {
        const ok = confirm(`Import backup (${incomingAttempts} mock exam attempt${incomingAttempts === 1 ? '' : 's'})?`);
        if (!ok) return;
        const res = replaceStudyStorage(incomingData);
        refreshAfterImport();
        alert(`Imported ${res.totalAttempts} mock exam attempt${res.totalAttempts === 1 ? '' : 's'}.`);
        return;
    }

    const mergeChosen = confirm(
        `This browser already has ${state.examAttempts.length} saved exam attempt(s).\n\n` +
        `Click OK to MERGE the ${incomingAttempts} imported attempt(s) with your current progress, or Cancel to choose Replace / abort.`
    );
    if (mergeChosen) {
        const res = mergeStudyStorage(incomingData);
        refreshAfterImport();
        alert(`Merged progress: added ${res.addedAttempts} new attempt(s) (${res.totalAttempts} total).`);
        return;
    }

    const replaceChosen = confirm(
        `Replace ALL local progress on this browser with the imported backup instead? ` +
        `This overwrites your current ${state.examAttempts.length} attempt(s).`
    );
    if (!replaceChosen) return;
    const res = replaceStudyStorage(incomingData);
    refreshAfterImport();
    alert(`Replaced local progress (${res.totalAttempts} mock exam attempt${res.totalAttempts === 1 ? '' : 's'}).`);
}

function initProgressBackup() {
    const exportBtn = document.getElementById('export-progress-btn');
    const importBtn = document.getElementById('import-progress-btn');
    const importInput = document.getElementById('import-progress-input');

    if (exportBtn) {
        exportBtn.addEventListener('click', exportProgress);
    }
    if (importBtn && importInput) {
        importBtn.addEventListener('click', () => {
            importInput.value = '';
            importInput.click();
        });
        importInput.addEventListener('change', async () => {
            const file = importInput.files && importInput.files[0];
            if (!file) return;
            try {
                await handleImportFile(file);
            } finally {
                importInput.value = '';
            }
        });
    }
}

// --- Navigation ---
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const tabId = item.getAttribute('data-tab');
            switchTab(tabId);
        });
    });
}

function switchTab(tabId) {
    // Leaving mid-exam pauses it rather than throwing it away; it can be resumed from the
    // Mock Exams tab. Reviewing a past attempt has nothing to keep, so that just closes.
    if (state.isExamActive && tabId !== 'mockexams') {
        if (state.isExamReviewMode) cancelMockExam();
        else pauseMockExam();
    }

    state.activeTab = tabId;
    
    // Update active class on nav
    document.querySelectorAll('.nav-item').forEach(item => {
        if (item.getAttribute('data-tab') === tabId) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    
    // Show active pane
    document.querySelectorAll('.tab-pane').forEach(pane => {
        if (pane.id === tabId) {
            pane.classList.add('active');
        } else {
            pane.classList.remove('active');
        }
    });
    
    // Update headers
    const titleEl = document.getElementById('page-title');
    const subtitleEl = document.getElementById('page-subtitle');
    
    switch (tabId) {
        case 'dashboard':
            titleEl.textContent = 'Dashboard';
            subtitleEl.textContent = 'Your Claude Certified Architect Foundations prep center.';
            updateDashboardStats();
            break;
        case 'studyplan':
            titleEl.textContent = 'Study Plan & Gaps';
            subtitleEl.textContent = 'Hands-on preparation exercises and exam domain gap analysis.';
            renderStudyPlan();
            renderGapAnalysis();
            break;
        case 'flashcards':
            titleEl.textContent = 'Flashcards & Active Recall';
            subtitleEl.textContent = `Study ${EXAM_QUESTIONS.length} scenario-based architectural questions.`;
            resetFlashcardFilters();
            break;
        case 'mockexams':
            titleEl.textContent = 'Mock Exams';
            subtitleEl.textContent = 'Simulate timed, scenario-based exam conditions.';
            renderExamHistory();
            break;
        case 'cheatsheet':
            titleEl.textContent = 'Cheat Sheets';
            subtitleEl.textContent = 'Quick reference for key exam primitives and concepts.';
            break;
        case 'buddy':
            titleEl.textContent = 'Study Partner';
            subtitleEl.textContent = 'Ask questions, get explanations, and run mini-quizzes.';
            break;
    }
}

// --- Dashboard Logic ---
function updateDashboardStats() {
    // Progress is keyed by question id and outlives the questions themselves — pruning
    // the bank leaves orphaned entries behind. Count only ids that still exist, or the
    // headline number drifts above what the domain bars can account for.
    const liveIds = new Set(EXAM_QUESTIONS.map(q => q.id));

    // Mastery means "latest answer was correct" (exam or MCQ drill). Flip/recall self-grading is
    // practice, not evidence, so it does not count here.
    const masteredCount = EXAM_QUESTIONS.filter(q => latestGrade(q.id) === 5).length;
    document.getElementById('stats-mastered').textContent = `${masteredCount} / ${EXAM_QUESTIONS.length}`;
    
    const totalTasks = 16; // 4 tasks per exercise * 4 exercises
    const completedTasks = Object.values(state.studyTasks).filter(Boolean).length;
    document.getElementById('stats-plan-completed').textContent = `${completedTasks} / ${totalTasks}`;
    
    const avgScoreEl = document.getElementById('stats-avg-score');
    if (state.examScores.length > 0) {
        const sum = state.examScores.reduce((a, b) => a + b, 0);
        const avg = Math.round(sum / state.examScores.length);
        avgScoreEl.textContent = `${avg}%`;
    } else {
        avgScoreEl.textContent = '-%';
    }
    
    // Same orphan problem as mastered: renderWeakSpotsList() draws from EXAM_QUESTIONS,
    // so the count must be restricted to live ids or it won't match the list beneath it.
    const bookmarkCount = Object.keys(state.bookmarks)
        .filter(id => state.bookmarks[id] && liveIds.has(Number(id))).length;
    document.getElementById('weak-spots-count').textContent = bookmarkCount;
    renderWeakSpotsList();
    
    // Overall readiness bar calculation
    const checklistProgress = completedTasks / totalTasks;
    const flashcardProgress = masteredCount / EXAM_QUESTIONS.length;
    const overallProgress = Math.round((checklistProgress * 40 + flashcardProgress * 60));
    
    document.getElementById('total-progress-percent').textContent = `${overallProgress}%`;
    document.getElementById('total-progress-fill').style.width = `${overallProgress}%`;
    
    // Domain mastery calculations
    const domainScores = {};
    const domainCounts = {};
    
    DOMAINS_LIST.forEach(d => {
        domainScores[d] = 0;
        domainCounts[d] = 0;
    });
    
    // Score only the questions actually attempted. Dividing by the whole pool would make
    // "never seen" and "answered wrong" both read 0%, which is the difference between
    // needing to study a domain and needing to restudy it.
    const domainAttempted = {};
    DOMAINS_LIST.forEach(d => domainAttempted[d] = 0);

    EXAM_QUESTIONS.forEach(q => {
        const d = getQuestionDomain(q);
        if (!(d in domainCounts)) return;
        domainCounts[d]++;

        // Domain readiness uses each question's latest answer, from an exam or a drill.
        const grade = latestGrade(q.id);
        if (grade === undefined) return;

        domainAttempted[d]++;
        if (grade === 5) domainScores[d] += 100;
    });

    DOMAINS_LIST.forEach((d, index) => {
        const pool = domainCounts[d];
        const attempted = domainAttempted[d];
        const accuracy = attempted > 0 ? Math.round(domainScores[d] / attempted) : 0;

        const barFill = document.getElementById(`mastery-bar-${index}`);
        const valText = document.getElementById(`mastery-val-${index}`);
        if (!barFill || !valText) return;

        if (attempted === 0) {
            barFill.style.width = '0%';
            valText.textContent = `not tested · 0/${pool}`;
            return;
        }

        barFill.style.width = `${accuracy}%`;
        valText.textContent = `${accuracy}% · ${attempted}/${pool} tested`;

        if (accuracy >= 85) {
            barFill.style.backgroundColor = 'var(--success)';
        } else if (accuracy >= 50) {
            barFill.style.backgroundColor = 'var(--accent-orange)';
        } else {
            barFill.style.backgroundColor = 'var(--danger)';
        }
    });

    renderGapAnalysis();
}

// The mock exam's pass line. The real exam reports a scaled score (pass at 720 of 100–1,000)
// that is not a straight percentage, so 72% correct is a stand-in, not a conversion.
const PASS_LINE = 72;

// Below this many graded questions a domain's percentage is noise, so the gap card asks for
// more data instead of passing a verdict on it.
const GAP_MIN_ATTEMPTS = 5;

// Rank domains by how many exam questions they are likely to cost you: the shortfall below
// the pass line times the number of items the domain gets on a 60-question exam. A 10-point
// gap in Agentic (16 items) outranks the same gap in Context (9 items), which is the
// trade-off the blueprint weights describe. Reads the same exam grades as the mastery bars,
// so the two cards can never disagree.
function renderGapAnalysis() {
    const body = document.getElementById('gap-analysis-body');
    const tip = document.getElementById('gap-analysis-tip');
    if (!body || !tip) return;

    const rows = DOMAINS_LIST.map(d => ({ domain: d, attempted: 0, correct: 0, tasks: {} }));
    const byDomain = Object.fromEntries(rows.map(r => [r.domain, r]));

    EXAM_QUESTIONS.forEach(q => {
        const row = byDomain[getQuestionDomain(q)];
        const grade = latestGrade(q.id);
        if (!row || grade === undefined) return;
        row.attempted++;
        if (grade === 5) row.correct++;
        if (q.task) {
            const t = row.tasks[q.task] = row.tasks[q.task] || { attempted: 0, correct: 0 };
            t.attempted++;
            if (grade === 5) t.correct++;
        }
    });

    rows.forEach(r => {
        const examItems = DOMAIN_WEIGHTS[r.domain] * SCENARIO_EXAM_SIZE / 100;
        r.measured = r.attempted >= GAP_MIN_ATTEMPTS;
        r.accuracy = r.attempted ? Math.round(r.correct / r.attempted * 100) : 0;
        r.questionsShort = r.measured ? Math.max(0, PASS_LINE - r.accuracy) / 100 * examItems : 0;
        if (!r.measured) r.badge = ['medium', 'Needs data'];
        else if (r.accuracy < 60) r.badge = ['high', 'Big gap'];
        else if (r.accuracy < PASS_LINE) r.badge = ['medium', 'Below pass'];
        else if (r.accuracy < 80) r.badge = ['low', 'Just above'];
        else r.badge = ['low', 'On track'];
    });

    // Measured shortfalls first, biggest cost first; then domains without enough data, which
    // are an unknown risk; then domains already at or above the pass line.
    const tier = r => r.questionsShort > 0 ? 0 : (!r.measured ? 1 : 2);
    rows.sort((a, b) => tier(a) - tier(b) || b.questionsShort - a.questionsShort
        || DOMAIN_WEIGHTS[b.domain] - DOMAIN_WEIGHTS[a.domain]);

    body.innerHTML = rows.map(r => `
        <tr>
            <td>${escapeHtml(DOMAIN_SHORT[r.domain])} (${DOMAIN_WEIGHTS[r.domain]}%)</td>
            <td>${r.attempted ? `${r.accuracy}% <span style="color: var(--text-muted); font-size: 0.75rem;">· ${r.attempted} tested</span>` : '<span style="color: var(--text-muted);">—</span>'}</td>
            <td><span class="gap-badge ${r.badge[0]}">${r.badge[1]}</span></td>
            <td><button type="button" class="step-link drill" data-drill-domain="${escapeHtml(r.domain)}" title="Practice ${escapeHtml(r.domain)} questions">🎯 Drill</button></td>
        </tr>`).join('');

    const focus = rows[0];
    if (!rows.some(r => r.attempted)) {
        tip.innerHTML = '💡 <strong>No data yet:</strong> sit a Scenario Exam and this card will rank your domains by how far each is below the pass line.';
    } else if (focus.questionsShort > 0) {
        const weakTasks = Object.entries(focus.tasks)
            .filter(([, t]) => t.attempted >= 3)
            .map(([id, t]) => ({ id, ...t, accuracy: Math.round(t.correct / t.attempted * 100) }))
            .sort((a, b) => a.accuracy - b.accuracy)
            .slice(0, 2)
            .filter(t => t.accuracy < PASS_LINE);
        const taskText = weakTasks.length
            ? `<div class="gap-weak-tasks">${weakTasks.map(t => `
                <div class="gap-weak-task">
                    <div><span class="task-chip">${t.id}</span> ${escapeHtml(TASK_STATEMENTS[t.id] || '')} <span class="step-score high">${t.correct}/${t.attempted}</span></div>
                    <div class="step-actions">${docLinks([t.id])}${drillButton([t.id], `${t.id} ${TASK_STATEMENTS[t.id] || ''}`, taskScore([t.id]).pool)}</div>
                </div>`).join('')}</div>`
            : '';
        tip.innerHTML = `💡 <strong>Focus next:</strong> ${escapeHtml(focus.domain)}. At ${focus.accuracy}% it costs you about ` +
            `${focus.questionsShort.toFixed(1)} of its ${DOMAIN_WEIGHTS[focus.domain] * SCENARIO_EXAM_SIZE / 100} questions against the ` +
            `${PASS_LINE}% pass line on a 60-question exam.` +
            (weakTasks.length ? ' Weakest objectives:' : '') + taskText;
    } else if (rows.some(r => !r.measured)) {
        const unknown = rows.filter(r => !r.measured).map(r => escapeHtml(DOMAIN_SHORT[r.domain]));
        tip.innerHTML = `💡 <strong>Every measured domain is at or above ${PASS_LINE}%.</strong> Still unmeasured: ${unknown.join(', ')} — sit another exam to cover ${unknown.length === 1 ? 'it' : 'them'}.`;
    } else {
        tip.innerHTML = `💡 <strong>Every domain is at or above ${PASS_LINE}%.</strong> Keep sitting Scenario Exams to confirm it holds on questions you have not seen yet.`;
    }
}

function renderWeakSpotsList() {
    const container = document.getElementById('weak-spots-list-container');
    container.innerHTML = '';
    
    const activeBookmarks = EXAM_QUESTIONS.filter(q => state.bookmarks[q.id]);
    
    if (activeBookmarks.length === 0) {
        container.innerHTML = `
            <div style="color: var(--text-dark); text-align: center; font-size: 0.85rem; padding: 20px;">
                No flagged scenarios! Mark items with 'Needs Review' while studying.
            </div>
        `;
        return;
    }
    
    activeBookmarks.forEach(q => {
        const item = document.createElement('div');
        item.className = 'weak-spot-item';
        
        let qShort = q.question.substring(0, 50) + '...';

        // The tag used to be the first word of `category`, which is meaningless for the
        // course-derived categories — every "Building with API: Module N" item rendered as
        // "Building", so unrelated questions all looked identically labelled. Show the
        // blueprint domain instead, which is always one of the five.
        const domainTag = DOMAIN_SHORT[getQuestionDomain(q)] || 'Other';

        // Say why the item is here. Missed under exam conditions is very different from
        // flagged by hand while studying, and the list mixes both.
        const missed = latestGrade(q.id) === 1;
        const origin = missed
            ? '<span class="weak-spot-origin missed">missed</span>'
            : '<span class="weak-spot-origin flagged">flagged</span>';

        item.innerHTML = `
            <span class="weak-spot-text" title="${escapeHtml(q.question)}">Q${q.id}: ${escapeHtml(qShort)}</span>
            <span class="weak-spot-meta">${origin}<span class="weak-spot-tag">${escapeHtml(domainTag)}</span></span>
        `;
        
        item.addEventListener('click', () => {
            switchTab('flashcards');
            selectFlashcardById(q.id);
        });
        
        container.appendChild(item);
    });
}

// --- Study Plan Logic ---
// The exam guide's four preparation exercises. Each step names the task statements it builds,
// which is what lets the card link to the docs for that objective, drill the questions tagged
// with it, and show how you scored on them. Step ids are the localStorage keys for the
// checkboxes — do not rename them.
const STUDY_EXERCISES = [
    {
        title: 'Multi-Tool Agent with Escalation Logic',
        color: ['#a5b4fc', '#6366f1'],
        steps: [
            { id: 'ex1_t1', tasks: ['2.1'], name: 'Tool Selection Boundaries',
              text: 'Define 3–4 MCP tools with detailed boundaries and parameter types to prevent model selection confusion between similar tools.' },
            { id: 'ex1_t2', tasks: ['1.1'], name: 'Agentic Loop Control',
              text: 'Implement loop control flow checking <code>stop_reason</code> programmatically for <code>tool_use</code> and <code>end_turn</code> stops.' },
            { id: 'ex1_t3', tasks: ['2.2'], name: 'Structured Tool Errors',
              text: 'Include <code>errorCategory</code>, <code>isRetryable</code>, and human descriptions to handle transient issues and business errors.' },
            { id: 'ex1_t4', tasks: ['1.4', '5.2'], name: 'Deterministic Escalation',
              text: 'Implement programmatic hooks or prerequisite gates to block policy-violating actions and redirect to human handoff.' }
        ]
    },
    {
        title: 'Configure Claude Code for Team Workflows',
        color: ['#f472b6', '#ec4899'],
        steps: [
            { id: 'ex2_t1', tasks: ['3.1'], name: 'CLAUDE.md Hierarchy',
              text: 'Establish root-level CLAUDE.md guidelines and standards that consistently govern developer contexts project-wide.' },
            { id: 'ex2_t2', tasks: ['3.3'], name: 'Path-Scoped Rules',
              text: 'Define <code>.claude/rules/</code> using YAML frontmatter glob patterns (e.g. <code>paths: ["src/api/**/*"]</code>) to dynamically load conventions.' },
            { id: 'ex2_t3', tasks: ['3.2'], name: 'Context Isolation & Skills',
              text: 'Create a project-scoped skill in <code>.claude/skills/</code> with <code>context: fork</code> and restricted tools to isolate workflows.' },
            { id: 'ex2_t4', tasks: ['2.4'], name: 'Dual MCP Server Integration',
              text: 'Configure <code>.mcp.json</code> with credential env expansion alongside personal local settings in <code>~/.claude.json</code>.' }
        ]
    },
    {
        title: 'Build Structured Data Extraction Pipelines',
        color: ['#fbbf24', '#f59e0b'],
        steps: [
            { id: 'ex3_t1', tasks: ['4.3'], name: 'Complex JSON Schema',
              text: 'Design tool schemas containing nullable fields and enums with "other" detail patterns to avoid model fabrication.' },
            { id: 'ex3_t2', tasks: ['4.4'], name: 'Validation-Retry Loop',
              text: 'Implement retry logic catching Pydantic or schema validation errors and feeding trace details back to Claude.' },
            { id: 'ex3_t3', tasks: ['4.2'], name: 'Few-Shot Grounding',
              text: 'Leverage examples of varied formats (inline citations, structured tables) to ensure extraction grounding.' },
            { id: 'ex3_t4', tasks: ['4.5'], name: 'Message Batches API',
              text: 'Orchestrate bulk processing of 100+ documents via Message Batches API, tracking statuses via <code>custom_id</code>.' }
        ]
    },
    {
        title: 'Design and Debug Multi-Agent Research Pipelines',
        color: ['#34d399', '#10b981'],
        steps: [
            { id: 'ex4_t1', tasks: ['1.2'], name: 'Coordinator-Subagent Loop',
              text: 'Set up a hub-and-spoke coordinator using the <code>Task</code> tool (ensuring allowedTools has <code>"Task"</code>) with isolated context.' },
            { id: 'ex4_t2', tasks: ['1.3'], name: 'Parallel Subagent Launch',
              text: 'Instruct the coordinator to emit multiple parallel <code>Task</code> tool calls in a single turn.' },
            { id: 'ex4_t3', tasks: ['5.6'], name: 'Attribution & Conflict Resolution',
              text: 'Structure subagent metadata outputs to preserve provenance (URLs, publication dates) during synthesis.' },
            { id: 'ex4_t4', tasks: ['5.3'], name: 'Subagent Error Propagation',
              text: 'Return structured error details (partial results, attempted queries) to allow coordinator graceful recovery.' }
        ]
    }
];

// Latest-answer accuracy (exam or drill) on the questions tagged with any of `tasks`.
function taskScore(tasks) {
    const set = new Set(tasks);
    let pool = 0, attempted = 0, correct = 0;
    EXAM_QUESTIONS.forEach(q => {
        if (!set.has(q.task)) return;
        pool++;
        const grade = latestGrade(q.id);
        if (grade === undefined) return;
        attempted++;
        if (grade === 5) correct++;
    });
    return { pool, attempted, correct, accuracy: attempted ? Math.round(correct / attempted * 100) : null };
}

// Same thresholds as the gap table, so a step and its domain row never disagree on colour.
function scoreBadge(score) {
    if (!score.attempted) return '<span class="step-score none">not tested</span>';
    const cls = score.accuracy < 60 ? 'high' : score.accuracy < PASS_LINE ? 'medium' : 'low';
    return `<span class="step-score ${cls}" title="${score.correct} of ${score.attempted} answered correctly in mock exams and practice">${score.accuracy}% · ${score.correct}/${score.attempted}</span>`;
}

function docLinks(tasks) {
    const seen = new Set();
    return tasks.map(t => TASK_DOCS[t]).filter(d => d && !seen.has(d[1]) && seen.add(d[1]))
        .map(d => `<a class="step-link" href="${escapeHtml(d[1])}" target="_blank" rel="noopener noreferrer">📖 ${escapeHtml(d[0])} &#8599;</a>`)
        .join('');
}

function drillButton(tasks, label, count) {
    return `<button type="button" class="step-link drill" data-drill-tasks="${tasks.join(',')}" data-drill-label="${escapeHtml(label)}"${count ? '' : ' disabled'}>🎯 Practice ${count} question${count === 1 ? '' : 's'}</button>`;
}

function renderStudyPlan() {
    const root = document.getElementById('study-plan-roadmap');
    if (!root) return;

    root.innerHTML = STUDY_EXERCISES.map((ex, i) => {
        const allTasks = [...new Set(ex.steps.flatMap(s => s.tasks))];
        const done = ex.steps.filter(s => state.studyTasks[s.id]).length;
        const exScore = taskScore(allTasks);
        const steps = ex.steps.map(s => {
            const score = taskScore(s.tasks);
            const chips = s.tasks.map(t =>
                `<span class="task-chip" title="${escapeHtml(TASK_STATEMENTS[t] || '')}">${t}</span>`).join('');
            return `
                <div class="check-item${state.studyTasks[s.id] ? ' done' : ''}">
                    <input type="checkbox" class="study-plan-checkbox" id="sp-${s.id}" data-task-id="${s.id}"${state.studyTasks[s.id] ? ' checked' : ''}>
                    <div class="step-body">
                        <label class="check-text" for="sp-${s.id}"><strong>${s.name}:</strong> ${s.text}</label>
                        <div class="step-objective">${chips}<span>${escapeHtml(s.tasks.map(t => TASK_STATEMENTS[t]).join(' · '))}</span></div>
                        <div class="step-actions">
                            ${scoreBadge(score)}
                            ${docLinks(s.tasks)}
                            ${drillButton(s.tasks, `${s.name} (${s.tasks.join(', ')})`, score.pool)}
                        </div>
                    </div>
                </div>`;
        }).join('');

        return `
            <div class="week-block" style="--ex-color: ${ex.color[1]}">
                <div class="week-title-row">
                    <span class="week-num" style="background: linear-gradient(135deg, ${ex.color[0]}, ${ex.color[1]}); color: #0f172a; padding: 2px 8px; border-radius: 4px; font-weight: 600;">Exercise ${i + 1}</span>
                    <span class="week-topic">${ex.title}</span>
                </div>
                <div class="exercise-summary">
                    <div class="exercise-progress"><div style="width: ${done / ex.steps.length * 100}%"></div></div>
                    <span>${done}/${ex.steps.length} steps built</span>
                    ${scoreBadge(exScore)}
                    ${drillButton(allTasks, `Exercise ${i + 1}: ${ex.title}`, exScore.pool)}
                </div>
                <div class="checklist">${steps}</div>
            </div>`;
    }).join('');
}

function initStudyPlan() {
    const root = document.getElementById('study-plan-roadmap');
    renderStudyPlan();

    root.addEventListener('change', e => {
        const cb = e.target.closest('.study-plan-checkbox');
        if (!cb) return;
        state.studyTasks[cb.dataset.taskId] = cb.checked;
        saveToStorage('study_tasks', state.studyTasks);
        updateDashboardStats();
        renderStudyPlan();
        document.getElementById(cb.id)?.focus();
    });

    // One handler for every Practice button on the tab, including the ones the gap card
    // re-renders after each exam.
    document.getElementById('studyplan').addEventListener('click', e => {
        const btn = e.target.closest('[data-drill-tasks], [data-drill-domain]');
        if (!btn) return;
        if (btn.dataset.drillDomain) {
            const d = btn.dataset.drillDomain;
            startDrill(`${d}`, q => getQuestionDomain(q) === d);
        } else {
            const tasks = new Set(btn.dataset.drillTasks.split(','));
            startDrill(btn.dataset.drillLabel, q => tasks.has(q.task));
        }
    });
}

// Open the flashcards on just the questions for one objective or domain, in multiple-choice
// mode so the drill is answered rather than read. Wrong answers are sorted first.
function startDrill(label, predicate) {
    switchTab('flashcards');
    state.drill = { label, predicate };
    filterFlashcards();
    document.getElementById('mode-mcq-btn').click();
}

// --- Flashcards Logic ---
function populateCategoryFilter() {
    const filterCat = document.getElementById('card-filter-cat');
    if (!filterCat) return;
    
    const categories = new Set();
    EXAM_QUESTIONS.forEach(q => {
        if (q.category) categories.add(q.category);
    });
    
    const sortedCategories = Array.from(categories).sort();
    filterCat.innerHTML = '<option value="all">All Domains / Modules</option>';
    
    sortedCategories.forEach(cat => {
        const opt = document.createElement('option');
        opt.value = cat;
        let cleanText = cat;
        if (cat.startsWith('Building with API: ')) {
            cleanText = cat.replace('Building with API: ', 'Course: ');
        }
        opt.textContent = cleanText;
        filterCat.appendChild(opt);
    });
}

function initFlashcards() {
    populateCategoryFilter();
    const flipper = document.getElementById('card-flipper');
    const prevBtn = document.getElementById('card-prev-btn');
    const nextBtn = document.getElementById('card-next-btn');
    const shuffleBtn = document.getElementById('card-shuffle-btn');
    const filterCat = document.getElementById('card-filter-cat');
    const filterStatus = document.getElementById('card-filter-status');
    const searchInput = document.getElementById('card-search');
    const flipActionBtn = document.getElementById('card-flip-action-btn');
    
    const bookmarkBtn = document.getElementById('card-btn-bookmark');
    const masterBtn = document.getElementById('card-btn-master');
    const modeFlipBtn = document.getElementById('mode-flip-btn');
    const modeRecallBtn = document.getElementById('mode-recall-btn');
    const modeMcqBtn = document.getElementById('mode-mcq-btn');
    const recallDraftBox = document.getElementById('active-recall-draft-box');
    const recallInput = document.getElementById('active-recall-user-input');
    
    // Toggle Flipper click
    flipper.addEventListener('click', (e) => {
        // Prevent flipping on main card click when in MCQ mode and not answered
        if (state.flashcardMode === 'mcq' && !state.flashcardMcqAnswered) {
            return;
        }
        // Following a source link or opening the full explanation should not flip the card.
        if (e.target.closest('a, details')) return;
        flipCard();
    });

    // The back's explanation changes height when it is re-rendered, when the full explanation is
    // opened or folded, and when the card's width changes — the page scrollbar that appears as
    // the card grows is enough to rewrap it — so keep the card fitted to it.
    new ResizeObserver(() => fitCardHeight()).observe(document.getElementById('card-back-answer'));
    
    flipActionBtn.addEventListener('click', flipCard);
    
    // Navigation
    prevBtn.addEventListener('click', prevCard);
    nextBtn.addEventListener('click', nextCard);
    shuffleBtn.addEventListener('click', shuffleCards);
    
    // Filters
    filterCat.addEventListener('change', filterFlashcards);
    document.getElementById('card-drill-clear').addEventListener('click', resetFlashcardFilters);
    filterStatus.addEventListener('change', filterFlashcards);
    searchInput.addEventListener('input', filterFlashcards);
    
    // Mode selections
    modeFlipBtn.addEventListener('click', () => {
        setFlashcardMode('flip');
    });
    
    modeRecallBtn.addEventListener('click', () => {
        setFlashcardMode('recall');
    });
    
    modeMcqBtn.addEventListener('click', () => {
        setFlashcardMode('mcq');
    });
    
    function setFlashcardMode(mode) {
        modeFlipBtn.classList.remove('active');
        modeRecallBtn.classList.remove('active');
        modeMcqBtn.classList.remove('active');
        
        state.flashcardMode = mode;
        
        if (mode === 'flip') {
            modeFlipBtn.classList.add('active');
            recallDraftBox.style.display = 'none';
            document.getElementById('card-front-options').style.display = 'none';
            document.getElementById('card-front-hint').style.display = 'block';
        } else if (mode === 'recall') {
            modeRecallBtn.classList.add('active');
            recallDraftBox.style.display = 'flex';
            document.getElementById('card-front-options').style.display = 'none';
            document.getElementById('card-front-hint').style.display = 'block';
            recallInput.value = '';
        } else if (mode === 'mcq') {
            modeMcqBtn.classList.add('active');
            recallDraftBox.style.display = 'none';
            document.getElementById('card-front-options').style.display = 'flex';
            document.getElementById('card-front-hint').style.display = 'none';
            state.flashcardMcqAnswered = false;
            state.flashcardMcqSelection = null;
        }
        
        state.isFlipped = false;
        flipper.classList.remove('flipped');
        renderActiveCard();
    }
    
    // Bookmark and Master click
    bookmarkBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = state.filteredCards[state.currentCardIndex];
        if (!card) return;
        state.bookmarks[card.id] = !state.bookmarks[card.id];
        saveToStorage('study_bookmarks', state.bookmarks);
        updateCardMetaState(card);
        updateDashboardStats();
    });
    
    masterBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = state.filteredCards[state.currentCardIndex];
        if (!card) return;

        // Keep `mastered` and `grades` in step. The headline count reads `mastered` while
        // the domain bars read `grades`, so a button that set one without the other let
        // the dashboard report a pile of mastered cards and zero domain progress at once.
        const nowMastered = !state.mastered[card.id];
        state.mastered[card.id] = nowMastered;
        if (nowMastered) {
            state.grades[card.id] = 5;
            state.bookmarks[card.id] = false;
        } else {
            delete state.grades[card.id];
        }

        saveToStorage('study_mastered', state.mastered);
        saveToStorage('study_grades', state.grades);
        saveToStorage('study_bookmarks', state.bookmarks);
        updateCardMetaState(card);
        updateDashboardStats();
    });
    
    // Self grading buttons (card back)
    document.querySelectorAll('.self-grade-row .grade-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = state.filteredCards[state.currentCardIndex];
            if (!card) return;
            
            const score = parseInt(btn.getAttribute('data-grade'));
            state.grades[card.id] = score;
            
            if (score === 5) {
                state.mastered[card.id] = true;
                state.bookmarks[card.id] = false;
            } else if (score === 1) {
                state.mastered[card.id] = false;
                state.bookmarks[card.id] = true;
            }
            
            saveToStorage('study_grades', state.grades);
            saveToStorage('study_mastered', state.mastered);
            saveToStorage('study_bookmarks', state.bookmarks);
            
            updateCardMetaState(card);
            updateDashboardStats();
            
            btn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                btn.style.transform = '';
                nextCard();
            }, 250);
        });
    });
    
    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
        if (state.activeTab !== 'flashcards') return;
        if (['INPUT', 'TEXTAREA', 'SUMMARY'].includes(document.activeElement.tagName)) return;
        
        switch (e.code) {
            case 'Space':
                e.preventDefault();
                if (state.flashcardMode === 'mcq' && !state.flashcardMcqAnswered) return;
                flipCard();
                break;
            case 'ArrowLeft':
                prevCard();
                break;
            case 'ArrowRight':
                nextCard();
                break;
            case 'Digit1':
                triggerSelfGrade(1);
                break;
            case 'Digit3':
                triggerSelfGrade(3);
                break;
            case 'Digit5':
                triggerSelfGrade(5);
                break;
            case 'KeyM':
                masterBtn.click();
                break;
            case 'KeyB':
                bookmarkBtn.click();
                break;
        }
    });
}

function resetFlashcardFilters() {
    state.drill = null;
    document.getElementById('card-filter-cat').value = 'all';
    document.getElementById('card-filter-status').value = 'all';
    document.getElementById('card-search').value = '';
    filterFlashcards();
}

function filterFlashcards() {
    const cat = document.getElementById('card-filter-cat').value;
    const status = document.getElementById('card-filter-status').value;
    const search = document.getElementById('card-search').value.toLowerCase();
    
    state.filteredCards = EXAM_QUESTIONS.filter(q => {
        if (state.drill && !state.drill.predicate(q)) return false;
        if (cat !== 'all' && q.category !== cat) return false;
        
        if (status === 'needs-review' && !state.bookmarks[q.id]) return false;
        if (status === 'mastered' && !state.mastered[q.id]) return false;
        if (status === 'unseen' && state.mastered[q.id]) return false;
        
        if (search) {
            const inQ = q.question.toLowerCase().includes(search);
            const inA = q.answer.toLowerCase().includes(search);
            if (!inQ && !inA) return false;
        }
        
        return true;
    }).map(withShuffledOptions);   // browse/MCQ practice shuffles options like the exam does

    const banner = document.getElementById('card-drill-banner');
    banner.hidden = !state.drill;
    if (state.drill) {
        // Missed first, then never tested, then already answered correctly.
        const rank = q => ({ 1: 0, 5: 2 })[latestGrade(q.id)] ?? 1;
        state.filteredCards.sort((a, b) => rank(a) - rank(b));
        const missed = state.filteredCards.filter(q => latestGrade(q.id) === 1).length;
        document.getElementById('card-drill-label').innerHTML =
            `🎯 Drilling <strong>${escapeHtml(state.drill.label)}</strong> · ${state.filteredCards.length} questions` +
            (missed ? `, ${missed} you missed first` : '');
    }

    state.currentCardIndex = 0;
    state.isFlipped = false;
    document.getElementById('card-flipper').classList.remove('flipped');
    
    renderActiveCard();
}

function renderActiveCard() {
    const flipper = document.getElementById('card-flipper');
    const indicator = document.getElementById('card-index-indicator');
    
    if (state.filteredCards.length === 0) {
        flipper.style.display = 'none';
        indicator.textContent = '0 / 0 cards';
        return;
    }
    
    flipper.style.display = 'block';
    const card = state.filteredCards[state.currentCardIndex];
    
    // Front elements
    document.getElementById('card-front-category').textContent = card.category;
    document.getElementById('card-front-id').textContent = `Q${card.id}`;
    document.getElementById('card-front-question').innerHTML = formatQuestionText(card.question);
    
    // Back elements
    document.getElementById('card-back-id').textContent = `Q${card.id}`;
    // Only MCQ mode has a pick to explain. Switching out of it leaves the last answer in state.
    const answeredPick = state.flashcardMode === 'mcq' && state.flashcardMcqAnswered
        ? state.flashcardMcqSelection : null;
    renderAnswer(document.getElementById('card-back-answer'), card.answer, card, answeredPick);
    
    // Dynamically adjust card container height based on mode and text length
    if (state.flashcardMode === 'mcq') {
        const questionLength = card.question.length;
        if (questionLength > 300) {
            flipper.style.height = '580px';
        } else if (questionLength > 180) {
            flipper.style.height = '520px';
        } else {
            flipper.style.height = '460px';
        }
    } else {
        const questionLength = card.question.length;
        if (questionLength > 300) {
            flipper.style.height = '440px';
        } else if (questionLength > 180) {
            flipper.style.height = '400px';
        } else {
            flipper.style.height = '380px';
        }
    }
    flipper.dataset.baseHeight = flipper.style.height;
    
    // Handle MCQ Front options
    if (state.flashcardMode === 'mcq') {
        renderFlashcardMcqOptions(card);
    }
    
    updateCardMetaState(card);
    indicator.textContent = `${state.currentCardIndex + 1} / ${state.filteredCards.length} cards`;
}

function renderFlashcardMcqOptions(card) {
    const container = document.getElementById('card-front-options');
    container.innerHTML = '';
    container.style.display = 'flex';
    renderSelectHint(container, card);

    const answers = correctIndices(card);
    const selected = selectionIndices(state.flashcardMcqSelection);

    card.options.forEach((opt, idx) => {
        const optionEl = document.createElement('div');
        optionEl.className = 'mcq-option-card';

        const isSelected = selected.includes(idx);
        const isAnswer = answers.includes(idx);
        let statusTag = '';

        if (state.flashcardMcqAnswered) {
            optionEl.classList.add('disabled');
            if (isAnswer) {
                optionEl.classList.add('correct');
                if (!isSelected) optionEl.classList.add('missed-correct');
                statusTag = isSelected
                    ? '<span class="option-pick-tag picked-correct">✓ Your pick</span>'
                    : '<span class="option-pick-tag missed">Missed · Correct</span>';
            } else if (isSelected) {
                optionEl.classList.add('incorrect');
                statusTag = '<span class="option-pick-tag picked-wrong">✗ Your pick</span>';
            }
        } else if (isSelected) {
            optionEl.classList.add('selected');
        }

        optionEl.innerHTML = `
            <div class="option-badge">${String.fromCharCode(65 + idx)}</div>
            <div class="option-text-content">${statusTag}${formatQuestionText(opt)}</div>
        `;

        optionEl.addEventListener('click', (e) => {
            e.stopPropagation();
            if (state.flashcardMcqAnswered) return;
            selectFlashcardMcq(idx, card);
        });

        container.appendChild(optionEl);
    });
}

function selectFlashcardMcq(index, card) {
    state.flashcardMcqSelection = applySelection(card, state.flashcardMcqSelection, index);

    // Multiple-response cards stay open until the stated number of options is
    // picked, so the user can revise a choice before committing.
    const picked = selectionIndices(state.flashcardMcqSelection).length;
    if (isMultiResponse(card) && picked !== card.correct.length) {
        renderFlashcardMcqOptions(card);
        return;
    }

    state.flashcardMcqAnswered = true;
    const isCorrect = isSelectionCorrect(card, state.flashcardMcqSelection);

    // Record grade
    state.grades[card.id] = isCorrect ? 5 : 1;
    state.drillGrades[card.id] = isCorrect ? 5 : 1;   // counts toward the study-plan scores
    state.mastered[card.id] = isCorrect;
    state.bookmarks[card.id] = !isCorrect;
    
    saveToStorage('study_drill_grades', state.drillGrades);
    saveToStorage('study_grades', state.grades);
    saveToStorage('study_bookmarks', state.bookmarks);
    saveToStorage('study_mastered', state.mastered);
    
    // Re-render choices to show correct/incorrect styling, and the back so its explanation
    // leads with why this pick fails or works.
    renderFlashcardMcqOptions(card);
    renderAnswer(document.getElementById('card-back-answer'), card.answer, card, state.flashcardMcqSelection);
    updateDashboardStats();
    
    // Flip after brief delay to show detailed answer explanation on the back
    setTimeout(() => {
        flipCard();
    }, 1200);
}

function updateCardMetaState(card) {
    const bookmarkBtn = document.getElementById('card-btn-bookmark');
    const masterBtn = document.getElementById('card-btn-master');
    
    if (state.bookmarks[card.id]) {
        bookmarkBtn.classList.add('active');
        bookmarkBtn.querySelector('span').textContent = 'Flagged';
    } else {
        bookmarkBtn.classList.remove('active');
        bookmarkBtn.querySelector('span').textContent = 'Needs Review';
    }
    
    if (state.mastered[card.id]) {
        masterBtn.classList.add('active');
        masterBtn.querySelector('span').textContent = 'Mastered!';
    } else {
        masterBtn.classList.remove('active');
        masterBtn.querySelector('span').textContent = 'Mark Mastered';
    }
}

function flipCard() {
    if (state.filteredCards.length === 0) return;
    state.isFlipped = !state.isFlipped;
    const flipper = document.getElementById('card-flipper');
    if (state.isFlipped) {
        flipper.classList.add('flipped');
    } else {
        flipper.classList.remove('flipped');
    }
    fitCardHeight();
}

// The front's height is set from the question's length; the back carries the option-by-option
// breakdown, which usually runs longer. Grow the card to show the whole back while it is
// flipped, and return to the front's height when it is turned over.
function fitCardHeight() {
    const flipper = document.getElementById('card-flipper');
    const base = parseInt(flipper.dataset.baseHeight, 10);
    if (!base) return;
    if (!state.isFlipped) {
        flipper.style.height = `${base}px`;
        return;
    }
    // Measure the back at its natural height rather than via scrollHeight, which mid-transition
    // would still report the card's previous, taller height after the explanation is folded.
    const back = flipper.querySelector('.card-face.back');
    back.style.height = 'auto';
    const natural = back.offsetHeight;
    back.style.height = '';
    flipper.style.height = `${Math.max(base, natural)}px`;
}

function prevCard() {
    if (state.filteredCards.length === 0) return;
    state.isFlipped = false;
    document.getElementById('card-flipper').classList.remove('flipped');
    
    state.flashcardMcqAnswered = false;
    state.flashcardMcqSelection = null;
    
    setTimeout(() => {
        state.currentCardIndex = (state.currentCardIndex - 1 + state.filteredCards.length) % state.filteredCards.length;
        renderActiveCard();
    }, 200);
}

function nextCard() {
    if (state.filteredCards.length === 0) return;
    state.isFlipped = false;
    document.getElementById('card-flipper').classList.remove('flipped');
    
    state.flashcardMcqAnswered = false;
    state.flashcardMcqSelection = null;
    
    setTimeout(() => {
        state.currentCardIndex = (state.currentCardIndex + 1) % state.filteredCards.length;
        renderActiveCard();
    }, 200);
}

function shuffleCards() {
    if (state.filteredCards.length <= 1) return;
    
    for (let i = state.filteredCards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [state.filteredCards[i], state.filteredCards[j]] = [state.filteredCards[j], state.filteredCards[i]];
    }
    
    state.currentCardIndex = 0;
    state.isFlipped = false;
    state.flashcardMcqAnswered = false;
    state.flashcardMcqSelection = null;
    
    document.getElementById('card-flipper').classList.remove('flipped');
    renderActiveCard();
}

function selectFlashcardById(id) {
    const qIndex = EXAM_QUESTIONS.findIndex(q => q.id === id);
    if (qIndex !== -1) {
        document.getElementById('card-filter-cat').value = 'all';
        document.getElementById('card-filter-status').value = 'all';
        document.getElementById('card-search').value = '';
        state.filteredCards = EXAM_QUESTIONS.map(withShuffledOptions);
        
        state.currentCardIndex = qIndex;
        state.isFlipped = false;
        state.flashcardMcqAnswered = false;
        state.flashcardMcqSelection = null;
        
        document.getElementById('card-flipper').classList.remove('flipped');
        renderActiveCard();
    }
}


// --- Mock Exams Logic ---
function initMockExams() {
    const allBadge = document.getElementById('mock-opt-badge-all');
    if (allBadge) {
        allBadge.textContent = `${EXAM_QUESTIONS.length} Items | ${Math.round(EXAM_QUESTIONS.length * 2)} mins`;
    }
    // The CCAR-F set is a local-only file (see parse_ccarf.py); offer it only when it loaded.
    document.getElementById('mock-opt-ccarf').hidden = typeof CCARF_QUESTIONS === 'undefined';
    const optionCards = document.querySelectorAll('.mock-option-card');
    const startBtn = document.getElementById('start-mock-btn-action');
    let selectedMode = '10';
    
    optionCards.forEach(card => {
        card.addEventListener('click', () => {
            optionCards.forEach(c => c.style.borderColor = '');
            card.style.borderColor = 'var(--primary)';
            selectedMode = card.getAttribute('data-mode');
        });
    });
    
    startBtn.addEventListener('click', () => {
        if (loadExamProgress() && !confirm('You have a paused exam. Starting a new one discards it. Continue?')) return;
        if (selectedMode === 'scenario') {
            startMockExam(SCENARIO_EXAM_SIZE, 'scenario');
            return;
        }
        if (selectedMode === 'ccarf') {
            startMockExam(CCARF_QUESTIONS.length, 'ccarf');
            return;
        }
        let count = selectedMode;
        if (selectedMode === 'all') {
            count = EXAM_QUESTIONS.length;
        } else {
            count = parseInt(selectedMode);
        }
        startMockExam(count);
    });
    
    document.getElementById('mock-prev-btn').addEventListener('click', prevMockQuestion);
    document.getElementById('mock-next-btn').addEventListener('click', nextMockQuestion);
    // Single handler that dispatches on state. Do not add an `onclick` alongside this:
    // onclick and addEventListener are independent channels and would both fire, which
    // previously caused reviewing an attempt to re-submit and duplicate it in history.
    document.getElementById('mock-submit-btn').addEventListener('click', handleMockSubmitClick);

    document.getElementById('mock-pause-btn').addEventListener('click', pauseMockExam);
    document.getElementById('mock-resume-btn').addEventListener('click', resumeMockExam);
    document.getElementById('mock-discard-btn').addEventListener('click', () => {
        if (!confirm('Discard the paused exam? Its answers are not recorded anywhere.')) return;
        clearExamProgress();
        renderPausedExam();
    });
    // Closing the tab, or the browser discarding it while the computer sleeps, must not
    // lose the exam: save on the way out so it can be resumed next time.
    window.addEventListener('pagehide', saveExamProgress);

    // Results
    document.getElementById('results-close-btn').addEventListener('click', () => {
        document.getElementById('mock-results-screen').style.display = 'none';
        document.getElementById('mock-start-screen').style.display = 'block';
        renderExamHistory();
        switchTab('dashboard');
    });
    document.getElementById('results-retry-btn').addEventListener('click', () => {
        document.getElementById('mock-results-screen').style.display = 'none';
        document.getElementById('mock-start-screen').style.display = 'block';
        renderExamHistory();
        switchTab('flashcards');
        document.getElementById('card-filter-status').value = 'needs-review';
        filterFlashcards();
    });
    
    renderExamHistory();
}

function startMockExam(questionCount, mode = 'domain') {
    clearExamProgress();
    state.isExamActive = true;
    state.isExamReviewMode = false;
    state.examMode = mode;
    state.examScenarioOrder = [];
    state.examQuestions = [];
    state.currentExamIndex = 0;
    state.examUserSelections = {};
    state.examUserGrades = {};

    state.examTotalTime = questionCount * 120;
    state.examTimeRemaining = state.examTotalTime;

    // The CCAR-F set is sat as written: every question, scenario by scenario, options in the
    // PDF's order. Its rationales refer to options by letter, so shuffling would break them.
    if (mode === 'ccarf') {
        state.examQuestions = CCARF_QUESTIONS.map(q => ({ ...q }));
        state.examScenarioOrder = [...new Set(CCARF_QUESTIONS.map(q => q.scenario))];
        showMockActiveScreen();
        return;
    }

    // A scenario exam is drawn by scenario block instead of by domain quota. If the tagged
    // pool somehow cannot fill it, fall through to the domain-weighted draw rather than
    // starting an exam that is short.
    if (mode === 'scenario') {
        const drawn = drawScenarioExam(questionCount);
        if (drawn.questions.length === questionCount) {
            state.examQuestions = drawn.questions.map(withShuffledOptions);
            state.examScenarioOrder = drawn.scenarioOrder;
            state.examTotalTime = drawn.questions.length * 120;
            state.examTimeRemaining = state.examTotalTime;
            showMockActiveScreen();
            return;
        }
        state.examMode = 'domain';
    }

    // Group exam questions by domain. Out-of-scope questions are skipped entirely
    // rather than padding a domain the exam would never draw them for.
    const grouped = {};
    DOMAINS_LIST.forEach(d => grouped[d] = []);
    EXAM_QUESTIONS.forEach(q => {
        const domain = getQuestionDomain(q);
        if (grouped[domain]) grouped[domain].push(q);
    });
    
    // Every exam is drawn to the blueprint weights, whatever its size. "Complete
    // Database" mode is the one exception: it is the whole bank by definition.
    const isFullBank = questionCount >= EXAM_QUESTIONS.length;
    const domainTargets = isFullBank ? null : getDomainTargets(questionCount);
    let selected = [];

    if (domainTargets) {
        // Draw each domain's quota, favouring questions not yet seen so that successive
        // exams work through the bank instead of resampling the same questions.
        // Domains are visited in random order so the multiple-response cap does not always
        // run out on the same domain.
        const budget = multiResponseBudget(questionCount);
        const taken = new Set();
        const taskUse = {};
        let shortfall = 0;
        shuffled(DOMAINS_LIST).forEach(d => {
            const want = domainTargets[d] || 0;
            const picked = takeWithResponseCap(orderByCoverage(grouped[d]), want, budget, taken, taskUse);
            selected.push(...picked);
            shortfall += want - picked.length;
        });

        if (shortfall > 0) {
            const spare = orderByCoverage(
                EXAM_QUESTIONS.filter(q => grouped[getQuestionDomain(q)]));
            selected.push(...takeWithResponseCap(spare, shortfall, budget, taken, taskUse));
        }

        // Shuffle final list so questions from different domains are naturally interspersed
        selected = shuffled(selected);
    } else {
        // Fallback or Complete Database mode: simple full random shuffle
        selected = shuffled(EXAM_QUESTIONS);
        if (questionCount !== EXAM_QUESTIONS.length) {
            selected = selected.slice(0, questionCount);
        }
    }
    
    state.examQuestions = selected.map(withShuffledOptions);

    showMockActiveScreen();
}

function showMockActiveScreen() {
    document.getElementById('mock-start-screen').style.display = 'none';
    document.getElementById('mock-results-screen').style.display = 'none';
    document.getElementById('mock-active-screen').style.display = 'grid';

    renderMockQuestionMap();
    renderMockQuestion();
    startMockTimer();
}

function renderMockQuestionMap() {
    const grid = document.getElementById('mock-q-nav-grid');
    grid.innerHTML = '';
    
    state.examQuestions.forEach((q, idx) => {
        const dot = document.createElement('div');
        dot.className = 'q-nav-dot';
        dot.id = `mock-dot-${idx}`;
        dot.textContent = idx + 1;
        
        if (state.isExamReviewMode) {
            const isCorrect = isSelectionCorrect(q, state.examUserSelections[idx]);

            if (isCorrect) {
                dot.style.backgroundColor = 'rgba(16, 185, 129, 0.15)';
                dot.style.borderColor = 'var(--success)';
                dot.style.color = 'var(--success)';
            } else {
                dot.style.backgroundColor = 'rgba(239, 68, 68, 0.15)';
                dot.style.borderColor = 'var(--danger)';
                dot.style.color = 'var(--danger)';
            }
        }
        
        dot.addEventListener('click', () => {
            state.currentExamIndex = idx;
            renderMockQuestion();
        });
        
        grid.appendChild(dot);
    });
}

// The production context framing the current question's block. Shown only in scenario mode:
// in a domain-weighted drill consecutive questions come from unrelated scenarios, so a banner
// that changed on every question would be noise rather than context.
function renderScenarioBanner(question) {
    const banner = document.getElementById('mock-scenario-banner');
    if (!banner) return;

    const scenario = (state.examMode === 'scenario' || state.examMode === 'ccarf')
        ? getQuestionScenario(question) : null;
    if (!scenario) {
        banner.style.display = 'none';
        return;
    }

    const meta = SCENARIO_CONTEXTS[scenario];
    const position = state.examScenarioOrder.indexOf(scenario);
    const label = position === -1
        ? meta.name
        : `Scenario ${position + 1} of ${state.examScenarioOrder.length} · ${meta.name}`;

    document.getElementById('mock-scenario-label').textContent = label;
    document.getElementById('mock-scenario-context').textContent = meta.context;
    banner.style.display = 'block';
}

function renderMockQuestion() {
    const idx = state.currentExamIndex;
    const q = state.examQuestions[idx];
    
    document.getElementById('mock-q-category').textContent = q.category;
    document.getElementById('mock-q-num-label').textContent = `Question ${idx + 1} of ${state.examQuestions.length}`;
    document.getElementById('mock-q-text').innerHTML = formatQuestionText(q.question);

    renderScenarioBanner(q);

    // Render Choices
    const choicesGrid = document.getElementById('mock-choices-grid');
    choicesGrid.innerHTML = '';
    renderSelectHint(choicesGrid, q);

    const answers = correctIndices(q);
    const selected = selectionIndices(state.examUserSelections[idx]);

    q.options.forEach((opt, choiceIdx) => {
        const optionEl = document.createElement('div');
        optionEl.className = 'mcq-option-card';

        const isSelected = selected.includes(choiceIdx);
        const isAnswer = answers.includes(choiceIdx);
        if (isSelected) optionEl.classList.add('selected');

        let statusTag = '';
        if (state.isExamReviewMode) {
            optionEl.classList.add('disabled');
            if (isAnswer) {
                optionEl.classList.add('correct');
                if (!isSelected) optionEl.classList.add('missed-correct');
                statusTag = isSelected
                    ? '<span class="option-pick-tag picked-correct">✓ Your pick</span>'
                    : '<span class="option-pick-tag missed">Missed · Correct</span>';
            } else if (isSelected) {
                optionEl.classList.add('incorrect');
                statusTag = '<span class="option-pick-tag picked-wrong">✗ Your pick</span>';
            }
        }

        // Why each option is right or wrong is laid out in the explanation below, not here.
        optionEl.innerHTML = `
            <div class="option-badge">${String.fromCharCode(65 + choiceIdx)}</div>
            <div class="option-text-content">${statusTag}${formatQuestionText(opt)}</div>
        `;

        if (!state.isExamReviewMode) {
            optionEl.addEventListener('click', () => {
                const next = applySelection(q, state.examUserSelections[idx], choiceIdx);
                state.examUserSelections[idx] = next;
                document.getElementById(`mock-dot-${idx}`)
                    .classList.toggle('graded', hasSelection(next));
                renderMockQuestion();
            });
        }

        choicesGrid.appendChild(optionEl);
    });
    
    // Graded Explanation Review Block
    const gradingBlock = document.getElementById('mock-grading-block');
    const reviewStatusEl = document.getElementById('mock-choice-review-status');
    
    if (state.isExamReviewMode) {
        gradingBlock.style.display = 'block';
        renderAnswer(document.getElementById('mock-correct-answer'), q.answer, q, state.examUserSelections[idx]);
        
        const userSelection = state.examUserSelections[idx];

        if (!hasSelection(userSelection)) {
            reviewStatusEl.textContent = "Skipped: You did not select an option.";
            reviewStatusEl.style.backgroundColor = 'rgba(245, 158, 11, 0.15)';
            reviewStatusEl.style.color = 'var(--accent-orange)';
        } else if (isSelectionCorrect(q, userSelection)) {
            reviewStatusEl.textContent = `Correct: You selected ${describeOptions(selectionIndices(userSelection))}.`;
            reviewStatusEl.style.backgroundColor = 'rgba(16, 185, 129, 0.15)';
            reviewStatusEl.style.color = 'var(--success)';
        } else {
            const verb = answers.length > 1 ? 'answers are' : 'answer is';
            reviewStatusEl.textContent = `Incorrect: You selected ${describeOptions(selectionIndices(userSelection))}. The correct ${verb} ${describeOptions(answers)}.`;
            reviewStatusEl.style.backgroundColor = 'rgba(239, 68, 68, 0.15)';
            reviewStatusEl.style.color = 'var(--danger)';
        }
    } else {
        gradingBlock.style.display = 'none';
    }
    
    // Highlight sidebar active question
    document.querySelectorAll('.q-nav-dot').forEach((dot, dotIdx) => {
        dot.classList.remove('active');
        if (dotIdx === idx) dot.classList.add('active');
        
        if (!state.isExamReviewMode) {
            dot.classList.toggle('graded', hasSelection(state.examUserSelections[dotIdx]));
        }
    });
    
    document.getElementById('mock-prev-btn').disabled = (idx === 0);

    // Every answer and every move between questions goes through here.
    saveExamProgress();
}

// --- Pause and resume ---
//
// An in-progress exam lives in localStorage so it survives pausing, switching tabs, closing
// the browser or the computer sleeping. The questions are stored as drawn — with their
// options already shuffled — so a resumed exam is exactly the one that was paused. The clock
// only runs while the exam is on screen. The real exam has no pause; this is a study aid.
const EXAM_PROGRESS_KEY = 'study_exam_in_progress';

function saveExamProgress() {
    if (!state.isExamActive || state.isExamReviewMode || !state.examQuestions.length) return;
    saveToStorage(EXAM_PROGRESS_KEY, {
        questions: state.examQuestions,
        selections: state.examUserSelections,
        index: state.currentExamIndex,
        timeRemaining: state.examTimeRemaining,
        totalTime: state.examTotalTime,
        mode: state.examMode,
        scenarioOrder: state.examScenarioOrder,
        savedAt: Date.now()
    });
}

function loadExamProgress() {
    try {
        const saved = JSON.parse(localStorage.getItem(EXAM_PROGRESS_KEY));
        return saved && saved.questions && saved.questions.length ? saved : null;
    } catch (e) {
        return null;
    }
}

function clearExamProgress() {
    localStorage.removeItem(EXAM_PROGRESS_KEY);
}

function pauseMockExam() {
    if (!state.isExamActive || state.isExamReviewMode) return;
    clearInterval(state.examTimer);
    saveExamProgress();
    state.isExamActive = false;
    document.getElementById('mock-active-screen').style.display = 'none';
    document.getElementById('mock-start-screen').style.display = 'block';
    renderExamHistory();
}

function resumeMockExam() {
    const saved = loadExamProgress();
    if (!saved) return renderPausedExam();

    state.isExamActive = true;
    state.isExamReviewMode = false;
    state.reviewReturnTo = null;
    state.examQuestions = saved.questions;
    state.examUserSelections = saved.selections || {};
    state.currentExamIndex = saved.index || 0;
    state.examTimeRemaining = saved.timeRemaining;
    state.examTotalTime = saved.totalTime;
    state.examMode = saved.mode || 'domain';
    state.examScenarioOrder = saved.scenarioOrder || [];

    updateMockSubmitButton();
    showMockActiveScreen();
}

function renderPausedExam() {
    const card = document.getElementById('mock-paused-card');
    if (!card) return;
    const saved = loadExamProgress();
    if (!saved) {
        card.style.display = 'none';
        return;
    }

    const answered = saved.questions.filter((_, idx) => hasSelection((saved.selections || {})[idx])).length;
    const mins = Math.floor(saved.timeRemaining / 60);
    const secs = String(saved.timeRemaining % 60).padStart(2, '0');
    const kind = saved.mode === 'scenario' ? 'Scenario Exam' : `${saved.questions.length}-question exam`;
    card.style.display = 'block';
    document.getElementById('mock-paused-summary').textContent =
        `${answered}/${saved.questions.length} answered · ${mins}:${secs} left`;
    document.getElementById('mock-paused-note').textContent =
        `${kind}, paused ${new Date(saved.savedAt).toLocaleString()}. Resume to pick up at question ${(saved.index || 0) + 1}.`;
}

function prevMockQuestion() {
    if (state.currentExamIndex > 0) {
        state.currentExamIndex--;
        renderMockQuestion();
    }
}

function nextMockQuestion() {
    if (state.currentExamIndex < state.examQuestions.length - 1) {
        state.currentExamIndex++;
        renderMockQuestion();
    }
}

function startMockTimer() {
    clearInterval(state.examTimer);
    
    const displayEl = document.getElementById('mock-timer-value');
    const timerBox = document.getElementById('mock-timer');
    timerBox.classList.remove('warning');

    const renderTime = () => {
        const mins = Math.floor(state.examTimeRemaining / 60);
        const secs = state.examTimeRemaining % 60;
        displayEl.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        timerBox.classList.toggle('warning', state.examTimeRemaining < (state.examTotalTime * 0.1));
    };
    // Draw immediately: a resumed exam would otherwise show the previous value for a second.
    renderTime();

    state.examTimer = setInterval(() => {
        state.examTimeRemaining--;
        renderTime();

        // Answers are saved as they change; this only keeps the clock current in case the
        // tab is closed without a pagehide event (a crash, or a phone killing the browser).
        if (state.examTimeRemaining % 10 === 0) saveExamProgress();

        if (state.examTimeRemaining <= 0) {
            clearInterval(state.examTimer);
            alert("Time is up! The mock exam will be submitted automatically.");
            submitMockExam();
        }
    }, 1000);
}

function submitMockExam() {
    // Reviewing a past attempt replays already-graded state. Submitting here would
    // re-record it as a new attempt, which is how history filled with duplicates.
    if (state.isExamReviewMode) return;

    clearInterval(state.examTimer);
    state.isExamActive = false;
    clearExamProgress();
    
    let totalQuestions = state.examQuestions.length;
    let earnedPoints = 0;
    
    const scoreByDomain = {};
    const countByDomain = {};
    DOMAINS_LIST.forEach(d => {
        scoreByDomain[d] = 0;
        countByDomain[d] = 0;
    });
    
    state.examQuestions.forEach((q, idx) => {
        const domain = getQuestionDomain(q);
        const isCorrect = isSelectionCorrect(q, state.examUserSelections[idx]);
        const gradeValue = isCorrect ? 1 : 0;

        earnedPoints += gradeValue;
        countByDomain[domain]++;
        scoreByDomain[domain] += gradeValue;

        // A skipped question scores zero on this exam, as on the real one, but it is no
        // evidence about what you know: recording it as wrong let one abandoned attempt drag
        // every domain's mastery down. Leave it unseen so it is drawn again first.
        if (!hasSelection(state.examUserSelections[idx])) return;

        // Exam results are the authoritative record of mastery — this is the only place
        // examGrades is written. Flashcard self-grading deliberately does not touch it.
        state.examGrades[q.id] = isCorrect ? 5 : 1;
        delete state.drillGrades[q.id];   // the exam answer is newer than any drill
        state.mastered[q.id] = isCorrect;
        state.bookmarks[q.id] = !isCorrect;
    });

    saveToStorage('study_exam_grades', state.examGrades);
    saveToStorage('study_drill_grades', state.drillGrades);
    saveToStorage('study_bookmarks', state.bookmarks);
    saveToStorage('study_mastered', state.mastered);
    
    const finalScorePercent = Math.round((earnedPoints / totalQuestions) * 100);
    const passScore = PASS_LINE;
    const passed = (finalScorePercent >= passScore);
    
    state.examScores.push(finalScorePercent);
    saveToStorage('study_exam_scores', state.examScores);
    
    // Create new detailed attempt
    const newAttempt = {
        id: "exam_" + Date.now(),
        timestamp: Date.now(),
        dateStr: new Date().toLocaleString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric',
            hour: '2-digit', 
            minute: '2-digit',
            hour12: true 
        }),
        score: finalScorePercent,
        earnedPoints: earnedPoints,
        totalQuestions: totalQuestions,
        questions: state.examQuestions, // save the actual question subset
        userSelections: state.examUserSelections,
        mode: state.examMode
    };
    
    if (!state.examAttempts) state.examAttempts = [];
    state.examAttempts.push(newAttempt);
    saveToStorage('study_exam_attempts', state.examAttempts);
    
    // Switch to Results UI
    document.getElementById('mock-active-screen').style.display = 'none';
    document.getElementById('mock-results-screen').style.display = 'block';
    
    const strokeDash = 440;
    const offset = strokeDash - (strokeDash * finalScorePercent) / 100;
    document.getElementById('score-ring').style.strokeDashoffset = offset;
    document.getElementById('results-score-percent').textContent = `${finalScorePercent}%`;
    
    const badgeEl = document.getElementById('results-pass-fail');
    badgeEl.textContent = passed ? "EXAM PASSED" : "EXAM FAILED";
    badgeEl.className = passed ? "pass-fail-text pass" : "pass-fail-text fail";
    
    document.getElementById('results-summary-text').textContent = `You scored ${earnedPoints} out of ${totalQuestions} points (${finalScorePercent}%). The real exam passes at a scaled score of 720 on a 100–1,000 scale; scaled scores are not a straight percentage, so this mock uses 72% correct as its pass line.`;
    
    const breakdownContainer = document.getElementById('results-domain-breakdown');
    breakdownContainer.innerHTML = '';
    
    DOMAINS_LIST.forEach(d => {
        const total = countByDomain[d];
        const earned = scoreByDomain[d];
        if (total === 0) return;
        const percent = Math.round((earned / total) * 100);
        
        const row = document.createElement('div');
        row.className = 'domain-item';
        row.innerHTML = `
            <div class="domain-header">
                <span class="domain-name" style="font-size: 0.85rem;">${d}</span>
                <span class="domain-weight-tag" style="background: rgba(255,255,255,0.02);">${percent}% (${earned}/${total})</span>
            </div>
            <div class="domain-progress-row">
                <div class="domain-progress-bar" style="height: 6px;">
                    <div class="domain-progress-fill" style="width: ${percent}%; background-color: ${percent >= 72 ? 'var(--success)' : 'var(--danger)'};"></div>
                </div>
            </div>
        `;
        breakdownContainer.appendChild(row);
    });
    
    // Add custom "Review Exam Questions" button to results
    const reviewBtn = document.createElement('button');
    reviewBtn.className = 'primary-btn';
    reviewBtn.style.width = 'auto';
    reviewBtn.style.padding = '12px 24px';
    reviewBtn.innerHTML = '🔍 Review All Exam Questions';
    reviewBtn.addEventListener('click', () => {
        enterMockReviewMode();
    });
    
    // Inject review button to Results Screen actions (removing duplicate if exists)
    const actionContainer = document.querySelector('#mock-results-screen div[style*="justify-content: center"]');
    const existingReviewBtn = actionContainer.querySelector('.review-questions-trigger');
    if (existingReviewBtn) existingReviewBtn.remove();
    reviewBtn.classList.add('review-questions-trigger');
    actionContainer.insertBefore(reviewBtn, actionContainer.firstChild);
    
    updateDashboardStats();
}

// The submit button does one of three things depending on where we are. Keeping that
// choice in one place is what stops review mode from re-submitting the exam.
function handleMockSubmitClick() {
    if (state.isExamReviewMode) {
        exitMockReview();
    } else {
        submitMockExam();
    }
}

function updateMockSubmitButton() {
    const submitBtn = document.getElementById('mock-submit-btn');
    if (!state.isExamReviewMode) {
        submitBtn.textContent = '🚪 Finish & Submit Exam';
    } else {
        submitBtn.textContent = state.reviewReturnTo === 'results'
            ? '🔙 Return to Results'
            : 'Exit Review Mode';
    }
}

function exitMockReview() {
    state.isExamReviewMode = false;
    document.getElementById('mock-active-screen').style.display = 'none';

    if (state.reviewReturnTo === 'results') {
        document.getElementById('mock-results-screen').style.display = 'block';
    } else {
        // Reviewing a past attempt from history — nothing to submit, just go back.
        state.isExamActive = false;
        document.getElementById('mock-start-screen').style.display = 'block';
        renderExamHistory();
    }

    state.reviewReturnTo = null;
    updateMockSubmitButton();
}

function enterMockReviewMode() {
    state.isExamReviewMode = true;
    state.reviewReturnTo = 'results';
    state.currentExamIndex = 0;

    document.getElementById('mock-results-screen').style.display = 'none';
    document.getElementById('mock-active-screen').style.display = 'grid';

    // Update navigation sidebar to color-code green/red correct/incorrect dots
    renderMockQuestionMap();
    renderMockQuestion();
    updateMockSubmitButton();
}

function cancelMockExam() {
    clearInterval(state.examTimer);
    state.isExamActive = false;
    state.isExamReviewMode = false;
    state.reviewReturnTo = null;
    document.getElementById('mock-active-screen').style.display = 'none';
    document.getElementById('mock-start-screen').style.display = 'block';
    updateMockSubmitButton();
}

function renderCoverage() {
    const countEl = document.getElementById('mock-coverage-count');
    const fillEl = document.getElementById('mock-coverage-fill');
    const noteEl = document.getElementById('mock-coverage-note');
    if (!countEl || !fillEl || !noteEl) return;

    const { tested, missed, total } = getCoverage();
    const pct = total > 0 ? Math.round((tested / total) * 100) : 0;

    countEl.textContent = `${tested} / ${total} questions seen (${pct}%)`;
    fillEl.style.width = `${pct}%`;

    const remaining = total - tested;
    if (remaining > 0) {
        noteEl.textContent = `${remaining} question${remaining === 1 ? '' : 's'} you have never been asked. ` +
            `Your next exam draws from those first.`;
        fillEl.style.backgroundColor = 'var(--primary)';
    } else if (missed > 0) {
        noteEl.textContent = `You have seen the whole bank. Next exams revisit the ` +
            `${missed} question${missed === 1 ? '' : 's'} you got wrong before anything else.`;
        fillEl.style.backgroundColor = 'var(--accent-orange)';
    } else {
        noteEl.textContent = 'You have seen the whole bank and answered every question correctly.';
        fillEl.style.backgroundColor = 'var(--success)';
    }
}

function renderExamHistory() {
    // Coverage is shown on the same screen and must refresh even with no history yet,
    // so render it before the early return below.
    renderCoverage();
    renderPausedExam();

    const section = document.getElementById('mock-history-section');
    const list = document.getElementById('mock-history-list');
    if (!section || !list) return;

    if (!state.examAttempts) state.examAttempts = [];
    if (!state.examScores) state.examScores = [];

    if (state.examAttempts.length === 0 && state.examScores.length === 0) {
        section.style.display = 'none';
        return;
    }
    
    section.style.display = 'block';
    list.innerHTML = '';
    
    const modernRows = [...state.examAttempts].reverse().map((attempt, revIdx) => {
        const idx = state.examAttempts.length - 1 - revIdx;
        const passed = attempt.score >= 72;
        const dateStr = attempt.dateStr || new Date(attempt.timestamp).toLocaleString();
        
        return {
            timestamp: attempt.timestamp || (Date.now() - (revIdx * 1000)),
            html: `
                <div style="display: flex; flex-direction: column; gap: 4px; text-align: left;">
                    <span style="font-size: 0.9rem; font-weight: 600; color: var(--text-dark);">${dateStr}</span>
                    <span style="font-size: 0.8rem; color: var(--text-muted);">${attempt.mode === 'ccarf' ? 'CCAR-F set • ' : ''}${attempt.totalQuestions} Questions • Score: ${attempt.earnedPoints}/${attempt.totalQuestions} (${attempt.score}%)</span>
                </div>
                <div style="display: flex; align-items: center; gap: 12px;">
                    <span class="badge ${passed ? 'badge-success' : 'badge-danger'}" style="
                        font-size: 0.75rem; 
                        font-weight: 700; 
                        padding: 4px 8px; 
                        border-radius: 4px;
                        background: ${passed ? 'rgba(16, 185, 129, 0.12)' : 'rgba(239, 68, 68, 0.12)'};
                        color: ${passed ? 'var(--success)' : 'var(--danger)'};
                        border: 1px solid ${passed ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'};
                    ">${passed ? 'PASSED' : 'FAILED'}</span>
                    <button class="primary-btn review-past-btn" data-index="${idx}" style="
                        padding: 6px 12px;
                        font-size: 0.8rem;
                        border-radius: 6px;
                        background: var(--primary);
                        border: none;
                        cursor: pointer;
                        width: auto;
                        color: white;
                    ">🔍 Review</button>
                    <button class="secondary-btn delete-past-btn" data-index="${idx}" title="Delete this attempt" aria-label="Delete this attempt" style="
                        padding: 6px 10px;
                        font-size: 0.8rem;
                        border-radius: 6px;
                        width: auto;
                    ">🗑</button>
                </div>
            `,
            isLegacy: false,
            idx: idx
        };
    });
    
    const legacyRows = [];
    if (state.examScores.length > state.examAttempts.length) {
        const diff = state.examScores.length - state.examAttempts.length;
        for (let i = 0; i < diff; i++) {
            const score = state.examScores[i];
            const passed = score >= 72;
            legacyRows.push({
                timestamp: 0 - i,
                html: `
                    <div style="display: flex; flex-direction: column; gap: 4px; text-align: left;">
                        <span style="font-size: 0.9rem; font-weight: 600; color: var(--text-dark);">Legacy Attempt ${i + 1}</span>
                        <span style="font-size: 0.8rem; color: var(--text-muted);">Score: ${score}% • Detailed question review unavailable</span>
                    </div>
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <span class="badge ${passed ? 'badge-success' : 'badge-danger'}" style="
                            font-size: 0.75rem; 
                            font-weight: 700; 
                            padding: 4px 8px; 
                            border-radius: 4px;
                            background: ${passed ? 'rgba(16, 185, 129, 0.12)' : 'rgba(239, 68, 68, 0.12)'};
                            color: ${passed ? 'var(--success)' : 'var(--danger)'};
                            border: 1px solid ${passed ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'};
                        ">${passed ? 'PASSED' : 'FAILED'}</span>
                        <button class="primary-btn" disabled style="
                            padding: 6px 12px;
                            font-size: 0.8rem;
                            border-radius: 6px;
                            background: rgba(255, 255, 255, 0.05);
                            border: 1px solid var(--border-color);
                            cursor: not-allowed;
                            width: auto;
                            color: var(--text-muted);
                        ">🔒 Review Locked</button>
                        <button class="secondary-btn delete-legacy-btn" data-index="${i}" title="Delete this attempt" aria-label="Delete this attempt" style="
                            padding: 6px 10px;
                            font-size: 0.8rem;
                            border-radius: 6px;
                            width: auto;
                        ">🗑</button>
                    </div>
                `,
                isLegacy: true,
                scoreIdx: i
            });
        }
    }
    
    // Sort chronologically (newest first - modern rows first, then legacy)
    const allRows = [...modernRows, ...legacyRows];
    
    allRows.forEach(row => {
        const item = document.createElement('div');
        item.className = 'history-item-row';
        item.style.cssText = `
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 12px 16px;
            background: rgba(255, 255, 255, 0.02);
            border: 1px solid var(--border-color);
            border-radius: 8px;
            transition: all 0.2s ease;
        `;
        item.innerHTML = row.html;
        
        if (!row.isLegacy) {
            item.querySelector('.review-past-btn').addEventListener('click', () => {
                loadAndReviewAttempt(row.idx);
            });
            item.querySelector('.delete-past-btn').addEventListener('click', () => {
                deleteExamAttempt(row.idx);
            });
        } else {
            item.querySelector('.delete-legacy-btn').addEventListener('click', () => {
                deleteLegacyScore(row.scoreIdx);
            });
        }
        
        list.appendChild(item);
    });
}

function loadAndReviewAttempt(attemptIdx) {
    const attempt = state.examAttempts[attemptIdx];
    if (!attempt) return;
    
    state.isExamActive = true;
    state.isExamReviewMode = true;
    state.reviewReturnTo = 'start';

    // Load the exact questions and choices from the saved session. This is a replay of
    // an already-graded attempt — it must never be re-submitted or re-recorded.
    state.examQuestions = attempt.questions;
    state.currentExamIndex = 0;
    state.examUserSelections = attempt.userSelections || {};
    state.examMode = attempt.mode || 'domain';
    state.examScenarioOrder = attempt.mode === 'ccarf'
        ? [...new Set(attempt.questions.map(q => q.scenario))] : [];

    document.getElementById('mock-start-screen').style.display = 'none';
    document.getElementById('mock-results-screen').style.display = 'none';
    document.getElementById('mock-active-screen').style.display = 'grid';

    renderMockQuestionMap();
    renderMockQuestion();
    updateMockSubmitButton();
}

// --- Cheat Sheets Logic ---
function initCheatSheets() {
    const csButtons = document.querySelectorAll('.cs-tab-btn');
    csButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            csButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const targetId = btn.getAttribute('data-cs-section');
            document.querySelectorAll('.cs-content-block').forEach(block => {
                if (block.id === targetId) {
                    block.classList.add('active');
                } else {
                    block.classList.remove('active');
                }
            });
        });
    });
}

// --- Study Buddy Chat Logic ---
function initStudyBuddy() {
    const sendBtn = document.getElementById('buddy-send-btn');
    const input = document.getElementById('buddy-chat-input');
    const qpButtons = document.querySelectorAll('.buddy-quick-prompts .qp-btn');
    
    sendBtn.addEventListener('click', handleStudyBuddyMessage);
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleStudyBuddyMessage();
    });
    
    qpButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const promptText = btn.getAttribute('data-prompt');
            input.value = promptText;
            handleStudyBuddyMessage();
        });
    });
}

function appendChatMessage(sender, text) {
    const container = document.getElementById('buddy-chat-messages');
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${sender}`;
    bubble.innerHTML = text.replace(/\n/g, '<br>');
    container.appendChild(bubble);
    container.scrollTop = container.scrollHeight;
}

function handleStudyBuddyMessage() {
    const input = document.getElementById('buddy-chat-input');
    const text = input.value.trim();
    if (!text) return;
    
    appendChatMessage('user', text);
    input.value = '';
    
    setTimeout(() => {
        const reply = generateStudyBuddyResponse(text);
        appendChatMessage('buddy', reply);
    }, 600);
}

function generateStudyBuddyResponse(msg) {
    const query = msg.toLowerCase();
    
    if (state.waitingForQuizResponse && state.activeQuizQuestion) {
        state.waitingForQuizResponse = false;
        const q = state.activeQuizQuestion;
        state.activeQuizQuestion = null;
        
        return `<strong>Official Answer:</strong><br>${q.answer}<br><br>Evaluate how close your draft was! Click <strong>Flashcards</strong> or <strong>Mock Exams</strong> to formally log your grade.`;
    }
    
    if (query.includes('quiz me')) {
        let matchingQuestions = EXAM_QUESTIONS;
        
        if (query.includes('mcp') || query.includes('tool')) {
            matchingQuestions = EXAM_QUESTIONS.filter(q => q.category.includes('Tool') || q.category.includes('MCP'));
        } else if (query.includes('prompt') || query.includes('format')) {
            matchingQuestions = EXAM_QUESTIONS.filter(q => q.category.includes('Prompt'));
        } else if (query.includes('context') || query.includes('cost')) {
            matchingQuestions = EXAM_QUESTIONS.filter(q => q.category.includes('Context'));
        }
        
        const q = matchingQuestions[Math.floor(Math.random() * matchingQuestions.length)];
        state.waitingForQuizResponse = true;
        state.activeQuizQuestion = q;
        
        return `Here is a practice scenario from <strong>${q.category}</strong>:<br><br><strong>Q: ${q.question}</strong><br><br>Draft your plan in your head or type it here, then send a message to reveal the official answer!`;
    }
    
    if (query.includes('pep-talk') || query.includes('encourage') || query.includes('pep talk')) {
        const peps = [
            "You got this! You've already built FastAPI, ChromaDB RAG, and LangGraph structures. Translate that real engineering experience into Anthropic's vocabulary and you'll crush this exam!",
            "Remember, your only real gap is MCP Server primitives, which is super logical once you feel the difference between resources, tools, and prompts. Keep drilling and let's get that Architect cert!",
            "Study check: You're doing great! Scenario-based exams reward solid architectural intuition. Take a deep breath and keep active-recalling!"
        ];
        return peps[Math.floor(Math.random() * peps.length)];
    }
    
    if (query.includes('prompt caching') || query.includes('ttl') || query.includes('caching')) {
        return `💡 <strong>Prompt Caching Cheat Sheet:</strong><br>
        • <strong>Minimum size:</strong> 1,024 tokens for Claude 3.5 Sonnet, 2,048 for Claude 3 Opus, 4,096 for Claude 3 Haiku.<br>
        • <strong>TTL:</strong> Ephemeral caches have a 5-minute TTL that resets upon cache hits.<br>
        • <strong>What to cache:</strong> Large static system prompts, database schemas, API tool definitions, large reference manuals.<br>
        • <strong>Anti-pattern:</strong> Caching dynamic user queries at the end of the prompt (they change every turn, wasting tokens).`;
    }
    
    if (query.includes('context bleeding') || query.includes('few-shot')) {
        return `💉 <strong>Few-Shot Context Bleeding:</strong><br>
        • <strong>Failure Mode:</strong> Claude mistakes text inside your few-shot examples for the actual user prompt context.<br>
        • <strong>Fix:</strong> Wrap each example in distinct XML tags, like <code>&lt;example&gt;</code>, and wrap the final user prompt in distinct <code>&lt;user_input&gt;</code> tags. This cleanly separates instruction guides from actual query data.`;
    }
    
    if (query.includes('conversational text') || query.includes('introductory') || query.includes('pre-filling')) {
        return `💬 <strong>Bypassing Conversational Filler:</strong><br>
        • <strong>Failure Mode:</strong> Claude adds introductory sentences before outputting JSON schemas (e.g. \"Here is your JSON...\").<br>
        • <strong>Architectural Fix:</strong> Implement Assistant Pre-filling. Pass an initial message under the <code>'assistant'</code> role containing only the <code>'{'</code> character. This forces the model to bypass conversational fluff and output structural data immediately.`;
    }
    
    if (query.includes('mcp') || query.includes('model context protocol')) {
        return `🔌 <strong>Model Context Protocol (MCP) Key Points:</strong><br>
        • <strong>Client:</strong> AI application managing connections and API loops.<br>
        • <strong>Server:</strong> Exposes Resources (read-only logs, files, schemas), Prompts (parameter templates), and Tools (executable write/delete scripts).<br>
        • <strong>Authorization:</strong> MCP Servers are passive. The MCP Client must explicitly prompt the user for human-in-the-loop (HITL) approval before executing tools.`;
    }
    
    if (query.includes('agent skills') || query.includes('skills')) {
        return `🛠️ <strong>Agent Skills Key Primitives:</strong><br>
        • <strong>Definition:</strong> Markdown files (SKILL.md) that teach Claude Code how to perform tasks automatically.<br>
        • <strong>Allowed Tools:</strong> Metadata field that limits Claude's tool execution (e.g. <code>allowed-tools: Read, Grep, Glob, Bash</code>) for security-sensitive read-only actions.<br>
        • <strong>Location:</strong> Personal (<code>~/.claude/skills</code>) follow you globally; Project (<code>.claude/skills</code>) committed and shared in Git.<br>
        • <strong>Priority Hierarchy:</strong> Enterprise &rarr; Personal &rarr; Project &rarr; Plugins.<br>
        • <strong>Progressive Disclosure:</strong> Keep SKILL.md under 500 lines. Place details in <code>references/</code>, <code>scripts/</code>, and <code>assets/</code> folders. Link to scripts and instruct Claude to <i>run</i> them rather than <i>read</i> them to save tokens.`;
    }
    
    const searchMatches = EXAM_QUESTIONS.filter(q => {
        return q.question.toLowerCase().includes(query) || q.answer.toLowerCase().includes(query);
    });
    
    if (searchMatches.length > 0) {
        const match = searchMatches[0];
        return `I found a matching scenario question (<strong>Q${match.id} - ${match.category}</strong>):<br><br>
        <strong>Question:</strong> ${match.question}<br><br>
        <strong>Answer:</strong> ${match.answer}<br><br>
        Let me know if you want me to explain any terms in this answer!`;
    }
    
    return "I'm here as your study partner! Ask me questions about MCP, Caching, Context Bleeding, Assistant Pre-filling, or type <strong>'Quiz me'</strong> to test your knowledge.";
}

// Wire dash buttons
document.getElementById('dash-drill-btn').addEventListener('click', () => {
    switchTab('flashcards');
});
document.getElementById('dash-mock-btn').addEventListener('click', () => {
    switchTab('mockexams');
});
