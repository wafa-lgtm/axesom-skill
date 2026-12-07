#!/usr/bin/env node
// Checks a generated course.conf.js against the Axesom rules before you open it.
// Usage: node tools/validate-course.js path/to/course.conf.js
// Exit code 0 = no errors (warnings may still be printed), 1 = errors found.

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const file = process.argv[2] || path.join(__dirname, '..', 'framework', 'course.conf.js');
const MODES = ['back', 'beginner', 'medium', 'advanced'];
const errors = [];
const warnings = [];

let source;
try {
  source = fs.readFileSync(file, 'utf8');
} catch (e) {
  console.error(`Cannot read ${file}: ${e.message}`);
  process.exit(1);
}

// Run the file the way a browser would, then pull COURSE_CONFIG out of it.
const sandbox = { window: {}, console };
let config;
try {
  vm.createContext(sandbox);
  vm.runInContext(source + '\n;this.__config = typeof COURSE_CONFIG !== "undefined" ? COURSE_CONFIG : undefined;', sandbox, { filename: file });
  config = sandbox.__config || sandbox.window.COURSE_CONFIG;
} catch (e) {
  console.error(`course.conf.js does not run: ${e.message}`);
  process.exit(1);
}

if (!config) {
  console.error('course.conf.js must define `const COURSE_CONFIG = { courseName, back, beginner, medium, advanced, schedule }`.');
  process.exit(1);
}

const emoji = /\p{Extended_Pictographic}/u;
const seenQuestions = new Map();
// "\frac" in a normal JS string becomes a form feed + "rac". LaTeX backslashes must be doubled: "\\frac".
const brokenLatex = /[\f\b\v\t\r]|\n(?=[a-z])/;

function checkText(where, text) {
  if (typeof text !== 'string') return;
  if (emoji.test(text)) errors.push(`${where}: contains an emoji (the platform uses Lucide icons only)`);
  if (brokenLatex.test(text)) errors.push(`${where}: has a single backslash in LaTeX (write \\\\frac, \\\\theta, \\\\beta... in JS strings)`);
}

if (!config.courseName || typeof config.courseName !== 'string') errors.push('courseName is missing');

