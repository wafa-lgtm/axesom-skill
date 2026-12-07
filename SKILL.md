---
name: axesom
description: >
  Generates a complete, gamified, Duolingo-style learning platform from user-provided course documents (PDFs, notes, etc.).
  Produces a standalone HTML/CSS/JS application with 4 difficulty modes, 20+ themes, 40+ share card styles,
  revision calendar, profile system, and full gamification (XP, streaks, hearts, quests).
  The agent reads the documents, writes comprehensive course content, then outputs a single conf file.
---

# Axesom

## Overview

This skill transforms any educational document (PDF, notes, textbook chapters) into a fully gamified,
professional, Duolingo-style web learning platform. The output is a **standalone offline HTML app** with
no build tools required.

## What The Platform Includes

- **4 Course Difficulty Modes**: Back Knowledge, Beginner, Medium, Advanced
- **Gamification**: XP, streaks, hearts, quests, progress tracking per mode
- **20+ Color Themes** with custom color picker
- **40+ Share Card Styles** for social media export (Cyberpunk, Neon, Glass, etc.)
- **Revision Calendar** that generates study programs based on target date
- **Profile System** with local image upload
- **Responsive Design** with mobile bottom nav bar
- **MathJax Support** for LaTeX rendering
- **Local Storage Persistence** for all progress

## Workflow

### Phase 1: Read & Analyze Documents

1. Read the user's provided documents (PDFs, notes, etc.)
2. Identify all chapters, sections, key concepts, formulas, and theorems
3. Map out the logical progression from prerequisites to advanced topics
4. **Use Web Search/Browsing**: If the user-provided documents are brief, lack detailed derivations, omit formal proofs, or if you require additional context/examples, utilize web search and browsing tools to retrieve academic resources, reference articles, or university materials to enrich the course's depth, accuracy, and completeness.

### Phase 2: Plan the Learning Path

