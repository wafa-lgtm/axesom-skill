// ============================================
// AXES - Course config loading
// ============================================
const MODES = ['back', 'beginner', 'medium', 'advanced'];
const MODE_LABELS = { back: 'Back Knowledge', beginner: 'Beginner', medium: 'Medium', advanced: 'Advanced' };

// Reads the course from course.conf.js. The documented format is
// `const COURSE_CONFIG = { courseName, back, beginner, medium, advanced, schedule }`.
// The older `window.allCourseData` / `window.COURSE_SCHEDULE` globals are still accepted.
function loadCourseConfig() {
  let raw = null;
  if (typeof COURSE_CONFIG !== 'undefined') raw = COURSE_CONFIG;
  else if (window.COURSE_CONFIG) raw = window.COURSE_CONFIG;
  else if (window.allCourseData) raw = Object.assign({}, window.allCourseData, { schedule: window.COURSE_SCHEDULE });

  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'No course found. course.conf.js must define <code>const COURSE_CONFIG = { ... }</code>.' };
  }

  const problems = [];
  const data = {};
  MODES.forEach(mode => {
    const modules = Array.isArray(raw[mode]) ? raw[mode] : [];
    if (!Array.isArray(raw[mode])) problems.push(`"${mode}" is missing or not an array`);
    data[mode] = modules
      .filter((mod, mi) => {
        const ok = mod && Array.isArray(mod.steps);
        if (!ok) problems.push(`${mode}[${mi}] has no steps array, skipped`);
        return ok;
      })
      .map((mod, mi) => ({
        id: mod.id || `${mode}-${mi + 1}`,
        title: mod.title || `Module ${mi + 1}`,
        icon: mod.icon || 'book-open',
        objectives: Array.isArray(mod.objectives) ? mod.objectives : [],
        steps: mod.steps.filter((step, si) => {
          const where = `${mode} > "${mod.title || mi}" > step ${si + 1}`;
          if (!step || !['info', 'example', 'quiz', 'exam'].includes(step.type)) {
            problems.push(`${where}: unknown type "${step && step.type}", skipped`);
            return false;
          }
          if (step.type === 'info') return true;
          if (step.type === 'example') {
            const ok = step.problem && Array.isArray(step.solution) && step.solution.length > 0;
            if (!ok) problems.push(`${where}: worked example needs a problem and a solution array, skipped`);
            return ok;
          }
          const opts = step.options;
          const validAnswer = Array.isArray(opts) && Number.isInteger(step.answer) && step.answer >= 0 && step.answer < opts.length;
          if (!step.question || !Array.isArray(opts) || opts.length < 2 || !validAnswer) {
            problems.push(`${where}: needs a question, 2+ options and an answer index inside the options, skipped`);
            return false;
          }
          return true;
        })
      }))
      .filter(mod => mod.steps.length > 0);
  });

  const schedule = Array.isArray(raw.schedule) ? raw.schedule : [];
  if (problems.length) console.warn('[Axesom] course.conf.js problems:\n- ' + problems.join('\n- '));

  return { ok: true, courseName: raw.courseName || 'My Course', data, schedule, problems };
}

const COURSE = loadCourseConfig();
window.allCourseData = COURSE.ok ? COURSE.data : { back: [], beginner: [], medium: [], advanced: [] };
window.COURSE_SCHEDULE = COURSE.ok ? COURSE.schedule : [];
let courseData = window.allCourseData.beginner;

// ============================================
// AXES - State
// ============================================
let currentModeStr = 'beginner';
let unlockedIndices = { back: 0, beginner: 0, medium: 0, advanced: 0 };
let lastStudyDate = "";
let unlockedIndex = 0;
let streak = 0;
let totalXP = 0;
let correctAnswers = 0;
let totalAnswers = 0;
let userName = "Student";
let isLight = false;
let colorTheme = "green";
let customColor = "#58cc02";
let maxHearts = 5;
let hearts = 5;
let profilePic = "";
let isNavCollapsed = false;
let claimedChests = {};
let reviews = {}; // "mode:moduleId" -> { box, due: 'YYYY-MM-DD' }

// Lesson State
let currentModuleIndex = -1;
let quizAnswered = false;
let selectedOption = null;

// Exam timer
let examTimer = null;
let examTimeLeft = 0;

// DOM
const stepContent = document.getElementById('step-content');
const progressBar = document.getElementById('lesson-progress');
const actionBtn = document.getElementById('action-btn');
const feedbackMsg = document.getElementById('feedback-msg');
const feedbackIcon = document.getElementById('feedback-icon');
const feedbackText = document.getElementById('feedback-text');
const lessonFooter = document.getElementById('lesson-footer');

// ============================================
// INIT
// ============================================
function init() {
  const saved = localStorage.getItem('axes_state');
  if (saved) {
    const p = JSON.parse(saved);
    unlockedIndices = Object.assign({ back: 0, beginner: 0, medium: 0, advanced: 0 },
      p.unlockedIndices || { beginner: p.unlockedIndex || 0 });
    lastStudyDate = p.lastStudyDate || "";
    currentModeStr = p.currentModeStr || 'beginner';
    unlockedIndex = unlockedIndices[currentModeStr] || 0;
    streak = p.streak || 0;
    totalXP = p.totalXP || 0;
    correctAnswers = p.correctAnswers || 0;
    totalAnswers = p.totalAnswers || 0;
    userName = p.userName || "Student";
    isLight = !!p.isLight;
    colorTheme = p.colorTheme || "green";
    customColor = p.customColor || "#58cc02";
    maxHearts = p.maxHearts || 5;
    hearts = p.hearts !== undefined ? p.hearts : maxHearts;
    profilePic = p.profilePic || "";
    isNavCollapsed = !!p.isNavCollapsed;
    claimedChests = p.claimedChests || {};
    reviews = p.reviews || {};
  }
  
  // A streak only survives if the student studied today or yesterday
  if (lastStudyDate && daysBetween(lastStudyDate, todayKey()) > 1) streak = 0;
  if (!MODES.includes(currentModeStr)) currentModeStr = 'beginner';

  applyCourseInfo();
  if (!COURSE.ok) {
    document.getElementById('map-canvas').innerHTML = `<div class="settings-card course-error">${COURSE.error}</div>`;
    lucide.createIcons();
    return;
  }

  // Set inputs to saved state
  document.getElementById('input-name').value = userName;
  document.getElementById('input-pic').value = profilePic;
  document.getElementById('input-max-hearts').value = maxHearts;
  
  if (isNavCollapsed) document.getElementById('main-nav').classList.add('collapsed');

  applyTheme();
  updateAllStats();
  
  const targetNav = document.querySelector(`.course-nav[onclick*="${currentModeStr}"]`);
  switchCourseMode(currentModeStr, targetNav);
  
  lucide.createIcons();
}

