---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group"><label for="quadA">a (coefficient of x²)</label><div class="input-row"><input type="number" id="quadA" value="1" step="any"></div></div>
      <div class="form-group"><label for="quadB">b (coefficient of x)</label><div class="input-row"><input type="number" id="quadB" value="-5" step="any"></div></div>
      <div class="form-group"><label for="quadC">c (constant)</label><div class="input-row"><input type="number" id="quadC" value="6" step="any"></div></div>
      <p class="data-source-note">Solves ax² + bx + c = 0. Complex roots are shown when the discriminant is negative.</p>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Roots</div>
      <div class="result-primary-value" id="resQuadRoots">x = 3 or x = 2</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>Discriminant (b² − 4ac)</span><strong id="resQuadDisc">1</strong></div>
        <div class="breakdown-row"><span>Root Type</span><strong id="resQuadType">Two real roots</strong></div>
        <div class="breakdown-row"><span>Vertex (h, k)</span><strong id="resQuadVertex">(2.5, -0.25)</strong></div>
        <div class="breakdown-row"><span>Axis of Symmetry</span><strong id="resQuadAxis">x = 2.5</strong></div>
      </div>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyQuadResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetQuadForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How do you solve x² − 5x + 6 = 0?"
    a: "Here a = 1, b = −5 and c = 6. The discriminant is (−5)² − 4 × 1 × 6 = 25 − 24 = 1, and √1 = 1. The quadratic formula gives x = (5 ± 1) ÷ 2, so x = 3 or x = 2. Checking: 9 − 15 + 6 = 0 and 4 − 10 + 6 = 0."
  - q: "What does the discriminant tell you?"
    a: "The discriminant b² − 4ac decides the root type before you finish solving. If it is positive, there are two distinct real roots; if it is exactly zero, one repeated real root; if it is negative, two complex roots involving i, the square root of −1."
  - q: "What are complex roots, in plain terms?"
    a: "They appear when the parabola never crosses the x-axis, so no real number solves the equation. For x² + 2x + 5 = 0 the roots are −1 + 2i and −1 − 2i, where i² = −1. They always come in conjugate pairs like this."
  - q: "What is the vertex of the parabola?"
    a: "The vertex is the turning point — the minimum when a is positive, the maximum when a is negative. It sits at x = −b ÷ (2a); for x² − 5x + 6 that is x = 2.5, and substituting back gives y = −0.25, so the vertex is (2.5, −0.25)."
---

## How to Use the Quadratic Equation Solver

1. **Enter a, b and c:** For an equation written as ax² + bx + c = 0, type the three coefficients. The defaults solve x² − 5x + 6 = 0, so a = 1, b = −5 and c = 6. Decimals and negative values are welcome.
2. **Read the Roots:** The headline result gives both solutions, followed by the discriminant, the root type, the vertex of the parabola, and its axis of symmetry.
3. **Try a Negative Discriminant:** Enter a = 1, b = 2, c = 5 and the solver returns the complex pair x = −1 + 2i or x = −1 − 2i instead of pretending real roots exist.

Quadratic equations model projectile paths, areas, profit curves and countless school and engineering problems. The solver shows not just the roots but the discriminant and vertex, so you can see *why* the answer takes the form it does.

## Quadratic Formula

<p class="formula-block">x = (−b ± √(b² − 4ac)) ÷ (2a) &nbsp;·&nbsp; Vertex x = −b ÷ (2a)</p>

The expression under the square root, b² − 4ac, is the **discriminant**. A positive discriminant gives two distinct real roots, zero gives one repeated root where the parabola just touches the x-axis, and a negative discriminant gives two complex conjugate roots. The vertex x-coordinate, −b ÷ (2a), is exactly midway between the roots.

### Worked Examples

- **Two real roots (the default):** **x² − 5x + 6 = 0** has discriminant 25 − 24 = **1**, so x = (5 ± 1) ÷ 2 gives **x = 3 or x = 2**. The vertex is **(2.5, −0.25)** and the axis of symmetry is **x = 2.5**.
- **Complex roots:** **x² + 2x + 5 = 0** has discriminant 4 − 20 = **−16**, so x = (−2 ± 4i) ÷ 2 = **−1 + 2i or −1 − 2i**, with vertex **(−1, 4)** sitting above the x-axis.
- **A repeated root:** **x² − 6x + 9 = 0** has discriminant 36 − 36 = **0**, so both roots coincide at **x = 3**, and the vertex (3, 0) touches the axis.

## Assumptions & Limitations

- The coefficient a must not be zero: with a = 0 the equation is linear (bx + c = 0), not quadratic, so the calculator shows an error and blanks the results instead of dividing by zero.
- Roots are rounded to four decimal places for display when they are not whole numbers. For exact work, keep the surd form (−b ± √D) ÷ 2a; the decimal is an approximation of it.
- Very large coefficients can overflow double-precision arithmetic. If the discriminant is not a finite number, the calculator reports an error rather than showing a meaningless root.
