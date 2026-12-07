# Axes Course Generator - Prompt Template

Use this prompt template when asking an AI agent to generate a course for the Axes platform.

---

## The Prompt

```
I need you to generate a complete gamified revision platform for my course.

**Course Name**: [e.g., Probability L2, Linear Algebra, Organic Chemistry]

**Documents**: [Attach or reference your PDFs, lecture notes, textbook chapters]

**Time Available**: [e.g., "I have 3 weeks, I can study 2 hours per day", "Exam is on June 15, I can do 3h weekdays and 5h weekends"]

**Instructions**:

1. Read all the provided documents thoroughly
2. Generate a `course.conf.js` file for the Axes learning platform
3. The file must contain 4 course modes:

   - **back**: Back Knowledge - detailed, extensive prerequisites and basics
     the student needs before understanding the module
   - **beginner**: Beginner - a friendly introduction to ALL chapters of
     the module, covering main ideas without heavy math
   - **medium**: Medium - a deeper dive with more mathematical rigor,
     formulas, and step-by-step explanations
   - **advanced**: Advanced - the chapters on steroids, full proofs,
     edge cases, advanced exercises

4. Follow the learning design in `LEARNING_DESIGN.md`. Every module must have:
   - 2-4 objectives (what I can do afterwards, observable verbs)
   - 3-5 info steps (one idea each, concrete example first, then the rule)
   - 1-2 worked examples (type "example", solved step by step)
   - 5 quiz steps (retrieval right after the teaching, 3 options each)
   - 10 exam steps (timed, 30 seconds, 3 options each; from the 2nd module on,
     2 of them reuse an earlier module)
   - an explanation on every question: why the answer is right, and the
     mistake behind each wrong option
   - wrong options that come from real, common mistakes
   Solve every question again yourself before writing its answer index.

5. **CRITICAL: The content MUST be extremely rich and detailed.** 
   - DO NOT output one-liners. 
   - Each `info` step `content` field MUST be long, comprehensive, and read like a high-quality textbook section.
   - Use HTML heavily: `<p>`, `<ul>`, `<li>`, `<strong>`, `<em>`, `<br>` to format the text beautifully.
   - Use `$math$` for inline LaTeX and `$$math$$` for block math.
   - Include examples, deep explanations, analogies, and proofs.
   - If the content is weak or short, you have failed.

6. Generate a `schedule` array inside `COURSE_CONFIG` based on my available time.
   The schedule should cover ALL 4 courses in order (back → beginner →
   medium → advanced). Each entry looks like:
   ```js
   { day: "Mon 19 May", course: "Back Knowledge", module: "Topic", hours: 2, rest: false }
   ```
   Add rest days on Sundays:
   ```js
   { day: "Sun 25 May", course: "", module: "", hours: 0, rest: true }
   ```

7. Use the Axes framework files (index.html, styles/main.css, scripts/app.js)
   without modification. Only generate `course.conf.js`.

8. Use Lucide icon names for module icons (e.g., "calculator", "brain", "layers")
   The file must define `const COURSE_CONFIG = { courseName, back, beginner, medium, advanced, schedule }`.
   Double every LaTeX backslash inside JS strings (`\\frac`, not `\frac`).
   When done, run `node tools/validate-course.js course.conf.js` and fix every error.
9. No emojis anywhere - the platform uses icons only
10. Keep module titles short (2-3 words) so they fit in map circles
```

---

## Example Time Inputs and How to Handle Them

| User Says | Schedule Strategy |
|-----------|------------------|
| "Exam in 2 weeks, 2h/day" | 12 study days, distribute all modules across them |
| "3 weeks, 3h weekdays, 5h weekends" | Assign harder modules to weekend slots with more hours |
| "1 month, flexible" | Default 2h/day, generous pacing with review days |
| "Exam tomorrow" | Cram mode: beginner only, skip back knowledge |

---

## Schedule Generation Rules

1. Start with Back Knowledge modules, then Beginner, then Medium, then Advanced
2. Sundays are rest days (set `rest: true`)
3. If user has limited time, prioritize Beginner and Medium over Back Knowledge
4. If user has excess time, cycle through all courses multiple times
5. Match hours to the user's stated availability
6. Use real calendar dates starting from today

---

## Quality Checklist

Before outputting the conf file, verify:

- [ ] All 4 course modes have modules
- [ ] Every module has 2-4 objectives, 3-5 info steps, 1-2 worked examples, 5 quizzes, 10 exams
- [ ] All quiz/exam steps have exactly 3 distinct options and an explanation
- [ ] Wrong options come from real mistakes; right answers are spread over positions 0, 1, 2
- [ ] Every answer was checked by solving the question again
- [ ] All `answer` values are valid indices (0, 1, or 2)
- [ ] All exam steps have `timeLimit: 30`
- [ ] Module titles are 2-3 words max
- [ ] Icon names are valid Lucide icons
- [ ] Schedule covers all courses in order
- [ ] Schedule has rest days on Sundays
- [ ] No emojis used anywhere
- [ ] LaTeX uses $...$ syntax, with every backslash doubled in JS strings (`\\frac`)
- [ ] `courseName` is set correctly
- [ ] The file defines `const COURSE_CONFIG` with `back`, `beginner`, `medium`, `advanced` and `schedule`
- [ ] `node tools/validate-course.js course.conf.js` reports 0 errors