function saveState() {
  unlockedIndices[currentModeStr] = unlockedIndex;
  localStorage.setItem('axes_state', JSON.stringify({
    unlockedIndices, currentModeStr, unlockedIndex, streak, totalXP, correctAnswers, totalAnswers,
    userName, isLight, colorTheme, customColor, hearts, maxHearts,
    profilePic, isNavCollapsed, lastStudyDate, claimedChests, reviews
  }));
  updateAllStats();
}

function todayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function daysBetween(a, b) {
  const [ay, am, ad] = a.split('-').map(Number);
  const [by, bm, bd] = b.split('-').map(Number);
  return Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86400000);
}

// Counts days in a row with at least one finished module, not modules finished.
function recordStudyDay() {
  const today = todayKey();
  if (lastStudyDate === today) return;
  streak = (lastStudyDate && daysBetween(lastStudyDate, today) === 1) ? streak + 1 : 1;
  lastStudyDate = today;
}

function modulesCompleted() {
  return MODES.reduce((sum, m) => sum + Math.min(unlockedIndices[m] || 0, (window.allCourseData[m] || []).length), 0);
}

// Puts the course name and module counts from course.conf.js into the page.
function applyCourseInfo() {
  const name = COURSE.courseName || 'My Course';
  document.title = `Axes - ${name}`;
  const shareCourse = document.querySelector('.share-course');
  if (shareCourse) shareCourse.innerText = name;
  MODES.forEach(m => {
    const el = document.getElementById(m + '-count');
    if (el) el.innerText = (window.allCourseData[m] || []).length;
  });
}

// ============================================
// NAV
// ============================================
function toggleNav() {
  isNavCollapsed = !isNavCollapsed;
  const nav = document.getElementById('main-nav');
  if (isNavCollapsed) {
    nav.classList.add('collapsed');
  } else {
    nav.classList.remove('collapsed');
  }
  saveState();
}

// ============================================
// THEMES
// ============================================
function applyTheme() {
  document.body.className = '';
  // Clear a previous custom colour, or it would override every preset theme
  ['--primary', '--primary-hover', '--primary-border'].forEach(v => document.documentElement.style.removeProperty(v));
  if (colorTheme !== 'green' && colorTheme !== 'custom') {
    document.body.classList.add('theme-' + colorTheme);
  }
  if (colorTheme === 'custom') {
    applyCustomColor(customColor);
  }
  if (isLight) document.body.classList.add('light');

  document.getElementById('toggle-light').checked = isLight;

  document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
  const activeBtn = document.querySelector('.theme-btn.' + colorTheme);
  if (activeBtn) activeBtn.classList.add('active');
  document.getElementById('custom-color').value = customColor;
}

function setTheme(theme) {
  colorTheme = theme;
  applyTheme();
  saveState();
}

function setCustomTheme(color) {
  colorTheme = 'custom';
  customColor = color;
  applyCustomColor(color);
  document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
  saveState();
}

function applyCustomColor(color) {
  const r = parseInt(color.slice(1,3), 16);
  const g = parseInt(color.slice(3,5), 16);
  const b = parseInt(color.slice(5,7), 16);
  const border = '#' + [r,g,b].map(c => Math.max(0, c - 30).toString(16).padStart(2,'0')).join('');

  document.documentElement.style.setProperty('--primary', color);
  document.documentElement.style.setProperty('--primary-hover', color);
  document.documentElement.style.setProperty('--primary-border', border);
}

function toggleLightMode() {
  isLight = document.getElementById('toggle-light').checked;
  applyTheme();
  saveState();
}

function saveSettings() {
  const n = document.getElementById('input-name').value;
  if (n.trim()) userName = n.trim();
  
  profilePic = document.getElementById('input-pic').value.trim();
  
  const mH = parseInt(document.getElementById('input-max-hearts').value);
  if (!isNaN(mH) && mH > 0) {
    maxHearts = mH;
    if (hearts > maxHearts) hearts = maxHearts;
  }

  saveState();
}

function resetProgress() {
  if (confirm("Reset all progress? Your lessons, XP, streak and reviews will be cleared.")) {
    localStorage.removeItem('axes_state');
    location.reload();
  }
}

// ============================================
// STATS & PROFILE
// ============================================
function updateAllStats() {
  document.getElementById('streak-counter').innerText = streak;
  document.getElementById('xp-counter').innerText = totalXP;
  
  document.getElementById('stat-streak').innerText = streak;
  document.getElementById('stat-xp').innerText = totalXP;
  const todayNum = document.getElementById('today-streak');
  if (todayNum) {
    todayNum.innerText = streak === 1 ? '1 day' : `${streak} days`;
    const studiedToday = lastStudyDate === todayKey();
    document.getElementById('today-label').innerText = streak === 0
      ? 'Finish a lesson to start a streak'
      : (studiedToday ? 'Streak safe for today' : 'Finish a lesson today to keep it');
  }
  unlockedIndices[currentModeStr] = unlockedIndex;
  document.getElementById('stat-modules').innerText = modulesCompleted();

  let acc = totalAnswers > 0 ? Math.round((correctAnswers / totalAnswers) * 100) : 0;
  document.getElementById('stat-accuracy').innerText = acc + "%";

  // Share Card
  document.getElementById('share-streak').innerText = streak;
  document.getElementById('share-xp').innerText = totalXP;
  document.getElementById('share-accuracy').innerText = acc + "%";

  renderHealthBar('health-bar');
  updateProfileDisplays();
  
  if (document.getElementById('view-learn').classList.contains('active')) {
    renderRightQuests();
  }
}

