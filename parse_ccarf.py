#!/usr/bin/env python3
"""Convert artifice/ccar-f.pdf (a third-party 60-question practice set) into
artifice/ccarf_questions.js, which index.html loads when it exists.

The output stays inside the gitignored artifice/ folder and is not in .vercelignore's
allow-list, so the set is only available when you run the portal locally. Do not move it
next to questions.js: that would publish someone else's question set on the public site.

Options are kept in the PDF's order (the CCAR-F mode does not shuffle them), so the
rationales' option letters stay correct. That is the opposite of the main bank's rule.

    python3 parse_ccarf.py            # writes artifice/ccarf_questions.js
    python3 parse_ccarf.py --dry-run  # parse and report only
"""
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PDF = ROOT / 'artifice' / 'ccar-f.pdf'
OUT = ROOT / 'artifice' / 'ccarf_questions.js'

DOMAINS = {
    '1': 'Agentic Architecture & Orchestration',
    '2': 'Tool Design & MCP Integration',
    '3': 'Claude Code Configuration & Workflows',
    '4': 'Prompt Engineering & Structured Output',
    '5': 'Context Management & Reliability',
}

FOOTER = re.compile(r'^CCAR-F Practice Questions v2 · .*$|^\d+$')
HEADER = re.compile(r'^Question (\d+)\.(\d+) · (Multiple choice|Multiple response) · select (\w+) · Domain (\d)$')
OPTION = re.compile(r'^([A-F])\.\s*(.*)$')
KEY = re.compile(r'^(\d+)\.(\d+) — Correct: ([A-F](?:, [A-F])*)$')
LETTERS = 'ABCDEF'


def pdf_lines():
    text = subprocess.run(['pdftotext', str(PDF), '-'], capture_output=True, text=True, check=True).stdout
    # pdftotext marks page breaks with form feeds, and the PDF puts a zero-width space
    # after every option letter.
    lines = [re.sub('[​\f]', '', l).rstrip() for l in text.split('\n')]
    return [l for l in lines if not FOOTER.match(l.strip())]


def join(parts):
    return re.sub(r'\s+', ' ', ' '.join(parts)).strip()


def parse_questions(lines):
    questions, cur, part = [], None, None
    for line in lines:
        if line.startswith('Answer Key & Rationales'):
            break
        m = HEADER.match(line.strip())
        if m:
            cur = {'num': f'{m[1]}.{m[2]}', 'scenario': int(m[1]), 'domain': DOMAINS[m[5]],
                   'stem': [], 'options': []}
            questions.append(cur)
            part = cur['stem']
            continue
        if cur is None or not line.strip():
            continue
        if line.startswith('Scenario '):
            cur = None  # next scenario's intro text, not part of the last question
            continue
        o = OPTION.match(line.strip())
        if o and LETTERS.index(o[1]) == len(cur['options']):
            part = [o[2]]
            cur['options'].append(part)
            continue
        part.append(line.strip())
    for q in questions:
        q['stem'] = join(q['stem'])
        q['options'] = [join(o) for o in q['options']]
    return questions


def parse_key(lines):
    start = next(i for i, l in enumerate(lines) if l.startswith('Answer Key & Rationales'))
    keys, cur = {}, None
    for line in lines[start:]:
        m = KEY.match(line.strip())
        if m:
            cur = {'correct': [LETTERS.index(c) for c in m[3].split(', ')], 'body': []}
            keys[f'{m[1]}.{m[2]}'] = cur
            continue
        if line.startswith('How did you go?'):
            break  # the author's sign-off after the last rationale
        if cur is None or line.startswith('Scenario '):
            continue
        if line.strip():
            cur['body'].append(line.strip())
    for k in keys.values():
        body = join(k.pop('body'))
        why, _, why_not = body.partition('Why not the others:')
        k['why'], k['why_not'] = why.strip(), why_not.strip()
    return keys


def wrong_notes(why_not, n):
    """Split 'A does x; B and C do y' into a note per option letter."""
    notes = [None] * n
    for clause in re.split(r';\s*', why_not):
        m = re.match(r'^((?:[A-F](?:, and| and|,)?\s+)+)', clause + ' ')
        if not m:
            continue
        for letter in re.findall(r'[A-F]', m[1]):
            idx = LETTERS.index(letter)
            if idx < n:
                text = clause.strip().rstrip('.')
                notes[idx] = (text[0].upper() + text[1:] + '.') if text else None
    return notes


def build():
    lines = pdf_lines()
    questions, keys = parse_questions(lines), parse_key(lines)
    out, problems = [], []
    for q in questions:
        k = keys.get(q['num'])
        if not k:
            problems.append(f"{q['num']}: no answer key")
            continue
        n = len(q['options'])
        if n < 4 or any(i >= n for i in k['correct']):
            problems.append(f"{q['num']}: {n} options, correct {k['correct']}")
        notes = wrong_notes(k['why_not'], n)
        first = re.split(r'(?<=[.!?])\s', k['why'], maxsplit=1)[0]
        for i in k['correct']:
            notes[i] = f'Correct. {first}'
        answer = k['why'] + (f"\n\nWhy not the others: {k['why_not']}" if k['why_not'] else '')
        item = {
            'id': f"ccarf-{q['num']}",
            'category': f"CCAR-F practice set · Q{q['num']}",
            'domain': q['domain'],
            'scenario': q['scenario'],
            'question': q['stem'],
            'options': q['options'],
            'optionNotes': [n_ or '' for n_ in notes],
            'correct': k['correct'] if len(k['correct']) > 1 else k['correct'][0],
            'answer': answer,
        }
        out.append(item)
    return out, problems


def main():
    items, problems = build()
    by_domain = {}
    for q in items:
        by_domain[q['domain']] = by_domain.get(q['domain'], 0) + 1
    multi = sum(isinstance(q['correct'], list) for q in items)
    print(f'{len(items)} questions, {multi} multiple-response')
    for d, c in by_domain.items():
        print(f'  {c:3} {d}')
    missing_notes = sum(not n for q in items for n in q['optionNotes'])
    print(f'  {missing_notes} option notes could not be split from the rationale')
    for p in problems:
        print('PROBLEM', p)
    if problems or len(items) != 60:
        sys.exit('refusing to write: expected 60 clean questions')
    if '--dry-run' in sys.argv:
        return
    OUT.write_text('// Generated by parse_ccarf.py from artifice/ccar-f.pdf. Local only: do not publish.\n'
                   'const CCARF_QUESTIONS = ' + json.dumps(items, ensure_ascii=False, indent=1) + ';\n')
    print('wrote', OUT.relative_to(ROOT))


if __name__ == '__main__':
    main()
