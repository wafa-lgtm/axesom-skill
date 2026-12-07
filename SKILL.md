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

### Phase 2: Write Course Content (THE MOST IMPORTANT PHASE)

Generate comprehensive content for ALL 4 modes. This must be thorough and extensive.

**Back Knowledge** (Prerequisites):
- What mathematical/conceptual foundations does the student need?
- Calculus, set theory, basic probability, algebra - whatever is required
- Each module: 3-5 info pages + 5 quizzes + 10 timed exercises

**Beginner** (Introduction to the whole module):
- A gentle, conceptual overview of ALL chapters
- No heavy math - focus on intuition, real-world examples, analogies
- Each module covers one major concept from the entire course
- Each module: 3-5 info pages + 5 quizzes + 10 timed exercises

**Medium** (Deeper dive):
- More mathematical rigor than Beginner
- Include formulas, derivations explained step by step
- Each module: 3-5 info pages + 5 quizzes + 10 timed exercises

**Advanced** (Chapters on steroids):
- Full mathematical proofs, edge cases, advanced problems
- Each chapter gets multiple modules for thorough coverage
- Each module: 3-5 info pages + 5 quizzes + 10 timed exercises

### Phase 3: Generate the Configuration File

All course content goes into a single file: `course.conf.js`. This is the ONLY file the agent edits.

### Phase 4: Deploy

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

**LaTeX inside JS strings:** every backslash must be doubled. Write `"$\\frac{1}{2}$"`, not `"$\frac{1}{2}$"`:
a single `\f`, `\b`, `\t`, `\r`, `\v` or `\n` is turned into an invisible control character and the formula breaks.
- Examples and exercises

### Step 3: Generate course.conf.js

Edit `<target-directory>/course.conf.js` following this exact structure:

```javascript
const COURSE_CONFIG = {
  courseName: "Linear Algebra L1",

  back: [
    {
      id: "b1", title: "Matrix Basics", icon: "grid",
      steps: [
        { type: "info", title: "What is a Matrix?", content: "A matrix is a rectangular array of numbers..." },
        { type: "info", title: "Matrix Dimensions", content: "Rows by columns (m x n)..." },
        { type: "info", title: "Adding Matrices", content: "Add element by element..." },
        { type: "quiz", question: "A 3x2 matrix has how many elements?", options: ["5", "6", "9"], answer: 1 },
        // ... (4 more quizzes)
        { type: "exam", question: "Add [1 2] and [3 4]", options: ["[4 6]", "[3 8]", "[1 4]"], answer: 0, timeLimit: 30 },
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

It checks the step pattern, the 3 options and answer indexes, emojis, title length, the schedule, and
LaTeX backslashes that were not doubled. Without Node, go through the Quality Checklist in `PROMPT.md` by hand.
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

Every module MUST follow this exact pattern:
1. **3-5x Info steps** - The lesson content broken down into digestible chunks.
2. **5x Quiz steps** - Knowledge check (multiple choice, no timer).
3. **10x Exam steps** - Timed exercises (30 seconds each).

Total: 18-20 steps per module. This ensures it feels like a real lesson, not just a quick quiz.

## Available Lucide Icons

Use any icon from [lucide.dev/icons](https://lucide.dev/icons). Common ones:
- `activity`, `bar-chart`, `calculator`, `book-open`, `brain`
- `layers`, `trending-up`, `target`, `puzzle`, `lightbulb`
- `flask-conical`, `sigma`, `square-root`, `pie-chart`
- `microscope`, `graduation-cap`, `book-key`, `link`

## Content Quality Guidelines

- **Super High Quality Content Focus (ABSOLUTE PRIORITY)**: Content MUST be extremely rich, rigorous, detailed, and comprehensive. Do not output one-liners, high-level summaries, placeholders, or low-quality/watered-down snippets. Every concept must be explained thoroughly with derivations, step-by-step proofs, and deep conceptual breakdowns. It should read like a premium, university-level textbook section.
- **No Shortcuts or Placeholders**: Avoid generic examples, "lorem ipsum" text, or leaving sections half-finished. If a topic is complex, dedicate the necessary depth to explain it fully with concrete numbers, real-world scenarios, and complete mathematical derivations.
- **Formatting**: Use HTML extensively in the `content` string. Use `<p>`, `<ul>`, `<li>`, `<strong>`, `<br>` to create beautiful, scannable layouts.
- **Math**: Support LaTeX with `$...$` for inline math and `$$...$$` for block math.
- **Quiz questions**: Test understanding, not memorization. 3 options always.
- **Exam exercises**: Application-focused. Include `timeLimit: 30` (in seconds).
- **Titles**: Short (2-3 words max) so they fit in map circles.
- **No emojis**: The platform uses Lucide icons, never emojis.

## Design Principles

- Professional, no-emoji aesthetic with Lucide icons throughout
- Dark mode by default, 20+ theme colors available
- Mobile-first responsive design
- Duolingo-style motivation (speech bubbles, quests, streaks)
- Each course mode tracks progress independently
- Hearts system prevents brute-forcing through content