function updateProfileDisplays() {
  const char = userName.charAt(0).toUpperCase();
  const els = [
    document.getElementById('profile-avatar'),
    document.getElementById('nav-profile-pic'),
    document.getElementById('top-profile-pic'),
    document.getElementById('share-avatar')
  ];
  
  els.forEach(el => {
    if (!el) return;
    if (profilePic) {
      el.style.backgroundImage = `url('${profilePic}')`;
      el.innerText = '';
    } else {
      el.style.backgroundImage = 'none';
      el.innerText = char;
    }
  });

  const nameEls = [
    document.getElementById('profile-name'),
    document.getElementById('nav-profile-name'),
    document.getElementById('share-name')
  ];
  nameEls.forEach(el => {
    if (el) el.innerText = userName;
  });
}

function handleProfileUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    profilePic = e.target.result;
    saveState();
    updateProfileDisplays();
  };
  reader.readAsDataURL(file);
}

function renderHealthBar(id) {
  const container = document.getElementById(id);
  if (!container) return;
  const isLost = hearts <= 0;
  container.innerHTML = `<i data-lucide="heart" class="heart-icon ${isLost ? 'lost' : ''}"></i> <span>${hearts}</span>`;
  lucide.createIcons();
}

// ============================================
// VIEW SWITCHING & MODES
// ============================================
function switchMainView(viewId, el) {
  document.querySelectorAll('.main-view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.app-nav').forEach(n => n.classList.remove('active'));
  document.getElementById('view-' + viewId).classList.add('active');
  if (el) {
    document.querySelectorAll('.course-nav').forEach(n => n.classList.remove('active'));
    el.classList.add('active');
  }
  
  if (viewId === 'learn') renderRightQuests();
}

function switchCourseMode(mode, el) {
  // Save progress of current mode before switching
  unlockedIndices[currentModeStr] = unlockedIndex;
  
  currentModeStr = mode;
  unlockedIndex = unlockedIndices[currentModeStr] || 0;
  
  // Activate course nav item
  document.querySelectorAll('.course-nav').forEach(n => n.classList.remove('active'));
  document.querySelectorAll('.app-nav').forEach(n => n.classList.remove('active'));
  if (el) el.classList.add('active');

  // Ensure we are on the learn view
  document.querySelectorAll('.main-view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-learn').classList.add('active');

  // Update top bar title
  const icons = {
    'back': 'book-key',
    'beginner': 'graduation-cap',
    'medium': 'book-open',
    'advanced': 'microscope'
  };
  const title = `${COURSE.courseName} - ${MODE_LABELS[mode] || mode}`;
  const icon = icons[mode] || 'book-open';
  
  const badge = document.querySelector('.section-badge');
  badge.innerHTML = `<i data-lucide="${icon}"></i><span id="top-bar-title">${COURSE.courseName}</span><span class="level-chip">${MODE_LABELS[mode] || mode}</span>`;
  
  courseData = window.allCourseData[mode] || [];
  
  // Re-render map and quests
  renderMap();
  saveState();
}

// ============================================
// CALENDAR
// ============================================
function generateCalendar() {
  const output = document.getElementById('calendar-output');
  const modeColors = { 'Back Knowledge': 'var(--primary)', 'Beginner': 'var(--secondary)', 'Medium': '#ff9800', 'Advanced': '#e91e63' };
  const targetDate = document.getElementById('calendar-target-date').value;
  const hoursPerDay = parseInt(document.getElementById('calendar-hours').value) || 2;
  const confSchedule = window.COURSE_SCHEDULE || [];

  // No date picked: show the schedule the agent wrote into course.conf.js, if any
  if (!targetDate) {
    if (confSchedule.length > 0) { renderScheduleTable(confSchedule, modeColors, output); return; }
    output.innerHTML = '<div class="settings-card" style="color:var(--danger);">Please select a target date, or ask the agent to generate a schedule in course.conf.js.</div>';
    return;
  }

  // Parse as a local date (new Date('YYYY-MM-DD') is UTC and can land on the previous day)
  const [ty, tm, td] = targetDate.split('-').map(Number);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(ty, tm - 1, td);
  const totalDays = Math.round((target - today) / 86400000);
  if (totalDays < 1) {
    output.innerHTML = '<div class="settings-card" style="color:var(--danger);">The target date must be after today.</div>';
    return;
  }

  const allModules = [];
  MODES.forEach(m => {
    (window.allCourseData[m] || []).forEach(mod => allModules.push({ course: MODE_LABELS[m], module: mod.title }));
  });
  if (allModules.length === 0) { output.innerHTML = '<div class="settings-card">No course data.</div>'; return; }

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const days = [];
  for (let d = 0; d < totalDays; d++) {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + d);
    days.push({ date, label: dayNames[date.getDay()] + ' ' + date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) });
  }
  // Sundays are rest days, unless that leaves no study day at all
  let studyDays = days.filter(d => d.date.getDay() !== 0);
  if (studyDays.length === 0) studyDays = days;

  // Every module gets a slot: several per day when time is short, review passes when there is time to spare
  const perDay = studyDays.map(() => []);
  const slots = Math.max(allModules.length, studyDays.length);
  for (let i = 0; i < slots; i++) {
    const dayIdx = Math.floor(i * studyDays.length / slots);
    const m = allModules[i % allModules.length];
    perDay[dayIdx].push({ course: m.course, module: i >= allModules.length ? m.module + ' (review)' : m.module });
  }

  const generated = days.map(d => {
    const idx = studyDays.indexOf(d);
    if (idx === -1) return { day: d.label, course: '', module: '', hours: 0, rest: true };
    const mods = perDay[idx];
    return {
      day: d.label,
      course: [...new Set(mods.map(m => m.course))].join(' + '),
      module: mods.map(m => m.module).join(', '),
      hours: hoursPerDay,
      rest: false
    };
  });
  renderScheduleTable(generated, modeColors, output);
}

