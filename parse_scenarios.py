import json
import re

def parse_txt(filename):
    with open(filename, 'r', encoding='utf-8') as f:
        content = f.read()

    # Split contents by lines
    lines = content.split('\n')
    
    questions = []
    current_category = "General"
    current_q_num = None
    current_q_text = []
    current_a_text = []
    mode = None # 'Q' for question, 'A' for answer, None for other
    
    categories = {
        "1. Prompt Engineering & Formatting": "Prompt Engineering & Formatting",
        "2. API Parameters & Orchestration": "API Parameters & Orchestration",
        "3. Tool Use & Function Calling": "Tool Use & Function Calling",
        "4. Context Management & Cost Optimization": "Context Management & Cost Optimization",
        "5. MCP, Agentic Workflows & Advanced Architecture": "MCP, Agentic Workflows & Advanced Architecture"
    }

    for line_raw in lines:
        line = line_raw.strip()
        
        # Check if line matches any category header
        matched_cat = False
        for cat_key, cat_name in categories.items():
            if cat_key in line or (cat_key.replace(" & ", " &amp; ") in line):
                current_category = cat_name
                matched_cat = True
                break
        
        if matched_cat:
            continue
            
        # Check if line starts with Q<num>:
        q_match = re.match(r'^Q(\d+):\s*(.*)', line)
        if q_match:
            # If we were already collecting a question/answer, save it
            if current_q_num is not None:
                questions.append({
                    "id": current_q_num,
                    "category": current_category,
                    "question": " ".join(current_q_text).strip(),
                    "answer": " ".join(current_a_text).strip()
                })
            current_q_num = int(q_match.group(1))
            current_q_text = [q_match.group(2)]
            current_a_text = []
            mode = 'Q'
            continue
            
        # Check if line starts with Answer:
        a_match = re.match(r'^Answer:\s*(.*)', line)
        if a_match:
            current_a_text = [a_match.group(1)]
            mode = 'A'
            continue
            
        # Otherwise, append to current mode
        if mode == 'Q' and line:
            current_q_text.append(line)
        elif mode == 'A' and line:
            current_a_text.append(line)
            
    # Append the last question
    if current_q_num is not None:
        questions.append({
            "id": current_q_num,
            "category": current_category,
            "question": " ".join(current_q_text).strip(),
            "answer": " ".join(current_a_text).strip()
        })
        
    return questions

if __name__ == '__main__':
    questions = parse_txt('text_scenarios.txt')
    print(f"Parsed {len(questions)} questions.")
    with open('questions.json', 'w', encoding='utf-8') as f:
        json.dump(questions, f, indent=2)
