// ============================================
// AXES COURSE DATA (PROFESSIONAL PROBABILITY)
// ============================================
const backCourse = [
  {
    "id": "b1",
    "title": "Calculus I",
    "icon": "square-root",
    "steps": [
      {
        "type": "info",
        "title": "Understanding Rate of Change",
        "content": "<p>In calculus, the <strong>derivative</strong> represents the instantaneous rate of change of a function. If you have a function $f(x)$, its derivative $f'(x)$ (also written as $\\frac{df}{dx}$) tells you how fast $f(x)$ is growing or shrinking at any exact value of $x$.</p><ul><li><strong>Geometrical interpretation:</strong> $f'(x)$ is the slope of the tangent line to the curve $f(x)$ at point $x$.</li><li><strong>Physical interpretation:</strong> If $f(t)$ represents position at time $t$, then the derivative $f'(t)$ represents instantaneous velocity.</li></ul><p>This concept is the backbone of continuous probability because the <em>Probability Density Function (PDF)</em> is defined as the derivative of the cumulative probability.</p>"
      },
      {
        "type": "info",
        "title": "The Core Rules of Differentiation",
        "content": "<p>To solve probability density problems, you must master the fundamental rules of taking derivatives:</p><ul><li><strong>Power Rule:</strong> $\\frac{d}{dx}[x^n] = n x^{n-1}$. For instance, the derivative of $x^3$ is $3x^2$.</li><li><strong>Constant Rule:</strong> $\\frac{d}{dx}[c] = 0$. Constants do not change, so their rate of change is zero.</li><li><strong>Sum/Difference Rule:</strong> $[f(x) \\pm g(x)]' = f'(x) \\pm g'(x)$. You can differentiate term-by-term.</li><li><strong>Product Rule:</strong> $[f(x)g(x)]' = f'(x)g(x) + f(x)g'(x)$. Always remember to apply this when variables are multiplied!</li></ul>"
      },
      {
        "type": "info",
        "title": "The Chain Rule and Compound Functions",
        "content": "<p>When a function is nested inside another function (e.g., $f(g(x))$), we use the <strong>Chain Rule</strong> to find the derivative. This appears constantly in continuous probability when we transform random variables.</p><p>The Chain Rule states: $$ \\frac{d}{dx}[f(g(x))] = f'(g(x)) \\cdot g'(x) $$</p><p><strong>Example:</strong> Find the derivative of $e^{-3x}$.<br>The outer function is $e^u$ (derivative is $e^u$), and the inner function is $-3x$ (derivative is $-3$).<br>Applying the rule: $\\frac{d}{dx}[e^{-3x}] = e^{-3x} \\cdot (-3) = -3e^{-3x}$.</p>"
      },
      {
        "type": "info",
        "title": "Critical Points and Optimization",
        "content": "<p>A <strong>critical point</strong> of a function $f(x)$ occurs where its derivative is zero ($f'(x) = 0$) or undefined. In probability, we find critical points to locate the <em>mode</em> of a distribution (the point of maximum density).</p><ul><li>If $f'(x_0) = 0$ and $f''(x_0) < 0$, then $x_0$ is a <strong>local maximum</strong>.</li><li>If $f'(x_0) = 0$ and $f''(x_0) > 0$, then $x_0$ is a <strong>local minimum</strong>.</li></ul>"
      },
      {
        "type": "quiz",
        "question": "What is the derivative of $4x^3 - 5x + 7$?",
        "options": [
          "$12x^2 - 5$",
          "$12x^3 - 5$",
          "$4x^2 - 5$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "Using the product rule, what is the derivative of $x \\ln(x)$?",
        "options": [
          "$\\ln(x) + 1$",
          "$1/x$",
          "$x + \\ln(x)$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "Find the derivative of the composite function $f(x) = \\sin(x^2)$ using the chain rule.",
        "options": [
          "$2x \\cos(x^2)$",
          "$\\cos(2x)$",
          "$2x \\sin(x^2)$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "If $f(x) = e^{-x^2}$, what is $f'(x)$?",
        "options": [
          "$-2x e^{-x^2}$",
          "$e^{-2x}$",
          "$-e^{-x^2}$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "Where does the function $f(x) = x^2 - 4x + 3$ reach its minimum?",
        "options": [
          "At $x = 2$",
          "At $x = 4$",
          "At $x = 0$"
        ],
        "answer": 0
      },
      {
        "type": "exam",
        "question": "Find the derivative of $x e^x$.",
        "options": [
          "$e^x(x+1)$",
          "$e^x$",
          "$x e^x$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Calculate the derivative of $\\ln(3x)$.",
        "options": [
          "$1/x$",
          "$3/x$",
          "$1/(3x)$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Find the derivative of $1/x$.",
        "options": [
          "$-1/x^2$",
          "$1/x^2$",
          "$-\\ln(x)$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Apply the chain rule to differentiate $\\ln(x^2+1)$.",
        "options": [
          "$2x/(x^2+1)$",
          "$1/(x^2+1)$",
          "$2/(x^2+1)$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $f(x) = (3x-1)^4$, what is $f'(x)$?",
        "options": [
          "$12(3x-1)^3$",
          "$4(3x-1)^3$",
          "$3(3x-1)^3$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "The derivative of a function $f(x)$ at $x=a$ represents the ___ of the tangent line.",
        "options": [
          "slope",
          "intercept",
          "length"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Differentiate $f(x) = 5e^{2x}$.",
        "options": [
          "$10e^{2x}$",
          "$5e^{2x}$",
          "$10e^x$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Find the derivative of $x^{-3}$.",
        "options": [
          "$-3x^{-4}$",
          "$-3x^{-2}$",
          "$3x^{-4}$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Differentiate $f(x) = \\sqrt{2x}$.",
        "options": [
          "$1/\\sqrt{2x}$",
          "$1/(2\\sqrt{2x})$",
          "$\\sqrt{2}/x$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If the second derivative $f''(x) > 0$ on an interval, the function is ___ on that interval.",
        "options": [
          "convex (concave up)",
          "concave (concave down)",
          "decreasing"
        ],
        "answer": 0,
        "timeLimit": 30
      }
    ]
  },
  {
    "id": "b2",
    "title": "Calculus II",
    "icon": "sigma",
    "steps": [
      {
        "type": "info",
        "title": "Integration as Accumulation",
        "content": "<p>If differentiation breaks a function down into tiny instant rates, <strong>integration</strong> puts those rates back together to calculate the accumulation of quantities.</p><p>An indefinite integral represents the family of antiderivatives: $$ \\int f(x)dx = F(x) + C \\quad \\text{where} \\quad F'(x) = f(x) $$</p><p>Here, $C$ is the constant of integration, representing the fact that shifting a function vertically does not change its derivative.</p>"
      },
      {
        "type": "info",
        "title": "The Fundamental Theorem of Calculus",
        "content": "<p>The <strong>definite integral</strong> computes the signed net area between a curve $f(x)$ and the x-axis over an interval $[a, b]$.</p><p>The Fundamental Theorem of Calculus connects definite integration with antiderivatives: $$ \\int_a^b f(x)dx = F(b) - F(a) $$</p><p>In probability, this theorem allows us to find the probability of a continuous variable falling between two values: $P(a \\leq X \\leq b) = \\int_a^b f(x)dx$.</p>"
      },
      {
        "type": "info",
        "title": "Integration by Parts",
        "content": "<p>When integrating the product of two functions, we use the formula for <strong>Integration by Parts</strong>, which is the integral version of the product rule:</p>$$ \\int u\\,dv = uv - \\int v\\,du $$</p><p><strong>Rule of thumb:</strong> Choose $u$ based on the acronym <strong>LIATE</strong> (Logarithmic, Inverse trig, Algebraic, Trigonometric, Exponential) for the easiest simplification.</p><p>This technique is essential for deriving the expected value and variance of distributions like the Exponential distribution.</p>"
      },
      {
        "type": "info",
        "title": "Improper Integrals and Infinity",
        "content": "<p>Because continuous random variables can take values all the way to infinity (e.g. lifetime of a component), we often evaluate <strong>improper integrals</strong>: $$ \\int_a^{\\infty} f(x)dx = \\lim_{t \\to \\infty} \\int_a^t f(x)dx $$</p><p>If the limit exists and is finite, the integral <strong>converges</strong>. For any valid probability density function, the integral over the entire domain must converge to exactly 1.</p>"
      },
      {
        "type": "quiz",
        "question": "What is $\\int (3x^2 - 2x) dx$?",
        "options": [
          "$x^3 - x^2 + C$",
          "$x^3 - 2x^2 + C$",
          "$3x^3 - x^2 + C$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "Evaluate the definite integral: $\\int_0^2 2x\\,dx$.",
        "options": [
          "$4$",
          "$2$",
          "$8$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "What is the integral of $e^{-x}$?",
        "options": [
          "$-e^{-x} + C$",
          "$e^{-x} + C$",
          "$-e^x + C$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "Find the integral: $\\int \\frac{1}{x} dx$ for $x > 0$.",
        "options": [
          "$\\ln(x) + C$",
          "$-1/x^2 + C$",
          "$x + C$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "Which technique is best to evaluate $\\int x e^x dx$?",
        "options": [
          "Integration by parts",
          "U-substitution",
          "Partial fractions"
        ],
        "answer": 0
      },
      {
        "type": "exam",
        "question": "Evaluate $\\int_1^3 3\\,dx$.",
        "options": [
          "$6$",
          "$3$",
          "$9$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Calculate $\\int_0^1 x^3 dx$.",
        "options": [
          "$1/4$",
          "$1/3$",
          "$1/2$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Find $\\int e^{2x} dx$.",
        "options": [
          "$\\frac{1}{2} e^{2x} + C$",
          "$2e^{2x} + C$",
          "$e^{2x} + C$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Evaluate the improper integral: $\\int_0^{\\infty} e^{-x} dx$.",
        "options": [
          "$1$",
          "$0$",
          "Infinity"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Find the antiderivative of $\\cos(x)$.",
        "options": [
          "$\\sin(x) + C$",
          "$-\\sin(x) + C$",
          "$\\cos(x) + C$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "What is $\\int_0^1 (e^x) dx$?",
        "options": [
          "$e - 1$",
          "$e$",
          "$1$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Integrate $\\int x^{-2} dx$.",
        "options": [
          "$-1/x + C$",
          "$1/x + C$",
          "$-2x^{-3} + C$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "What is $\\int_{-a}^a x\\,dx$ for a symmetric interval?",
        "options": [
          "$0$",
          "$a^2$",
          "$2a$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Evaluate $\\int_1^e \\frac{1}{x} dx$.",
        "options": [
          "$1$",
          "$e$",
          "$0$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Evaluate $\\int_0^1 (2x + 1) dx$.",
        "options": [
          "$2$",
          "$1$",
          "$3$"
        ],
        "answer": 0,
        "timeLimit": 30
      }
    ]
  },
  {
    "id": "b3",
    "title": "Set Axioms",
    "icon": "pie-chart",
    "steps": [
      {
        "type": "info",
        "title": "Sets, Outcomes, and Spaces",
        "content": "<p>Probability is built on set theory. The <strong>Sample Space</strong> (denoted by $\\Omega$) represents the set of all possible outcomes of a random experiment.</p><ul><li>An <strong>Event</strong> is a subset of the sample space ($A \\subseteq \\Omega$).</li><li>The <strong>Union</strong> $A \\cup B$ means event $A$ OR event $B$ occurs.</li><li>The <strong>Intersection</strong> $A \\cap B$ means event $A$ AND event $B$ occur simultaneously.</li><li>The <strong>Complement</strong> $A^c$ represents all outcomes in $\\Omega$ that are NOT in $A$.</li></ul>"
      },
      {
        "type": "info",
        "title": "De Morgan's Laws and Disjoint Sets",
        "content": "<p>When working with complex event unions and intersections, we use <strong>De Morgan's Laws</strong> to simplify expressions:</p><ul><li>$(A \\cup B)^c = A^c \\cap B^c$ (Not A or B is equivalent to Not A and Not B)</li><li>$(A \\cap B)^c = A^c \\cup B^c$ (Not both A and B is equivalent to Not A or Not B)</li></ul><p>Two events are <strong>disjoint</strong> (or mutually exclusive) if they cannot happen at the same time: $A \\cap B = \\emptyset$.</p>"
      },
      {
        "type": "info",
        "title": "The Axioms of Probability",
        "content": "<p>In 1933, Andrey Kolmogorov established the three basic mathematical axioms that all probability measures must satisfy:</p><ol><li><strong>Non-negativity:</strong> For any event $A$, $P(A) \\geq 0$.</li><li><strong>Normalization:</strong> The probability of the entire sample space is 1: $P(\\Omega) = 1$.</li><li><strong>Countable Additivity:</strong> If events $A_1, A_2, A_3, ...$ are pairwise disjoint, then: $$ P\\left(\\bigcup_{i=1}^{\\infty} A_i\\right) = \\sum_{i=1}^{\\infty} P(A_i) $$</li></ol>"
      },
      {
        "type": "info",
        "title": "Conditional Probability and Bayes' Theorem",
        "content": "<p>The probability of event $A$ occurring, given that event $B$ has already occurred, is called <strong>conditional probability</strong>:</p>$$ P(A|B) = \\frac{P(A \\cap B)}{P(B)} \\quad \\text{where } P(B) > 0 $$<p>From this definition, we derive <strong>Bayes' Theorem</strong>, which allows us to invert conditional probabilities:</p>$$ P(A|B) = \\frac{P(B|A)P(A)}{P(B)} $$</p>"
      },
      {
        "type": "quiz",
        "question": "What does $A \\cap B = \\emptyset$ mean?",
        "options": [
          "Events A and B are disjoint",
          "Event A is a subset of B",
          "Event B is a subset of A"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "According to De Morgan's Laws, $(A \\cap B)^c$ is equal to:",
        "options": [
          "$A^c \\cup B^c$",
          "$A^c \\cap B^c$",
          "$(A \\cup B)^c$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "If $P(A) = 0.4$ and $P(B) = 0.3$, and they are disjoint, find $P(A \\cup B)$.",
        "options": [
          "$0.7$",
          "$0.12$",
          "$0.1$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "The conditional probability formula $P(A|B)$ is defined as:",
        "options": [
          "$P(A \\cap B) / P(B)$",
          "$P(A) \\cdot P(B)$",
          "$P(A) / P(B)$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "What is $P(A^c)$ in terms of $P(A)$?",
        "options": [
          "$1 - P(A)$",
          "$1 / P(A)$",
          "$P(A) - 1$"
        ],
        "answer": 0
      },
      {
        "type": "exam",
        "question": "If $P(A) = 0.6$, what is the probability of the complement $P(A^c)$?",
        "options": [
          "$0.4$",
          "$0.6$",
          "$-0.6$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Can a probability value be 1.5?",
        "options": [
          "No, it must be between 0 and 1",
          "Yes, in continuous distributions",
          "Only if the sample space is infinite"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $A \\subseteq B$, then which of the following is always true?",
        "options": [
          "$P(A) \\leq P(B)$",
          "$P(A) \\geq P(B)$",
          "$P(A) + P(B) = 1$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "What is $P(\\emptyset)$?",
        "options": [
          "$0$",
          "$1$",
          "Undefined"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $P(A \\cap B) = 0.2$ and $P(B) = 0.8$, find $P(A|B)$.",
        "options": [
          "$0.25$",
          "$0.16$",
          "$0.4$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Events A and B are independent if and only if $P(A \\cap B) = $",
        "options": [
          "$P(A) P(B)$",
          "$P(A) + P(B)$",
          "$P(A|B)$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Simplify $(A^c)^c$.",
        "options": [
          "$A$",
          "$A^c$",
          "$\\emptyset$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "What is $P(A \\cup B)$ if A and B are NOT disjoint?",
        "options": [
          "$P(A) + P(B) - P(A \\cap B)$",
          "$P(A) + P(B)$",
          "$P(A) P(B)$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $P(A) = 0.5$ and events A and B are independent, find $P(A|B)$.",
        "options": [
          "$0.5$",
          "$P(B)$",
          "$0.25$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "The total probability theorem states that $P(A) = \\sum P(A|B_i)P(B_i)$ if $B_i$ form a ___ of the sample space.",
        "options": [
          "partition",
          "subset",
          "union"
        ],
        "answer": 0,
        "timeLimit": 30
      }
    ]
  }
];
const beginnerCourse = [
  {
    "id": "beg1",
    "title": "Density & Area",
    "icon": "activity",
    "steps": [
      {
        "type": "info",
        "title": "The Continuous Landscape",
        "content": "<p>In basic probability, we count outcomes. If you flip a coin, there are 2 outcomes. If you roll a die, there are 6. These are discrete.</p><p>But what if you measure the exact amount of rain tomorrow? Or the precise lifetime of a battery? The possible values are infinite and sit on a continuous scale.</p><ul><li>A <strong>continuous random variable</strong> is one that can take any real value in an interval.</li><li>Because there are infinitely many points, the probability of hitting any *single exact number* is zero: $P(X = 2.000...) = 0$.</li></ul>"
      },
      {
        "type": "info",
        "title": "The Probability Density Curve",
        "content": "<p>If the probability of hitting any exact point is zero, how do we measure probability? We use a <strong>Probability Density Function (PDF)</strong>, written as $f(x)$.</p><p>Think of $f(x)$ not as a probability, but as a \"relative likelihood\" curve.</p><ul><li>The height of the curve shows where the values are most dense.</li><li>To find actual probabilities, we look at the **area under the curve** over an interval.</li><li>The total area under the entire curve is always exactly 1.</li></ul>"
      },
      {
        "type": "info",
        "title": "Cumulative Distribution Function (CDF)",
        "content": "<p>The <strong>Cumulative Distribution Function</strong>, written as $F(x)$, is the running total of the probability up to a certain point $x$:</p>$$ F(x) = P(X \\leq x) $$</p><ul><li>As you go from left to right, $F(x)$ accumulates probability, starting at 0 (at $-\\infty$) and ending at 1 (at $+\\infty$).</li><li>The probability of landing in an interval is simply: $P(a < X \\leq b) = F(b) - F(a)$.</li></ul>"
      },
      {
        "type": "quiz",
        "question": "Why is $P(X = x) = 0$ for a continuous random variable?",
        "options": [
          "Because there are infinitely many possible values",
          "Because continuous variables are always zero",
          "Because f(x) is always zero"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "What is the total area under a valid PDF curve?",
        "options": [
          "$1$",
          "$100$",
          "Depends on the distribution"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "The Cumulative Distribution Function (CDF) measures:",
        "options": [
          "$P(X \\leq x)$",
          "$P(X = x)$",
          "$P(X > x)$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "If $F(x)$ is the CDF of X, what is $F(-\\infty)$?",
        "options": [
          "$0$",
          "$1$",
          "$-1$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "How do you find the probability $P(a < X \\leq b)$ using the CDF?",
        "options": [
          "$F(b) - F(a)$",
          "$F(a) + F(b)$",
          "$f(b) - f(a)$"
        ],
        "answer": 0
      },
      {
        "type": "exam",
        "question": "Which of the following is a continuous random variable?",
        "options": [
          "The exact waiting time for a bus",
          "The number of buses that arrive",
          "The bus ticket price"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If a density function is flat (constant) over an interval, the distribution is:",
        "options": [
          "Uniform",
          "Normal",
          "Exponential"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Can the value of a PDF $f(x)$ be greater than 1?",
        "options": [
          "Yes, it is density, not probability",
          "No, probability cannot exceed 1",
          "Only if the interval is negative"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "What is $F(+\\infty)$ for any valid CDF?",
        "options": [
          "$1$",
          "$0$",
          "Infinity"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "The derivative of the CDF $F(x)$ is equal to:",
        "options": [
          "The PDF $f(x)$",
          "The expected value",
          "The variance"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If the PDF of X is $f(x) = 1$ on $[0, 1]$ and 0 elsewhere, find $P(X < 0.5)$.",
        "options": [
          "$0.5$",
          "$1$",
          "$0.25$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "What is the relation between $P(X < c)$ and $P(X \\leq c)$ for a continuous random variable?",
        "options": [
          "They are equal",
          "$P(X < c) < P(X \\leq c)$",
          "$P(X < c) > P(X \\leq c)$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "The CDF of any random variable is always a ___ function.",
        "options": [
          "non-decreasing",
          "non-increasing",
          "symmetric"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "What is $P(X > x)$ in terms of the CDF $F(x)$?",
        "options": [
          "$1 - F(x)$",
          "$F(x)$",
          "$f(x)$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $X$ is a continuous random variable, can its PDF $f(x)$ be negative?",
        "options": [
          "No, it must be non-negative everywhere",
          "Yes, for negative values of x",
          "Yes, if the variance is negative"
        ],
        "answer": 0,
        "timeLimit": 30
      }
    ]
  },
  {
    "id": "beg2",
    "title": "Expectation",
    "icon": "calculator",
    "steps": [
      {
        "type": "info",
        "title": "Expectation: The Center of Mass",
        "content": "<p>The <strong>expected value</strong> $E(X)$ (also called the mean $\\mu$) is the long-term average outcome if you repeated the random experiment millions of times.</p><p>For a continuous variable, instead of summing, we integrate:</p>$$ E(X) = \\int_{-\\infty}^{\\infty} x f(x) dx $$</p><p>Geometrically, $E(X)$ represents the <strong>balance point</strong> or center of mass of the density curve.</p>"
      },
      {
        "type": "info",
        "title": "Variance: Measuring Spread",
        "content": "<p>While the expected value tells you where the center is, the <strong>variance</strong> $Var(X)$ measures how spread out the values are around that center.</p><p>If the variance is small, outcomes are tightly clustered near the mean. If it is large, they are widely spread.</p><p>The mathematical definition is: $Var(X) = E[(X - \\mu)^2]$, which simplifies to: $$ Var(X) = E(X^2) - [E(X)]^2 $$</p>"
      },
      {
        "type": "info",
        "title": "Standard Deviation: Interpretable Units",
        "content": "<p>Because variance squares the units (e.g., if $X$ is in meters, $Var(X)$ is in meters-squared), it is hard to interpret directly.</p><p>To fix this, we define the <strong>Standard Deviation</strong> (written as $\\sigma$) as the square root of the variance:</p>$$ \\sigma = \\sqrt{Var(X)} $$</p><p>This brings the spread back to the original units of $X$.</p>"
      },
      {
        "type": "quiz",
        "question": "What does the Expected Value represent geometrically?",
        "options": [
          "The balance point of the PDF curve",
          "The peak of the PDF curve",
          "The area under the PDF curve"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "Can Variance be negative?",
        "options": [
          "No, it is always $\\geq 0$ because it measures squared distances",
          "Yes, if the values of X are negative",
          "Yes, for asymmetric distributions"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "The formula for Standard Deviation is:",
        "options": [
          "The square root of Variance",
          "The square of Variance",
          "The Expected Value divided by Variance"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "If $Var(X) = 0$, what does this tell us about the random variable X?",
        "options": [
          "X is actually a constant (no randomness)",
          "X is symmetric",
          "X is undefined"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "If $E(X) = 2$ and $E(X^2) = 5$, what is $Var(X)$?",
        "options": [
          "$1$",
          "$3$",
          "$2.5$"
        ],
        "answer": 0
      },
      {
        "type": "exam",
        "question": "Calculate $E(3X)$ if $E(X) = 4$.",
        "options": [
          "$12$",
          "$4$",
          "$7$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "What is $Var(X + 5)$ in terms of $Var(X)$?",
        "options": [
          "$Var(X)$",
          "$Var(X) + 5$",
          "$Var(X) + 25$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Find $Var(2X)$ in terms of $Var(X)$.",
        "options": [
          "$4 Var(X)$",
          "$2 Var(X)$",
          "$Var(X)$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $Var(X) = 9$, what is the standard deviation $\\sigma$?",
        "options": [
          "$3$",
          "$9$",
          "$81$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Linearity: $E(2X - 3)$ if $E(X) = 5$ is:",
        "options": [
          "$7$",
          "$10$",
          "$13$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "For a constant $c$, what is $E(c)$?",
        "options": [
          "$c$",
          "$0$",
          "$1$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "For a constant $c$, what is $Var(c)$?",
        "options": [
          "$0$",
          "$c$",
          "$c^2$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $X$ is symmetric about 0, then what is $E(X)$ (if it exists)?",
        "options": [
          "$0$",
          "Positive",
          "Negative"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "What is the standard deviation of $Y = -X$?",
        "options": [
          "Same as X",
          "Negative of X",
          "$0$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Which measure of spread is in the same units as the random variable?",
        "options": [
          "Standard Deviation",
          "Variance",
          "Expected Value"
        ],
        "answer": 0,
        "timeLimit": 30
      }
    ]
  },
  {
    "id": "beg3",
    "title": "Joint Density",
    "icon": "layers",
    "steps": [
      {
        "type": "info",
        "title": "Entering Higher Dimensions",
        "content": "<p>Often, we want to look at more than one variable at the same time. For example, height and weight, or temperature and pressure.</p><p>A <strong>Random Vector</strong> $(X, Y)$ is a pair of random variables defined on the same sample space.</p><p>To describe their combined behavior, we use a <strong>Joint Probability Density Function</strong> $f(x,y)$, where the probability of falling inside a 2D region is the volume under the surface.</p>"
      },
      {
        "type": "info",
        "title": "Marginal Distributions: Collapsing Dimensions",
        "content": "<p>If we have the joint density $f(x,y)$ but we only care about $X$ on its own, we look at its <strong>marginal distribution</strong>.</p><p>We get the marginal density $f_X(x)$ by \"integrating out\" the other variable $Y$:</p>$$ f_X(x) = \\int_{-\\infty}^{\\infty} f(x,y)\\,dy $$</p><p>Think of this as projecting the 3D volume down into a 2D shadow along the x-axis.</p>"
      },
      {
        "type": "info",
        "title": "Independence of Random Variables",
        "content": "<p>Two continuous random variables $X$ and $Y$ are **independent** if knowing the value of one gives you absolutely no information about the likelihood of the other.</p><p>In terms of densities, they are independent if and only if the joint density is simply the product of the marginal densities for all points:</p>$$ f(x,y) = f_X(x) \\cdot f_Y(y) $$</p>"
      },
      {
        "type": "quiz",
        "question": "A Joint PDF $f(x,y)$ must integrate over all 2D space to:",
        "options": [
          "$1$",
          "$0$",
          "Infinity"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "How do you find the marginal PDF $f_Y(y)$ from the joint PDF $f(x,y)$?",
        "options": [
          "Integrate $f(x,y)$ with respect to $x$",
          "Integrate $f(x,y)$ with respect to $y$",
          "Differentiate $f(x,y)$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "If $X$ and $Y$ are independent, their joint PDF is:",
        "options": [
          "The product of their marginal PDFs",
          "The sum of their marginal PDFs",
          "$0$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "What shape must the support region of $(X,Y)$ be for them to be independent?",
        "options": [
          "A rectangular shape aligned with the axes",
          "Any circle or disk",
          "A triangle"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "Conditional probability $f(x|y)$ is the joint density $f(x,y)$ divided by:",
        "options": [
          "The marginal density $f_Y(y)$",
          "The marginal density $f_X(x)$",
          "$1$"
        ],
        "answer": 0
      },
      {
        "type": "exam",
        "question": "If $f(x,y) = 4xy$ on $[0,1] \\times [0,1]$, find the marginal $f_X(x)$.",
        "options": [
          "$2x$",
          "$2y$",
          "$1$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Can $X$ and $Y$ be independent if their support is a triangle like $0 < y < x < 1$?",
        "options": [
          "No, the boundaries depend on each other",
          "Yes, always",
          "Only if $f(x,y)$ is constant"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $X$ and $Y$ are independent, then $E(XY) = $",
        "options": [
          "$E(X)E(Y)$",
          "$E(X) + E(Y)$",
          "$0$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If the joint PDF is constant over a region, the distribution is:",
        "options": [
          "Jointly Uniform",
          "Jointly Normal",
          "Bivariate Exponential"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "The conditional PDF $f_{X|Y}(x|y)$ represents the distribution of X when Y is:",
        "options": [
          "fixed at value y",
          "random",
          "zero"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Double integration is used to calculate ___ for random vectors.",
        "options": [
          "probabilities of 2D regions",
          "1D expected values",
          "derivatives"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $X,Y$ are independent, is $E(X|Y) = E(X)$?",
        "options": [
          "Yes",
          "No",
          "Only if they are normal"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Which of the following describes the joint CDF $F(x,y)$?",
        "options": [
          "$P(X \\leq x, Y \\leq y)$",
          "$P(X \\leq x) + P(Y \\leq y)$",
          "$P(X > x, Y > y)$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $X, Y$ are independent and $f_X(x) = e^{-x}$, $f_Y(y) = e^{-y}$ for $x,y>0$, what is $f(x,y)$?",
        "options": [
          "$e^{-x-y}$",
          "$e^{-x} + e^{-y}$",
          "$e^{xy}$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "The marginal distribution of $X$ describes the behavior of $X$ ___ of $Y$.",
        "options": [
          "ignoring the value",
          "conditional on the value",
          "dependent on"
        ],
        "answer": 0,
        "timeLimit": 30
      }
    ]
  },
  {
    "id": "beg4",
    "title": "Correlation",
    "icon": "link",
    "steps": [
      {
        "type": "info",
        "title": "Covariance: Linear Co-movement",
        "content": "<p>When we study random vectors, we want to know if the variables are related. <strong>Covariance</strong> measures the linear relationship between two variables.</p><ul><li><strong>Positive Covariance:</strong> When $X$ is high, $Y$ tends to be high (e.g., height and weight).</li><li><strong>Negative Covariance:</strong> When $X$ is high, $Y$ tends to be low (e.g., speed and travel time).</li><li><strong>Zero Covariance:</strong> No linear relationship.</li></ul><p>The formula is: $Cov(X,Y) = E[(X - E(X))(Y - E(Y))] = E(XY) - E(X)E(Y)$.</p>"
      },
      {
        "type": "info",
        "title": "Correlation: Standardizing the Relationship",
        "content": "<p>Like variance, covariance is hard to read because its value depends on the units of $X$ and $Y$.</p><p>The <strong>Correlation Coefficient</strong> (denoted by $\\rho$) fixes this by dividing the covariance by the standard deviations of both variables:</p>$$ \\rho_{XY} = \\frac{Cov(X,Y)}{\\sigma_X \\sigma_Y} $$</p><p>Properties of $\\rho$:</p><ul><li>It is always between -1 and 1 ($-1 \\leq \\rho \\leq 1$).</li><li>$\\rho = 1$ means a perfect positive linear line.</li><li>$\\rho = -1$ means a perfect negative linear line.</li></ul>"
      },
      {
        "type": "info",
        "title": "Independence vs. Uncorrelation",
        "content": "<p>Here is a critical theorem you must remember:</p><blockquote><p>If $X$ and $Y$ are independent, then they are uncorrelated ($Cov(X,Y) = 0$ and $\\rho = 0$).</p></blockquote><p>However, <strong>the reverse is NOT true!</strong> Two variables can have zero correlation but still be highly dependent (for example, if they have a non-linear relationship like $Y = X^2$).</p>"
      },
      {
        "type": "quiz",
        "question": "What does a negative covariance tell us?",
        "options": [
          "When X is large, Y tends to be small",
          "When X is large, Y tends to be large",
          "X and Y are independent"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "The correlation coefficient $\\rho$ is always bounded by:",
        "options": [
          "$-1$ and $1$",
          "$0$ and $1$",
          "$-\\infty$ and $\\infty$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "If $X$ and $Y$ are independent, their covariance is:",
        "options": [
          "Always 0",
          "Always 1",
          "Positive"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "If $\\rho = 0$, does this mean $X$ and $Y$ are independent?",
        "options": [
          "No, they are only uncorrelated, they could have a non-linear relation",
          "Yes, always",
          "Only if they are uniform"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "What is $Cov(X,X)$?",
        "options": [
          "$Var(X)$",
          "$0$",
          "$E(X)$"
        ],
        "answer": 0
      },
      {
        "type": "exam",
        "question": "Calculate $Cov(X,Y)$ if $E(XY) = 8$, $E(X) = 2$, and $E(Y) = 3$.",
        "options": [
          "$2$",
          "$8$",
          "$5$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "What is $Var(X + Y)$ if $X$ and $Y$ are independent?",
        "options": [
          "$Var(X) + Var(Y)$",
          "$Var(X) + Var(Y) + 2Cov(X,Y)$",
          "$Var(X)Var(Y)$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "What is $Var(X - Y)$ if $X$ and $Y$ are independent?",
        "options": [
          "$Var(X) + Var(Y)$",
          "$Var(X) - Var(Y)$",
          "$Var(X) + Var(Y) - 2Cov(X,Y)$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Calculate $Cov(2X, 3Y)$ in terms of $Cov(X,Y)$.",
        "options": [
          "$6 Cov(X,Y)$",
          "$5 Cov(X,Y)$",
          "$2 Cov(X,Y)$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $Y = 3X + 2$, what is the correlation coefficient $\\rho_{XY}$?",
        "options": [
          "$1$",
          "$3$",
          "$0$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $Y = -2X - 5$, what is the correlation coefficient $\\rho_{XY}$?",
        "options": [
          "$-1$",
          "$1$",
          "$-2$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "What is $Cov(X, c)$ where $c$ is a constant?",
        "options": [
          "$0$",
          "$c$",
          "$Var(X)$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "General addition: $Var(X + Y) = $",
        "options": [
          "$Var(X) + Var(Y) + 2Cov(X,Y)$",
          "$Var(X) + Var(Y)$",
          "$Var(X) + Var(Y) - 2Cov(X,Y)$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If standard deviations are $\\sigma_X = 2, \\sigma_Y = 3$ and $Cov(X,Y) = 3$, find $\\rho$.",
        "options": [
          "$0.5$",
          "$1$",
          "$1.5$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Covariance is a ___ operator (linear in both arguments).",
        "options": [
          "bilinear",
          "monotone",
          "quadratic"
        ],
        "answer": 0,
        "timeLimit": 30
      }
    ]
  }
];
const mediumCourse = [
  {
    "id": "med1",
    "title": "PDF & CDF",
    "icon": "bar-chart",
    "steps": [
      {
        "type": "info",
        "title": "Verification of Probability Densities",
        "content": "<p>To prove that a function $f(x)$ is a mathematically valid Probability Density Function (PDF), it must pass two strict tests:</p><ul><li><strong>Non-negativity:</strong> $f(x) \\geq 0$ for all real numbers $x$.</li><li><strong>Normalization:</strong> The total integral over the entire real line must equal exactly 1: $$ \\int_{-\\infty}^{\\infty} f(x)\\,dx = 1 $$</li></ul><p>If a function has the correct shape but doesn't integrate to 1, we multiply it by a normalizing constant $c$.</p>"
      },
      {
        "type": "info",
        "title": "Deriving the CDF from the PDF",
        "content": "<p>To find the Cumulative Distribution Function $F(x)$ from a density function $f(x)$, we integrate $f(t)$ from negative infinity up to $x$:</p>$$ F(x) = \\int_{-\\infty}^x f(t)\\,dt $$</p><p>For piecewise functions, you must integrate systematically, adding up the accumulated areas across different intervals. The resulting CDF must be continuous everywhere, even if the PDF is not.</p>"
      },
      {
        "type": "info",
        "title": "Quantiles and Percentiles",
        "content": "<p>A <strong>quantile</strong> $x_p$ (where $0 < p < 1$) is the value of the random variable such that the probability of being less than or equal to $x_p$ is exactly $p$:</p>$$ F(x_p) = p \\implies x_p = F^{-1}(p) $$</p><ul><li>The **Median** is the $0.5$ quantile ($x_{0.5}$), splitting the distribution in half.</li><li>The **First Quartile** ($Q_1$) is the $0.25$ quantile, and the **Third Quartile** ($Q_3$) is the $0.75$ quantile.</li></ul>"
      },
      {
        "type": "quiz",
        "question": "Find the constant $c$ that makes $f(x) = c x^2$ a valid PDF on $[0, 3]$.",
        "options": [
          "$1/9$",
          "$3/27$",
          "$1/27$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "If $f(x) = e^{-x}$ for $x \\geq 0$, find the CDF $F(x)$ for $x \\geq 0$.",
        "options": [
          "$1 - e^{-x}$",
          "$e^{-x}$",
          "$1 + e^{-x}$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "The median of a continuous distribution satisfies which equation?",
        "options": [
          "$\\int_{-\\infty}^{m} f(x)dx = 0.5$",
          "$f(m) = 0.5$",
          "$F'(m) = 0.5$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "If the CDF $F(x) = x^2$ on $[0, 1]$, what is the PDF $f(x)$ on that interval?",
        "options": [
          "$2x$",
          "$x^3/3$",
          "$2$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "What is the $0.75$ quantile also known as?",
        "options": [
          "The third quartile ($Q_3$)",
          "The median",
          "The first quartile ($Q_1$)"
        ],
        "answer": 0
      },
      {
        "type": "exam",
        "question": "If $f(x) = 2x$ on $[0,1]$, what is $P(X \\leq 0.5)$?",
        "options": [
          "$0.25$",
          "$0.5$",
          "$0.75$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Let $f(x) = 1/3$ on $[1,4]$. Find the CDF $F(2)$.",
        "options": [
          "$1/3$",
          "$2/3$",
          "$0$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Find the median of $f(x) = 2x$ on $[0,1]$.",
        "options": [
          "$1/\\sqrt{2}$",
          "$0.5$",
          "$0.25$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Find the constant $c$ for $f(x) = c(1-x)$ on $[0,1]$.",
        "options": [
          "$2$",
          "$1$",
          "$0.5$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $F(x) = 1 - 1/x^2$ for $x \\geq 1$, find $f(x)$.",
        "options": [
          "$2/x^3$",
          "$-2/x^3$",
          "$1/x^2$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "What is $P(1 < X < 2)$ if $F(x) = x^3/8$ on $[0,2]$?",
        "options": [
          "$7/8$",
          "$1/8$",
          "$1/2$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Find the $0.25$ quantile of $F(x) = x^2$ on $[0,1]$.",
        "options": [
          "$0.5$",
          "$0.25$",
          "$1/16$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If a PDF is $f(x) = 1.5 \\sqrt{x}$ on $[0, 1]$, what is $F(x)$?",
        "options": [
          "$x^{1.5}$",
          "$x^{0.5}$",
          "$1.5 x^{1.5}$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Find the median of a uniform distribution $U(a,b)$.",
        "options": [
          "$(a+b)/2$",
          "$(b-a)/2$",
          "$ab/2$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $F(c) = 0.9$, then $P(X > c) = $",
        "options": [
          "$0.1$",
          "$0.9$",
          "$0$"
        ],
        "answer": 0,
        "timeLimit": 30
      }
    ]
  },
  {
    "id": "med2",
    "title": "Moments & MGFs",
    "icon": "calculator",
    "steps": [
      {
        "type": "info",
        "title": "The Law of the Unconscious Statistician (LOTUS)",
        "content": "<p>If we want to find the expected value of a function of a random variable, say $g(X)$, we don't need to find the density of $g(X)$ first.</p><p>Instead, we use <strong>LOTUS</strong>, which states:</p>$$ E(g(X)) = \\int_{-\\infty}^{\\infty} g(x) f(x) dx $$</p><p>This is a major shortcut in mathematical probability.</p>"
      },
      {
        "type": "info",
        "title": "Symmetric Densities and Simplification",
        "content": "<p>If a density function $f(x)$ is symmetric around a point $c$ (meaning $f(c - x) = f(c + x)$), and if $E(X)$ exists, then:</p>$$ E(X) = c $$</p><p>Furthermore, the integral of an odd function symmetric around 0 is zero, which allows us to simplify calculations instantly.</p>"
      },
      {
        "type": "info",
        "title": "Moment Generating Functions (MGF)",
        "content": "<p>The <strong>Moment Generating Function</strong> $M_X(t)$ is a transform method defined as:</p>$$ M_X(t) = E(e^{tX}) = \\int_{-\\infty}^{\\infty} e^{tx} f(x) dx $$</p><p>We call it \"moment generating\" because taking derivatives at $t=0$ yields the moments of the distribution: $M'_X(0) = E(X)$ and $M''_X(0) = E(X^2)$.</p>"
      },
      {
        "type": "quiz",
        "question": "According to LOTUS, $E(X^2)$ is equal to:",
        "options": [
          "$\\int x^2 f(x) dx$",
          "$[E(X)]^2$",
          "$\\int x f(x) dx$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "If $f(x)$ is symmetric around 0, then $\\int_{-\\infty}^{\\infty} x f(x)dx$ is:",
        "options": [
          "$0$",
          "$1$",
          "Undefined"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "The first derivative of the MGF $M_X(t)$ evaluated at $t=0$ gives:",
        "options": [
          "The expected value $E(X)$",
          "The variance $Var(X)$",
          "The second moment $E(X^2)$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "How is variance computed from the moments of X?",
        "options": [
          "$E(X^2) - [E(X)]^2$",
          "$E(X^2) + [E(X)]^2$",
          "$E(X^2) - E(X)$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "If $M_X(t) = e^{2t + 4t^2}$, what is $E(X)$?",
        "options": [
          "$2$",
          "$8$",
          "$4$"
        ],
        "answer": 0
      },
      {
        "type": "exam",
        "question": "If $f(x) = 2x$ on $[0,1]$, find $E(X)$.",
        "options": [
          "$2/3$",
          "$1/2$",
          "$1/3$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "For the same density $f(x) = 2x$ on $[0,1]$, find $E(X^2)$.",
        "options": [
          "$1/2$",
          "$1/3$",
          "$2/3$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Using the previous answers, find $Var(X)$ for $f(x) = 2x$ on $[0,1]$.",
        "options": [
          "$1/18$",
          "$1/12$",
          "$1/9$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Find $E(X)$ for $U(a,b)$.",
        "options": [
          "$(a+b)/2$",
          "$(b-a)/2$",
          "$(b-a)^2/12$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Find the variance of $U(a,b)$.",
        "options": [
          "$(b-a)^2/12$",
          "$(b-a)/12$",
          "$(a+b)^2/12$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $E(X) = 3$ and $Var(X) = 2$, find $E(X^2)$.",
        "options": [
          "$11$",
          "$7$",
          "$13$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $M_X(t)$ is the MGF of X, what is $M_X(0)$?",
        "options": [
          "$1$",
          "$0$",
          "Depends on X"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Find $E(e^{3X})$ if the MGF of X is $M_X(t)$.",
        "options": [
          "$M_X(3)$",
          "$3 M_X(0)$",
          "$M_X'(3)$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "The second derivative of $M_X(t)$ at $t=0$ yields:",
        "options": [
          "$E(X^2)$",
          "$Var(X)$",
          "$[E(X)]^2$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $Y = aX + b$, the MGF $M_Y(t)$ is:",
        "options": [
          "$e^{bt} M_X(at)$",
          "$a M_X(t) + b$",
          "$e^{at} M_X(bt)$"
        ],
        "answer": 0,
        "timeLimit": 30
      }
    ]
  },
  {
    "id": "med3",
    "title": "Double Integrals",
    "icon": "grid",
    "steps": [
      {
        "type": "info",
        "title": "Double Integration for Joint Densities",
        "content": "<p>To find probabilities of 2D regions for a random vector $(X,Y)$, we must evaluate double integrals of the joint density $f(x,y)$:</p>$$ P((X,Y) \\in D) = \\iint_D f(x,y)\\,dx\\,dy $$</p><p>The order of integration matters. Carefully draw the boundaries of region $D$ before setting up your limits.</p>"
      },
      {
        "type": "info",
        "title": "Conditional Expectations",
        "content": "<p>Just as we have conditional densities, we can compute the expected value of $X$ given that $Y$ is fixed at a certain value $y$:</p>$$ E(X|Y=y) = \\int_{-\\infty}^{\\infty} x f_{X|Y}(x|y)\\,dx $$</p><p>Note that $E(X|Y=y)$ is a number, but if we treat the condition as a random variable $Y$, then $E(X|Y)$ is itself a random variable (a function of $Y$).</p>"
      },
      {
        "type": "info",
        "title": "Independence Proofs",
        "content": "<p>To prove two continuous random variables are independent:</p><ol><li>Calculate the marginals $f_X(x)$ and $f_Y(y)$ from the joint density $f(x,y)$.</li><li>Check if $f(x,y) = f_X(x) \\cdot f_Y(y)$ for all points.</li><li>Verify that the support region is rectangular. If the boundaries of $y$ depend on $x$ (e.g. $0 < y < x < 1$), they are dependent.</li></ol>"
      },
      {
        "type": "quiz",
        "question": "To find the marginal $f_Y(y)$, we integrate the joint PDF over:",
        "options": [
          "All values of $x$ (from $-\\infty$ to $\\infty$)",
          "All values of $y$",
          "Both $x$ and $y$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "If $f(x,y) = 2$ on the triangle $0 < x < y < 1$, are they independent?",
        "options": [
          "No, because the support boundary of $x$ depends on $y$",
          "Yes, because the density is constant",
          "Only if the covariance is zero"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "The conditional expectation $E(X|Y)$ is:",
        "options": [
          "A random variable that is a function of Y",
          "A constant number",
          "A function of X"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "If $X$ and $Y$ are independent, the conditional density $f(x|y)$ is:",
        "options": [
          "Equal to the marginal density $f_X(x)$",
          "$0$",
          "$f_X(x) / f_Y(y)$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "What is the double integral of $f(x,y) = x+y$ on $[0,1] \\times [0,1]$?",
        "options": [
          "$1$",
          "$2$",
          "$0.5$"
        ],
        "answer": 0
      },
      {
        "type": "exam",
        "question": "If $f(x,y) = c$ on $[0,2] \\times [0,3]$, find $c$.",
        "options": [
          "$1/6$",
          "$1/5$",
          "$1$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Let $f(x,y) = x+y$ on $[0,1]^2$. Find the marginal $f_X(x)$.",
        "options": [
          "$x + 1/2$",
          "$x + y$",
          "$1/2$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $f(x,y) = e^{-x-y}$ for $x,y > 0$, are X and Y independent?",
        "options": [
          "Yes",
          "No",
          "Only if $x=y$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Evaluate the conditional density $f(x|y)$ if $f(x,y)=e^{-x-y}$ for $x,y>0$.",
        "options": [
          "$e^{-x}$",
          "$e^{-y}$",
          "$e^{-x-y}$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Calculate $E(XY)$ if $f(x,y)=4xy$ on $[0,1]^2$.",
        "options": [
          "$4/9$",
          "$1/4$",
          "$4/5$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $X,Y$ are independent and $E(X)=2, E(Y)=3$, find $E(XY)$.",
        "options": [
          "$6$",
          "$5$",
          "$0$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Find $E(X|Y=y)$ if $X,Y$ are independent and $E(X)=4$.",
        "options": [
          "$4$",
          "$4y$",
          "$0$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Marginals of $(X,Y)$ are $f_X, f_Y$. Joint CDF is $F(x,y)$. If independent, $F(x,y) = $",
        "options": [
          "$F_X(x)F_Y(y)$",
          "$F_X(x)+F_Y(y)$",
          "$1$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $f(x,y) = 2$ on $0 < x < y < 1$, find the marginal $f_Y(y)$.",
        "options": [
          "$2y$",
          "$2(1-y)$",
          "$1$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Using the marginal $f_Y(y) = 2y$ on $[0,1]$, find the conditional $f(x|y)$ on $0 < x < y$.",
        "options": [
          "$1/y$",
          "$2/y$",
          "$y$"
        ],
        "answer": 0,
        "timeLimit": 30
      }
    ]
  },
  {
    "id": "med4",
    "title": "Covariance Rules",
    "icon": "link",
    "steps": [
      {
        "type": "info",
        "title": "The Algebraic Rules of Covariance",
        "content": "<p>Covariance is a bilinear operator. This means it behaves like multiplication when you expand it:</p><ul><li>$Cov(X+Y, Z) = Cov(X,Z) + Cov(Y,Z)$</li><li>$Cov(aX, bY) = ab \\cdot Cov(X,Y)$</li><li>$Cov(X, y) = 0$ (covariance with any constant is zero)</li></ul><p>Using these rules, you can decompose complex expressions without integrating.</p>"
      },
      {
        "type": "info",
        "title": "The Variance of Sums",
        "content": "<p>The variance of the sum of two random variables is not just the sum of their variances, unless they are uncorrelated:</p>$$ Var(X + Y) = Var(X) + Var(Y) + 2Cov(X,Y) $$</p><p>For the difference of two variables, the covariance term is subtracted:</p>$$ Var(X - Y) = Var(X) + Var(Y) - 2Cov(X,Y) $$</p>"
      },
      {
        "type": "info",
        "title": "The Boundedness of Correlation",
        "content": "<p>Using the Cauchy-Schwarz Inequality, we can prove that the correlation coefficient $\\rho$ is strictly bounded:</p>$$ |Cov(X,Y)| \\leq \\sigma_X \\sigma_Y \\implies -1 \\leq \\rho \\leq 1 $$</p><p>If $|\\rho| = 1$, then $X$ and $Y$ have a perfect linear deterministic relationship ($Y = aX + b$).</p>"
      },
      {
        "type": "quiz",
        "question": "Expand $Cov(2X + 3, Y)$.",
        "options": [
          "$2 Cov(X,Y)$",
          "$2 Cov(X,Y) + 3$",
          "$6 Cov(X,Y)$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "If $X$ and $Y$ are negatively correlated, then $Var(X + Y)$ is:",
        "options": [
          "Smaller than $Var(X) + Var(Y)$",
          "Larger than $Var(X) + Var(Y)$",
          "Equal to $Var(X) + Var(Y)$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "What does $\\rho = 1$ mean?",
        "options": [
          "Perfect positive linear relationship",
          "No relationship",
          "Perfect negative linear relationship"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "Expand $Cov(X+Y, X-Y)$.",
        "options": [
          "$Var(X) - Var(Y)$",
          "$Var(X) + Var(Y)$",
          "$0$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "If $Var(X) = 4$ and $Var(Y) = 9$, what is the maximum possible value of $|Cov(X,Y)|$?",
        "options": [
          "$6$",
          "$13$",
          "$36$"
        ],
        "answer": 0
      },
      {
        "type": "exam",
        "question": "If $Var(X)=4, Var(Y)=9$, and they are independent, find $Var(X+Y)$.",
        "options": [
          "$13$",
          "$5$",
          "$25$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $Var(X)=4, Var(Y)=9$, and they are independent, find $Var(X-Y)$.",
        "options": [
          "$13$",
          "$5$",
          "$-5$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $Var(X)=4, Var(Y)=9, Cov(X,Y)=2$, find $Var(X+Y)$.",
        "options": [
          "$17$",
          "$13$",
          "$15$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $Var(X)=4, Var(Y)=9, Cov(X,Y)=2$, find $Var(X-Y)$.",
        "options": [
          "$9$",
          "$13$",
          "$11$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Calculate $Cov(3X - 1, 4Y + 2)$ if $Cov(X,Y) = 2$.",
        "options": [
          "$24$",
          "$8$",
          "$12$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $Var(X) = 1$ and $Y = -2X + 3$, find $Cov(X,Y)$.",
        "options": [
          "$-2$",
          "$2$",
          "$0$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Find the correlation $\\rho$ if $Var(X)=1, Var(Y)=4, Cov(X,Y)=-1$.",
        "options": [
          "$-0.5$",
          "$-1$",
          "$-0.25$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $Var(X) = Var(Y)$ and $Cov(X,Y) = 0$, find $Cov(X+Y, X-Y)$.",
        "options": [
          "$0$",
          "$2 Var(X)$",
          "$Var(X)$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $Y = aX + b$ with $a > 0$, the correlation coefficient is:",
        "options": [
          "$1$",
          "$-1$",
          "$a$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $Y = aX + b$ with $a < 0$, the correlation coefficient is:",
        "options": [
          "$-1$",
          "$1$",
          "$a$"
        ],
        "answer": 0,
        "timeLimit": 30
      }
    ]
  }
];
const advancedCourse = [
  {
    "id": "adv1",
    "title": "Transformations",
    "icon": "activity",
    "steps": [
      {
        "type": "info",
        "title": "The Jacobian Method for Bivariate Transformations",
        "content": "<p>When we transform a pair of random variables $(X,Y)$ into a new pair $(U,V)$ using one-to-one functions, we find the joint density $f_{U,V}(u,v)$ using the <strong>Jacobian determinant</strong>.</p><p>Let $x = h_1(u,v)$ and $y = h_2(u,v)$ be the inverse transformations. The Jacobian matrix is defined as:</p>$$ J = \\begin{pmatrix} \\frac{\\partial x}{\\partial u} & \\frac{\\partial x}{\\partial v} \\\\ \\frac{\\partial y}{\\partial u} & \\frac{\\partial y}{\\partial v} \\end{pmatrix} $$</p><p>The joint PDF of the transformed variables is then: $$ f_{U,V}(u,v) = f_{X,Y}(h_1(u,v), h_2(u,v)) \\cdot |\\det(J)| $$</p>"
      },
      {
        "type": "info",
        "title": "Advanced 1D Transformations: The CDF Technique",
        "content": "<p>For a non-monotone transformation $Y = g(X)$ (such as $Y = X^2$), we cannot use the standard derivative formula directly. Instead, we must go back to first principles using the CDF method:</p><ol><li>Write the CDF of Y: $F_Y(y) = P(Y \\leq y) = P(g(X) \\leq y)$.</li><li>Express this event in terms of X. For $Y = X^2$, this is $P(-\\sqrt{y} \\leq X \\leq \\sqrt{y}) = F_X(\\sqrt{y}) - F_X(-\\sqrt{y})$.</li><li>Differentiate $F_Y(y)$ with respect to $y$ to get the PDF $f_Y(y)$.</li></ol>"
      },
      {
        "type": "info",
        "title": "MGF Uniqueness Theorem & Convolution Proofs",
        "content": "<p>The <strong>uniqueness theorem of MGFs</strong> states that if two random variables have MGFs that match on an open interval around 0, then they have exactly the same probability distribution.</p><p>This allows us to prove that the sum of independent normal variables is also normal: $$ M_{X+Y}(t) = M_X(t)M_Y(t) = e^{\\mu_1 t + \\sigma_1^2 t^2/2} \\cdot e^{\\mu_2 t + \\sigma_2^2 t^2/2} = e^{(\\mu_1+\\mu_2)t + (\\sigma_1^2+\\sigma_2^2)t^2/2} $$</p><p>By matching MGFs, $X+Y \\sim N(\\mu_1+\\mu_2, \\sigma_1^2+\\sigma_2^2)$ without doing convolution integrals.</p>"
      },
      {
        "type": "quiz",
        "question": "What is the Jacobian determinant used for in probability?",
        "options": [
          "Bivariate transformation of random variables",
          "Calculating expected value",
          "Proving independence"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "If $Y = X^2$ where $X \\sim N(0,1)$, what distribution does $Y$ follow?",
        "options": [
          "Chi-squared with 1 degree of freedom ($\\chi^2_1$)",
          "Normal $N(0,1)$",
          "Exponential"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "If $X$ and $Y$ are independent, the MGF of $X+Y$ is:",
        "options": [
          "The product of their MGFs",
          "The sum of their MGFs",
          "The composite of their MGFs"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "The Jacobian determinant represents the ratio of:",
        "options": [
          "Area/volume change under transformation",
          "Marginal densities",
          "Expected values"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "Which distribution is defined as the sum of squared standard normal variables?",
        "options": [
          "Chi-squared",
          "Gamma",
          "Log-normal"
        ],
        "answer": 0
      },
      {
        "type": "exam",
        "question": "If $X \\sim Exp(\\lambda)$ and $Y = 3X$, find the PDF of $Y$.",
        "options": [
          "$\\frac{\\lambda}{3} e^{-\\frac{\\lambda y}{3}}$",
          "$3\\lambda e^{-3\\lambda y}$",
          "$\\lambda e^{-\\lambda y}$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Find the MGF of $X+Y$ if $M_X(t) = e^{2t^2}$ and $M_Y(t) = e^{3t^2}$ are independent.",
        "options": [
          "$e^{5t^2}$",
          "$e^{6t^2}$",
          "$e^{2.5t^2}$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Let $X \\sim U(0,1)$. Find the PDF of $Y = -\\ln(X)$.",
        "options": [
          "$e^{-y}$ for $y > 0$",
          "$1/y$ for $y > 0$",
          "$e^{-y/2}$ for $y > 0$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "The MGF of $N(0,1)$ is $M_Z(t) = e^{t^2/2}$. Find the MGF of $X = 3Z + 2$.",
        "options": [
          "$e^{2t + 9.5t^2}$",
          "$e^{2t + 4.5t^2}$",
          "$e^{3t + 2t^2}$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $Y = e^X$ and $X \\sim N(\\mu, \\sigma^2)$, what is the distribution of Y?",
        "options": [
          "Log-normal",
          "Exponential",
          "Chi-squared"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "What is the Jacobian determinant of $u = x+y, v = x-y$?",
        "options": [
          "$-2$",
          "$2$",
          "$1$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $X$ and $Y$ are iid $U(0,1)$, what is the PDF of $Z = X+Y$ on $[0,1]$?",
        "options": [
          "$z$",
          "$2-z$",
          "$1$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $X \\sim N(0,1)$, what is $E(X^3)$?",
        "options": [
          "$0$",
          "$3$",
          "$1.5$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "The convolution formula $f_Z(z) = \\int f_X(z-y)f_Y(y)dy$ is used for sum of ___ variables.",
        "options": [
          "independent",
          "dependent",
          "any"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $M_X(t) = (1-t)^{-3}$, find the mean $E(X)$.",
        "options": [
          "$3$",
          "$1/3$",
          "$9$"
        ],
        "answer": 0,
        "timeLimit": 30
      }
    ]
  },
  {
    "id": "adv2",
    "title": "Tower Property",
    "icon": "trending-up",
    "steps": [
      {
        "type": "info",
        "title": "The Tower Property of Conditional Expectation",
        "content": "<p>The **Tower Property** (or Law of Total Expectation) states that the expected value of a conditional expected value is simply the unconditional expected value:</p>$$ E[E(Y|X)] = E(Y) $$</p><p>This is extremely powerful: to calculate $E(Y)$, we can first calculate the conditional expectation $E(Y|X)$ (which collapses the randomness of $Y$ down to a function of $X$), and then take the expected value of that function with respect to $X$.</p>"
      },
      {
        "type": "info",
        "title": "The Law of Total Variance",
        "content": "<p>Just as we can decompose expectations, we can decompose variance using the **Law of Total Variance** (also called the Eve's Law):</p>$$ Var(Y) = E[Var(Y|X)] + Var[E(Y|X)] $$</p><ul><li>$E[Var(Y|X)]$: The average variance left over in $Y$ after we learn $X$.</li><li>$Var[E(Y|X)]$: The variance in our predictions of $Y$ based on $X$.</li></ul>"
      },
      {
        "type": "info",
        "title": "Conditional Variance as a Random Variable",
        "content": "<p>The conditional variance $Var(Y|X)$ is defined as:</p>$$ Var(Y|X) = E[(Y - E(Y|X))^2 | X] = E(Y^2|X) - [E(Y|X)]^2 $$</p><p>Like conditional expectation, $Var(Y|X)$ is a random variable that is a function of $X$. It measures the uncertainty remaining in $Y$ for any given value of $X$.</p>"
      },
      {
        "type": "quiz",
        "question": "The Tower Property states that $E[E(Y|X)] = $",
        "options": [
          "$E(Y)$",
          "$E(X)$",
          "$E(XY)$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "In the Law of Total Variance, $Var(Y)$ is split into how many terms?",
        "options": [
          "Two terms: the mean of the conditional variance and the variance of the conditional mean",
          "Three terms",
          "Only one term"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "If $X$ and $Y$ are independent, what is $Var(Y|X)$?",
        "options": [
          "$Var(Y)$",
          "$0$",
          "$Var(X)$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "The term $Var[E(Y|X)]$ represents:",
        "options": [
          "The variance in Y explained by X",
          "The unexplained variance in Y",
          "The joint covariance"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "Is $E(Y|X)$ a constant number?",
        "options": [
          "No, it is a random variable because it depends on the random outcome of X",
          "Yes, always",
          "Only if X and Y are independent"
        ],
        "answer": 0
      },
      {
        "type": "exam",
        "question": "If $E(Y|X) = 2X + 1$ and $E(X) = 3$, find $E(Y)$ using the tower property.",
        "options": [
          "$7$",
          "$6$",
          "$8$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $Var(Y|X) = 4$ and $E(Y|X) = 3X$, with $Var(X) = 2$, find $Var(Y)$.",
        "options": [
          "$22$",
          "$10$",
          "$18$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Find $E(Y)$ if $Y|X \\sim N(X, 1)$ and $X \\sim U(0,2)$.",
        "options": [
          "$1$",
          "$2$",
          "$0.5$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Find the unconditional variance $Var(Y)$ if $Y|X \\sim N(X, 4)$ and $X \\sim U(0,6)$ (recall $Var(U) = L^2/12$).",
        "options": [
          "$7$",
          "$10$",
          "$4$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $X$ and $Y$ are independent, what is $E(Y|X)$?",
        "options": [
          "$E(Y)$",
          "$E(X)$",
          "$E(XY)$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $Var(E(Y|X)) = 0$, what does this imply?",
        "options": [
          "The conditional mean of Y given X is constant",
          "X and Y are independent",
          "The variance of Y is zero"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Find $E(Y^2)$ if $E[E(Y^2|X)] = 15$.",
        "options": [
          "$15$",
          "$225$",
          "Need more info"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "What is $E(X \\cdot E(Y|X))$ equivalent to?",
        "options": [
          "$E(XY)$",
          "$E(X)E(Y)$",
          "$E(X^2Y)$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $Y = X^2$, what is $E(Y|X)$?",
        "options": [
          "$X^2$",
          "$X$",
          "$E(X^2)$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $Y = X^2$, what is $Var(Y|X)$?",
        "options": [
          "$0$",
          "$Var(X)$",
          "$X^4$"
        ],
        "answer": 0,
        "timeLimit": 30
      }
    ]
  },
  {
    "id": "adv3",
    "title": "Order Stats",
    "icon": "layers",
    "steps": [
      {
        "type": "info",
        "title": "The Distributions of Order Statistics",
        "content": "<p>Given $n$ independent and identically distributed (iid) random variables $X_1, X_2, ..., X_n$ with CDF $F(x)$ and PDF $f(x)$, we can sort them in ascending order:</p>$$ X_{(1)} \\leq X_{(2)} \\leq ... \\leq X_{(n)} $$</p><ul><li>$X_{(1)} = \\min(X_i)$ is the **first order statistic**.</li><li>$X_{(n)} = \\max(X_i)$ is the **nth order statistic**.</li></ul>"
      },
      {
        "type": "info",
        "title": "CDF of the Maximum and Minimum",
        "content": "<p>The distributions of the maximum and minimum are derived using basic set properties:</p><ul><li><strong>For the Maximum:</strong> The maximum is $\\leq x$ if and only if ALL variables are $\\leq x$:$$ F_{X_{(n)}}(x) = [F(x)]^n $$</li><li><strong>For the Minimum:</strong> The minimum is $> x$ if and only if ALL variables are $> x$:$$ F_{X_{(1)}}(x) = 1 - [1 - F(x)]^n $$</li></ul><p>Differentiating these CDFs gives their respective density functions.</p>"
      },
      {
        "type": "info",
        "title": "The Central Limit Theorem (CLT)",
        "content": "<p>The **Central Limit Theorem** is the foundational theorem of statistics. It states that if you take the sum (or average) of a large number $n$ of independent and identically distributed random variables, the distribution of that sum/average converges to a **Normal Distribution**, regardless of the original distribution of the variables.</p><p>If $X_i$ have mean $\\mu$ and variance $\\sigma^2$, then for large $n$ (usually $n \\geq 30$):$$ \\bar{X}_n \\approx N\\left(\\mu, \\frac{\\sigma^2}{n}\\right) \\quad \\text{and} \\quad \\sum X_i \\approx N(n\\mu, n\\sigma^2) $$</p>"
      },
      {
        "type": "quiz",
        "question": "What is $X_{(1)}$ in a sample of size $n$?",
        "options": [
          "The sample minimum",
          "The sample maximum",
          "The sample median"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "What is the CDF of the sample maximum $X_{(n)}$ for $n$ iid variables with CDF $F(x)$?",
        "options": [
          "$[F(x)]^n$",
          "$1 - [1-F(x)]^n$",
          "$n F(x)$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "The Central Limit Theorem states that the sample mean converges to what distribution as $n \\to \\infty$?",
        "options": [
          "Normal distribution",
          "Uniform distribution",
          "Exponential distribution"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "How large does a sample size $n$ typically need to be for the CLT to apply safely?",
        "options": [
          "$n \\geq 30$",
          "$n \\geq 5$",
          "$n \\geq 1000$"
        ],
        "answer": 0
      },
      {
        "type": "quiz",
        "question": "What is the standard error (standard deviation of the sample mean $\\bar{X}_n$)?",
        "options": [
          "$\\sigma / \\sqrt{n}$",
          "$\\sigma^2 / n$",
          "$\\sigma$"
        ],
        "answer": 0
      },
      {
        "type": "exam",
        "question": "Find the CDF of the maximum of 3 iid $U(0,1)$ variables on $[0,1]$.",
        "options": [
          "$x^3$",
          "$1 - (1-x)^3$",
          "$3x$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Find the PDF of the maximum of 3 iid $U(0,1)$ variables on $[0,1]$ by differentiating the CDF.",
        "options": [
          "$3x^2$",
          "$3(1-x)^2$",
          "$1$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Find the CDF of the minimum of 2 iid $U(0,1)$ variables on $[0,1]$.",
        "options": [
          "$1 - (1-x)^2$",
          "$x^2$",
          "$2x$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Find the PDF of the minimum of 2 iid $U(0,1)$ variables on $[0,1]$ by differentiating the CDF.",
        "options": [
          "$2(1-x)$",
          "$2x$",
          "$1$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $X_i$ are iid with mean 10 and variance 4, find the variance of the sample average $\\bar{X}_{100}$.",
        "options": [
          "$0.04$",
          "$0.4$",
          "$4$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "According to the CLT, the sum of 100 iid variables with mean 2 and variance 9 is approximately:",
        "options": [
          "$N(200, 900)$",
          "$N(2, 0.09)$",
          "$N(200, 90)$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "If $X_{(n)}$ has CDF $F(x)^n$, the PDF is:",
        "options": [
          "$n F(x)^{n-1} f(x)$",
          "$n f(x)^{n-1}$",
          "$n F(x)^{n-1}$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "Which theorem guarantees that the sample average converges to the true mean almost surely?",
        "options": [
          "Strong Law of Large Numbers",
          "Central Limit Theorem",
          "Bayes' Theorem"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "As $n \\to \\infty$, the variance of the sample average $\\bar{X}_n$ approaches:",
        "options": [
          "$0$",
          "Infinity",
          "$\\sigma^2$"
        ],
        "answer": 0,
        "timeLimit": 30
      },
      {
        "type": "exam",
        "question": "For $n$ iid exponential variables $Exp(\\lambda)$, the minimum $X_{(1)}$ is distributed as:",
        "options": [
          "$Exp(n\\lambda)$",
          "$Exp(\\lambda/n)$",
          "$Gamma(n, \\lambda)$"
        ],
        "answer": 0,
        "timeLimit": 30
      }
    ]
  }
];

// Everything the app reads. app.js still accepts the old
// window.allCourseData / window.COURSE_SCHEDULE globals, but new courses should use this.
const COURSE_CONFIG = {
  courseName: "Probability L2",
  back: backCourse,
  beginner: beginnerCourse,
  medium: mediumCourse,
  advanced: advancedCourse,
  // Optional study plan, shown in the Calendar view when no target date is picked:
  // { day: "Mon 19 May", course: "Back Knowledge", module: "Calculus I", hours: 2, rest: false }
  schedule: []
};
