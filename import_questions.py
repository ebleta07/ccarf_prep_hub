import json
import re
import sys
import os

def parse_markdown_questions(md_file_path):
    if not os.path.exists(md_file_path):
        print(f"Error: File '{md_file_path}' does not exist.")
        return []

    with open(md_file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Split by questions, e.g., "# Q106:" or "## Q106:"
    raw_questions = re.split(r'(?:^|\n)#+\s+Q(\d+):', content)
    
    # The first element is header content before Q1
    header = raw_questions[0]
    question_segments = raw_questions[1:]
    
    parsed_questions = []
    
    # Iterate in pairs of (id, rest of content)
    for i in range(0, len(question_segments), 2):
        q_id = int(question_segments[i])
        body = question_segments[i+1]
        
        # Parse question text (everything before list options)
        question_match = re.search(r'^(.*?)(?=\n\s*-\s+[A-D]\))', body, re.DOTALL | re.MULTILINE)
        if not question_match:
            print(f"Skipping Q{q_id}: Could not parse question text or options structure.")
            continue
            
        q_text = question_match.group(1).strip()
        
        # Parse options
        options = []
        for letter in ['A', 'B', 'C', 'D']:
            opt_match = re.search(rf'\n\s*-\s+{letter}\)\s*(.*)', body)
            if opt_match:
                options.append(opt_match.group(1).strip())
            else:
                options.append(f"Placeholder option {letter}")
                
        # Parse correct choice (e.g., "Correct: C" or "Correct: 2")
        correct_match = re.search(r'Correct:\s*([A-D]|\d+)', body, re.IGNORECASE)
        correct_idx = 0
        if correct_match:
            val = correct_match.group(1).upper()
            if val in ['A', 'B', 'C', 'D']:
                correct_idx = ord(val) - 65
            else:
                correct_idx = int(val)
                
        # Parse Category
        cat_match = re.search(r'Category:\s*(.*)', body, re.IGNORECASE)
        category = "MCP, Agentic Workflows & Advanced Architecture" # default
        if cat_match:
            category = cat_match.group(1).strip()
            
        # Parse detailed explanation answer
        ans_match = re.search(r'Answer:\s*(.*)', body, re.IGNORECASE | re.DOTALL)
        explanation = ""
        if ans_match:
            # Strip trailing Category/Correct patterns if matched in explanation
            explanation = ans_match.group(1).strip()
            explanation = re.sub(r'\n*(?:Category|Correct):.*', '', explanation, flags=re.IGNORECASE).strip()
            
        parsed_questions.append({
            "id": q_id,
            "category": category,
            "question": q_text,
            "answer": explanation,
            "options": options,
            "correct": correct_idx
        })
        
    return parsed_questions

def main():
    if len(sys.argv) < 2:
        print("Usage: python3 import_questions.py <questions_file.md>")
        print("Note: Markdown file should follow this format for each question:")
        print("\n# Q106: Question text here...")
        print(" - A) Option A text")
        print(" - B) Option B text")
        print(" - C) Option C text")
        print(" - D) Option D text")
        print("Correct: C")
        print("Category: Prompt Engineering & Formatting")
        print("Answer: Explanation text here...\n")
        return

    md_path = sys.argv[1]
    new_questions = parse_markdown_questions(md_path)
    
    if not new_questions:
        print("No valid questions parsed. Check file format.")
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
        
    print(f"Import complete!")
    print(f"• Added: {added_count} new questions")
    print(f"• Updated: {updated_count} existing questions")
    print(f"• Total questions pool size: {len(questions)}")
    print("Restart/Refresh your Study Companion in the browser to load them.")

if __name__ == '__main__':
    main()
