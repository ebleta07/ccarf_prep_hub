import re
import json
import os
import sys

def parse_mock_exam(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Split into Part 1 and Part 2
    parts = re.split(r'#+\s*PART 2: ANSWER KEY & EXPLANATIONS', content, flags=re.IGNORECASE)
    if len(parts) < 2:
        print("Error: Could not find PART 2 split.")
        return []
    
    part1 = parts[0]
    part2 = parts[1]

    # Parse Part 1 Questions
    # Match lines like "**Q1.**" or "**Q1.** " or "**Q1**" followed by text
    # Or "## Module" headings to track categories
    category_map = {}
    current_category = "General API Knowledge"
    
    # We can split part1 by lines and track categories
    lines = part1.split('\n')
    questions_raw = {}
    current_q_id = None
    current_q_lines = []

    for line in lines:
        # Check for category header
        cat_match = re.search(r'##\s*(Module \d+ — [^(]*)', line)
        if cat_match:
            current_category = cat_match.group(1).strip()
            
        # Check for new question start
        q_start = re.search(r'^\*\*Q(\d+)\.\*\*\s*(.*)', line) or re.search(r'^Q(\d+)\.\s*(.*)', line)
        if q_start:
            if current_q_id:
                questions_raw[current_q_id] = (current_category, '\n'.join(current_q_lines))
            current_q_id = int(q_start.group(1))
            current_q_lines = [q_start.group(2)]
        elif current_q_id:
            current_q_lines.append(line)
            
    # Add last question
    if current_q_id:
        questions_raw[current_q_id] = (current_category, '\n'.join(current_q_lines))

    # Parse Part 2 Answers
    # Match lines like "**Q1. B** — Explanation text..." or "**Q1. B** Explanation text..."
    answers_raw = {}
    ans_lines = part2.split('\n')
    for line in ans_lines:
        ans_match = re.search(r'^\*\*Q(\d+)\.\s*([A-D])\*\*\s*—\s*(.*)', line) or re.search(r'^\*\*Q(\d+)\.\s*([A-D])\*\*\s*(.*)', line)
        if ans_match:
            q_num = int(ans_match.group(1))
            letter = ans_match.group(2).upper()
            explanation = ans_match.group(3).strip()
            answers_raw[q_num] = (letter, explanation)

    # Combine Part 1 and Part 2
    final_questions = []
    for q_num, (category, body) in questions_raw.items():
        if q_num not in answers_raw:
            print(f"Warning: No answer found for Q{q_num}")
            continue
            
        correct_letter, explanation = answers_raw[q_num]
        
        # Parse question text and options A, B, C, D from the body
        # Clean up Markdown syntax if any
        body_lines = body.split('\n')
        question_text_lines = []
        options = ["", "", "", ""]
        
        for bline in body_lines:
            bline = bline.strip()
            if not bline:
                continue
            
            # Check for options
            a_match = re.match(r'^A\)\s*(.*)', bline)
            b_match = re.match(r'^B\)\s*(.*)', bline)
            c_match = re.match(r'^C\)\s*(.*)', bline)
            d_match = re.match(r'^D\)\s*(.*)', bline)
            
            if a_match:
                options[0] = a_match.group(1).strip()
            elif b_match:
                options[1] = b_match.group(1).strip()
            elif c_match:
                options[2] = c_match.group(1).strip()
            elif d_match:
                options[3] = d_match.group(1).strip()
            else:
                # Skip markdown horizontal rules and headers that get grouped into the body
                if bline.startswith('---') or bline.startswith('#'):
                    continue
                question_text_lines.append(bline)
                
        q_text = ' '.join(question_text_lines).strip()
        # Remove (Official Sample Question) indicator and fix any resulting double spacing
        q_text = q_text.replace("(Official Sample Question)", "").strip()
        q_text = re.sub(r'\s+', ' ', q_text)
        correct_idx = ord(correct_letter) - 65 # A=0, B=1, C=2, D=3

        # Deliberately no "id" here. Ids are assigned in main() by matching on question
        # text: an earlier renumbering pass broke any correspondence between the
        # markdown's Q-numbers and the ids in the bank, so position cannot identify a
        # question. `source_q` is kept only for reporting.
        final_questions.append({
            "source_q": q_num,
            "category": f"Building with API: {category}",
            "question": q_text,
            "answer": f"<strong>Correct Option: {correct_letter}</strong><br><br>{explanation}",
            "options": options,
            "correct": correct_idx
        })

    return final_questions

# Fields this script owns, because it derives them from the markdown source.
# Everything else on an existing question (domain, scenario, task) is hand-curated
# against the exam blueprint and must survive a re-parse.
PARSED_FIELDS = ("category", "question", "options", "correct", "answer")

# Canonical key order, matching how questions.json is already written.
KEY_ORDER = ("id", "category", "domain", "scenario", "task",
             "question", "options", "correct", "answer")


EXCLUDED_FILE = "excluded_questions.json"
REWORDED_FILE = "reworded_questions.json"


def normalize(text):
    """Question text is the only stable identity a question has, so match on it."""
    return re.sub(r"\s+", " ", text).strip().lower()


def load_excluded():
    """Questions deliberately deleted as off-blueprint.

    Without this the importer would resurrect them: it identifies questions by text,
    so a deleted question looks like a brand-new one on the next run.
    """
    keys = set()
    # REWORDED_FILE holds the old stems of questions rewritten in the bank. The bank copy
    # no longer matches the markdown by text, so without this the original would come back
    # as a duplicate.
    for path in (EXCLUDED_FILE, REWORDED_FILE):
        if os.path.exists(path):
            with open(path, "r", encoding="utf-8") as f:
                keys |= {key for key, _ in json.load(f).get("questions", [])}
    return keys


def ordered(question):
    known = {k: question[k] for k in KEY_ORDER if k in question}
    extra = {k: v for k, v in question.items() if k not in KEY_ORDER}
    return {**known, **extra}


def write_bank(questions):
    """questions.json and questions.js must stay identical; always write both."""
    questions.sort(key=lambda q: q["id"])
    payload = [ordered(q) for q in questions]

    with open("questions.json", "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2, ensure_ascii=False)
        f.write("\n")

    with open("questions.js", "w", encoding="utf-8") as f:
        f.write("const EXAM_QUESTIONS = ")
        json.dump(payload, f, indent=2, ensure_ascii=False)
        f.write(";\n")


def main():
    dry_run = "--dry-run" in sys.argv
    # Append-only by default. The bank has diverged from the markdown on purpose —
    # option text was expanded by hand well past what the source file contains — so
    # re-parsing an existing question reverts that work rather than improving it.
    # Overwriting from markdown is a deliberate act, not the default one.
    update_existing = "--update-existing" in sys.argv

    file_path = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                             "Building_with_the_Claude_API", "build_with_claude_api_mock_exam.md")
    new_questions = parse_mock_exam(file_path)
    print(f"Parsed {len(new_questions)} questions from {os.path.basename(file_path)}")

    if not new_questions:
        return

    questions = []
    if os.path.exists("questions.json"):
        with open("questions.json", "r", encoding="utf-8") as f:
            questions = json.load(f)

    by_text = {normalize(q["question"]): q for q in questions}
    excluded = load_excluded()
    next_id = max((q["id"] for q in questions), default=0) + 1

    added, updated, unchanged, skipped, diverged = [], [], [], [], []
    excluded_hits = 0

    for nq in new_questions:
        key = normalize(nq["question"])

        # Deliberately deleted as off-blueprint — do not bring it back.
        if key not in by_text and key in excluded:
            excluded_hits += 1
            continue

        existing = by_text.get(key)
        parsed = {k: v for k, v in nq.items() if k in PARSED_FIELDS}

        if existing is None:
            parsed["id"] = next_id
            next_id += 1
            questions.append(parsed)
            by_text[normalize(parsed["question"])] = parsed
            added.append(parsed["id"])
            continue

        # The markdown encodes a single correct letter. If this question has since been
        # rewritten as multiple-response by hand, re-parsing would silently downgrade
        # it — leave it alone and report it rather than destroying the edit.
        if isinstance(existing.get("correct"), list):
            skipped.append(existing["id"])
            continue

        changes = {k: v for k, v in parsed.items() if existing.get(k) != v}
        if not changes:
            unchanged.append(existing["id"])
        elif not update_existing:
            diverged.append(existing["id"])
        else:
            # Merge, so hand-curated fields (domain/scenario/task) and the question's
            # real id survive. Only the fields this script derives get overwritten.
            existing.update(changes)
            updated.append(existing["id"])

    # A question with no domain is treated as "Out of Scope" by app.js and will never
    # be drawn into a mock exam. Newly parsed questions have none until one is assigned.
    missing_domain = sorted(q["id"] for q in questions if not q.get("domain"))

    print(f"  matched existing, identical:  {len(unchanged)}")
    print(f"  new questions appended:       {len(added)}  {added if added else ''}")
    if excluded_hits:
        print(f"  skipped (in {EXCLUDED_FILE}, off-blueprint): {excluded_hits}")
    if updated:
        print(f"  existing OVERWRITTEN from markdown: {updated}")
    if diverged:
        print(f"\n  {len(diverged)} existing question(s) differ from the markdown and were LEFT ALONE:")
        print(f"    {diverged}")
        print("    The bank is ahead of the source file here (e.g. option text expanded by")
        print("    hand). Re-parsing would revert it. Pass --update-existing to overwrite")
        print("    them from the markdown anyway.")
    if skipped:
        print(f"\n  {len(skipped)} question(s) are now multiple-response and were LEFT ALONE:")
        print(f"    {skipped}  (the markdown only encodes one correct letter)")
    print(f"\n  total bank: {len(questions)}")

    if missing_domain:
        print(f"\n!! {len(missing_domain)} question(s) have no `domain` and will NOT appear")
        print(f"   in any mock exam until one is assigned: {missing_domain}")
        print("   Valid values: Agentic Architecture & Orchestration | Tool Design & MCP")
        print("   Integration | Claude Code Configuration & Workflows | Prompt Engineering")
        print("   & Structured Output | Context Management & Reliability | Out of Scope")

    if dry_run:
        print("\n--dry-run: nothing written.")
        return

    write_bank(questions)
    print("\nWrote questions.json and questions.js.")


if __name__ == '__main__':
    main()