function renderScheduleTable(schedule, modeColors, output) {
  const studyDays = schedule.filter(s => !s.rest);
  const totalHours = studyDays.reduce((sum, s) => sum + (s.hours || 0), 0);
  const courses = [...new Set(studyDays.map(s => s.course))];
  
  // Summary
  let html = `<div class="settings-card" style="margin-bottom:1.5rem;">
    <div style="display:flex;gap:2rem;flex-wrap:wrap;">
      <div><strong>${schedule.length}</strong> total days</div>
      <div><strong>${studyDays.length}</strong> study days</div>
      <div><strong>${totalHours}h</strong> total study time</div>
    </div>
    <div style="margin-top:1rem; display:flex; gap:1rem; flex-wrap:wrap;">
      ${courses.map(c => `<span style="display:inline-flex;align-items:center;gap:0.3rem;font-size:0.85rem;font-weight:700;"><span style="width:12px;height:12px;border-radius:50%;background:${modeColors[c] || 'var(--primary)'};display:inline-block;"></span> ${c}</span>`).join('')}
    </div>
  </div>`;
  
  // Group into weeks of 7
  let weekNum = 1;
  for (let i = 0; i < schedule.length; i += 7) {
    const week = schedule.slice(i, i + 7);
    let rows = week.map(s => {
      if (s.rest) {
        return `<tr style="opacity:0.5;"><td style="font-weight:800;">${s.day}</td><td colspan="3" style="text-align:center;font-style:italic;">Rest Day - Review Notes</td></tr>`;
      }
      const color = modeColors[s.course] || 'var(--primary)';
      return `<tr>
        <td style="font-weight:800;">${s.day}</td>
        <td><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${color};margin-right:6px;"></span>${s.course}</td>
        <td style="font-weight:700;">${s.module}</td>
        <td>${s.hours}h</td>
      </tr>`;
    }).join('');
    
    html += `<div class="calendar-week">
      <h4>Week ${weekNum}</h4>
      <table class="calendar-table">
        <thead><tr><th>Day</th><th>Course</th><th>Module</th><th>Time</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
    weekNum++;
  }
  
  output.innerHTML = html;
  lucide.createIcons();
}

// ============================================
// MAP & RIGHT PANEL
// ============================================
// ============================================
// ISLAND MAP
// Modules are grouped into islands of up to 3. A winding path links every
// lesson, and each island ends with a quest chest that opens once all of its
// lessons are done.
// ============================================
const ISLAND_SIZE = 3;
const CHEST_XP = 20;
const ISLAND_NAMES = ['Foundation Isle', 'Lantern Cove', 'Summit Reef', 'Ember Atoll', 'Crystal Key',
  'Storm Bay', 'Echo Harbor', 'Aurora Isle', 'Cedar Point', 'Comet Shoals'];
const ISLAND_DECOR = [['tree-palm', 'mountain'], ['tent', 'tree-palm'], ['mountain-snow', 'flower'],
  ['tree-pine', 'tree-palm'], ['castle', 'flower-2']];

// Unknown Lucide names render as an empty circle, so fall back to a book icon
function safeIcon(name) {
  const icons = window.lucide && window.lucide.icons;
  if (!icons || !name) return name || 'book-open';
  const pascal = String(name).split('-').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join('');
  return icons[pascal] ? name : 'book-open';
}

function getIslands() {
  // Split evenly into islands of at most ISLAND_SIZE lessons (4 lessons -> 2 + 2, not 3 + 1)
  const count = Math.ceil(courseData.length / ISLAND_SIZE);
  const islands = [];
  let start = 0;
  for (let i = 0; i < count; i++) {
    const size = Math.ceil((courseData.length - start) / (count - i));
    islands.push({ start, end: start + size });
    start += size;
  }
  return islands;
}

// Horizontal swing of the path, from -1 (left) to 1 (right)
function waveAt(i) { return Math.sin(i * 1.1); }

function renderMap() {
  const canvas = document.getElementById('map-canvas');
  if (!canvas) return;
  canvas.innerHTML = '';

  if (courseData.length === 0) {
    canvas.innerHTML = `<div class="settings-card course-error">This level has no modules yet.</div>`;
    renderRightQuests();
    return;
  }

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.classList.add('map-path');
  canvas.appendChild(svg);

  canvas.appendChild(reviewCard());

  const islands = getIslands();
  let stop = 0; // position along the path, used for the wave
  islands.forEach((isl, ii) => {
    const doneCount = Math.max(0, Math.min(unlockedIndex, isl.end) - isl.start);
    const total = isl.end - isl.start;
    const islandLocked = isl.start > unlockedIndex;
    const islandDone = doneCount === total;

    const section = document.createElement('section');
    section.className = `island island-c${ii % 5} ${islandLocked ? 'island-locked' : ''} ${islandDone ? 'island-done' : ''}`;

    const name = ISLAND_NAMES[ii % ISLAND_NAMES.length] + (ii >= ISLAND_NAMES.length ? ` ${Math.floor(ii / ISLAND_NAMES.length) + 1}` : '');
    const range = total > 1 ? `${courseData[isl.start].title} to ${courseData[isl.end - 1].title}` : courseData[isl.start].title;
    section.innerHTML = `
      <div class="island-banner">
        <div class="island-banner-text">
          <div class="island-kicker">Island ${ii + 1}</div>
          <div class="island-name">${name}</div>
          <div class="island-range">${range}</div>
        </div>
        <div class="island-progress"><i data-lucide="${islandLocked ? 'lock' : (islandDone ? 'flag' : 'map')}"></i> ${doneCount}/${total}</div>
      </div>`;

    const land = document.createElement('div');
    land.className = 'island-land';
    const decor = ISLAND_DECOR[ii % ISLAND_DECOR.length];
    land.innerHTML = `<i data-lucide="${decor[0]}" class="island-decor decor-a"></i><i data-lucide="${decor[1]}" class="island-decor decor-b"></i>`;

    for (let idx = isl.start; idx < isl.end; idx++) {
      const mod = courseData[idx];
      const isCompleted = idx < unlockedIndex;
      const isUnlocked = idx === unlockedIndex;
      const isLocked = idx > unlockedIndex;

      const node = document.createElement('div');
      node.className = `path-stop ${isLocked ? 'locked' : ''}`;
      node.style.setProperty('--wave', waveAt(stop++).toFixed(3));
      const icon = isCompleted ? 'check' : (isLocked ? 'lock' : safeIcon(mod.icon));
      node.innerHTML = `
        ${isUnlocked ? '<div class="node-label">Start</div>' : ''}
        <button class="path-node ${isCompleted ? 'completed' : ''} ${isUnlocked ? 'unlocked' : ''} ${isLocked ? 'locked' : ''}"
          title="${mod.title.replace(/"/g, '&quot;')}" ${isLocked ? 'disabled' : ''}><i data-lucide="${icon}"></i></button>
        <div class="node-title">${mod.title}</div>`;
      node.querySelector('.path-node').onclick = () => { if (!isLocked) startLesson(idx); };
      land.appendChild(node);
    }
    section.appendChild(land);
    canvas.appendChild(section);

    // Quest chest between this island and the next
    const key = `${currentModeStr}-${ii}`;
    const claimed = !!claimedChests[key];
    const isLast = ii === islands.length - 1;
    const chest = document.createElement('div');
    chest.className = `path-stop chest-stop`;
    chest.style.setProperty('--wave', waveAt(stop++).toFixed(3));
    const state = claimed ? 'claimed' : (islandDone ? 'ready' : 'locked');
    const chestIcon = claimed ? (isLast ? 'trophy' : 'package-open') : (isLast ? 'trophy' : 'gift');
    chest.innerHTML = `
      ${state === 'ready' ? `<div class="node-label chest-label">+${CHEST_XP} XP</div>` : ''}
      <button class="chest-node ${state}" ${state === 'locked' ? 'disabled' : ''}
        title="${isLast ? 'Final quest' : 'Island quest'}: finish ${name} for ${CHEST_XP} XP"><i data-lucide="${chestIcon}"></i></button>
      <div class="node-title">${isLast ? 'Final quest' : 'Island quest'}</div>`;
    chest.querySelector('.chest-node').onclick = () => claimChest(key, state);
    canvas.appendChild(chest);
  });

  lucide.createIcons();
  drawMapPath();
  renderRightQuests();

  // Bring the current lesson into view
  const current = canvas.querySelector('.path-node.unlocked, .chest-node.ready');
  if (current) current.scrollIntoView({ block: 'center' });
  // Icons and web fonts can shift the layout slightly after the first paint
  requestAnimationFrame(drawMapPath);
}

// Draws the winding trail behind the nodes: solid up to the current lesson, dashed after it.
// Spaced review: shown above the islands once a lesson has been finished
function reviewCard() {
  const card = document.createElement('div');
  const due = dueReviews();
  const next = nextReviewDate();
  if (!due.length && !next) { card.style.display = 'none'; return card; }
  if (due.length) {
    card.className = 'review-card due';
    card.innerHTML = `<div class="review-icon"><i data-lucide="rotate-ccw"></i></div>
      <div class="review-text"><div class="review-title">Review time</div>
      <div class="review-sub">${due.length} lesson${due.length > 1 ? 's' : ''} to refresh, mixed together</div></div>
      <button class="btn review-btn" onclick="startReview()">Review</button>`;
  } else {
    const days = daysBetween(todayKey(), next);
    card.className = 'review-card';
    card.innerHTML = `<div class="review-icon"><i data-lucide="calendar-clock"></i></div>
      <div class="review-text"><div class="review-title">Next review ${days <= 1 ? 'tomorrow' : `in ${days} days`}</div>
      <div class="review-sub">Coming back after a break makes it stick</div></div>`;
  }
  return card;
}

function drawMapPath() {
  const canvas = document.getElementById('map-canvas');
  const svg = canvas && canvas.querySelector('.map-path');
  if (!svg || !canvas.offsetParent) return;
  const base = canvas.getBoundingClientRect();
  const points = [...canvas.querySelectorAll('.path-node, .chest-node')].map(n => {
    const r = n.getBoundingClientRect();
    return { x: r.left - base.left + r.width / 2, y: r.top - base.top + r.height / 2, done: n.classList.contains('completed') || n.classList.contains('claimed') || n.classList.contains('ready') };
  });
  svg.setAttribute('width', canvas.scrollWidth);
  svg.setAttribute('height', canvas.scrollHeight);
  if (points.length < 2) { svg.innerHTML = ''; return; }

  const seg = (a, b) => {
    const dy = (b.y - a.y) / 2;
    return `C ${a.x} ${a.y + dy}, ${b.x} ${b.y - dy}, ${b.x} ${b.y}`;
  };
  let all = `M ${points[0].x} ${points[0].y}`;
  let done = all;
  let doneOpen = true;
  for (let i = 1; i < points.length; i++) {
    all += ' ' + seg(points[i - 1], points[i]);
    // the trail is walked up to the first node that is not finished
    if (doneOpen && points[i - 1].done) done += ' ' + seg(points[i - 1], points[i]);
    else doneOpen = false;
  }
  svg.innerHTML = `<path class="trail-all" d="${all}"/><path class="trail-done" d="${done}"/>`;
}
window.addEventListener('resize', () => requestAnimationFrame(drawMapPath));

function claimChest(key, state) {
  if (state !== 'ready') return;
  claimedChests[key] = true;
  totalXP += CHEST_XP;
  saveState();
  renderMap();
  showToast('gift', `Quest complete: +${CHEST_XP} XP`);
}

function showToast(icon, text) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i data-lucide="${icon}"></i> <span>${text}</span>`;
  lucide.createIcons();
  toast.classList.remove('show');
  void toast.offsetWidth;
  toast.classList.add('show');
}

