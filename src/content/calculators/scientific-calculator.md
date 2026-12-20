---
ui: |
  <div class="calc-split"><div class="calc-inputs"><div class="form-group"><label for="sciExpr">Expression</label><div class="input-row"><input type="text" id="sciExpr" value="2+3*4" autocomplete="off" spellcheck="false"></div></div><div class="form-group"><label for="sciAngle">Angle unit</label><div class="input-row"><select id="sciAngle"><option value="deg" selected>Degrees</option><option value="rad">Radians</option></select></div></div><div class="sci-pad" role="group" aria-label="Calculator keypad"><button type="button" class="sci-key" data-insert="7" aria-label="Insert 7">7</button><button type="button" class="sci-key" data-insert="8" aria-label="Insert 8">8</button><button type="button" class="sci-key" data-insert="9" aria-label="Insert 9">9</button><button type="button" class="sci-key" data-insert="/" aria-label="Insert /">/</button><button type="button" class="sci-key" data-insert="(" aria-label="Insert (">(</button><button type="button" class="sci-key" data-insert=")" aria-label="Insert )">)</button><button type="button" class="sci-key" data-insert="4" aria-label="Insert 4">4</button><button type="button" class="sci-key" data-insert="5" aria-label="Insert 5">5</button><button type="button" class="sci-key" data-insert="6" aria-label="Insert 6">6</button><button type="button" class="sci-key" data-insert="*" aria-label="Insert *">*</button><button type="button" class="sci-key" data-insert="^" aria-label="Insert ^">^</button><button type="button" class="sci-key" data-insert="sqrt(" aria-label="Insert sqrt(">sqrt(</button><button type="button" class="sci-key" data-insert="1" aria-label="Insert 1">1</button><button type="button" class="sci-key" data-insert="2" aria-label="Insert 2">2</button><button type="button" class="sci-key" data-insert="3" aria-label="Insert 3">3</button><button type="button" class="sci-key" data-insert="-" aria-label="Insert -">-</button><button type="button" class="sci-key" data-insert="sin(" aria-label="Insert sin(">sin(</button><button type="button" class="sci-key" data-insert="cos(" aria-label="Insert cos(">cos(</button><button type="button" class="sci-key" data-insert="0" aria-label="Insert 0">0</button><button type="button" class="sci-key" data-insert="." aria-label="Insert .">.</button><button type="button" class="sci-key" data-insert="pi" aria-label="Insert pi">pi</button><button type="button" class="sci-key" data-insert="+" aria-label="Insert +">+</button><button type="button" class="sci-key" data-insert="tan(" aria-label="Insert tan(">tan(</button><button type="button" class="sci-key" data-insert="log(" aria-label="Insert log(">log(</button><button type="button" class="sci-key" data-insert="ln(" aria-label="Insert ln(">ln(</button><button type="button" class="sci-key" data-insert="e" aria-label="Insert e">e</button><button type="button" class="sci-key" data-insert="!" aria-label="Insert !">!</button><button type="button" class="sci-key" data-insert="%" aria-label="Insert %">%</button><button type="button" class="sci-key" data-insert="⌫" aria-label="Insert ⌫">⌫</button><button type="button" class="sci-key" data-insert="C" aria-label="Insert C">C</button></div><p class="data-source-note">Supports + − * / ^ ( ) ! % , sin cos tan, log (base 10), ln, sqrt, pi and e. Evaluated by a safe parser in your browser — nothing is sent anywhere.</p></div><div class="result-panel" aria-live="polite"><div class="result-primary-label">Result</div><div class="result-primary-value" id="resSciValue">14</div><div class="result-breakdown"><div class="breakdown-row"><span>Expression</span><strong id="resSciExpr">2+3*4</strong></div><div class="breakdown-row"><span>Angle unit</span><strong id="resSciAngle">Degrees</strong></div></div><div class="calc-actions"><button type="button" class="btn-copy" id="copySciResult">📋 Copy Result</button><button type="button" class="btn-reset" id="resetSciForm">↺ Reset</button></div></div></div>
faqs:
  - q: "What is 2+3*4 on a scientific calculator?"
    a: "14. Multiplication is evaluated before addition, so it is 2 + 12, not 5 × 4 = 20."
  - q: "Why does sin(30) give different answers?"
    a: "Angle unit: in degrees sin(30°) = 0.5, while in radians sin(30 rad) is about -0.988. Check the Degrees/Radians selector before trusting a trig result."
  - q: "Does this calculator use eval?"
    a: "No. Expressions are parsed by a hand-written recursive-descent parser that only understands arithmetic, functions and constants, so typed input cannot run code."
  - q: "What does 2^3^2 equal?"
    a: "512. Powers associate to the right, so it is 2^(3^2) = 2^9, not (2^3)^2 = 64."
---

## How to Use the Scientific Calculator

Type an expression such as `2+3*4`, `sin(30)` or `sqrt(16)+2^3`, or tap the keypad. Choose **degrees or radians** for trigonometry. The result updates as you type, and the Share button copies a link containing your expression.

## How It Evaluates

<p class="formula-block">Order: parentheses → factorial → powers (right-associative) → × ÷ → + −</p>

The calculator uses a hand-written recursive-descent parser — never `eval` — so an expression can only ever do arithmetic. Supported functions are `sin`, `cos`, `tan`, `log` (base 10), `ln` (natural log) and `sqrt`, plus the constants `pi` and `e`, postfix factorial `!`, and `%` as a postfix percent (50% = 0.5). Implicit multiplication works: `2pi` and `3(4+1)` are understood. Powers associate to the right, so `2^3^2` is 2^(3^2) = 512, and `-2^2` is −4, matching mathematical convention.

### Worked Examples

- `2+3*4` = **14**, because multiplication binds tighter than addition.
- `sin(30)` in degree mode = **0.5**; in radian mode sin(30 rad) ≈ −0.988, so check the angle unit.
- `sqrt(16)+2^3` = 4 + 8 = **12**.
- `5!` = **120**, and `log(1000)` = **3** while `ln(e)` = **1**.
- Division by zero, `sqrt(-1)`, `log(0)` and malformed expressions such as `2+*3` show a named error and blank the result instead of guessing.

## Assumptions & Limitations

- Results use double-precision floating point, so very long decimals are rounded for display (up to 10 significant decimals, trailing zeros trimmed).
- Factorial is defined for whole numbers 0–170; larger or non-integer factorials error rather than approximating with the gamma function.
- Tangent near 90° (or π/2) grows without bound and will show a very large number. Related: [Percentage Calculator](/math/percentage-calculator/), [Fraction Calculator](/math/fraction-calculator/), [Quadratic Equation Solver](/math/quadratic-equation-solver/).

## Degrees, Radians and Common Pitfalls

Most school trigonometry uses degrees, while calculus and programming languages use radians — mixing them is the classic source of wrong answers, which is why the angle unit is shown next to every result. Other frequent pitfalls: `log` here is base 10 while `ln` is base e; a leading minus applies after powers, so `-2^2` is −4 while `(-2)^2` is 4; and percent is a postfix divide-by-100, so `200+10%` is 200.1, not 220 — use `200*1.1` for a 10% increase. When in doubt, add parentheses: they cost nothing and make intent explicit.

## Sources

The formulas, thresholds and methods above follow these references:

- [NIST Digital Library of Mathematical Functions](https://dlmf.nist.gov/) — definitions of trigonometric, logarithmic and factorial functions.
