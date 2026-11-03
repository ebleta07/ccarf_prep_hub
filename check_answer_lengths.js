#!/usr/bin/env node
// Reports how often the correct option is the longest one, per scenario, against the exam
// guide's own sample questions (ids 55-66). A test-wise reader learns "pick the longest" fast,
// so a pool where the correct answer is longest far more than 1 time in 4 teaches a habit that
// fails on exam day. The guide's samples sit at about 17%.
//
//   node check_answer_lengths.js          # summary per scenario
//   node check_answer_lengths.js --list   # also list the offending ids
const Q = require('./questions.json');

const OFFICIAL = new Set([55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66]);
const words = s => s.trim().split(/\s+/).length;

// Single-answer: the correct option is strictly longer than every wrong one.
// Multiple-response: every correct option is longer than every wrong one.
function correctIsLongest(q) {
    const correct = [].concat(q.correct);
    const len = q.options.map(words);
    const wrong = len.filter((_, i) => !correct.includes(i));
    return Math.min(...correct.map(i => len[i])) > Math.max(...wrong);
}

function report(label, pool, list) {
    const hits = pool.filter(correctIsLongest);
    const pct = pool.length ? Math.round(hits.length / pool.length * 100) : 0;
    console.log(`${label.padEnd(9)} ${String(hits.length).padStart(3)}/${String(pool.length).padEnd(3)} ${String(pct).padStart(3)}%`
        + (list && hits.length ? `   ${hits.map(q => q.id).join(',')}` : ''));
}

const list = process.argv.includes('--list');
report('official', Q.filter(q => OFFICIAL.has(q.id)), false);
const bank = Q.filter(q => !OFFICIAL.has(q.id));
for (let s = 1; s <= 6; s++) report(`S${s}`, bank.filter(q => q.scenario === s), list);
report('untagged', bank.filter(q => !q.scenario), list);
report('all', bank, false);
