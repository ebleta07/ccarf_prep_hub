# Claude Certified Architect Foundations Prep Portal Companion

Welcome to your study prep companion portal codebase! This portal is configured as a fully static, responsive web application that runs inside any modern browser, powered by native storage and synced to production via Vercel.

---

## 📁 Codebase Architecture

The project is structured simply and cleanly, requiring no complex framework compilation:

*   **`index.html`**: The entire structure, design system, layouts, cheat sheets, and embedded custom SVG icons.
*   **`app.js`**: Core state machine (`state`), `localStorage` sync helpers, flashcard logic, and the **Proportional Mock Exam Engine**.
*   **`questions.js`**: The compiled JavaScript file loaded directly by the browser containing the `EXAM_QUESTIONS` array. **This is what the website displays.**
*   **`questions.json`**: The raw structured JSON database containing all 233 active scenario-based questions.
*   **`parse_mock_exam.py`**: Python compiler that reads raw markdown study notes, strips metadata, and compiles clean outputs to both `questions.json` and `questions.js`.

---

## 🔄 How to Modify or Add Questions

If you want to edit a question typo, tweak an explanation, or add new items, you can use either of these methods:

### Method A: Direct File Edit (Easiest for quick fixes)
1. Open **`questions.json`** and find the question you want to edit.
2. Edit the fields (`question`, `options`, `answer`, etc.).
3. Open **`questions.js`** and make the exact same change (or copy-paste the array from `questions.json` inside `const EXAM_QUESTIONS = <HERE>;`).
4. Refresh the web page to see your edits instantly.

### Method B: Automated Python Compiler (Best for batch additions)
1. Add or edit questions inside the source markdown file: 
   `Building_with_the_Claude_API/build_with_claude_api_mock_exam.md`
2. Run the compiler from your terminal:
   ```bash
   python3 parse_mock_exam.py
   ```
3. The script will automatically parse, clean (e.g. remove `(Official Sample Question)` text), and re-compile both `questions.json` and `questions.js` synchronously.
4. Run the renumbering script to clean up any sequential ID gaps:
   ```bash
   python3 scratch/renumber_questions.py
   ```

---

## 🚀 How to Deploy Your Changes Live to Production

Your portal is connected to **Vercel Continuous Integration (CI)**. Any changes pushed to the `main` branch are instantly deployed to production at [arch-cert-practice.vercel.app](https://arch-cert-practice.vercel.app/).

To push your changes live:

1. Open your terminal in the workspace directory:
   ```bash
   cd /home/ebleta/Scripts/claude_test
   ```
2. Stage all modifications:
   ```bash
   git add .
   ```
3. Commit with a clear summary:
   ```bash
   git commit -m "feat/style: update study database and sync"
   ```
4. Push to GitHub:
   ```bash
   git push origin main
   ```
5. **Vercel will detect the push and deploy it live in 10-15 seconds!**

---

## 🧠 Key Features Implemented

*   **Persistent Exam History**: Detailed logs are saved to your browser's private `localStorage` under `study_exam_attempts`.
*   **Proportional Mock Exam Sampler**: Questions are proportionally drawn to mirror official weight targets (e.g., 20% Claude Code configuration) rather than flat randomness, ensuring full domain coverage.
*   **Active Review Mode**: You can review completed exams at any time from your history dashboard.
