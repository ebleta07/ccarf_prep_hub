import re
import json
import os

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
        
        # Offset IDs to 201-276 to avoid conflicts with 1-112
        final_questions.append({
            "id": 200 + q_num,
            "category": f"Building with API: {category}",
            "question": q_text,
            "answer": f"<strong>Correct Option: {correct_letter}</strong><br><br>{explanation}",
            "options": options,
            "correct": correct_idx
        })
        
    return final_questions

def main():
    file_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "Building_with_the_Claude_API", "build_with_claude_api_mock_exam.md")
    new_questions = parse_mock_exam(file_path)
    print(f"Parsed {len(new_questions)} questions from {file_path}")
    
    if not new_questions:
        return
        
    # Load existing questions
    db_file = 'questions.json'
    questions = []
    if os.path.exists(db_file):
        with open(db_file, 'r', encoding='utf-8') as f:
            questions = json.load(f)
            
    existing_ids = {q['id'] for q in questions}
    
    added_count = 0
    updated_count = 0
    
    for nq in new_questions:
        if nq['id'] in existing_ids:
            # Update existing
            for idx, q in enumerate(questions):
                if q['id'] == nq['id']:
                    questions[idx] = nq
                    updated_count += 1
                    break
        else:
            # Append new
            questions.append(nq)
            added_count += 1
            
    # Sort by ID
    questions.sort(key=lambda x: x['id'])
    
    # Save to JSON
    with open('questions.json', 'w', encoding='utf-8') as f:
        json.dump(questions, f, indent=2)
        
    # Save to JS
    with open('questions.js', 'w', encoding='utf-8') as f:
        f.write('const EXAM_QUESTIONS = ')
        json.dump(questions, f, indent=2)
        f.write(';\n')
        
    print(f"Successfully processed!")
    print(f"• Added: {added_count} new questions")
    print(f"• Updated: {updated_count} existing questions")
    print(f"• Total database pool size: {len(questions)}")

if __name__ == '__main__':
    main()