function renderRightQuests() {
  const container = document.getElementById('right-quests');
  if (!container) return;

  const acc = totalAnswers > 0 ? Math.round((correctAnswers / totalAnswers) * 100) : 0;
  const xpPct = Math.min(100, Math.round((totalXP / 50) * 100));
  const doneModules = modulesCompleted();
  const modPct = Math.min(100, Math.round((doneModules / 3) * 100));
  const coursePct = courseData.length ? Math.round((Math.min(unlockedIndex, courseData.length) / courseData.length) * 100) : 0;
  const streakPct = Math.min(100, (streak / 3) * 100);

  const quests = [
    { icon: 'zap', color: 'var(--primary)', name: 'Earn 50 XP', pct: xpPct, text: `${Math.min(totalXP,50)}/50` },
    { icon: 'target', color: 'var(--lagoon)', name: '90% accuracy', pct: Math.min(100, Math.round(acc / 90 * 100)), text: `${acc}%` },
    { icon: 'trophy', color: 'var(--primary)', name: 'Finish 3 lessons', pct: modPct, text: `${Math.min(doneModules,3)}/3` },
    { icon: 'flame', color: '#FF9A3D', name: '3-day streak', pct: streakPct, text: `${Math.min(streak,3)}/3` },
    { icon: 'map', color: 'var(--lagoon)', name: 'This level', pct: coursePct, text: `${Math.min(unlockedIndex, courseData.length)}/${courseData.length}` },
  ];

  container.innerHTML = `<div class="rq-title">Quests</div>` +
    quests.map(q => `
      <div class="rq-item">
        <div class="rq-icon"><i data-lucide="${q.icon}" style="width:20px;height:20px;color:${q.color};"></i></div>
        <div class="rq-info">
          <div class="rq-name"><span>${q.name}</span><span class="rq-pct">${q.text}</span></div>
          <div class="rq-bar"><div class="rq-bar-fill" style="width:${q.pct}%"></div></div>
        </div>
      </div>
    `).join('');

  lucide.createIcons();
}

