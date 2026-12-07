// ============================================
// AXES COURSE DATA (PROFESSIONAL PROBABILITY)
// ============================================
const backCourse = [
  {
    "id": "b1",
    "title": "Calculus I",
    "icon": "radical",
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
        "type": "example",
        "title": "Chain rule step by step",
        "problem": "<p>Differentiate $f(x) = (x^2 + 1)^5$.</p>",
        "solution": [
          "Spot the layers: outer function $u^5$, inner function $u = x^2 + 1$.",
          "Differentiate the outer layer and keep the inside: $5(x^2+1)^4$.",
          "Multiply by the derivative of the inside, $2x$, because the inside changes too."
        ],
        "result": "$f'(x) = 10x(x^2+1)^4$"
      },
      {
        "type": "info",
        "title": "Critical Points and Optimization",
        "content": "<p>A <strong>critical point</strong> of a function $f(x)$ occurs where its derivative is zero ($f'(x) = 0$) or undefined. In probability, we find critical points to locate the <em>mode</em> of a distribution (the point of maximum density).</p><ul><li>If $f'(x_0) = 0$ and $f''(x_0) < 0$, then $x_0$ is a <strong>local maximum</strong>.</li><li>If $f'(x_0) = 0$ and $f''(x_0) > 0$, then $x_0$ is a <strong>local minimum</strong>.</li></ul>"
      },
      {
        "type": "example",
        "title": "Finding a minimum",
        "problem": "<p>Where does $f(x) = x^2 - 6x + 10$ reach its minimum?</p>",
        "solution": [
          "Critical points are where the slope is zero: $f'(x) = 2x - 6 = 0$, so $x = 3$.",
          "Check the curvature: $f''(x) = 2 > 0$, so the curve is convex and $x = 3$ is a minimum.",
          "The minimum value is $f(3) = 9 - 18 + 10 = 1$."
        ],
        "result": "Minimum at $x = 3$, value $1$"
      },
      {
        "type": "quiz",
        "question": "What is the derivative of $4x^3 - 5x + 7$?",
        "options": [
          "$12x^3 - 5$",
          "$12x^2 - 5$",
          "$4x^2 - 5$"
        ],
        "answer": 1,
        "explanation": "Differentiate term by term: $4 \\cdot 3x^2 = 12x^2$, $-5x \\to -5$, and the constant 7 has slope 0. $12x^3 - 5$ forgets to lower the power; $4x^2 - 5$ forgets to multiply by it."
      },
      {
        "type": "quiz",
        "question": "Using the product rule, what is the derivative of $x \\ln(x)$?",
        "options": [
          "$1/x$",
          "$\\ln(x) + 1$",
          "$x + \\ln(x)$"
        ],
        "answer": 1,
        "explanation": "Product rule: $(x)'\\ln x + x(\\ln x)' = \\ln x + x \\cdot \\frac1x = \\ln x + 1$. $1/x$ differentiates only $\\ln x$; $x + \\ln x$ adds instead of applying the rule."
      },
      {
        "type": "quiz",
        "question": "Find the derivative of the composite function $f(x) = \\sin(x^2)$ using the chain rule.",
        "options": [
          "$2x \\cos(x^2)$",
          "$\\cos(2x)$",
          "$2x \\sin(x^2)$"
        ],
        "answer": 0,
        "explanation": "Outer $\\sin(u)$ gives $\\cos(x^2)$, times the inner derivative $2x$. $\\cos(2x)$ differentiates the inside in the wrong place; $2x\\sin(x^2)$ forgets that $\\sin$ becomes $\\cos$."
      },
      {
        "type": "quiz",
        "question": "If $f(x) = e^{-x^2}$, what is $f'(x)$?",
        "options": [
          "$-2x e^{-x^2}$",
          "$e^{-2x}$",
          "$-e^{-x^2}$"
        ],
        "answer": 0,
        "explanation": "Chain rule: $e^{-x^2}$ times the derivative of $-x^2$, which is $-2x$. $-e^{-x^2}$ uses $-1$ as the inner derivative; $e^{-2x}$ changes the exponent itself."
      },
      {
        "type": "quiz",
        "question": "Where does the function $f(x) = x^2 - 4x + 3$ reach its minimum?",
        "options": [
          "At $x = 4$",
          "At $x = 2$",
          "At $x = 0$"
        ],
        "answer": 1,
        "explanation": "$f'(x) = 2x - 4 = 0$ at $x = 2$, and $f'' = 2 > 0$ makes it a minimum. $x = 4$ and $x = 0$ are where $f(x) = 3$, not where the slope is zero."
      },
      {
        "type": "exam",
        "question": "Find the derivative of $x e^x$.",
        "options": [
          "$e^x$",
          "$e^x(x+1)$",
          "$x e^x$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "Product rule: $(x)'e^x + x(e^x)' = e^x + xe^x = e^x(x+1)$. $xe^x$ forgets the first term; $e^x$ keeps only it."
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
        "timeLimit": 30,
        "explanation": "$\\ln(3x) = \\ln 3 + \\ln x$, and $\\ln 3$ is a constant, so the derivative is $1/x$. With the chain rule: $\\frac{3}{3x} = \\frac1x$. $3/x$ forgets to divide by $3x$."
      },
      {
        "type": "exam",
        "question": "Find the derivative of $1/x$.",
        "options": [
          "$1/x^2$",
          "$-\\ln(x)$",
          "$-1/x^2$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "$1/x = x^{-1}$, so the power rule gives $-1 \\cdot x^{-2} = -1/x^2$. $1/x^2$ drops the minus sign; $-\\ln x$ confuses derivative and antiderivative."
      },
      {
        "type": "exam",
        "question": "Apply the chain rule to differentiate $\\ln(x^2+1)$.",
        "options": [
          "$1/(x^2+1)$",
          "$2x/(x^2+1)$",
          "$2/(x^2+1)$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "Chain rule on $\\ln(u)$: $\\frac{1}{u} \\cdot u' = \\frac{2x}{x^2+1}$. $\\frac{1}{x^2+1}$ forgets the inner derivative."
      },
      {
        "type": "exam",
        "question": "If $f(x) = (3x-1)^4$, what is $f'(x)$?",
        "options": [
          "$4(3x-1)^3$",
          "$12(3x-1)^3$",
          "$3(3x-1)^3$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "Bring down the 4, lower the power, then multiply by the inner derivative 3: $4 \\cdot 3(3x-1)^3 = 12(3x-1)^3$. $4(3x-1)^3$ forgets the inner 3."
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
        "timeLimit": 30,
        "explanation": "$f'(a)$ is the slope of the tangent line at $x = a$: how fast $f$ rises per unit of $x$. The intercept and the length of the line are not what a derivative measures."
      },
      {
        "type": "exam",
        "question": "Differentiate $f(x) = 5e^{2x}$.",
        "options": [
          "$5e^{2x}$",
          "$10e^x$",
          "$10e^{2x}$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "Chain rule: $5 \\cdot e^{2x} \\cdot 2 = 10e^{2x}$. $5e^{2x}$ forgets the inner 2; $10e^x$ changes the exponent."
      },
      {
        "type": "exam",
        "question": "Find the derivative of $x^{-3}$.",
        "options": [
          "$-3x^{-2}$",
          "$-3x^{-4}$",
          "$3x^{-4}$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "Power rule with a negative power: $-3x^{-3-1} = -3x^{-4}$. Lowering $-3$ by one gives $-4$, not $-2$."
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
        "timeLimit": 30,
        "explanation": "$\\sqrt{2x} = (2x)^{1/2}$, so $\\frac12(2x)^{-1/2} \\cdot 2 = \\frac{1}{\\sqrt{2x}}$. $\\frac{1}{2\\sqrt{2x}}$ forgets the inner derivative 2."
      },
      {
        "type": "exam",
        "question": "If the second derivative $f''(x) > 0$ on an interval, the function is ___ on that interval.",
        "options": [
          "concave (concave down)",
          "convex (concave up)",
          "decreasing"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "$f'' > 0$ means the slope is increasing, so the curve bends upward: convex. Concave is $f'' < 0$; \"decreasing\" is about $f'$, not $f''$."
      }
    ],
    "objectives": [
      "Differentiate polynomials, products and compositions",
      "Apply the chain rule to $e^{g(x)}$, $\\ln(g(x))$ and powers",
      "Find and classify critical points with $f'$ and $f''$"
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
        "type": "example",
        "title": "Using the Fundamental Theorem",
        "problem": "<p>Evaluate $\\int_1^2 (3x^2 + 1)\\,dx$.</p>",
        "solution": [
          "Find an antiderivative term by term: $F(x) = x^3 + x$.",
          "Evaluate at the bounds: $F(2) = 8 + 2 = 10$ and $F(1) = 1 + 1 = 2$.",
          "Subtract, upper minus lower: $10 - 2$."
        ],
        "result": "$\\int_1^2 (3x^2+1)\\,dx = 8$"
      },
      {
        "type": "info",
        "title": "Integration by Parts",
        "content": "<p>When integrating the product of two functions, we use the formula for <strong>Integration by Parts</strong>, which is the integral version of the product rule:</p>$$ \\int u\\,dv = uv - \\int v\\,du $$</p><p><strong>Rule of thumb:</strong> Choose $u$ based on the acronym <strong>LIATE</strong> (Logarithmic, Inverse trig, Algebraic, Trigonometric, Exponential) for the easiest simplification.</p><p>This technique is essential for deriving the expected value and variance of distributions like the Exponential distribution.</p>"
      },
      {
        "type": "example",
        "title": "Integration by parts",
        "problem": "<p>Find $\\int x e^{-x}\\,dx$.</p>",
        "solution": [
          "Pick $u = x$ (it gets simpler when differentiated) and $dv = e^{-x}dx$.",
          "Then $du = dx$ and $v = -e^{-x}$.",
          "Apply $\\int u\\,dv = uv - \\int v\\,du$: $-xe^{-x} - \\int -e^{-x}dx = -xe^{-x} - e^{-x}$."
        ],
        "result": "$\\int x e^{-x}dx = -(x+1)e^{-x} + C$"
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
        "answer": 0,
        "explanation": "Integrate term by term: $\\int 3x^2 = x^3$ and $\\int 2x = x^2$, plus $C$. $3x^3$ forgets to divide by the new power; $2x^2$ forgets it for the second term."
      },
      {
        "type": "quiz",
        "question": "Evaluate the definite integral: $\\int_0^2 2x\\,dx$.",
        "options": [
          "$2$",
          "$8$",
          "$4$"
        ],
        "answer": 2,
        "explanation": "$\\int_0^2 2x\\,dx = [x^2]_0^2 = 4 - 0 = 4$. Geometrically, a triangle with base 2 and height 4 has area 4."
      },
      {
        "type": "quiz",
        "question": "What is the integral of $e^{-x}$?",
        "options": [
          "$-e^{-x} + C$",
          "$e^{-x} + C$",
          "$-e^x + C$"
        ],
        "answer": 0,
        "explanation": "The derivative of $-e^{-x}$ is $e^{-x}$, so $\\int e^{-x}dx = -e^{-x} + C$. $e^{-x} + C$ forgets the $-1$ from the chain rule."
      },
      {
        "type": "quiz",
        "question": "Find the integral: $\\int \\frac{1}{x} dx$ for $x > 0$.",
        "options": [
          "$-1/x^2 + C$",
          "$\\ln(x) + C$",
          "$x + C$"
        ],
        "answer": 1,
        "explanation": "$\\frac{d}{dx}\\ln x = \\frac1x$, so $\\int \\frac1x dx = \\ln x + C$. The power rule fails here because $x^{-1+1}/0$ is undefined."
      },
      {
        "type": "quiz",
        "question": "Which technique is best to evaluate $\\int x e^x dx$?",
        "options": [
          "U-substitution",
          "Integration by parts",
          "Partial fractions"
        ],
        "answer": 1,
        "explanation": "$x e^x$ is a product where one factor ($x$) becomes simpler when differentiated: integration by parts. U-substitution needs the derivative of an inside function to appear."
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
        "timeLimit": 30,
        "explanation": "The area under the flat line $y = 3$ from 1 to 3 is a rectangle: $3 \\times 2 = 6$."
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
        "timeLimit": 30,
        "explanation": "$\\int_0^1 x^3 dx = [x^4/4]_0^1 = 1/4$. $1/3$ is the answer for $x^2$."
      },
      {
        "type": "exam",
        "question": "Find $\\int e^{2x} dx$.",
        "options": [
          "$2e^{2x} + C$",
          "$e^{2x} + C$",
          "$\\frac{1}{2} e^{2x} + C$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "The derivative of $e^{2x}$ is $2e^{2x}$, so divide by 2 to undo it: $\\frac12 e^{2x} + C$. $2e^{2x}$ multiplies instead of dividing."
      },
      {
        "type": "exam",
        "question": "Evaluate the improper integral: $\\int_0^{\\infty} e^{-x} dx$.",
        "options": [
          "$0$",
          "Infinity",
          "$1$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "$\\int_0^b e^{-x}dx = 1 - e^{-b} \\to 1$ as $b \\to \\infty$. The area is finite even though the interval is not."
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
        "timeLimit": 30,
        "explanation": "$\\frac{d}{dx}\\sin x = \\cos x$, so $\\int \\cos x\\,dx = \\sin x + C$. $-\\sin x$ is the derivative of $\\cos x$, the other direction."
      },
      {
        "type": "exam",
        "question": "What is $\\int_0^1 (e^x) dx$?",
        "options": [
          "$e$",
          "$e - 1$",
          "$1$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "$\\int_0^1 e^x dx = [e^x]_0^1 = e - e^0 = e - 1$. Answering $e$ forgets the lower bound."
      },
      {
        "type": "exam",
        "question": "Integrate $\\int x^{-2} dx$.",
        "options": [
          "$1/x + C$",
          "$-2x^{-3} + C$",
          "$-1/x + C$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "$\\int x^{-2}dx = \\frac{x^{-1}}{-1} = -\\frac1x + C$. $-2x^{-3}$ is the derivative, not the antiderivative."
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
        "timeLimit": 30,
        "explanation": "$x$ is odd: the area on $[-a, 0]$ is the negative of the area on $[0, a]$, so they cancel to 0."
      },
      {
        "type": "exam",
        "question": "Evaluate $\\int_1^e \\frac{1}{x} dx$.",
        "options": [
          "$e$",
          "$1$",
          "$0$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "$\\int_1^e \\frac1x dx = \\ln e - \\ln 1 = 1 - 0 = 1$."
      },
      {
        "type": "exam",
        "question": "Evaluate $\\int_0^1 (2x + 1) dx$.",
        "options": [
          "$1$",
          "$2$",
          "$3$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "$\\int_0^1 (2x+1)dx = [x^2 + x]_0^1 = 1 + 1 = 2$. Answering 1 integrates only one term."
      }
    ],
    "objectives": [
      "Find antiderivatives of powers, exponentials and $1/x$",
      "Evaluate definite and improper integrals with the Fundamental Theorem",
      "Choose integration by parts when a product needs it"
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
        "type": "example",
        "title": "Inclusion-exclusion",
        "problem": "<p>$P(A) = 0.5$, $P(B) = 0.4$, $P(A \\cap B) = 0.2$. Find $P(A \\cup B)$ and $P(A^c \\cap B^c)$.</p>",
        "solution": [
          "Adding $P(A) + P(B)$ counts the overlap twice, so subtract it once: $0.5 + 0.4 - 0.2 = 0.7$.",
          "By De Morgan, $A^c \\cap B^c = (A \\cup B)^c$.",
          "Use the complement rule: $1 - 0.7$."
        ],
        "result": "$P(A \\cup B) = 0.7$, $P(A^c \\cap B^c) = 0.3$"
      },
      {
        "type": "info",
        "title": "Conditional Probability and Bayes' Theorem",
        "content": "<p>The probability of event $A$ occurring, given that event $B$ has already occurred, is called <strong>conditional probability</strong>:</p>$$ P(A|B) = \\frac{P(A \\cap B)}{P(B)} \\quad \\text{where } P(B) > 0 $$<p>From this definition, we derive <strong>Bayes' Theorem</strong>, which allows us to invert conditional probabilities:</p>$$ P(A|B) = \\frac{P(B|A)P(A)}{P(B)} $$</p>"
      },
      {
        "type": "example",
        "title": "Bayes' theorem",
        "problem": "<p>1% of parts are faulty. A test flags 95% of faulty parts and 10% of good parts. A part is flagged. What is the chance it is faulty?</p>",
        "solution": [
          "Total probability of a flag: $0.95 \\cdot 0.01 + 0.10 \\cdot 0.99 = 0.0095 + 0.099 = 0.1085$.",
          "Bayes: $P(F \\mid \\text{flag}) = \\frac{P(\\text{flag} \\mid F)P(F)}{P(\\text{flag})} = \\frac{0.0095}{0.1085}$.",
          "Most flags come from the many good parts, which is why the answer is small."
        ],
        "result": "$P(F \\mid \\text{flag}) \\approx 0.088$"
      },
      {
        "type": "quiz",
        "question": "What does $A \\cap B = \\emptyset$ mean?",
        "options": [
          "Event A is a subset of B",
          "Event B is a subset of A",
          "Events A and B are disjoint"
        ],
        "answer": 2,
        "explanation": "$A \\cap B$ is the set of outcomes in both; if it is empty, they cannot happen together: disjoint. A subset relation would mean $A \\cap B = A$."
      },
      {
        "type": "quiz",
        "question": "According to De Morgan's Laws, $(A \\cap B)^c$ is equal to:",
        "options": [
          "$A^c \\cup B^c$",
          "$A^c \\cap B^c$",
          "$(A \\cup B)^c$"
        ],
        "answer": 0,
        "explanation": "\"Not both\" means \"not $A$ or not $B$\": $(A \\cap B)^c = A^c \\cup B^c$. $A^c \\cap B^c$ is the complement of the union instead."
      },
      {
        "type": "quiz",
        "question": "If $P(A) = 0.4$ and $P(B) = 0.3$, and they are disjoint, find $P(A \\cup B)$.",
        "options": [
          "$0.7$",
          "$0.12$",
          "$0.1$"
        ],
        "answer": 0,
        "explanation": "Disjoint events have no overlap to subtract, so $0.4 + 0.3 = 0.7$. $0.12$ multiplies, which is the rule for independent intersections."
      },
      {
        "type": "quiz",
        "question": "The conditional probability formula $P(A|B)$ is defined as:",
        "options": [
          "$P(A) \\cdot P(B)$",
          "$P(A) / P(B)$",
          "$P(A \\cap B) / P(B)$"
        ],
        "answer": 2,
        "explanation": "$P(A|B)$ restricts the world to $B$: the part of $B$ where $A$ also happens, divided by the size of $B$. $P(A)P(B)$ is the intersection only under independence."
      },
      {
        "type": "quiz",
        "question": "What is $P(A^c)$ in terms of $P(A)$?",
        "options": [
          "$1 / P(A)$",
          "$1 - P(A)$",
          "$P(A) - 1$"
        ],
        "answer": 1,
        "explanation": "$A$ and $A^c$ split the sample space, so $P(A) + P(A^c) = 1$. $P(A) - 1$ would be negative."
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
        "timeLimit": 30,
        "explanation": "$P(A^c) = 1 - 0.6 = 0.4$. A probability can never be negative."
      },
      {
        "type": "exam",
        "question": "Can a probability value be 1.5?",
        "options": [
          "Yes, in continuous distributions",
          "No, it must be between 0 and 1",
          "Only if the sample space is infinite"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "The axioms require $0 \\le P(A) \\le 1$ for every event, continuous or not. Densities can exceed 1, probabilities cannot."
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
        "timeLimit": 30,
        "explanation": "If every outcome of $A$ is in $B$, $B$ is at least as likely: $P(A) \\le P(B)$ (monotonicity)."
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
        "timeLimit": 30,
        "explanation": "The empty event contains no outcome; from $P(\\Omega) = P(\\Omega \\cup \\emptyset) = P(\\Omega) + P(\\emptyset)$ we get $P(\\emptyset) = 0$."
      },
      {
        "type": "exam",
        "question": "If $P(A \\cap B) = 0.2$ and $P(B) = 0.8$, find $P(A|B)$.",
        "options": [
          "$0.16$",
          "$0.4$",
          "$0.25$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "$P(A|B) = 0.2 / 0.8 = 0.25$. $0.16$ multiplies instead of dividing."
      },
      {
        "type": "exam",
        "question": "Events A and B are independent if and only if $P(A \\cap B) = $",
        "options": [
          "$P(A) + P(B)$",
          "$P(A) P(B)$",
          "$P(A|B)$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "Independence is defined by $P(A \\cap B) = P(A)P(B)$: knowing one does not change the chance of the other. Adding gives the union for disjoint events."
      },
      {
        "type": "exam",
        "question": "Simplify $(A^c)^c$.",
        "options": [
          "$A^c$",
          "$A$",
          "$\\emptyset$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "The complement of the complement is the original set: not (not $A$) $= A$."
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
        "timeLimit": 30,
        "explanation": "Adding $P(A) + P(B)$ counts the overlap twice, so subtract it once. The plain sum is only right for disjoint events."
      },
      {
        "type": "exam",
        "question": "If $P(A) = 0.5$ and events A and B are independent, find $P(A|B)$.",
        "options": [
          "$P(B)$",
          "$0.25$",
          "$0.5$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "Independence means $B$ carries no information about $A$, so $P(A|B) = P(A) = 0.5$. $0.25$ would be $P(A)P(B)$ only if $P(B)$ were $0.5$, and it is not a conditional probability."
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
        "timeLimit": 30,
        "explanation": "The $B_i$ must be disjoint and cover the whole space (a partition) so that each outcome of $A$ is counted exactly once."
      }
    ],
    "objectives": [
      "Translate between set operations and events",
      "Apply the axioms, the complement rule and inclusion-exclusion",
      "Compute conditional probabilities and test independence"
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
        "type": "example",
        "title": "Probability as area",
        "problem": "<p>$X$ has density $f(x) = 1/4$ on $[0, 4]$. Find $P(1 < X < 2.5)$.</p>",
        "solution": [
          "The probability is the area under the density between 1 and 2.5.",
          "The density is flat, so the area is a rectangle: width $2.5 - 1 = 1.5$, height $1/4$.",
          "Area $= 1.5 \\times 0.25$."
        ],
        "result": "$P(1 < X < 2.5) = 0.375$"
      },
      {
        "type": "info",
        "title": "Cumulative Distribution Function (CDF)",
        "content": "<p>The <strong>Cumulative Distribution Function</strong>, written as $F(x)$, is the running total of the probability up to a certain point $x$:</p>$$ F(x) = P(X \\leq x) $$</p><ul><li>As you go from left to right, $F(x)$ accumulates probability, starting at 0 (at $-\\infty$) and ending at 1 (at $+\\infty$).</li><li>The probability of landing in an interval is simply: $P(a < X \\leq b) = F(b) - F(a)$.</li></ul>"
      },
      {
        "type": "example",
        "title": "Using the CDF",
        "problem": "<p>The CDF of $X$ is $F(x) = 1 - e^{-x}$ for $x \\ge 0$. Find $P(1 < X \\le 2)$.</p>",
        "solution": [
          "$F(b) - F(a)$ is the probability of landing between $a$ and $b$.",
          "$F(2) = 1 - e^{-2} \\approx 0.865$ and $F(1) = 1 - e^{-1} \\approx 0.632$.",
          "Subtract: $0.865 - 0.632$."
        ],
        "result": "$P(1 < X \\le 2) \\approx 0.233$"
      },
      {
        "type": "quiz",
        "question": "Why is $P(X = x) = 0$ for a continuous random variable?",
        "options": [
          "Because continuous variables are always zero",
          "Because f(x) is always zero",
          "Because there are infinitely many possible values"
        ],
        "answer": 2,
        "explanation": "A single point has zero width, so the area above it is zero, however tall the density is there. Densities can be positive; it is the width that is zero."
      },
      {
        "type": "quiz",
        "question": "What is the total area under a valid PDF curve?",
        "options": [
          "$100$",
          "$1$",
          "Depends on the distribution"
        ],
        "answer": 1,
        "explanation": "The whole sample space has probability 1, and probability is area, so the total area under a density is 1."
      },
      {
        "type": "quiz",
        "question": "The Cumulative Distribution Function (CDF) measures:",
        "options": [
          "$P(X \\leq x)$",
          "$P(X = x)$",
          "$P(X > x)$"
        ],
        "answer": 0,
        "explanation": "$F(x) = P(X \\le x)$ accumulates all probability up to $x$. $P(X = x)$ is 0 for continuous variables."
      },
      {
        "type": "quiz",
        "question": "If $F(x)$ is the CDF of X, what is $F(-\\infty)$?",
        "options": [
          "$1$",
          "$0$",
          "$-1$"
        ],
        "answer": 1,
        "explanation": "Far to the left there is no probability left to accumulate, so $F(-\\infty) = 0$. A probability cannot be $-1$."
      },
      {
        "type": "quiz",
        "question": "How do you find the probability $P(a < X \\leq b)$ using the CDF?",
        "options": [
          "$F(a) + F(b)$",
          "$F(b) - F(a)$",
          "$f(b) - f(a)$"
        ],
        "answer": 1,
        "explanation": "$F(b)$ counts everything up to $b$; subtracting $F(a)$ removes everything up to $a$, leaving $(a, b]$. $f(b) - f(a)$ uses the density, which is not a probability."
      },
      {
        "type": "exam",
        "question": "Which of the following is a continuous random variable?",
        "options": [
          "The number of buses that arrive",
          "The bus ticket price",
          "The exact waiting time for a bus"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "Time can take any value in an interval, so it is continuous. A count of buses jumps from one whole number to the next: discrete."
      },
      {
        "type": "exam",
        "question": "If a density function is flat (constant) over an interval, the distribution is:",
        "options": [
          "Normal",
          "Uniform",
          "Exponential"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "A flat density gives every interval of the same length the same probability: uniform. Normal and exponential densities change height."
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
        "timeLimit": 30,
        "explanation": "$f(x)$ is probability per unit length. On $[0, 0.5]$ a uniform density is 2 and the area is still 1. Only probabilities must stay at most 1."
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
        "timeLimit": 30,
        "explanation": "Far to the right all probability has been accumulated, so $F(+\\infty) = 1$."
      },
      {
        "type": "exam",
        "question": "The derivative of the CDF $F(x)$ is equal to:",
        "options": [
          "The expected value",
          "The PDF $f(x)$",
          "The variance"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "The CDF accumulates the density, so differentiating it gives the density back: $F'(x) = f(x)$."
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
        "timeLimit": 30,
        "explanation": "Area of a rectangle with width 0.5 and height 1: $0.5$. $0.25$ squares the width by mistake."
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
        "timeLimit": 30,
        "explanation": "They differ only by $P(X = c)$, which is 0 for a continuous variable, so they are equal."
      },
      {
        "type": "exam",
        "question": "The CDF of any random variable is always a ___ function.",
        "options": [
          "non-increasing",
          "non-decreasing",
          "symmetric"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "As $x$ grows, the CDF can only add probability, never remove it: non-decreasing."
      },
      {
        "type": "exam",
        "question": "What is $P(X > x)$ in terms of the CDF $F(x)$?",
        "options": [
          "$F(x)$",
          "$f(x)$",
          "$1 - F(x)$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "$P(X > x)$ is everything not counted by $F(x)$: $1 - F(x)$."
      },
      {
        "type": "exam",
        "question": "If $X$ is a continuous random variable, can its PDF $f(x)$ be negative?",
        "options": [
          "Yes, for negative values of x",
          "No, it must be non-negative everywhere",
          "Yes, if the variance is negative"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "A negative density would give some interval a negative probability, which the axioms forbid."
      }
    ],
    "objectives": [
      "Explain why $P(X = x) = 0$ for a continuous variable",
      "Read probabilities as areas under a density",
      "Use the CDF to compute $P(a < X \\le b)$"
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
        "type": "example",
        "title": "Expected value of a die",
        "problem": "<p>A fair die is rolled. Find $E(X)$.</p>",
        "solution": [
          "Each face has probability $1/6$.",
          "Weight each value by its probability: $\\frac{1+2+3+4+5+6}{6}$.",
          "$21/6 = 3.5$: the balance point, even though no face shows 3.5."
        ],
        "result": "$E(X) = 3.5$"
      },
      {
        "type": "info",
        "title": "Variance: Measuring Spread",
        "content": "<p>While the expected value tells you where the center is, the <strong>variance</strong> $Var(X)$ measures how spread out the values are around that center.</p><p>If the variance is small, outcomes are tightly clustered near the mean. If it is large, they are widely spread.</p><p>The mathematical definition is: $Var(X) = E[(X - \\mu)^2]$, which simplifies to: $$ Var(X) = E(X^2) - [E(X)]^2 $$</p>"
      },
      {
        "type": "example",
        "title": "Variance from moments",
        "problem": "<p>$E(X) = 3$ and $E(X^2) = 13$. Find $Var(X)$ and the standard deviation.</p>",
        "solution": [
          "Use $Var(X) = E(X^2) - [E(X)]^2$.",
          "$13 - 3^2 = 13 - 9 = 4$.",
          "The standard deviation is the square root: $\\sqrt{4} = 2$, in the same units as $X$."
        ],
        "result": "$Var(X) = 4$, $\\sigma = 2$"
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
          "The peak of the PDF curve",
          "The area under the PDF curve",
          "The balance point of the PDF curve"
        ],
        "answer": 2,
        "explanation": "$E(X)$ is where the density would balance on a pin. The peak is the mode, which can be elsewhere for skewed shapes."
      },
      {
        "type": "quiz",
        "question": "Can Variance be negative?",
        "options": [
          "No, it is always $\\geq 0$ because it measures squared distances",
          "Yes, if the values of X are negative",
          "Yes, for asymmetric distributions"
        ],
        "answer": 0,
        "explanation": "Variance averages squared distances from the mean; squares are never negative, so neither is their average."
      },
      {
        "type": "quiz",
        "question": "The formula for Standard Deviation is:",
        "options": [
          "The square of Variance",
          "The square root of Variance",
          "The Expected Value divided by Variance"
        ],
        "answer": 1,
        "explanation": "$\\sigma = \\sqrt{Var(X)}$, which brings the squared units back to the units of $X$."
      },
      {
        "type": "quiz",
        "question": "If $Var(X) = 0$, what does this tell us about the random variable X?",
        "options": [
          "X is symmetric",
          "X is actually a constant (no randomness)",
          "X is undefined"
        ],
        "answer": 1,
        "explanation": "Zero average squared distance means every value equals the mean: no randomness left."
      },
      {
        "type": "quiz",
        "question": "If $E(X) = 2$ and $E(X^2) = 5$, what is $Var(X)$?",
        "options": [
          "$3$",
          "$1$",
          "$2.5$"
        ],
        "answer": 1,
        "explanation": "$Var(X) = E(X^2) - [E(X)]^2 = 5 - 4 = 1$. $3$ subtracts $E(X)$ instead of its square."
      },
      {
        "type": "exam",
        "question": "Calculate $E(3X)$ if $E(X) = 4$.",
        "options": [
          "$4$",
          "$7$",
          "$12$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "Linearity: multiplying every value by 3 multiplies the average by 3, so $E(3X) = 3 \\cdot 4 = 12$. $7$ adds 3 instead."
      },
      {
        "type": "exam",
        "question": "What is $Var(X + 5)$ in terms of $Var(X)$?",
        "options": [
          "$Var(X) + 5$",
          "$Var(X)$",
          "$Var(X) + 25$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "Adding 5 shifts every value by the same amount: the spread does not change. $Var(X) + 25$ treats the shift as spread."
      },
      {
        "type": "exam",
        "question": "Find $Var(2X)$ in terms of $Var(X)$.",
        "options": [
          "$2 Var(X)$",
          "$4 Var(X)$",
          "$Var(X)$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "Doubling every value doubles each distance from the mean, and variance squares distances: $2^2 = 4$."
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
        "timeLimit": 30,
        "explanation": "$\\sigma = \\sqrt 9 = 3$. $81$ squares instead of taking the root."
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
        "timeLimit": 30,
        "explanation": "$E(2X - 3) = 2 \\cdot 5 - 3 = 7$. $13$ adds 3 instead of subtracting it."
      },
      {
        "type": "exam",
        "question": "For a constant $c$, what is $E(c)$?",
        "options": [
          "$0$",
          "$1$",
          "$c$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "A constant takes one value with probability 1, so its average is itself."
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
        "timeLimit": 30,
        "explanation": "A constant never moves away from its mean, so its spread is 0."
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
        "timeLimit": 30,
        "explanation": "Symmetry about 0 means every value $x$ is balanced by $-x$ with the same weight, so the balance point is 0."
      },
      {
        "type": "exam",
        "question": "What is the standard deviation of $Y = -X$?",
        "options": [
          "Negative of X",
          "$0$",
          "Same as X"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "$Var(-X) = (-1)^2Var(X) = Var(X)$, so the standard deviation is the same. A standard deviation is never negative."
      },
      {
        "type": "exam",
        "question": "Which measure of spread is in the same units as the random variable?",
        "options": [
          "Variance",
          "Expected Value",
          "Standard Deviation"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "The standard deviation is the square root of the variance, so it is back in the units of $X$. Variance is in squared units."
      }
    ],
    "objectives": [
      "Interpret $E(X)$ as a balance point and $Var(X)$ as spread",
      "Compute $E(aX+b)$ and $Var(aX+b)$",
      "Explain why the standard deviation is in the units of $X$"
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
        "type": "example",
        "title": "A marginal density",
        "problem": "<p>$f(x,y) = x + y$ on $[0,1]^2$. Find $f_Y(y)$.</p>",
        "solution": [
          "To get the density of $Y$ alone, add up (integrate) over every value of $x$.",
          "$f_Y(y) = \\int_0^1 (x + y)\\,dx = \\left[\\frac{x^2}{2} + xy\\right]_0^1$.",
          "$= \\frac12 + y$, for $0 \\le y \\le 1$."
        ],
        "result": "$f_Y(y) = y + \\frac12$"
      },
      {
        "type": "info",
        "title": "Independence of Random Variables",
        "content": "<p>Two continuous random variables $X$ and $Y$ are **independent** if knowing the value of one gives you absolutely no information about the likelihood of the other.</p><p>In terms of densities, they are independent if and only if the joint density is simply the product of the marginal densities for all points:</p>$$ f(x,y) = f_X(x) \\cdot f_Y(y) $$</p>"
      },
      {
        "type": "example",
        "title": "Checking independence",
        "problem": "<p>$f(x,y) = 6e^{-2x-3y}$ for $x, y > 0$. Are $X$ and $Y$ independent?</p>",
        "solution": [
          "The support $x > 0, y > 0$ is a rectangle (a quadrant), so independence is possible.",
          "Factor the density: $6e^{-2x-3y} = 2e^{-2x} \\cdot 3e^{-3y}$.",
          "Each factor is a valid density on its own, so the joint density is the product of the marginals."
        ],
        "result": "Yes: $X \\sim Exp(2)$ and $Y \\sim Exp(3)$ are independent"
      },
      {
        "type": "quiz",
        "question": "A Joint PDF $f(x,y)$ must integrate over all 2D space to:",
        "options": [
          "$0$",
          "Infinity",
          "$1$"
        ],
        "answer": 2,
        "explanation": "The total volume under the joint density over the whole plane is the probability of the whole sample space: 1."
      },
      {
        "type": "quiz",
        "question": "How do you find the marginal PDF $f_Y(y)$ from the joint PDF $f(x,y)$?",
        "options": [
          "Integrate $f(x,y)$ with respect to $y$",
          "Differentiate $f(x,y)$",
          "Integrate $f(x,y)$ with respect to $x$"
        ],
        "answer": 2,
        "explanation": "To keep $y$ and drop $x$, integrate over every value of $x$. Integrating over $y$ gives the marginal of $X$ instead."
      },
      {
        "type": "quiz",
        "question": "If $X$ and $Y$ are independent, their joint PDF is:",
        "options": [
          "The sum of their marginal PDFs",
          "$0$",
          "The product of their marginal PDFs"
        ],
        "answer": 2,
        "explanation": "Independence means $f(x,y) = f_X(x)f_Y(y)$ everywhere: the joint density factors into the marginals."
      },
      {
        "type": "quiz",
        "question": "What shape must the support region of $(X,Y)$ be for them to be independent?",
        "options": [
          "Any circle or disk",
          "A triangle",
          "A rectangular shape aligned with the axes"
        ],
        "answer": 2,
        "explanation": "If the range of $x$ depends on $y$, learning $y$ changes what $x$ can be, so they cannot be independent. A rectangle aligned with the axes avoids that."
      },
      {
        "type": "quiz",
        "question": "Conditional probability $f(x|y)$ is the joint density $f(x,y)$ divided by:",
        "options": [
          "The marginal density $f_X(x)$",
          "The marginal density $f_Y(y)$",
          "$1$"
        ],
        "answer": 1,
        "explanation": "$f(x|y) = f(x,y)/f_Y(y)$: restrict to the line $Y = y$ and rescale so it integrates to 1."
      },
      {
        "type": "exam",
        "question": "If $f(x,y) = 4xy$ on $[0,1] \\times [0,1]$, find the marginal $f_X(x)$.",
        "options": [
          "$2y$",
          "$2x$",
          "$1$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "$f_X(x) = \\int_0^1 4xy\\,dy = 4x \\cdot \\frac12 = 2x$. $2y$ integrates over the wrong variable."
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
        "timeLimit": 30,
        "explanation": "On the triangle $0 < y < x < 1$, knowing $x$ limits $y$ to $(0, x)$, so the variables carry information about each other."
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
        "timeLimit": 30,
        "explanation": "Independence lets the expectation of a product split: $E(XY) = E(X)E(Y)$. The sum rule $E(X+Y) = E(X) + E(Y)$ holds always but is about sums."
      },
      {
        "type": "exam",
        "question": "If the joint PDF is constant over a region, the distribution is:",
        "options": [
          "Jointly Normal",
          "Jointly Uniform",
          "Bivariate Exponential"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "A constant joint density over a region gives equal probability to equal areas: jointly uniform."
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
        "timeLimit": 30,
        "explanation": "$f_{X|Y}(x|y)$ describes $X$ in the world where $Y$ has been observed at the value $y$."
      },
      {
        "type": "exam",
        "question": "Double integration is used to calculate ___ for random vectors.",
        "options": [
          "1D expected values",
          "probabilities of 2D regions",
          "derivatives"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "Probabilities of 2D regions are volumes under the joint density, so they need a double integral."
      },
      {
        "type": "exam",
        "question": "If $X,Y$ are independent, is $E(X|Y) = E(X)$?",
        "options": [
          "No",
          "Only if they are normal",
          "Yes"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "Independent $Y$ tells nothing about $X$, so the conditional mean equals the plain mean."
      },
      {
        "type": "exam",
        "question": "Which of the following describes the joint CDF $F(x,y)$?",
        "options": [
          "$P(X \\leq x) + P(Y \\leq y)$",
          "$P(X > x, Y > y)$",
          "$P(X \\leq x, Y \\leq y)$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "$F(x,y)$ is the probability that both happen: $X \\le x$ and $Y \\le y$."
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
        "timeLimit": 30,
        "explanation": "Independence means the joint density is the product: $e^{-x}e^{-y} = e^{-x-y}$."
      },
      {
        "type": "exam",
        "question": "The marginal distribution of $X$ describes the behavior of $X$ ___ of $Y$.",
        "options": [
          "conditional on the value",
          "dependent on",
          "ignoring the value"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "The marginal of $X$ averages over every value of $Y$, so it describes $X$ ignoring $Y$."
      }
    ],
    "objectives": [
      "Describe a joint density as a surface over the plane",
      "Get a marginal density by integrating out the other variable",
      "Decide whether two variables can be independent from their support"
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
        "type": "example",
        "title": "Computing a covariance",
        "problem": "<p>$E(X) = 1$, $E(Y) = 4$, $E(XY) = 7$. Find $Cov(X,Y)$.</p>",
        "solution": [
          "Use $Cov(X,Y) = E(XY) - E(X)E(Y)$.",
          "$7 - 1 \\cdot 4 = 3$.",
          "Positive: when $X$ is above its mean, $Y$ tends to be above its mean too."
        ],
        "result": "$Cov(X,Y) = 3$"
      },
      {
        "type": "info",
        "title": "Correlation: Standardizing the Relationship",
        "content": "<p>Like variance, covariance is hard to read because its value depends on the units of $X$ and $Y$.</p><p>The <strong>Correlation Coefficient</strong> (denoted by $\\rho$) fixes this by dividing the covariance by the standard deviations of both variables:</p>$$ \\rho_{XY} = \\frac{Cov(X,Y)}{\\sigma_X \\sigma_Y} $$</p><p>Properties of $\\rho$:</p><ul><li>It is always between -1 and 1 ($-1 \\leq \\rho \\leq 1$).</li><li>$\\rho = 1$ means a perfect positive linear line.</li><li>$\\rho = -1$ means a perfect negative linear line.</li></ul>"
      },
      {
        "type": "example",
        "title": "From covariance to correlation",
        "problem": "<p>$Cov(X,Y) = 3$, $Var(X) = 4$, $Var(Y) = 9$. Find $\\rho$.</p>",
        "solution": [
          "Divide the covariance by both standard deviations: $\\rho = \\frac{Cov(X,Y)}{\\sigma_X \\sigma_Y}$.",
          "$\\sigma_X = 2$ and $\\sigma_Y = 3$, so $\\rho = \\frac{3}{6}$.",
          "$0.5$ lies in $[-1, 1]$ as it must."
        ],
        "result": "$\\rho = 0.5$"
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
        "answer": 0,
        "explanation": "Negative covariance means the deviations from the means tend to have opposite signs: large $X$ goes with small $Y$."
      },
      {
        "type": "quiz",
        "question": "The correlation coefficient $\\rho$ is always bounded by:",
        "options": [
          "$0$ and $1$",
          "$-1$ and $1$",
          "$-\\infty$ and $\\infty$"
        ],
        "answer": 1,
        "explanation": "By the Cauchy-Schwarz inequality, $|Cov(X,Y)| \\le \\sigma_X\\sigma_Y$, so $\\rho$ stays between $-1$ and $1$."
      },
      {
        "type": "quiz",
        "question": "If $X$ and $Y$ are independent, their covariance is:",
        "options": [
          "Always 1",
          "Always 0",
          "Positive"
        ],
        "answer": 1,
        "explanation": "Independence gives $E(XY) = E(X)E(Y)$, so $Cov = E(XY) - E(X)E(Y) = 0$."
      },
      {
        "type": "quiz",
        "question": "If $\\rho = 0$, does this mean $X$ and $Y$ are independent?",
        "options": [
          "Yes, always",
          "No, they are only uncorrelated, they could have a non-linear relation",
          "Only if they are uniform"
        ],
        "answer": 1,
        "explanation": "$\\rho$ only detects linear trends. $Y = X^2$ with $X$ symmetric has $\\rho = 0$ but $Y$ is fully determined by $X$."
      },
      {
        "type": "quiz",
        "question": "What is $Cov(X,X)$?",
        "options": [
          "$Var(X)$",
          "$0$",
          "$E(X)$"
        ],
        "answer": 0,
        "explanation": "$Cov(X,X) = E(X^2) - [E(X)]^2 = Var(X)$."
      },
      {
        "type": "exam",
        "question": "Calculate $Cov(X,Y)$ if $E(XY) = 8$, $E(X) = 2$, and $E(Y) = 3$.",
        "options": [
          "$8$",
          "$5$",
          "$2$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "$Cov(X,Y) = E(XY) - E(X)E(Y) = 8 - 2 \\cdot 3 = 2$. $8$ forgets to subtract $E(X)E(Y)$; $5$ subtracts their sum."
      },
      {
        "type": "exam",
        "question": "What is $Var(X + Y)$ if $X$ and $Y$ are independent?",
        "options": [
          "$Var(X) + Var(Y) + 2Cov(X,Y)$",
          "$Var(X) + Var(Y)$",
          "$Var(X)Var(Y)$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "Independent variables have $Cov = 0$, so the cross term disappears: $Var(X) + Var(Y)$."
      },
      {
        "type": "exam",
        "question": "What is $Var(X - Y)$ if $X$ and $Y$ are independent?",
        "options": [
          "$Var(X) - Var(Y)$",
          "$Var(X) + Var(Y) - 2Cov(X,Y)$",
          "$Var(X) + Var(Y)$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "$Var(X - Y) = Var(X) + Var(Y) - 2Cov$, and $Cov = 0$. Subtracting $Y$ still adds its spread: $(-1)^2 = 1$."
      },
      {
        "type": "exam",
        "question": "Calculate $Cov(2X, 3Y)$ in terms of $Cov(X,Y)$.",
        "options": [
          "$5 Cov(X,Y)$",
          "$6 Cov(X,Y)$",
          "$2 Cov(X,Y)$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "Constants come out of each argument: $2 \\cdot 3 \\cdot Cov(X,Y) = 6\\,Cov(X,Y)$."
      },
      {
        "type": "exam",
        "question": "If $Y = 3X + 2$, what is the correlation coefficient $\\rho_{XY}$?",
        "options": [
          "$3$",
          "$1$",
          "$0$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "$Y$ is an increasing linear function of $X$, so the points lie exactly on a rising line: $\\rho = 1$. The slope 3 does not matter."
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
        "timeLimit": 30,
        "explanation": "A decreasing linear function puts all points on a falling line: $\\rho = -1$, whatever the slope."
      },
      {
        "type": "exam",
        "question": "What is $Cov(X, c)$ where $c$ is a constant?",
        "options": [
          "$c$",
          "$Var(X)$",
          "$0$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "A constant never moves, so it never moves together with $X$: covariance 0."
      },
      {
        "type": "exam",
        "question": "General addition: $Var(X + Y) = $",
        "options": [
          "$Var(X) + Var(Y)$",
          "$Var(X) + Var(Y) - 2Cov(X,Y)$",
          "$Var(X) + Var(Y) + 2Cov(X,Y)$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "$Var(X + Y) = Var(X) + Var(Y) + 2Cov(X,Y)$ in general; the plain sum needs $Cov = 0$."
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
        "timeLimit": 30,
        "explanation": "$\\rho = \\frac{3}{2 \\cdot 3} = 0.5$. $1.5$ divides by only one standard deviation."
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
        "timeLimit": 30,
        "explanation": "Covariance is linear in each argument separately: bilinear."
      }
    ],
    "objectives": [
      "Interpret the sign of a covariance",
      "Compute covariance and correlation from moments",
      "Explain why uncorrelated does not mean independent"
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
        "type": "example",
        "title": "From PDF to CDF to median",
        "problem": "<p>$f(x) = 3x^2$ on $[0,1]$. Find $F(x)$ and the median.</p>",
        "solution": [
          "Integrate from the left end of the support: $F(x) = \\int_0^x 3t^2\\,dt = x^3$ for $0 \\le x \\le 1$.",
          "The median $m$ solves $F(m) = 0.5$: $m^3 = 0.5$.",
          "$m = 0.5^{1/3}$."
        ],
        "result": "$F(x) = x^3$, median $\\approx 0.794$"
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
          "$1/3$",
          "$1/27$"
        ],
        "answer": 0,
        "explanation": "$\\int_0^3 cx^2 dx = c \\cdot \\frac{27}{3} = 9c = 1$, so $c = 1/9$. $1/27$ forgets to divide by 3 when integrating; $1/3$ uses the interval length."
      },
      {
        "type": "quiz",
        "question": "If $f(x) = e^{-x}$ for $x \\geq 0$, find the CDF $F(x)$ for $x \\geq 0$.",
        "options": [
          "$e^{-x}$",
          "$1 + e^{-x}$",
          "$1 - e^{-x}$"
        ],
        "answer": 2,
        "explanation": "$F(x) = \\int_0^x e^{-t}dt = 1 - e^{-x}$. $e^{-x}$ is the survival function $P(X > x)$."
      },
      {
        "type": "quiz",
        "question": "The median of a continuous distribution satisfies which equation?",
        "options": [
          "$f(m) = 0.5$",
          "$F'(m) = 0.5$",
          "$\\int_{-\\infty}^{m} f(x)dx = 0.5$"
        ],
        "answer": 2,
        "explanation": "The median splits the probability in half: $F(m) = 0.5$. $f(m) = 0.5$ uses the density, which is not a probability."
      },
      {
        "type": "quiz",
        "question": "If the CDF $F(x) = x^2$ on $[0, 1]$, what is the PDF $f(x)$ on that interval?",
        "options": [
          "$x^3/3$",
          "$2x$",
          "$2$"
        ],
        "answer": 1,
        "explanation": "Differentiate the CDF: $(x^2)' = 2x$. $x^3/3$ integrates instead."
      },
      {
        "type": "quiz",
        "question": "What is the $0.75$ quantile also known as?",
        "options": [
          "The median",
          "The first quartile ($Q_1$)",
          "The third quartile ($Q_3$)"
        ],
        "answer": 2,
        "explanation": "$F(x) = 0.75$ leaves a quarter of the probability above: the third quartile."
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
        "timeLimit": 30,
        "explanation": "$F(x) = x^2$, so $P(X \\le 0.5) = 0.25$. $0.5$ treats $X$ as uniform."
      },
      {
        "type": "exam",
        "question": "Let $f(x) = 1/3$ on $[1,4]$. Find the CDF $F(2)$.",
        "options": [
          "$2/3$",
          "$0$",
          "$1/3$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "Integrate from the left end: $F(2) = \\frac13(2 - 1) = \\frac13$. $2/3$ integrates from 0."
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
        "timeLimit": 30,
        "explanation": "$F(m) = m^2 = 0.5$, so $m = 1/\\sqrt2 \\approx 0.707$. $0.5$ would be the median of a uniform."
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
        "timeLimit": 30,
        "explanation": "$\\int_0^1 c(1 - x)dx = c/2 = 1$, so $c = 2$."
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
        "timeLimit": 30,
        "explanation": "$f(x) = F'(x) = \\frac{d}{dx}(1 - x^{-2}) = 2x^{-3}$. A density cannot be negative, so $-2/x^3$ has a sign error."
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
        "timeLimit": 30,
        "explanation": "$F(2) - F(1) = 1 - \\frac18 = \\frac78$. $1/8$ is $F(1)$ alone."
      },
      {
        "type": "exam",
        "question": "Find the $0.25$ quantile of $F(x) = x^2$ on $[0,1]$.",
        "options": [
          "$0.25$",
          "$0.5$",
          "$1/16$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "$F(q) = q^2 = 0.25$, so $q = 0.5$. $1/16$ squares 0.25 instead of taking the root."
      },
      {
        "type": "exam",
        "question": "If a PDF is $f(x) = 1.5 \\sqrt{x}$ on $[0, 1]$, what is $F(x)$?",
        "options": [
          "$x^{0.5}$",
          "$1.5 x^{1.5}$",
          "$x^{1.5}$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "$\\int_0^x 1.5\\sqrt t\\,dt = 1.5 \\cdot \\frac{x^{1.5}}{1.5} = x^{1.5}$. $1.5x^{1.5}$ forgets to divide by the new power."
      },
      {
        "type": "exam",
        "question": "Find the median of a uniform distribution $U(a,b)$.",
        "options": [
          "$(b-a)/2$",
          "$ab/2$",
          "$(a+b)/2$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "The uniform is symmetric about the middle of $[a, b]$, so the median is $(a+b)/2$."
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
        "timeLimit": 30,
        "explanation": "$F(c)$ is the probability up to $c$, so what is left above is $P(X > c) = 1 - F(c) = 1 - 0.9 = 0.1$."
      }
    ],
    "objectives": [
      "Find the constant that makes a function a valid density",
      "Derive the CDF from the PDF and back",
      "Compute medians and quantiles by solving $F(x) = p$"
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
        "type": "example",
        "title": "LOTUS in action",
        "problem": "<p>$f(x) = 3x^2$ on $[0,1]$. Find $E(X)$, $E(X^2)$ and $Var(X)$.</p>",
        "solution": [
          "$E(X) = \\int_0^1 x \\cdot 3x^2\\,dx = \\frac34$.",
          "LOTUS: $E(X^2) = \\int_0^1 x^2 \\cdot 3x^2\\,dx = \\frac35$, no need for the density of $X^2$.",
          "$Var(X) = \\frac35 - \\left(\\frac34\\right)^2 = \\frac{48 - 45}{80}$."
        ],
        "result": "$E(X) = 0.75$, $Var(X) = 3/80 = 0.0375$"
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
          "$[E(X)]^2$",
          "$\\int x^2 f(x) dx$",
          "$\\int x f(x) dx$"
        ],
        "answer": 1,
        "explanation": "LOTUS: weight $x^2$ by the density of $X$; no need to find the density of $X^2$. $[E(X)]^2$ is a different number unless $Var(X) = 0$."
      },
      {
        "type": "quiz",
        "question": "If $f(x)$ is symmetric around 0, then $\\int_{-\\infty}^{\\infty} x f(x)dx$ is:",
        "options": [
          "$0$",
          "$1$",
          "Undefined"
        ],
        "answer": 0,
        "explanation": "$xf(x)$ is odd when $f$ is even, so the areas on both sides cancel: 0 (if the integral exists)."
      },
      {
        "type": "quiz",
        "question": "The first derivative of the MGF $M_X(t)$ evaluated at $t=0$ gives:",
        "options": [
          "The expected value $E(X)$",
          "The variance $Var(X)$",
          "The second moment $E(X^2)$"
        ],
        "answer": 0,
        "explanation": "$M'(t) = E(Xe^{tX})$, which at $t = 0$ is $E(X)$. The second derivative gives $E(X^2)$."
      },
      {
        "type": "quiz",
        "question": "How is variance computed from the moments of X?",
        "options": [
          "$E(X^2) + [E(X)]^2$",
          "$E(X^2) - [E(X)]^2$",
          "$E(X^2) - E(X)$"
        ],
        "answer": 1,
        "explanation": "$Var(X) = E(X^2) - [E(X)]^2$. Subtracting $E(X)$ itself mixes units."
      },
      {
        "type": "quiz",
        "question": "If $M_X(t) = e^{2t + 4t^2}$, what is $E(X)$?",
        "options": [
          "$2$",
          "$8$",
          "$4$"
        ],
        "answer": 0,
        "explanation": "This is the normal MGF $e^{\\mu t + \\sigma^2t^2/2}$ with $\\mu = 2$, so $E(X) = M'(0) = 2$. $8$ is the variance $\\sigma^2$ (twice the $t^2$ coefficient); $4$ is the $t^2$ coefficient itself."
      },
      {
        "type": "exam",
        "question": "If $f(x) = 2x$ on $[0,1]$, find $E(X)$.",
        "options": [
          "$1/2$",
          "$2/3$",
          "$1/3$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "$E(X) = \\int_0^1 x \\cdot 2x\\,dx = 2/3$. $1/2$ is the uniform mean."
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
        "timeLimit": 30,
        "explanation": "$E(X^2) = \\int_0^1 x^2 \\cdot 2x\\,dx = 2/4 = 1/2$."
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
        "timeLimit": 30,
        "explanation": "$Var = \\frac12 - \\left(\\frac23\\right)^2 = \\frac{9 - 8}{18} = \\frac1{18}$. $1/12$ is the uniform variance."
      },
      {
        "type": "exam",
        "question": "Find $E(X)$ for $U(a,b)$.",
        "options": [
          "$(b-a)/2$",
          "$(b-a)^2/12$",
          "$(a+b)/2$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "The uniform balances at the middle of $[a, b]$: $(a+b)/2$."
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
        "timeLimit": 30,
        "explanation": "$Var = E(X^2) - E(X)^2 = \\frac{(b-a)^2}{12}$, which depends only on the width of the interval."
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
        "timeLimit": 30,
        "explanation": "$E(X^2) = Var(X) + [E(X)]^2 = 2 + 9 = 11$. $7$ adds $E(X)$ instead of its square."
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
        "timeLimit": 30,
        "explanation": "$M_X(0) = E(e^0) = E(1) = 1$ for every random variable."
      },
      {
        "type": "exam",
        "question": "Find $E(e^{3X})$ if the MGF of X is $M_X(t)$.",
        "options": [
          "$3 M_X(0)$",
          "$M_X(3)$",
          "$M_X'(3)$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "By definition $M_X(t) = E(e^{tX})$, so $E(e^{3X}) = M_X(3)$."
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
        "timeLimit": 30,
        "explanation": "$M''(t) = E(X^2e^{tX})$, which is $E(X^2)$ at 0. Variance needs one more step: $M''(0) - M'(0)^2$."
      },
      {
        "type": "exam",
        "question": "If $Y = aX + b$, the MGF $M_Y(t)$ is:",
        "options": [
          "$a M_X(t) + b$",
          "$e^{bt} M_X(at)$",
          "$e^{at} M_X(bt)$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "$M_Y(t) = E(e^{t(aX+b)}) = e^{bt}E(e^{(at)X}) = e^{bt}M_X(at)$."
      }
    ],
    "objectives": [
      "Compute $E(g(X))$ with LOTUS",
      "Compute variance from the first two moments",
      "Get moments from a moment generating function"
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
        "type": "example",
        "title": "Marginal on a triangle",
        "problem": "<p>$f(x,y) = 8xy$ on $0 < x < y < 1$. Find $f_Y(y)$.</p>",
        "solution": [
          "For a fixed $y$, $x$ runs from $0$ to $y$, not to 1: the bounds come from the support.",
          "$f_Y(y) = \\int_0^y 8xy\\,dx = 8y \\cdot \\frac{y^2}{2}$.",
          "$= 4y^3$. Check: $\\int_0^1 4y^3\\,dy = 1$."
        ],
        "result": "$f_Y(y) = 4y^3$ on $(0,1)$"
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
        "answer": 0,
        "explanation": "To remove $x$, integrate over all its values. Integrating over $y$ would give the marginal of $X$."
      },
      {
        "type": "quiz",
        "question": "If $f(x,y) = 2$ on the triangle $0 < x < y < 1$, are they independent?",
        "options": [
          "Yes, because the density is constant",
          "No, because the support boundary of $x$ depends on $y$",
          "Only if the covariance is zero"
        ],
        "answer": 1,
        "explanation": "The constraint $x < y$ makes the range of $x$ depend on $y$, so the variables cannot be independent even though the density is constant."
      },
      {
        "type": "quiz",
        "question": "The conditional expectation $E(X|Y)$ is:",
        "options": [
          "A constant number",
          "A random variable that is a function of Y",
          "A function of X"
        ],
        "answer": 1,
        "explanation": "$E(X|Y)$ is a function of $Y$: its value depends on the value $Y$ takes, so it is random."
      },
      {
        "type": "quiz",
        "question": "If $X$ and $Y$ are independent, the conditional density $f(x|y)$ is:",
        "options": [
          "Equal to the marginal density $f_X(x)$",
          "$0$",
          "$f_X(x) / f_Y(y)$"
        ],
        "answer": 0,
        "explanation": "Independence means $f(x,y) = f_X(x)f_Y(y)$, so $f(x|y) = f(x,y)/f_Y(y) = f_X(x)$."
      },
      {
        "type": "quiz",
        "question": "What is the double integral of $f(x,y) = x+y$ on $[0,1] \\times [0,1]$?",
        "options": [
          "$2$",
          "$0.5$",
          "$1$"
        ],
        "answer": 2,
        "explanation": "$\\int_0^1\\int_0^1 (x+y)\\,dx\\,dy = \\frac12 + \\frac12 = 1$, so $x + y$ is a valid joint density."
      },
      {
        "type": "exam",
        "question": "If $f(x,y) = c$ on $[0,2] \\times [0,3]$, find $c$.",
        "options": [
          "$1/5$",
          "$1/6$",
          "$1$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "The area is $2 \\times 3 = 6$, so $c \\cdot 6 = 1$ and $c = 1/6$."
      },
      {
        "type": "exam",
        "question": "Let $f(x,y) = x+y$ on $[0,1]^2$. Find the marginal $f_X(x)$.",
        "options": [
          "$x + y$",
          "$1/2$",
          "$x + 1/2$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "$f_X(x) = \\int_0^1 (x+y)dy = x + \\frac12$. Leaving $y$ in the answer means the integration was not done."
      },
      {
        "type": "exam",
        "question": "If $f(x,y) = e^{-x-y}$ for $x,y > 0$, are X and Y independent?",
        "options": [
          "No",
          "Yes",
          "Only if $x=y$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "$e^{-x-y} = e^{-x}e^{-y}$ on a rectangle (quadrant) support: it factors, so they are independent."
      },
      {
        "type": "exam",
        "question": "Evaluate the conditional density $f(x|y)$ if $f(x,y)=e^{-x-y}$ for $x,y>0$.",
        "options": [
          "$e^{-y}$",
          "$e^{-x-y}$",
          "$e^{-x}$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "$f(x|y) = \\frac{e^{-x}e^{-y}}{e^{-y}} = e^{-x}$, the marginal of $X$, as independence predicts."
      },
      {
        "type": "exam",
        "question": "Calculate $E(XY)$ if $f(x,y)=4xy$ on $[0,1]^2$.",
        "options": [
          "$1/4$",
          "$4/5$",
          "$4/9$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "$E(XY) = \\int\\int xy \\cdot 4xy = 4 \\cdot \\frac13 \\cdot \\frac13 = \\frac49$."
      },
      {
        "type": "exam",
        "question": "If $X,Y$ are independent and $E(X)=2, E(Y)=3$, find $E(XY)$.",
        "options": [
          "$5$",
          "$6$",
          "$0$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "Independence: $E(XY) = E(X)E(Y) = 6$. $5$ adds instead."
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
        "timeLimit": 30,
        "explanation": "Independence means knowing $Y$ changes nothing: $E(X|Y = y) = E(X) = 4$."
      },
      {
        "type": "exam",
        "question": "Marginals of $(X,Y)$ are $f_X, f_Y$. Joint CDF is $F(x,y)$. If independent, $F(x,y) = $",
        "options": [
          "$F_X(x)+F_Y(y)$",
          "$F_X(x)F_Y(y)$",
          "$1$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "Independence factors the joint CDF too: $F(x,y) = F_X(x)F_Y(y)$."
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
        "timeLimit": 30,
        "explanation": "For fixed $y$, $x$ runs over $(0, y)$: $\\int_0^y 2\\,dx = 2y$. $2(1 - y)$ uses the bounds of the other triangle."
      },
      {
        "type": "exam",
        "question": "Using the marginal $f_Y(y) = 2y$ on $[0,1]$, find the conditional $f(x|y)$ on $0 < x < y$.",
        "options": [
          "$2/y$",
          "$y$",
          "$1/y$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "$f(x|y) = 2/(2y) = 1/y$ on $(0, y)$: given $Y = y$, $X$ is uniform on $(0, y)$."
      }
    ],
    "objectives": [
      "Compute marginals and conditional densities by double integration",
      "Prove or disprove independence from a joint density",
      "Compute expectations of functions of two variables"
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
        "type": "example",
        "title": "Variance of a difference",
        "problem": "<p>$Var(X) = 4$, $Var(Y) = 9$, $Cov(X,Y) = 2$. Find $Var(2X - Y)$.</p>",
        "solution": [
          "$Var(aX + bY) = a^2Var(X) + b^2Var(Y) + 2ab\\,Cov(X,Y)$ with $a = 2$, $b = -1$.",
          "$= 4 \\cdot 4 + 1 \\cdot 9 + 2 \\cdot 2 \\cdot (-1) \\cdot 2$.",
          "$= 16 + 9 - 8$."
        ],
        "result": "$Var(2X - Y) = 17$"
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
        "answer": 0,
        "explanation": "Constants added inside a covariance disappear, multipliers come out: $2Cov(X,Y)$. The $+3$ shifts values but does not move with $Y$."
      },
      {
        "type": "quiz",
        "question": "If $X$ and $Y$ are negatively correlated, then $Var(X + Y)$ is:",
        "options": [
          "Smaller than $Var(X) + Var(Y)$",
          "Larger than $Var(X) + Var(Y)$",
          "Equal to $Var(X) + Var(Y)$"
        ],
        "answer": 0,
        "explanation": "With $Cov < 0$ the cross term $2Cov$ is negative, so the sum varies less than the parts: high values of one offset low values of the other."
      },
      {
        "type": "quiz",
        "question": "What does $\\rho = 1$ mean?",
        "options": [
          "Perfect positive linear relationship",
          "No relationship",
          "Perfect negative linear relationship"
        ],
        "answer": 0,
        "explanation": "$\\rho = 1$: every point lies on a rising straight line. $\\rho = -1$ is the falling line."
      },
      {
        "type": "quiz",
        "question": "Expand $Cov(X+Y, X-Y)$.",
        "options": [
          "$Var(X) - Var(Y)$",
          "$Var(X) + Var(Y)$",
          "$0$"
        ],
        "answer": 0,
        "explanation": "Expand by bilinearity: $Var(X) - Cov(X,Y) + Cov(Y,X) - Var(Y) = Var(X) - Var(Y)$."
      },
      {
        "type": "quiz",
        "question": "If $Var(X) = 4$ and $Var(Y) = 9$, what is the maximum possible value of $|Cov(X,Y)|$?",
        "options": [
          "$6$",
          "$13$",
          "$36$"
        ],
        "answer": 0,
        "explanation": "Cauchy-Schwarz: $|Cov| \\le \\sigma_X\\sigma_Y = 2 \\cdot 3 = 6$. $13$ adds the variances; $36$ multiplies them."
      },
      {
        "type": "exam",
        "question": "If $Var(X)=4, Var(Y)=9$, and they are independent, find $Var(X+Y)$.",
        "options": [
          "$5$",
          "$13$",
          "$25$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "Independent: $Var(X + Y) = 4 + 9 = 13$. $25$ adds the standard deviations and squares."
      },
      {
        "type": "exam",
        "question": "If $Var(X)=4, Var(Y)=9$, and they are independent, find $Var(X-Y)$.",
        "options": [
          "$5$",
          "$13$",
          "$-5$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "$Var(X - Y) = 4 + 9 = 13$: subtracting an independent variable still adds its spread. $-5$ is impossible for a variance."
      },
      {
        "type": "exam",
        "question": "If $Var(X)=4, Var(Y)=9, Cov(X,Y)=2$, find $Var(X+Y)$.",
        "options": [
          "$13$",
          "$17$",
          "$15$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "With dependence the cross term stays: $Var(X+Y) = 4 + 9 + 2 \\cdot 2 = 17$. $13$ drops the covariance term."
      },
      {
        "type": "exam",
        "question": "If $Var(X)=4, Var(Y)=9, Cov(X,Y)=2$, find $Var(X-Y)$.",
        "options": [
          "$13$",
          "$9$",
          "$11$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "$Var(X-Y) = Var(X) + Var(Y) - 2Cov(X,Y) = 4 + 9 - 4 = 9$. $13$ drops the covariance; $11$ subtracts it only once."
      },
      {
        "type": "exam",
        "question": "Calculate $Cov(3X - 1, 4Y + 2)$ if $Cov(X,Y) = 2$.",
        "options": [
          "$8$",
          "$12$",
          "$24$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "Shifts vanish, multipliers come out: $3 \\cdot 4 \\cdot 2 = 24$."
      },
      {
        "type": "exam",
        "question": "If $Var(X) = 1$ and $Y = -2X + 3$, find $Cov(X,Y)$.",
        "options": [
          "$2$",
          "$-2$",
          "$0$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "$Cov(X, -2X + 3) = -2\\,Cov(X,X) + 0 = -2\\,Var(X) = -2$. The $+3$ never moves, so it adds nothing."
      },
      {
        "type": "exam",
        "question": "Find the correlation $\\rho$ if $Var(X)=1, Var(Y)=4, Cov(X,Y)=-1$.",
        "options": [
          "$-1$",
          "$-0.5$",
          "$-0.25$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "$\\rho = \\frac{-1}{1 \\cdot 2} = -0.5$. $-0.25$ divides by the variance 4 instead of the standard deviation 2."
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
        "timeLimit": 30,
        "explanation": "$Cov(X+Y, X-Y) = Var(X) - Var(Y) = 0$ when the variances are equal."
      },
      {
        "type": "exam",
        "question": "If $Y = aX + b$ with $a > 0$, the correlation coefficient is:",
        "options": [
          "$-1$",
          "$a$",
          "$1$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "A positive slope puts all points on a rising line: $\\rho = 1$, whatever the value of $a$."
      },
      {
        "type": "exam",
        "question": "If $Y = aX + b$ with $a < 0$, the correlation coefficient is:",
        "options": [
          "$1$",
          "$-1$",
          "$a$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "A negative slope puts all points on a falling line: $\\rho = -1$."
      }
    ],
    "objectives": [
      "Expand covariances of linear combinations",
      "Compute $Var(X \\pm Y)$ with and without independence",
      "Bound and compute the correlation coefficient"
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
        "type": "example",
        "title": "The CDF method",
        "problem": "<p>$X \\sim U(0,1)$. Find the density of $Y = X^2$.</p>",
        "solution": [
          "Start from the CDF of $Y$: $F_Y(y) = P(X^2 \\le y) = P(X \\le \\sqrt{y})$ for $0 < y < 1$.",
          "$X$ is uniform, so $P(X \\le \\sqrt y) = \\sqrt y$.",
          "Differentiate: $f_Y(y) = \\frac{d}{dy}\\sqrt y = \\frac{1}{2\\sqrt y}$."
        ],
        "result": "$f_Y(y) = \\frac{1}{2\\sqrt{y}}$ on $(0,1)$"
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
          "Calculating expected value",
          "Bivariate transformation of random variables",
          "Proving independence"
        ],
        "answer": 1,
        "explanation": "The Jacobian rescales areas when $(X, Y)$ is mapped to $(U, V)$, so the density of the new pair is correct."
      },
      {
        "type": "quiz",
        "question": "If $Y = X^2$ where $X \\sim N(0,1)$, what distribution does $Y$ follow?",
        "options": [
          "Normal $N(0,1)$",
          "Exponential",
          "Chi-squared with 1 degree of freedom ($\\chi^2_1$)"
        ],
        "answer": 2,
        "explanation": "The square of a standard normal is $\\chi^2_1$ by definition (and by the CDF method). It is never negative, so it cannot be normal."
      },
      {
        "type": "quiz",
        "question": "If $X$ and $Y$ are independent, the MGF of $X+Y$ is:",
        "options": [
          "The sum of their MGFs",
          "The composite of their MGFs",
          "The product of their MGFs"
        ],
        "answer": 2,
        "explanation": "$M_{X+Y}(t) = E(e^{tX}e^{tY}) = M_X(t)M_Y(t)$ by independence."
      },
      {
        "type": "quiz",
        "question": "The Jacobian determinant represents the ratio of:",
        "options": [
          "Marginal densities",
          "Area/volume change under transformation",
          "Expected values"
        ],
        "answer": 1,
        "explanation": "The absolute Jacobian is the local factor by which the transformation stretches area, and the density must shrink by the same factor."
      },
      {
        "type": "quiz",
        "question": "Which distribution is defined as the sum of squared standard normal variables?",
        "options": [
          "Gamma",
          "Log-normal",
          "Chi-squared"
        ],
        "answer": 2,
        "explanation": "$\\chi^2_k$ is defined as the sum of $k$ squared independent standard normals."
      },
      {
        "type": "exam",
        "question": "If $X \\sim Exp(\\lambda)$ and $Y = 3X$, find the PDF of $Y$.",
        "options": [
          "$3\\lambda e^{-3\\lambda y}$",
          "$\\lambda e^{-\\lambda y}$",
          "$\\frac{\\lambda}{3} e^{-\\frac{\\lambda y}{3}}$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "$P(Y \\le y) = P(X \\le y/3) = 1 - e^{-\\lambda y/3}$; differentiate to get $\\frac\\lambda3 e^{-\\lambda y/3}$: stretching by 3 lowers the rate. $3\\lambda e^{-3\\lambda y}$ compresses instead."
      },
      {
        "type": "exam",
        "question": "Find the MGF of $X+Y$ if $M_X(t) = e^{2t^2}$ and $M_Y(t) = e^{3t^2}$ are independent.",
        "options": [
          "$e^{6t^2}$",
          "$e^{5t^2}$",
          "$e^{2.5t^2}$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "Multiply the MGFs: $e^{2t^2}e^{3t^2} = e^{5t^2}$. $e^{6t^2}$ multiplies the exponents."
      },
      {
        "type": "exam",
        "question": "Let $X \\sim U(0,1)$. Find the PDF of $Y = -\\ln(X)$.",
        "options": [
          "$1/y$ for $y > 0$",
          "$e^{-y}$ for $y > 0$",
          "$e^{-y/2}$ for $y > 0$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "$P(Y \\le y) = P(X \\ge e^{-y}) = 1 - e^{-y}$, so $f_Y(y) = e^{-y}$: an $Exp(1)$."
      },
      {
        "type": "exam",
        "question": "The MGF of $N(0,1)$ is $M_Z(t) = e^{t^2/2}$. Find the MGF of $X = 3Z + 2$.",
        "options": [
          "$e^{2t + 9.5t^2}$",
          "$e^{3t + 2t^2}$",
          "$e^{2t + 4.5t^2}$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "$M_X(t) = e^{2t}M_Z(3t) = e^{2t + 9t^2/2} = e^{2t + 4.5t^2}$. $9.5t^2$ adds the 1/2 instead of halving 9."
      },
      {
        "type": "exam",
        "question": "If $Y = e^X$ and $X \\sim N(\\mu, \\sigma^2)$, what is the distribution of Y?",
        "options": [
          "Exponential",
          "Chi-squared",
          "Log-normal"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "If $\\ln Y$ is normal, $Y$ is log-normal by definition."
      },
      {
        "type": "exam",
        "question": "What is the Jacobian determinant of $u = x+y, v = x-y$?",
        "options": [
          "$2$",
          "$1$",
          "$-2$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "$\\det\\begin{pmatrix}1 & 1\\\\1 & -1\\end{pmatrix} = -1 - 1 = -2$; the density uses its absolute value."
      },
      {
        "type": "exam",
        "question": "If $X$ and $Y$ are iid $U(0,1)$, what is the PDF of $Z = X+Y$ on $[0,1]$?",
        "options": [
          "$2-z$",
          "$z$",
          "$1$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "Convolution of two uniforms: on $[0,1]$ the density rises linearly as $z$; on $[1,2]$ it falls as $2 - z$."
      },
      {
        "type": "exam",
        "question": "If $X \\sim N(0,1)$, what is $E(X^3)$?",
        "options": [
          "$3$",
          "$1.5$",
          "$0$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "$x^3\\varphi(x)$ is odd, so the integral over the symmetric line is 0."
      },
      {
        "type": "exam",
        "question": "The convolution formula $f_Z(z) = \\int f_X(z-y)f_Y(y)dy$ is used for sum of ___ variables.",
        "options": [
          "dependent",
          "independent",
          "any"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "Convolution adds independent variables by summing over every split $z = x + y$."
      },
      {
        "type": "exam",
        "question": "If $M_X(t) = (1-t)^{-3}$, find the mean $E(X)$.",
        "options": [
          "$1/3$",
          "$9$",
          "$3$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "$(1-t)^{-3}$ is a Gamma(3, 1) MGF; $M'(0) = 3(1-0)^{-4} = 3$."
      }
    ],
    "objectives": [
      "Find the density of $Y = g(X)$ with the CDF method",
      "Use the Jacobian for two-variable transformations",
      "Identify distributions of sums through MGFs"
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
        "type": "example",
        "title": "Law of total variance",
        "problem": "<p>$Y \\mid X \\sim Poisson(X)$ with $X \\sim Exp(1)$. Find $E(Y)$ and $Var(Y)$.</p>",
        "solution": [
          "For a Poisson, mean and variance both equal the parameter: $E(Y|X) = X$, $Var(Y|X) = X$.",
          "Tower property: $E(Y) = E(X) = 1$.",
          "Total variance: $Var(Y) = E[Var(Y|X)] + Var[E(Y|X)] = E(X) + Var(X) = 1 + 1$."
        ],
        "result": "$E(Y) = 1$, $Var(Y) = 2$"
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
          "$E(X)$",
          "$E(Y)$",
          "$E(XY)$"
        ],
        "answer": 1,
        "explanation": "Averaging the conditional means over all values of $X$ gives the overall mean of $Y$."
      },
      {
        "type": "quiz",
        "question": "In the Law of Total Variance, $Var(Y)$ is split into how many terms?",
        "options": [
          "Two terms: the mean of the conditional variance and the variance of the conditional mean",
          "Three terms",
          "Only one term"
        ],
        "answer": 0,
        "explanation": "$Var(Y) = E[Var(Y|X)] + Var[E(Y|X)]$: the average spread within groups plus the spread between group means."
      },
      {
        "type": "quiz",
        "question": "If $X$ and $Y$ are independent, what is $Var(Y|X)$?",
        "options": [
          "$0$",
          "$Var(X)$",
          "$Var(Y)$"
        ],
        "answer": 2,
        "explanation": "Independence: knowing $X$ does not change how $Y$ varies, so $Var(Y|X) = Var(Y)$."
      },
      {
        "type": "quiz",
        "question": "The term $Var[E(Y|X)]$ represents:",
        "options": [
          "The unexplained variance in Y",
          "The variance in Y explained by X",
          "The joint covariance"
        ],
        "answer": 1,
        "explanation": "$E(Y|X)$ is the part of $Y$ predicted by $X$; its variance is the variance explained by $X$."
      },
      {
        "type": "quiz",
        "question": "Is $E(Y|X)$ a constant number?",
        "options": [
          "Yes, always",
          "No, it is a random variable because it depends on the random outcome of X",
          "Only if X and Y are independent"
        ],
        "answer": 1,
        "explanation": "$E(Y|X)$ depends on the value $X$ takes, so it is a random variable (a function of $X$)."
      },
      {
        "type": "exam",
        "question": "If $E(Y|X) = 2X + 1$ and $E(X) = 3$, find $E(Y)$ using the tower property.",
        "options": [
          "$6$",
          "$7$",
          "$8$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "Tower property: $E(Y) = E[E(Y|X)] = E(2X + 1) = 2 \\cdot 3 + 1 = 7$. $6$ forgets the $+1$."
      },
      {
        "type": "exam",
        "question": "If $Var(Y|X) = 4$ and $E(Y|X) = 3X$, with $Var(X) = 2$, find $Var(Y)$.",
        "options": [
          "$10$",
          "$18$",
          "$22$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "$Var(Y) = E(4) + Var(3X) = 4 + 9 \\cdot 2 = 22$. $10$ forgets to square the 3."
      },
      {
        "type": "exam",
        "question": "Find $E(Y)$ if $Y|X \\sim N(X, 1)$ and $X \\sim U(0,2)$.",
        "options": [
          "$2$",
          "$0.5$",
          "$1$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "$E(Y) = E[E(Y|X)] = E(X) = 1$, the middle of $(0, 2)$."
      },
      {
        "type": "exam",
        "question": "Find the unconditional variance $Var(Y)$ if $Y|X \\sim N(X, 4)$ and $X \\sim U(0,6)$ (recall $Var(U) = L^2/12$).",
        "options": [
          "$10$",
          "$7$",
          "$4$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "$Var(Y) = E(4) + Var(X) = 4 + \\frac{36}{12} = 7$."
      },
      {
        "type": "exam",
        "question": "If $X$ and $Y$ are independent, what is $E(Y|X)$?",
        "options": [
          "$E(X)$",
          "$E(Y)$",
          "$E(XY)$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "Independence: $E(Y|X) = E(Y)$, a constant."
      },
      {
        "type": "exam",
        "question": "If $Var(E(Y|X)) = 0$, what does this imply?",
        "options": [
          "X and Y are independent",
          "The variance of Y is zero",
          "The conditional mean of Y given X is constant"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "If the conditional mean never varies, it is the same constant whatever $X$ is. That does not make $X$ and $Y$ independent: the variance of $Y$ may still depend on $X$."
      },
      {
        "type": "exam",
        "question": "Find $E(Y^2)$ if $E[E(Y^2|X)] = 15$.",
        "options": [
          "$225$",
          "Need more info",
          "$15$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "The tower property: $E[E(Y^2|X)] = E(Y^2) = 15$."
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
        "timeLimit": 30,
        "explanation": "$X$ is known once we condition on $X$, so $X \\cdot E(Y|X) = E(XY|X)$; take expectations: $E(XY)$."
      },
      {
        "type": "exam",
        "question": "If $Y = X^2$, what is $E(Y|X)$?",
        "options": [
          "$X$",
          "$X^2$",
          "$E(X^2)$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "Once $X$ is known, $X^2$ is known exactly: $E(X^2|X) = X^2$."
      },
      {
        "type": "exam",
        "question": "If $Y = X^2$, what is $Var(Y|X)$?",
        "options": [
          "$Var(X)$",
          "$0$",
          "$X^4$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "$Y = X^2$ is fully determined by $X$, so there is no spread left once $X$ is known: 0."
      }
    ],
    "objectives": [
      "Apply the tower property $E[E(Y|X)] = E(Y)$",
      "Split $Var(Y)$ with the law of total variance",
      "Treat $E(Y|X)$ and $Var(Y|X)$ as random variables"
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
        "type": "example",
        "title": "Distribution of the maximum",
        "problem": "<p>$X_1, \\dots, X_4$ are iid $U(0,1)$. Find $E(X_{(4)})$.</p>",
        "solution": [
          "The maximum is below $x$ only if all four are: $F(x) = x^4$.",
          "Differentiate: $f(x) = 4x^3$ on $(0,1)$.",
          "$E(X_{(4)}) = \\int_0^1 x \\cdot 4x^3\\,dx = \\frac45$."
        ],
        "result": "$E(X_{(4)}) = 0.8$"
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
          "The sample maximum",
          "The sample median",
          "The sample minimum"
        ],
        "answer": 2,
        "explanation": "$X_{(1)}$ is the smallest value of the sorted sample: the minimum."
      },
      {
        "type": "quiz",
        "question": "What is the CDF of the sample maximum $X_{(n)}$ for $n$ iid variables with CDF $F(x)$?",
        "options": [
          "$1 - [1-F(x)]^n$",
          "$[F(x)]^n$",
          "$n F(x)$"
        ],
        "answer": 1,
        "explanation": "The maximum is below $x$ only if every value is: $P(X_{(n)} \\le x) = F(x)^n$. $1 - [1 - F(x)]^n$ is the minimum's CDF."
      },
      {
        "type": "quiz",
        "question": "The Central Limit Theorem states that the sample mean converges to what distribution as $n \\to \\infty$?",
        "options": [
          "Normal distribution",
          "Uniform distribution",
          "Exponential distribution"
        ],
        "answer": 0,
        "explanation": "For iid variables with finite variance, the standardised sample mean converges to a normal distribution."
      },
      {
        "type": "quiz",
        "question": "How large does a sample size $n$ typically need to be for the CLT to apply safely?",
        "options": [
          "$n \\geq 5$",
          "$n \\geq 1000$",
          "$n \\geq 30$"
        ],
        "answer": 2,
        "explanation": "$n \\ge 30$ is the usual rule of thumb; strongly skewed distributions may need more."
      },
      {
        "type": "quiz",
        "question": "What is the standard error (standard deviation of the sample mean $\\bar{X}_n$)?",
        "options": [
          "$\\sigma / \\sqrt{n}$",
          "$\\sigma^2 / n$",
          "$\\sigma$"
        ],
        "answer": 0,
        "explanation": "$Var(\\bar X) = \\sigma^2/n$, so its standard deviation is $\\sigma/\\sqrt n$. $\\sigma^2/n$ is the variance, not the standard error."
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
        "timeLimit": 30,
        "explanation": "The maximum is at most $x$ only if all three values are, each with probability $x$: $x^3$. $1-(1-x)^3$ is the minimum's CDF."
      },
      {
        "type": "exam",
        "question": "Find the PDF of the maximum of 3 iid $U(0,1)$ variables on $[0,1]$ by differentiating the CDF.",
        "options": [
          "$3(1-x)^2$",
          "$3x^2$",
          "$1$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "The PDF is the derivative of the CDF: $\\frac{d}{dx}x^3 = 3x^2$, larger near 1, where a maximum tends to be."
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
        "timeLimit": 30,
        "explanation": "The minimum is above $x$ only if both are: $(1 - x)^2$, so $F(x) = 1 - (1 - x)^2$."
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
        "timeLimit": 30,
        "explanation": "$\\frac{d}{dx}[1 - (1-x)^2] = 2(1 - x)$: the minimum is more likely near 0."
      },
      {
        "type": "exam",
        "question": "If $X_i$ are iid with mean 10 and variance 4, find the variance of the sample average $\\bar{X}_{100}$.",
        "options": [
          "$0.4$",
          "$4$",
          "$0.04$"
        ],
        "answer": 2,
        "timeLimit": 30,
        "explanation": "Averaging $n$ independent values divides the variance by $n$: $Var(\\bar X_{100}) = 4/100 = 0.04$. $0.4$ divides by $\\sqrt{100}$; $4$ forgets to divide."
      },
      {
        "type": "exam",
        "question": "According to the CLT, the sum of 100 iid variables with mean 2 and variance 9 is approximately:",
        "options": [
          "$N(2, 0.09)$",
          "$N(200, 900)$",
          "$N(200, 90)$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "The sum has mean $100 \\cdot 2 = 200$ and variance $100 \\cdot 9 = 900$. $N(200, 90)$ divides the variance by 10."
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
        "timeLimit": 30,
        "explanation": "Chain rule on $F(x)^n$: $nF(x)^{n-1}f(x)$. Forgetting $f(x)$ drops the inner derivative."
      },
      {
        "type": "exam",
        "question": "Which theorem guarantees that the sample average converges to the true mean almost surely?",
        "options": [
          "Central Limit Theorem",
          "Strong Law of Large Numbers",
          "Bayes' Theorem"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "The Strong Law of Large Numbers gives almost sure convergence of the average to the mean; the CLT describes the shape of the fluctuations."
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
        "timeLimit": 30,
        "explanation": "$Var(\\bar X_n) = \\sigma^2/n \\to 0$: the average settles on the mean."
      },
      {
        "type": "exam",
        "question": "For $n$ iid exponential variables $Exp(\\lambda)$, the minimum $X_{(1)}$ is distributed as:",
        "options": [
          "$Exp(\\lambda/n)$",
          "$Exp(n\\lambda)$",
          "$Gamma(n, \\lambda)$"
        ],
        "answer": 1,
        "timeLimit": 30,
        "explanation": "$P(X_{(1)} > x) = (e^{-\\lambda x})^n = e^{-n\\lambda x}$: an exponential with rate $n\\lambda$."
      }
    ],
    "objectives": [
      "Derive the CDF and PDF of the minimum and maximum",
      "Compute the mean and variance of a sample average",
      "Apply the Central Limit Theorem to sums and means"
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