MODES.forEach(mode => {
  const modules = config[mode];
  if (!Array.isArray(modules) || modules.length === 0) {
    errors.push(`${mode}: needs at least one module`);
    return;
  }
  const ids = new Set();
  modules.forEach((mod, mi) => {
    const where = `${mode} > module ${mi + 1} "${mod && mod.title}"`;
    if (!mod || typeof mod !== 'object') { errors.push(`${where}: not an object`); return; }
    if (!mod.id) errors.push(`${where}: missing id`);
    else if (ids.has(mod.id)) errors.push(`${where}: duplicate id "${mod.id}"`);
    ids.add(mod.id);
    if (!mod.title) errors.push(`${where}: missing title`);
    else if (mod.title.trim().split(/\s+/).length > 3) warnings.push(`${where}: title is longer than 3 words and may not fit in the map circle`);
    if (!mod.icon) warnings.push(`${where}: no icon, "book-open" will be used`);
    checkText(`${where} title`, mod.title);
    if (!Array.isArray(mod.objectives) || mod.objectives.length < 2 || mod.objectives.length > 4) {
      errors.push(`${where}: needs 2-4 learning objectives ("objectives": [...])`);
    } else {
      mod.objectives.forEach((o, oi) => {
        checkText(`${where} objective ${oi + 1}`, o);
        if (/^\s*(understand|know|learn|be aware|appreciate)/i.test(o)) warnings.push(`${where} objective ${oi + 1}: start with an observable verb (compute, explain, choose, derive...), not "${o.split(' ')[0]}"`);
      });
    }
    if (!Array.isArray(mod.steps)) { errors.push(`${where}: steps must be an array`); return; }

    const count = { info: 0, example: 0, quiz: 0, exam: 0 };
    const answerPositions = [0, 0, 0];
    mod.steps.forEach((step, si) => {
      const sw = `${where} > step ${si + 1}`;
      if (!step || !(step.type in count)) { errors.push(`${sw}: type must be info, example, quiz or exam`); return; }
      count[step.type]++;
      if (step.type === 'example') {
        if (!step.problem) errors.push(`${sw}: worked example needs a problem`);
        if (!Array.isArray(step.solution) || step.solution.length < 2) errors.push(`${sw}: worked example needs a solution array of 2+ steps`);
        else step.solution.forEach((t, ti) => checkText(`${sw} solution ${ti + 1}`, t));
        checkText(`${sw} problem`, step.problem);
        checkText(`${sw} result`, step.result);
        return;
      }
      if (step.type === 'info') {
        if (!step.title) errors.push(`${sw}: info step needs a title`);
        if (!step.content) errors.push(`${sw}: info step needs content`);
        else if (step.content.replace(/<[^>]+>/g, '').length < 300) warnings.push(`${sw}: info content is short (under 300 characters of text)`);
        checkText(`${sw} title`, step.title);
        checkText(`${sw} content`, step.content);
        return;
      }
      if (!step.question) errors.push(`${sw}: needs a question`);
      checkText(`${sw} question`, step.question);
      if (!Array.isArray(step.options) || step.options.length !== 3) errors.push(`${sw}: needs exactly 3 options`);
      else {
        step.options.forEach((o, oi) => checkText(`${sw} option ${oi + 1}`, o));
        const norm = step.options.map(o => String(o).replace(/\s+/g, ''));
        if (new Set(norm).size !== norm.length) errors.push(`${sw}: two options are the same`);
        if (step.options.some(o => /(all|none) of the above/i.test(o))) warnings.push(`${sw}: avoid "all/none of the above" (options are shuffled, and it tests test-taking, not knowledge)`);
      }
      if (!step.explanation || String(step.explanation).replace(/<[^>]+>/g, '').trim().length < 40) {
        errors.push(`${sw}: needs an "explanation" (why the answer is right and the likely mistake behind the wrong ones)`);
      } else checkText(`${sw} explanation`, step.explanation);
      if (step.hint) checkText(`${sw} hint`, step.hint);
      if (Number.isInteger(step.answer) && step.answer >= 0 && step.answer < 3) answerPositions[step.answer]++;
      const q = String(step.question || '').trim().toLowerCase();
      if (q && seenQuestions.has(q)) warnings.push(`${sw}: same question as ${seenQuestions.get(q)}`);
      else if (q) seenQuestions.set(q, sw);
      const n = Array.isArray(step.options) ? step.options.length : 0;
      if (!Number.isInteger(step.answer) || step.answer < 0 || step.answer >= n) errors.push(`${sw}: answer must be an index from 0 to ${Math.max(0, n - 1)}`);
      if (step.type === 'exam' && step.timeLimit !== 30) warnings.push(`${sw}: exam timeLimit should be 30`);
    });

    if (count.info < 3 || count.info > 5) errors.push(`${where}: has ${count.info} info steps (needs 3-5)`);
    if (count.example < 1 || count.example > 2) errors.push(`${where}: has ${count.example} worked examples (needs 1-2)`);
    const asked = answerPositions.reduce((a, b) => a + b, 0);
    if (asked >= 6 && Math.max(...answerPositions) / asked > 0.6) warnings.push(`${where}: ${Math.round(Math.max(...answerPositions) / asked * 100)}% of answers are in the same position; vary it`);
    if (count.quiz !== 5) errors.push(`${where}: has ${count.quiz} quiz steps (needs 5)`);
    if (count.exam !== 10) errors.push(`${where}: has ${count.exam} exam steps (needs 10)`);
    const types = mod.steps.map(s => s && s.type);
    const firstQuestion = types.findIndex(t => t === 'quiz' || t === 'exam');
    const lastTeaching = Math.max(types.lastIndexOf('info'), types.lastIndexOf('example'));
    if (firstQuestion !== -1 && lastTeaching > firstQuestion) warnings.push(`${where}: info steps and worked examples should come before the quizzes and exams`);
  });
});

if (config.schedule !== undefined) {
  if (!Array.isArray(config.schedule)) errors.push('schedule must be an array');
  else config.schedule.forEach((d, i) => {
    if (!d || !d.day) errors.push(`schedule[${i}]: needs a day`);
    else if (!d.rest && (!d.course || !d.module)) errors.push(`schedule[${i}] (${d.day}): study days need a course and a module`);
  });
}

warnings.forEach(w => console.log(`warning: ${w}`));
errors.forEach(e => console.log(`ERROR:   ${e}`));
const total = MODES.reduce((n, m) => n + (Array.isArray(config[m]) ? config[m].length : 0), 0);
console.log(`\n${config.courseName || '(no name)'}: ${total} modules, ${errors.length} error(s), ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
