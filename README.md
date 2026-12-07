<img src="upper.png" width="100%" alt="Axesom Banner">

# Axesom (AI Agent Skill)

[![Version](https://img.shields.io/badge/version-v1.0.0-blue.svg)](#)
[![Skill Name](https://img.shields.io/badge/skill-axesom-violet.svg)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Lucide Icons](https://img.shields.io/badge/icons-Lucide-blue)](https://lucide.dev/)
[![MathJax](https://img.shields.io/badge/math-MathJax-green)](https://www.mathjax.org/)
[![Vanilla JS](https://img.shields.io/badge/javascript-vanilla-orange)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

An advanced AI Agent skill that transforms raw educational materials (textbooks, PDFs, lecture slides, notes) into a complete, high-fidelity, **Duolingo-inspired gamified revision platform**. 

The generated platform is a **fully responsive, standalone, offline SPA (Single Page Application)** requiring zero build steps, node modules, or local servers.

> [!WARNING]
> This project is an independent educational tool. It is not affiliated with, sponsored by, or endorsed by Duolingo Inc. It is not meant to mimic or clone Duolingo's official platform, nor does it sell or distribute any products or services related to Duolingo.


### 📋 Skill Specifications

| Specification | Detail |
| :--- | :--- |
| **Skill Name** | Axesom |
| **Agent Identifier** | `axesom` |
| **Current Version** | `v1.0.0` |
| **Target Platforms** | Gemini Antigravity, Cursor, MCP-compatible agents |
| **Output Type** | Standalone Offline SPA (HTML5 / Vanilla CSS / JavaScript) |
| **Dependencies** | None (MathJax & Lucide loaded via CDN inside `index.html`) |

---

## 🗺️ Architectural Flow

Here is how the skill compiles your study content into the gamified web application:

```mermaid
graph TD
    A[User PDF / Slides / Notes] -->|Phase 1: Analysis| B[AI Agent with Axesom Skill]
    B -->|Phase 2: Content Writing| B
    B -->|Phase 3: Code Gen| C[course.conf.js]
    D[Framework: index.html + styles + app.js] -.->|Reads Config| E[Standalone Web App]
    C -->|Plug-in Config| E
```

---

## 🌟 Platform Features

The generated web application is packed with premium features to mimic real gamified learning apps:

*   **🎮 4 Difficulty Modes**:
    *   **Back Knowledge**: Core prerequisites and foundations (e.g., basic algebra or calculus before probability).
    *   **Beginner**: Friendly, high-level intuitive explanations and real-world analogies without heavy math.
    *   **Medium**: Deeper mathematical rigor, theorem explanations, and detailed formulas.
    *   **Advanced**: The chapters "on steroids"—formal proofs, edge cases, and complex college-level problems.
*   **❤️ Hearts & Streak System**: Encourages daily consistency and prevents brute-forcing through quizzes.
*   **📅 Dynamic Revision Calendar**: Generates a tailored day-by-day study schedule automatically based on a user-defined target exam date and daily study availability.
*   **👤 Local Profile System**: Tracks stats (day streaks, XP, accuracy, modules completed) and supports local image uploading for custom avatars.
*   **🎨 20+ Themes & Custom Color Picker**: Switch between emerald, ruby, cyberpunk, slate, or pick any custom hex code theme instantly.
*   **📸 40+ Social Share Card Styles**: Exports beautiful progress cards (Glassmorphism, Neon, Retro Bold, Cyberpunk, 3D, Liquid) as downloadable PNGs using `html2canvas` for sharing on social media.
*   **📐 MathJax & Lucide Support**: High-fidelity LaTeX math parsing and clean vector iconography.
*   **💾 LocalStorage Persistence**: Saves all user progress, stats, settings, and streak data locally in the browser.

<img src="./screenshot.png" alt="Screenshot" width="1280"  />

---

## 📁 Repository Structure

```
.
├── SKILL.md            # Core instructions & guidelines for AI agent
├── LEARNING_DESIGN.md  # The learning research behind the course structure
├── PROMPT.md           # Template prompt for invoking the generator
└── framework/          # The offline web application template
    ├── index.html      # Main application structure (No modification needed)
    ├── course.conf.js  # The generated course data (The ONLY file written/modified)
    ├── scripts/
    │   └── app.js      # Game engine, rendering, State, and Logic
    └── styles/
        └── main.css    # Premium stylesheet, themes, animations, & overlays
└── tools/
    └── validate-course.js  # Checks a generated course.conf.js (Node.js)
```

---

## ⚙️ Installation & Usage

To use this skill with your AI coding assistant (e.g., Cursor, Gemini Antigravity, or other MCP-enabled agents):

### 1. Register the Skill
Clone this repository into your AI assistant's custom skills directory (for example as `skills/axesom/`). This registers the `SKILL.md` file (which tells the agent the guidelines, output formatting rules, structure requirements, and the strict 19-22 step rule per module).

### 2. Invoke the Generator
Copy the prompt template from `PROMPT.md`, fill out the details (course name, timeline, etc.), attach your course files/PDFs, and paste it to the AI assistant.

### 3. Deploy the App
Once the agent generates the `course.conf.js` content:
1. Create your target project folder.
2. Copy the contents of the `framework/` folder into it:
   ```bash
   cp -r skills/axesom/framework/* path/to/your/target-folder/
   ```
3. Overwrite `course.conf.js` in the target folder with the data generated by the agent.
4. Optional: check it with `node skills/axesom/tools/validate-course.js path/to/your/target-folder/course.conf.js`.
5. Double-click `index.html` to run the app directly in any web browser!

---

## 🛠️ Configuration Syntax (`course.conf.js`)

If you want to manually tweak or understand the course structure, the schema of `course.conf.js` is defined as:

```javascript
const COURSE_CONFIG = {
  courseName: "Linear Algebra L1",

  // Course modes: back, beginner, medium, advanced
  back: [
    {
      id: "b1", 
      title: "Matrix Basics", 
      icon: "grid", // Any Lucide icon name
      steps: [
        // 1. Info Steps (3-5 per module)
        { 
          type: "info", 
          title: "What is a Matrix?", 
          content: "<p>A matrix is a rectangular array of numbers...</p>" // HTML tags allowed
        },
        // 2. Quiz Steps (5 per module, untimed)
        { 
          type: "quiz", 
          question: "A 3x2 matrix has how many elements?", 
          options: ["5", "6", "9"], 
          answer: 1 // 0-indexed correct option index
        },
        // 3. Exam Steps (10 per module, timed)
        { 
          type: "exam", 
          question: "Add [1 2] and [3 4]", 
          options: ["[4 6]", "[3 8]", "[1 4]"], 
          answer: 0, 
          timeLimit: 30 // Seconds limit
        }
      ]
    }
  ],
  beginner: [ /* ... */ ],
  medium: [ /* ... */ ],
  advanced: [ /* ... */ ],

  // Optional study plan for the Calendar view
  schedule: [
    { day: "Mon 19 May", course: "Back Knowledge", module: "Matrix Basics", hours: 2, rest: false }
  ]
};
```

> LaTeX in JS strings needs doubled backslashes: `"$\\frac{1}{2}$"`.

### 📏 Step Rules (STRICT)
Every learning module must contain exactly:
*   **2-4 objectives** (what the learner can do afterwards)
*   **3-5x Info steps** (one idea each, concrete case first)
*   **1-2x Worked examples** (`type: "example"`, revealed step by step)
*   **5x Quiz steps** (retrieval right after the teaching)
*   **10x Exam steps** (timed application questions)
*   An **explanation** on every question
*   Total of **19-22 steps** per module.

### 🧠 Built on learning research
The structure follows well-replicated findings from learning science. [LEARNING_DESIGN.md](LEARNING_DESIGN.md)
explains each one with references:
*   **Retrieval practice**: most of each lesson is answering questions, not reading.
*   **Explained feedback**: every answer shows why it is right, and the mistake behind each wrong option.
*   **Mastery**: missed questions come back at the end of the lesson until they are answered correctly.
*   **Spaced, mixed review**: finished lessons come back for review after 1, 3, 7, 16 and 35 days, mixed together.
*   **Worked examples**: solved step by step, with a prompt to predict each step first; fewer at higher levels.
*   **Shuffled options**: the position of the right answer cannot be learned.

---

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
