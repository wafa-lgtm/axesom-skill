# Axesom Learning Design

How an Axesom course must be built, and the learning research behind each rule.
`SKILL.md` gives the rules in short; this file explains them, with examples of good and bad output.
Read it before writing a course.

---

## 1. The principles

| Principle | What the research found | What it means for a course |
| :--- | :--- | :--- |
| **Retrieval practice** (testing effect) | Recalling information from memory strengthens it far more than re-reading it (Roediger & Karpicke, 2006; Dunlosky et al., 2013 rate it one of the two most effective techniques). | Every lesson is mostly questions: 5 quizzes and 10 exam questions after 3-5 short info steps. |
| **Spacing** | The same study time spread over days beats one long session, and the best gap grows with how long you need to remember (Cepeda et al., 2006; 2008). | The app schedules a review of each finished lesson after 1, 3, 7, 16 and 35 days. The calendar should not put every lesson of a topic on one day. |
| **Interleaving** | Mixing problem types forces the learner to choose the method, not only apply it, and improves later test scores (Rohrer & Taylor, 2007). | 2 of the 10 exam questions in a module (from the 2nd module on) reuse an earlier module's idea. Reviews mix questions from several lessons. |
| **Elaborated feedback** | Feedback that explains *why* helps more than right/wrong alone, and it also fixes correct answers the learner was unsure of (Butler, Karpicke & Roediger, 2008). | Every question has an `explanation`, shown after any answer. |
| **Mastery before moving on** | Questions the learner got wrong are the ones worth repeating. | The app asks every missed question again at the end of the lesson; the lesson ends only when all are answered correctly. |
| **Worked examples, then fading** | Novices learn problem solving faster by studying solved examples than by solving problems alone (Sweller & Cooper, 1985). Removing the last steps of the examples one by one eases the move to independent work (Renkl & Atkinson, 2003). | Each module has 1-2 worked examples, revealed one step at a time. The first quiz after an example asks for the step the example would show next. |
| **Expertise reversal** | Support that helps novices (many examples, full explanations) slows down learners who already know the topic (Kalyuga et al., 2003). | Back Knowledge and Beginner: 2 worked examples, more guidance. Advanced: 1 example, more open problems. |
| **Self-explanation** | Learners who explain each step to themselves understand and transfer better (Chi et al., 1994). | Worked examples ask the learner to predict the next step before revealing it. Explanations say *why* a step is taken, not only what it is. |
| **Cognitive load** | Working memory holds only a few new elements at once; overloaded learners learn little (Sweller, 1988). | One idea per info step, 120-350 words. Define each symbol when it first appears. No decorative text. |
| **Concrete before abstract** | Concrete examples make abstract ideas easier to grasp and remember (Dunlosky et al., 2013; Weinstein, Madan & Sumeracki, 2018). | Each info step starts from a concrete case (numbers, a situation), then states the general rule. |
| **Dual coding** | Words plus a matching visual structure are remembered better than words alone (Mayer, 2009). | Use HTML tables, aligned derivations, and before/after comparisons. Do not add images that are only decoration. |
| **Desirable difficulties** | Learning that feels slightly hard (recall, mixing, spacing) lasts longer than learning that feels easy (Bjork, 1994). | Questions must make the learner think. Avoid questions answerable by spotting a keyword. |
| **Clear objectives** | Telling learners what they will be able to do focuses their attention. | Each module starts with 2-4 objectives that use observable verbs. |

**Not used, on purpose:** "learning styles" (visual/auditory/kinesthetic). Matching teaching to a claimed style does not improve learning (Pashler et al., 2008). Do not mention it or design around it.

---

## 2. The module structure

```
objectives   2-4 "By the end you can ..." statements
info         3-5 steps, one idea each, concrete -> general
example      1-2 worked examples, revealed step by step
quiz         5 questions, right after the teaching (retrieval), with hints allowed
exam         10 timed questions: application, new contexts, 2 interleaved from earlier modules
```

Order inside `steps`: all info steps, with the worked examples placed right after the info step they illustrate, then the 5 quizzes, then the 10 exam questions. The app adds the objectives screen and the retries itself.

### Question mix

Across the 15 questions of a module, aim for:

- **About 3 recall** questions: a definition, a formula, a property (quiz only).
- **About 6 understanding** questions: explain why, compare two ideas, spot the error, pick the true statement.
- **About 6 application** questions: compute, choose the method, apply the idea to a new situation.

Beginner leans to understanding; Medium and Advanced lean to application.
Exam questions should be solvable in 30 seconds. A question that needs a long computation becomes a worked example instead.

---

## 3. Writing each part

### Objectives

Good: "Compute $Var(aX+b)$ from $Var(X)$", "Explain why $P(X=x)=0$ for a continuous variable", "Choose between the CDF and the Jacobian method".
Bad: "Understand variance", "Learn about CDFs", "Know the Jacobian".
Each objective must be tested by at least one question in the module.

### Info steps

- Start with a concrete case or question, then generalise.
- One idea per step. If you write "also" or "another important point", split the step.
- Show the reasoning, not only the result: derive the formula, or show why it must be true.
- Name the most common mistake and why it is wrong.
- End with a one-line takeaway in `<strong>`.

### Worked examples

