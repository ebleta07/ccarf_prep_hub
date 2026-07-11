import json
import os
import re

def validate_json_file(filepath):
    print(f"\n--- Validating JSON: {os.path.basename(filepath)} ---")
    if not os.path.exists(filepath):
        print(f"❌ Error: File not found at {filepath}")
        return None
        
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            data = json.load(f)
            
        print(f"✅ Success: {os.path.basename(filepath)} parsed successfully as valid JSON!")
        print(f"📊 Total questions found: {len(data)}")
        return data
    except json.JSONDecodeError as e:
        print(f"❌ Syntax Error in JSON file: {e}")
        # Print context of the error
        try:
            with open(filepath, 'r', encoding='utf-8') as f:
                lines = f.readlines()
            start = max(0, e.lineno - 5)
            end = min(len(lines), e.lineno + 5)
            print(f"\nContext around line {e.lineno}:")
            for i in range(start, end):
                prefix = "-> " if i + 1 == e.lineno else "   "
                print(f"{prefix}{i+1}: {lines[i].rstrip()}")
        except Exception:
            pass
        return None

def validate_js_file(filepath):
    print(f"\n--- Validating JS: {os.path.basename(filepath)} ---")
    if not os.path.exists(filepath):
        print(f"❌ Error: File not found at {filepath}")
        return None
        
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read().strip()
            
        # Check if it starts with the correct assignment
        prefix_match = re.match(r'^const\s+EXAM_QUESTIONS\s*=\s*(.*)', content, re.DOTALL)
        if not prefix_match:
            print("❌ Syntax Error: js file does not start with 'const EXAM_QUESTIONS = '")
            return None
            
        json_str = prefix_match.group(1).strip()
        # Strip trailing semicolon if present
        if json_str.endswith(';'):
            json_str = json_str[:-1].strip()
            
        # Parse compiled content as JSON
        data = json.loads(json_str)
        print(f"✅ Success: {os.path.basename(filepath)} parsed successfully as valid JS variable!")
        print(f"📊 Total questions found: {len(data)}")
        return data
    except json.JSONDecodeError as e:
        print(f"❌ Syntax Error inside JS questions array: {e}")
        return None
    except Exception as e:
        print(f"❌ Unexpected Error: {e}")
        return None

def audit_question_structures(questions, name):
    print(f"\n🔍 Auditing data structures in {name}...")
    errors = 0
    ids = []
    
    required_fields = ['id', 'category', 'question', 'options', 'answer', 'correct']
    
    for idx, q in enumerate(questions):
        q_label = f"Index {idx} (ID: {q.get('id', 'MISSING')})"
        
        # Check required fields
        for field in required_fields:
            if field not in q:
                print(f"   ❌ {q_label}: Missing required field '{field}'")
                errors += 1
                
        # Check choices format
        options = q.get('options', [])
        if not isinstance(options, list) or len(options) != 4:
            print(f"   ❌ {q_label}: 'options' field must be an array of exactly 4 elements. Found: {options}")
            errors += 1
            
        # Check correct answer index is valid (0-3)
        correct = q.get('correct')
        if correct is not None and (not isinstance(correct, int) or correct < 0 or correct > 3):
            print(f"   ❌ {q_label}: 'correct' index must be an integer between 0 and 3. Found: {correct}")
            errors += 1
            
        # Track IDs to check sequential numbering
        q_id = q.get('id')
        if q_id is not None:
            ids.append(q_id)
            
    # Check for duplicate IDs
    duplicates = set([x for x in ids if ids.count(x) > 1])
    if duplicates:
        print(f"   ❌ Found duplicate IDs: {list(duplicates)}")
        errors += 1
        
    # Check if IDs are sequential (1 to len(questions))
    ids.sort()
    expected_ids = list(range(1, len(questions) + 1))
    if ids != expected_ids:
        print(f"   ⚠️ Warning: IDs are not sequentially numbered from 1 to {len(questions)}!")
        print(f"   Actual IDs range: {min(ids) if ids else 0} to {max(ids) if ids else 0}")
        print("   (We can run our auto-renumbering script to clean this up.)")
        
    if errors == 0:
        print(f"✅ All {len(questions)} questions in {name} passed structure audit with 0 errors!")
    else:
        print(f"❌ Structure audit completed with {errors} errors in {name}.")

def main():
    base_dir = '/home/ebleta/Scripts/claude_test'
    json_path = os.path.join(base_dir, 'questions.json')
    js_path = os.path.join(base_dir, 'questions.js')
    
    json_data = validate_json_file(json_path)
    if json_data:
        audit_question_structures(json_data, "questions.json")
        
    js_data = validate_js_file(js_path)
    if js_data:
        audit_question_structures(js_data, "questions.js")

if __name__ == '__main__':
    main()
