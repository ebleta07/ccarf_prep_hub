import json
import os

def main():
    base_dir = '/home/ebleta/Scripts/claude_test'
    json_path = os.path.join(base_dir, 'questions.json')
    js_path = os.path.join(base_dir, 'questions.js')
    
    if not os.path.exists(json_path):
        print(f"Error: {json_path} not found.")
        return
        
    with open(json_path, 'r', encoding='utf-8') as f:
        questions = json.load(f)
        
    print(f"Loaded {len(questions)} questions from database.")
    
    # Sort by current ID to keep the correct chronological/module sequence
    questions.sort(key=lambda x: x['id'])
    
    # Re-assign IDs sequentially starting from 1
    old_to_new = {}
    for idx, q in enumerate(questions):
        old_id = q['id']
        new_id = idx + 1
        q['id'] = new_id
        old_to_new[old_id] = new_id
        
    # Write back to JSON
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(questions, f, indent=2)
        
    # Write back to JS
    with open(js_path, 'w', encoding='utf-8') as f:
        f.write('const EXAM_QUESTIONS = ')
        json.dump(questions, f, indent=2)
        f.write(';\n')
        
    print(f"Successfully renumbered {len(questions)} questions sequentially from 1 to {len(questions)}!")
    print("Database synced successfully.")

if __name__ == '__main__':
    main()