Before writing any content, read `LEARNING_DESIGN.md` (in this skill's folder). It explains the learning
research every course follows: retrieval practice, spacing, interleaving, explained feedback, worked
examples, and cognitive load. Then write a plan (for yourself, not in the file):

1. **The concept map**: every concept in the documents, and which concepts each one depends on.
2. **The modules of each level**, in dependency order: no module may use an idea that a later module teaches.
3. **2-4 objectives per module**, each starting with an observable verb (compute, explain, choose,
   derive, compare...). Every objective must be tested by at least one question.
4. **The common mistakes** learners make on each concept. They become the wrong options and the
   "common mistake" lines of the info steps.

### Phase 3: Write Course Content (THE MOST IMPORTANT PHASE)

Generate comprehensive content for ALL 4 levels. The support given shrinks as the level rises
(expertise reversal effect: what helps a novice slows down an expert):

**Back Knowledge** (Prerequisites):
- The mathematical/conceptual foundations the course assumes (calculus, set theory, algebra...)
- Lots of support: 2 worked examples per module, questions lean to recall and understanding

**Beginner** (Introduction to the whole subject):
- A gentle, conceptual overview of ALL chapters: intuition, real-world cases, analogies, little math
- Each module covers one major concept; 2 worked examples per module; questions lean to understanding

**Medium** (Deeper dive):
- The real methods: formulas and derivations explained step by step
- 1-2 worked examples per module; questions lean to application

**Advanced** (Chapters on steroids):
- Full proofs, edge cases, hard problems; each chapter may get several modules
- 1 worked example per module; questions lean to application and analysis

Every module of every level follows the Module Step Pattern below.

### Phase 4: Check Every Answer

For every quiz and exam question: solve it again from scratch, step by step, without looking at the
`answer` you wrote. Then check each wrong option is really wrong (for example $1/9$ and $3/27$ are
the same value). Fix any mismatch. A course with a wrong answer teaches the wrong thing.

### Phase 5: Generate the Configuration File

All course content goes into a single file: `course.conf.js`. This is the ONLY file the agent edits.

### Phase 6: Deploy

Copy the framework files and the generated `course.conf.js` into the target directory.
`index.html` loads `course.conf.js` first, then `scripts/app.js` (the engine), which reads the `COURSE_CONFIG` object.
Run the validator (Step 4) before handing the course to the user.

## File Structure

```
framework/
  index.html          # Main HTML (DO NOT EDIT)
  styles/
    main.css           # All styles, themes, responsive (DO NOT EDIT)
  scripts/
    app.js             # Game engine, state, rendering (DO NOT EDIT)
  course.conf.js       # THE ONLY FILE TO EDIT - course content goes here
LEARNING_DESIGN.md     # The learning research every course follows (read before writing)
tools/
  validate-course.js   # Checks a generated course.conf.js (run with Node, not copied to the target)
```

## How To Use This Skill

### Step 1: Copy Framework

```bash
cp -r <path-to-this-skill>/framework/. <target-directory>/
```

### Step 2: Read the User's Documents

Read all provided PDFs/documents thoroughly. Extract:
- Chapter titles and section headers
- Key definitions and theorems
- Formulas (use LaTeX notation with $...$)
- Examples and exercises
- The mistakes and confusions the documents warn about

**LaTeX inside JS strings:** every backslash must be doubled. Write `"$\\frac{1}{2}$"`, not `"$\frac{1}{2}$"`:
a single `\f`, `\b`, `\t`, `\r`, `\v` or `\n` is turned into an invisible control character and the formula breaks.

### Step 3: Generate course.conf.js

Edit `<target-directory>/course.conf.js` following this exact structure:

```javascript
const COURSE_CONFIG = {
  courseName: "Linear Algebra L1",

  back: [
    {
      id: "b1", title: "Matrix Basics", icon: "grid",
      // 2-4 things the learner can DO afterwards; shown before the lesson starts
      objectives: [
        "Read the dimensions of a matrix",
        "Add two matrices and explain when addition is defined"
      ],
      steps: [
        { type: "info", title: "What is a Matrix?", content: "<p>A store sells 3 products in 2 shops...</p>" },
        { type: "info", title: "Matrix Dimensions", content: "<p>Rows by columns ($m \\times n$)...</p>" },
        // Worked example, revealed one step at a time, right after the idea it illustrates
        {
          type: "example", title: "Adding two matrices",
          problem: "<p>Add $\\begin{pmatrix}1 & 2\\end{pmatrix}$ and $\\begin{pmatrix}3 & 4\\end{pmatrix}$.</p>",
          solution: [
            "Check the sizes: both are $1 \\times 2$, so the sum is defined.",
            "Add matching entries: $1+3$ and $2+4$."
          ],
          result: "$\\begin{pmatrix}4 & 6\\end{pmatrix}$"
        },
        { type: "info", title: "Adding Matrices", content: "<p>Add element by element...</p>" },
        {
          type: "quiz",
          question: "A $3 \\times 2$ matrix has how many entries?",
          options: ["$5$", "$6$", "$9$"],
          answer: 1,                       // vary the position of the right answer
          hint: "Count the entries row by row.",   // optional, quiz only
          explanation: "3 rows of 2 entries each: $3 \\times 2 = 6$. $5$ adds the dimensions instead of multiplying them; $9$ assumes a square $3 \\times 3$ matrix."
        },
        // ... (4 more quizzes)
        {
          type: "exam",
          question: "Which sum is defined?",
          options: ["$2\\times3$ plus $3\\times2$", "$2\\times3$ plus $2\\times3$", "$1\\times3$ plus $3\\times1$"],
          answer: 1,
          timeLimit: 30,
          explanation: "Matrices can be added only when they have exactly the same size. The other two pairs have the same number of entries but different shapes, a common confusion."
        },
        // ... (9 more exams)
      ]
    }
  ],

  beginner: [ /* ... */ ],
  medium: [ /* ... */ ],
  advanced: [ /* ... */ ],

  // Optional study plan, shown in the Calendar view
  schedule: [
    { day: "Mon 19 May", course: "Back Knowledge", module: "Matrix Basics", hours: 2, rest: false },
    { day: "Sun 25 May", course: "", module: "", hours: 0, rest: true }
  ]
};
```

The app reads exactly these keys: `courseName`, `back`, `beginner`, `medium`, `advanced` and `schedule`.
`courseName` is shown in the top bar, the browser tab and the share card. `course` in a schedule entry must be
one of `Back Knowledge`, `Beginner`, `Medium`, `Advanced`.

### Step 4: Validate

If Node.js is available, run the validator and fix every `ERROR` before finishing:

```bash
node <path-to-this-skill>/tools/validate-course.js <target-directory>/course.conf.js
```

It checks the step pattern, objectives, worked examples, explanations, the 3 distinct options and answer
indexes, how the right answers are spread over the positions, repeated questions, emojis, title length,
the schedule, and LaTeX backslashes that were not doubled. It cannot check that an answer is correct:
that is Phase 4. Without Node, go through the Quality Checklist in `PROMPT.md` by hand.
In the browser, steps the app cannot use are skipped and listed in the console as `[Axesom] course.conf.js problems`.

### Step 5: Configuration Reference

By default, the framework's `index.html` references the `course.conf.js` file at the root directory:
```html
<script src="course.conf.js"></script>
```
If you decide to rename this file or place it in a subdirectory, update this script source reference in `index.html`.

### Step 6: Open in Browser

The app is fully standalone and requires no build steps or local server. Simply open `index.html` in any browser to launch the gamified platform.

## Module Step Pattern (STRICT)

Every module MUST have:
0. **2-4 objectives** (`objectives` array) - what the learner can do afterwards, observable verbs.
1. **3-5x Info steps** - One idea per step, concrete case first, then the general rule.
2. **1-2x Worked example steps** (`type: "example"`) - placed right after the info step they illustrate.
3. **5x Quiz steps** - Retrieval right after the teaching (multiple choice, no timer, optional `hint`).
4. **10x Exam steps** - Timed application questions (30 seconds each). From the 2nd module of a level on,
   2 of them reuse an idea from an earlier module (interleaving).

Every quiz and exam step has an `explanation`. Total: 19-22 steps per module.

What the app does with this structure (do not repeat it in the content):
- Shows the objectives before the lesson.
- Shuffles the options of every question.
- Shows the explanation after every answer, right or wrong.
- Asks every missed question again at the end of the lesson; the lesson ends when all are right.
- Schedules a mixed review of each finished lesson after 1, 3, 7, 16 and 35 days.

## Available Lucide Icons

Use any icon from [lucide.dev/icons](https://lucide.dev/icons). Common ones:
- `activity`, `bar-chart`, `calculator`, `book-open`, `brain`
- `layers`, `trending-up`, `target`, `puzzle`, `lightbulb`
- `flask-conical`, `sigma`, `radical`, `pie-chart`
- `microscope`, `graduation-cap`, `book-key`, `link`

## Content Quality Guidelines

- **Super High Quality Content Focus (ABSOLUTE PRIORITY)**: Content MUST be extremely rich, rigorous, detailed, and comprehensive. Do not output one-liners, high-level summaries, placeholders, or low-quality/watered-down snippets. Every concept must be explained thoroughly with derivations, step-by-step proofs, and deep conceptual breakdowns. It should read like a premium, university-level textbook section.
- **No Shortcuts or Placeholders**: Avoid generic examples, "lorem ipsum" text, or leaving sections half-finished. If a topic is complex, dedicate the necessary depth to explain it fully with concrete numbers, real-world scenarios, and complete mathematical derivations.
- **Formatting**: Use HTML extensively in the `content` string. Use `<p>`, `<ul>`, `<li>`, `<strong>`, `<br>` to create beautiful, scannable layouts.
- **Math**: Support LaTeX with `$...$` for inline math and `$$...$$` for block math.
- **Info steps**: one idea each, about 120-350 words. Start from a concrete case (numbers, a situation),
  then state the general rule, show why it holds, name the most common mistake, and end with a one-line
  `<strong>` takeaway. Define every symbol the first time it appears. Use HTML tables and aligned
  derivations where a structure helps; no decorative text.
- **Worked examples**: `problem` (HTML), `solution` (2-5 steps, each saying what is done and why), and an
  optional `result`. Use the same kind of problem as the quizzes that follow, with different numbers.
- **Quiz questions**: Test understanding, not memorization. 3 options always. About 3 recall, 6
  understanding and 6 application questions per module across quiz + exam.
- **Wrong options**: each one is the result of a specific, common mistake. Never obviously silly,
  never "all/none of the above", never equal in value to the right answer.
- **Explanations**: why the right answer is right (1-3 sentences of reasoning), then the mistake behind
  each wrong option. Shown after every answer.
- **Right-answer position**: spread `answer` over 0, 1 and 2.
- **Exam exercises**: Application-focused, solvable in 30 seconds. Include `timeLimit: 30` (in seconds).
  A problem that needs longer belongs in a worked example.
- **No learning styles**: do not design for "visual/auditory learners"; the research does not support it.
- **Titles**: Short (2-3 words max) so they fit in map circles.
- **No emojis**: The platform uses Lucide icons, never emojis.

## Design Principles

- Professional, no-emoji aesthetic with Lucide icons throughout
- Dark mode by default, 20+ theme colors available
- Mobile-first responsive design
- Duolingo-style motivation (speech bubbles, quests, streaks)
- Each course mode tracks progress independently
- Hearts system prevents brute-forcing through content