```js
{
  type: "example",
  title: "Variance of a sum",
  problem: "<p>$Var(X)=4$, $Var(Y)=9$, $Cov(X,Y)=2$. Find $Var(X-Y)$.</p>",
  solution: [
    "Write the general rule: $Var(X-Y) = Var(X) + Var(Y) - 2Cov(X,Y)$. The minus sign comes from $Cov(X,-Y) = -Cov(X,Y)$.",
    "Substitute: $4 + 9 - 2 \\cdot 2$.",
    "Compute: $13 - 4 = 9$."
  ],
  result: "$Var(X-Y) = 9$"
}
```

- 2-5 solution steps; each step says what is done and why.
- Use a problem of the same kind as the quizzes that follow, not the same numbers.

### Quiz and exam questions

```js
{
  type: "quiz",
  question: "If $Var(X) = 9$, what is $Var(-2X + 1)$?",
  options: ["$36$", "$-18$", "$19$"],
  answer: 0,
  hint: "Adding a constant does not change the spread. What happens to the spread when you multiply by $a$?",
  explanation: "$Var(aX+b) = a^2 Var(X)$, so $(-2)^2 \\cdot 9 = 36$. The $+1$ only shifts the values. $-18$ forgets to square $a$ (a variance is never negative); $19$ treats the $+1$ as if it added spread."
}
```

- **Wrong options are real mistakes.** Each one is what a learner gets by making a specific, common error (forgetting to square, swapping numerator and denominator, using the formula for the wrong case). Never use silly or obviously wrong options.
- **The explanation** says why the right answer is right (the reasoning in 1-3 sentences), then names the mistake behind each wrong option. 40-400 characters of text.
- **Hints** (quiz only, optional) point to the method without giving the answer.
- **Vary the position** of the right answer (0, 1, 2 roughly evenly). The app also shuffles options, but the source must not always use `answer: 0`.
- No "all of the above" or "none of the above".
- Options must be different from one another in value, not only in form ($1/9$ and $3/27$ are the same option).
- **Solve every question yourself, step by step, before writing `answer`.** Then check that no wrong option is also correct.

### Across the four levels

| Level | Purpose | Worked examples | Questions lean to |
| :--- | :--- | :--- | :--- |
| Back Knowledge | Fill the prerequisite gaps the course assumes | 2 per module | recall + understanding |
| Beginner | Intuition for every chapter, little math | 2 per module | understanding |
| Medium | The real methods, with derivations | 1-2 per module | application |
| Advanced | Proofs, edge cases, hard problems | 1 per module | application + analysis |

---

## 4. Checklist before you finish

- [ ] Every module: 2-4 objectives with observable verbs, each tested by a question
- [ ] 3-5 info steps, 1-2 worked examples, 5 quizzes, 10 exam questions
- [ ] Every question: 3 distinct options, wrong options from real mistakes, an explanation
- [ ] Right answers spread over positions 0, 1, 2
- [ ] Every answer checked by solving the question again
- [ ] From the 2nd module on: 2 exam questions reuse an earlier module
- [ ] `node tools/validate-course.js course.conf.js` reports 0 errors

---

## References

- Bjork, R. A. (1994). Memory and metamemory considerations in the training of human beings. In *Metacognition: Knowing about knowing*. MIT Press.
- Butler, A. C., Karpicke, J. D., & Roediger, H. L. (2008). Correcting a metacognitive error: Feedback increases retention of low-confidence correct responses. *Journal of Experimental Psychology: Learning, Memory, and Cognition, 34*(4).
- Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. *Psychological Bulletin, 132*(3).
- Cepeda, N. J., Vul, E., Rohrer, D., Wixted, J. T., & Pashler, H. (2008). Spacing effects in learning: A temporal ridgeline of optimal retention. *Psychological Science, 19*(11).
- Chi, M. T. H., de Leeuw, N., Chiu, M.-H., & LaVancher, C. (1994). Eliciting self-explanations improves understanding. *Cognitive Science, 18*(3).
- Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T. (2013). Improving students' learning with effective learning techniques. *Psychological Science in the Public Interest, 14*(1).
- Kalyuga, S., Ayres, P., Chandler, P., & Sweller, J. (2003). The expertise reversal effect. *Educational Psychologist, 38*(1).
- Mayer, R. E. (2009). *Multimedia Learning* (2nd ed.). Cambridge University Press.
- Pashler, H., McDaniel, M., Rohrer, D., & Bjork, R. (2008). Learning styles: Concepts and evidence. *Psychological Science in the Public Interest, 9*(3).
- Renkl, A., & Atkinson, R. K. (2003). Structuring the transition from example study to problem solving in cognitive skill acquisition. *Educational Psychologist, 38*(1).
- Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. *Psychological Science, 17*(3).
- Rohrer, D., & Taylor, K. (2007). The shuffling of mathematics problems improves learning. *Instructional Science, 35*(6).
- Sweller, J. (1988). Cognitive load during problem solving: Effects on learning. *Cognitive Science, 12*(2).
- Sweller, J., & Cooper, G. A. (1985). The use of worked examples as a substitute for problem solving in learning algebra. *Cognition and Instruction, 2*(1).
- Weinstein, Y., Madan, C. R., & Sumeracki, M. A. (2018). Teaching the science of learning. *Cognitive Research: Principles and Implications, 3*(2).
