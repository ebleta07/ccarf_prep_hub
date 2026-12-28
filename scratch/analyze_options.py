import json
import os

def analyze_questions():
    db_file = '/home/ebleta/Scripts/claude_test/questions.json'
    if not os.path.exists(db_file):
        print("Database not found.")
        return
        
    with open(db_file, 'r', encoding='utf-8') as f:
        questions = json.load(f)
        
    candidates = []
    for q in questions:
        options = q.get('options', [])
        correct_idx = q.get('correct', 0)
        
        if len(options) != 4:
            continue
            
        correct_len = len(options[correct_idx])
        other_lens = [len(opt) for idx, opt in enumerate(options) if idx != correct_idx]
        avg_other_len = sum(other_lens) / len(other_lens)
        
        if avg_other_len > 0:
            ratio = correct_len / avg_other_len
            diff = correct_len - max(other_lens)
            if ratio > 1.8 and diff > 25:
                candidates.append({
                    "id": q['id'],
                    "category": q['category'],
                    "question": q['question'],
                    "options": options,
                    "correct": correct_idx,
                    "ratio": ratio,
                    "diff": diff,
                    "correct_len": correct_len,
                    "avg_other_len": avg_other_len
                })
                
    candidates.sort(key=lambda x: x['ratio'], reverse=True)
    
    print(f"Top 15 most imbalanced questions:")
    for idx, c in enumerate(candidates[:15]):
        print(f"Rank {idx+1} | ID: {c['id']} | Category: {c['category']} | Ratio: {c['ratio']:.2f}")
        print(f"Question: {c['question']}")
        print(f"Options:")
        for o_idx, opt in enumerate(c['options']):
            marker = "CORRECT =>" if o_idx == c['correct'] else "          "
            print(f"  {marker} {opt}")
        print("-" * 80)

if __name__ == '__main__':
    analyze_questions()