// ============================================
// SHARE VIEW
// ============================================
function setShareStyle(btn, style) {
  const card = document.getElementById('share-card');
  // Keep the current theme color class and append the new style class
  card.className = `share-card ${colorTheme} ${style}`;

  document.querySelectorAll('#share-style-btns .btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
}

function scrollStyleRow(amount) {
  const container = document.getElementById('share-style-btns');
  if (container) {
    container.scrollBy({ left: amount, behavior: 'smooth' });
  }
}

function downloadShareCard() {
  const card = document.getElementById('share-card');
  html2canvas(card, { backgroundColor: null, scale: 2 }).then(canvas => {
    const link = document.createElement('a');
    link.download = 'Axes_Progress.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  });
}

// ============================================
// LESSON ENGINE
// A lesson is a queue of items. Wrong answers go back to the end of the
// queue (retrieval until correct, a.k.a. mastery), and options are shuffled
// so the position of the right answer cannot be learned.
// Review sessions use the same engine with questions from several modules.
// ============================================
let lesson = null; // { kind: 'lesson'|'review', queue: [...], pos, results: {} }
let optionOrder = []; // display position -> original option index
let exampleReveal = 0; // revealed solution steps of a worked example

const REVIEW_DAYS = [1, 3, 7, 16, 35]; // expanding intervals (Leitner boxes)
const REVIEW_SIZE = 12;
const PRAISE = ['Nice', 'Correct', 'Spot on', 'Exactly', 'Well done'];

function shuffled(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function currentItem() { return lesson && lesson.queue[lesson.pos]; }
function itemStep(item) { return item.step; }

function startLesson(modIdx) {
  if (hearts <= 0) { document.getElementById('game-over').style.display = 'flex'; return; }
  const mod = courseData[modIdx];
  currentModuleIndex = modIdx;
  const queue = [];
  if (Array.isArray(mod.objectives) && mod.objectives.length) queue.push({ kind: 'intro', mod, mode: currentModeStr });
  mod.steps.forEach((step, i) => queue.push({ kind: 'step', step, mod, mode: currentModeStr, key: `${currentModeStr}:${mod.id}`, idx: i }));
  lesson = { kind: 'lesson', queue, pos: 0, total: queue.length, results: {} };
  openLessonView();
}

// Mixed review of questions from modules that are due today (spacing + interleaving)
function dueReviews() {
  const today = todayKey();
  const due = [];
  MODES.forEach(m => (window.allCourseData[m] || []).forEach(mod => {
    const r = reviews[`${m}:${mod.id}`];
    if (r && r.due <= today) due.push({ mode: m, mod });
  }));
  return due;
}

function nextReviewDate() {
  const dates = Object.values(reviews).map(r => r.due).sort();
  return dates[0] || null;
}

function startReview() {
  const due = dueReviews();
  if (!due.length) return;
  // Take questions from each due module in turn, then shuffle them together
  const pools = due.map(d => shuffled(d.mod.steps.filter(s => s.type === 'quiz' || s.type === 'exam'))
    .map(step => ({ kind: 'step', step, mod: d.mod, mode: d.mode, key: `${d.mode}:${d.mod.id}`, review: true })));
  const picked = [];
  while (picked.length < REVIEW_SIZE && pools.some(p => p.length)) {
    pools.forEach(p => { if (p.length && picked.length < REVIEW_SIZE) picked.push(p.shift()); });
  }
  lesson = { kind: 'review', queue: shuffled(picked), pos: 0, total: picked.length, results: {} };
  currentModuleIndex = -1;
  openLessonView();
}

function openLessonView() {
  document.getElementById('view-lesson').style.display = 'flex';
  renderHealthBar('lesson-health');
  renderStep();
}

function closeLesson() {
  if (examTimer) { clearInterval(examTimer); examTimer = null; }
  document.getElementById('timer-container').style.display = 'none';
  document.getElementById('view-lesson').style.display = 'none';
  lesson = null;
  renderMap();
}

function closeGameOver() {
  hearts = maxHearts;
  saveState();
  document.getElementById('game-over').style.display = 'none';
  renderHealthBar('health-bar');
  renderHealthBar('lesson-health');
}

function scheduleReview(key, passed) {
  const r = reviews[key];
  const box = !r ? 0 : (passed ? Math.min(r.box + 1, REVIEW_DAYS.length - 1) : 0);
  const d = new Date();
  d.setDate(d.getDate() + REVIEW_DAYS[box]);
  reviews[key] = { box, due: todayKey(d) };
  return REVIEW_DAYS[box];
}

function finishLesson() {
  if (examTimer) { clearInterval(examTimer); examTimer = null; }
  document.getElementById('timer-container').style.display = 'none';
  let message;
  if (lesson.kind === 'lesson') {
    if (currentModuleIndex === unlockedIndex) unlockedIndex++;
    totalXP += 10;
    const key = `${currentModeStr}:${courseData[currentModuleIndex].id}`;
    // First pass schedules the first review; later passes count as a review
    const days = scheduleReview(key, true);
    message = `Lesson complete. Review in ${days} day${days > 1 ? 's' : ''}.`;
  } else {
    // A module passes its review when at least 80% of its first tries were right
    Object.entries(lesson.results).forEach(([key, r]) => scheduleReview(key, r.right / (r.right + r.wrong) >= 0.8));
    totalXP += 15;
    message = 'Review done: +15 XP';
  }
  recordStudyDay();
  saveState();
  closeLesson();
  showToast('check-circle', message);
}

function resetFooter() {
  lessonFooter.classList.remove('is-right', 'is-wrong');
  feedbackMsg.style.display = 'none';
  actionBtn.className = 'btn';
  actionBtn.innerText = 'Continue';
}

function renderStep() {
  if (!lesson) return;
  if (lesson.pos >= lesson.queue.length) { finishLesson(); return; }

  const item = currentItem();
  const mod = item.mod;
  progressBar.style.width = `${Math.round((lesson.pos / lesson.queue.length) * 100)}%`;
  resetFooter();
  document.getElementById('timer-container').style.display = 'none';
  if (examTimer) { clearInterval(examTimer); examTimer = null; }

  stepContent.innerHTML = '';
  const wrapper = document.createElement('div');
  wrapper.style.animation = 'slideIn 0.3s forwards';
  const iconHtml = `<div class="step-icon"><div><i data-lucide="${safeIcon(mod.icon)}"></i></div></div>`;
  const tag = item.review ? `<div class="step-tag">Review: ${MODE_LABELS[item.mode]} / ${mod.title}</div>`
    : (item.retry ? `<div class="step-tag retry">Try this one again</div>` : '');

  if (item.kind === 'intro') {
    quizAnswered = true;
    wrapper.innerHTML = `${iconHtml}<div class="step-title" style="text-align:center">${mod.title}</div>
      <div class="objectives"><div class="objectives-head">By the end of this lesson you can:</div>
      <ul>${mod.objectives.map(o => `<li>${o}</li>`).join('')}</ul></div>`;
    actionBtn.innerText = 'Start lesson';
  } else {
    const step = item.step;
    if (step.type === 'info') {
      quizAnswered = true;
      wrapper.innerHTML = `${iconHtml}<div class="step-title" style="text-align:center">${step.title}</div><div class="step-text">${step.content}</div>`;
    } else if (step.type === 'example') {
      quizAnswered = true;
      exampleReveal = 1;
      wrapper.innerHTML = `${iconHtml}<div class="step-kicker">Worked example</div>
        <div class="step-title" style="text-align:center">${step.title || 'Worked example'}</div>
        <div class="example-problem step-text">${step.problem}</div>
        <ol class="example-steps step-text" id="example-steps"></ol>
        <div class="example-prompt" id="example-prompt">Before you reveal the next step, try to say what it is.</div>`;
      stepContent.appendChild(wrapper);
      renderExampleSteps(step);
      afterRender();
      return;
    } else {
      quizAnswered = false;
      selectedOption = null;
      actionBtn.classList.add('disabled');
      actionBtn.innerText = 'Check';
      optionOrder = shuffled(step.options.map((_, i) => i));
      const optsHtml = optionOrder.map((orig, pos) =>
        `<div class="quiz-option" onclick="selectOption(${pos})"><span class="opt-key">${pos + 1}</span><span>${step.options[orig]}</span></div>`).join('');
      const clock = step.type === 'exam' && !item.review ? `<i data-lucide="clock" style="width:24px;height:24px;vertical-align:middle;margin-right:8px;color:var(--danger);"></i>` : '';
      const hint = step.hint && step.type === 'quiz' ? `<button class="hint-btn" onclick="showHint()"><i data-lucide="lightbulb"></i> Hint</button><div class="hint-text" id="hint-text">${step.hint}</div>` : '';
      wrapper.innerHTML = `${tag}${iconHtml}<div class="step-title" style="text-align:center">${clock}${step.question}</div>
        <div class="quiz-options">${optsHtml}</div>${hint}<div class="explanation" id="explanation"></div>`;
      // Timed only inside lessons: reviews are low-stakes retrieval
      if (step.type === 'exam' && !item.review) startExamTimer(step);
    }
  }

  stepContent.appendChild(wrapper);
  afterRender();
}

function afterRender() {
  lucide.createIcons();
  // MathJax may still be loading (or offline); it typesets the page itself once ready
  if (window.MathJax && typeof MathJax.typesetPromise === 'function') MathJax.typesetPromise([stepContent]).catch(() => {});
}

function renderExampleSteps(step) {
  const list = document.getElementById('example-steps');
  list.innerHTML = step.solution.slice(0, exampleReveal).map(t => `<li>${t}</li>`).join('');
  const done = exampleReveal >= step.solution.length;
  document.getElementById('example-prompt').style.display = done ? 'none' : 'block';
  if (done && step.result) list.innerHTML += `<li class="example-result">${step.result}</li>`;
  actionBtn.innerText = done ? 'Continue' : 'Show next step';
}

function showHint() {
  const h = document.getElementById('hint-text');
  if (h) h.classList.add('show');
}

function startExamTimer(step) {
  examTimeLeft = step.timeLimit || 30;
  document.getElementById('timer-container').style.display = 'block';
  document.getElementById('timer-text').innerText = examTimeLeft;
  document.getElementById('timer-fill').style.width = '100%';
  examTimer = setInterval(() => {
    examTimeLeft--;
    document.getElementById('timer-text').innerText = examTimeLeft;
    document.getElementById('timer-fill').style.width = `${(examTimeLeft / (step.timeLimit || 30)) * 100}%`;
    if (examTimeLeft <= 0) {
      clearInterval(examTimer);
      examTimer = null;
      gradeAnswer(null);
    }
  }, 1000);
}

function selectOption(idx) {
  if (quizAnswered) return;
  selectedOption = idx;
  document.querySelectorAll('.quiz-option').forEach((o, i) => o.classList.toggle('selected', i === idx));
  actionBtn.classList.remove('disabled');
}

function loseHeart() {
  hearts = Math.max(0, hearts - 1);
  renderHealthBar('lesson-health');
  renderHealthBar('health-bar');
  saveState();
  if (hearts <= 0) {
    setTimeout(() => {
      closeLesson();
      document.getElementById('game-over').style.display = 'flex';
    }, 800);
  }
}

// pos = chosen display position, or null when the timer ran out
function gradeAnswer(pos) {
  const item = currentItem();
  const step = item.step;
  quizAnswered = true;
  totalAnswers++;
  if (examTimer) { clearInterval(examTimer); examTimer = null; }

  const opts = document.querySelectorAll('.quiz-option');
  opts.forEach(o => o.style.pointerEvents = 'none');
  const correctPos = optionOrder.indexOf(step.answer);
  const right = pos !== null && pos === correctPos;

  // Results per module, first tries only (used to schedule reviews)
  if (!item.retry) {
    const r = lesson.results[item.key] || (lesson.results[item.key] = { right: 0, wrong: 0 });
    right ? r.right++ : r.wrong++;
  }

  opts[correctPos].classList.add('correct');
  if (right) {
    correctAnswers++;
    totalXP += step.type === 'exam' ? 10 : 5;
    lessonFooter.classList.add('is-right');
    feedbackIcon.innerHTML = `<i data-lucide="circle-check"></i>`;
    feedbackText.innerText = PRAISE[Math.floor(Math.random() * PRAISE.length)];
    actionBtn.innerText = 'Continue';
  } else {
    if (pos !== null) opts[pos].classList.add('incorrect');
    lessonFooter.classList.add('is-wrong');
    feedbackIcon.innerHTML = `<i data-lucide="${pos === null ? 'clock' : 'circle-x'}"></i>`;
    feedbackText.innerText = pos === null ? "Time's up" : (lesson.kind === 'lesson' ? "Not quite. You'll see it again" : 'Not quite');
    actionBtn.innerText = 'Got it';
    // Ask it again at the end of this lesson
    if (lesson.kind === 'lesson') lesson.queue.push(Object.assign({}, item, { retry: true }));
    if (!item.review) loseHeart();
  }
  actionBtn.classList.remove('disabled');

  // Feedback that explains, for right and wrong answers alike
  const exp = document.getElementById('explanation');
  if (exp && step.explanation) {
    exp.innerHTML = `<div class="explanation-head"><i data-lucide="message-circle"></i> Why</div><div>${step.explanation}</div>`;
    exp.classList.add('show', right ? 'right' : 'wrong');
  }
  feedbackMsg.style.display = 'flex';
  saveState();
  afterRender();
}

function handleAction() {
  const item = currentItem();
  if (!item) return;
  if (item.kind === 'intro') { lesson.pos++; renderStep(); return; }
  const step = item.step;

  if (step.type === 'example' && exampleReveal < step.solution.length) {
    exampleReveal++;
    renderExampleSteps(step);
    afterRender();
    return;
  }
  if (step.type === 'info' || step.type === 'example') {
    lesson.pos++;
    totalXP += 2;
    saveState();
    renderStep();
    return;
  }
  if (!quizAnswered) {
    if (selectedOption === null) return;
    gradeAnswer(selectedOption);
  } else {
    lesson.pos++;
    renderStep();
  }
}

// Keyboard: 1-9 picks an answer, Enter checks / continues, Escape closes the lesson
document.addEventListener('keydown', e => {
  if (document.getElementById('view-lesson').style.display !== 'flex') return;
  if (e.target.tagName === 'INPUT') return;
  const n = parseInt(e.key, 10);
  if (n >= 1 && n <= document.querySelectorAll('.quiz-option').length) selectOption(n - 1);
  else if (e.key === 'Enter' && !actionBtn.classList.contains('disabled')) { e.preventDefault(); handleAction(); }
  else if (e.key === 'Escape') closeLesson();
});

init();
