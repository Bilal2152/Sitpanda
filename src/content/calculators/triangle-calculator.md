---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group"><label for="triA">Side a</label><div class="input-row"><input type="number" id="triA" value="3" step="any"></div></div>
      <div class="form-group"><label for="triB">Side b</label><div class="input-row"><input type="number" id="triB" value="4" step="any"></div></div>
      <div class="form-group"><label for="triC">Side c</label><div class="input-row"><input type="number" id="triC" value="5" step="any"></div></div>
      <p class="data-source-note">Enter the three side lengths in any unit; the area is in square units. Angles are opposite sides a, b and c.</p>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Area</div>
      <div class="result-primary-value" id="resTriArea">6.00</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>Perimeter</span><strong id="resTriPerimeter">12.00</strong></div>
        <div class="breakdown-row"><span>Angles A / B / C</span><strong id="resTriAngles">36.87° / 53.13° / 90.00°</strong></div>
        <div class="breakdown-row"><span>Triangle Type</span><strong id="resTriType">Right scalene</strong></div>
        <div class="breakdown-row"><span>Semi-Perimeter (s)</span><strong id="resTriSemi">6.00</strong></div>
      </div>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyTriResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetTriForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "What is the area of a 3-4-5 triangle?"
    a: "The semi-perimeter is s = (3 + 4 + 5) ÷ 2 = 6. Heron's formula gives area = √(6 × 3 × 2 × 1) = √36 = 6 square units. It is also a right triangle, since 3² + 4² = 9 + 16 = 25 = 5²."
  - q: "How do you find the angles from three sides?"
    a: "Use the law of cosines. For angle A opposite side a: cos A = (b² + c² − a²) ÷ (2bc). In a 3-4-5 triangle that gives A ≈ 36.87°, B ≈ 53.13° and C = 90°, which correctly add up to 180°."
  - q: "What makes three sides invalid as a triangle?"
    a: "The triangle inequality: any two sides added together must exceed the third. Sides 1, 2 and 10 cannot form a triangle because 1 + 2 is not greater than 10, so the calculator shows an error instead of a fake area."
  - q: "What do scalene, isosceles and equilateral mean?"
    a: "Scalene means all three sides differ, isosceles means exactly two sides are equal, and equilateral means all three are equal (with 60° angles). The calculator also classifies the largest angle as acute, right or obtuse."
---

## How to Use the Triangle Calculator

1. **Enter the Three Sides:** Type side lengths a, b and c in any consistent unit — centimetres for homework, metres for a garden plot, feet for a roof. The defaults are the classic 3-4-5 triangle.
2. **Read the Results:** The headline figure is the **area** in square units, with the perimeter, all three angles (A opposite side a, and so on), the triangle type, and the semi-perimeter below.
3. **Check Validity Instantly:** If the sides cannot form a triangle, you get a clear error explaining the triangle inequality instead of a nonsense area.

Knowing only the three sides is common in surveying, carpentry, tiling and school geometry, where measuring angles directly is awkward. Heron's formula plus the law of cosines recover everything else from those three lengths.

## Triangle Formulas

<p class="formula-block">s = (a + b + c) ÷ 2 &nbsp;·&nbsp; Area = √( s(s−a)(s−b)(s−c) ) &nbsp;·&nbsp; cos A = (b² + c² − a²) ÷ (2bc)</p>

Heron's formula needs only the semi-perimeter s and the three sides — no height measurement required. Each angle then comes from the law of cosines, which generalises Pythagoras' theorem: when the angle is exactly 90°, the cosine term vanishes and a² + b² = c².

### Worked Examples

- **The 3-4-5 triangle (the default):** s = 6, so the area is √(6 × 3 × 2 × 1) = **6.00**, the perimeter is **12.00**, and the angles are **36.87° / 53.13° / 90.00°** — a **right scalene** triangle.
- **An isosceles triangle:** Sides **5, 5, 6** give s = 8 and area √(8 × 3 × 3 × 2) = √144 = **12.00**, with angles about **53.13° / 53.13° / 73.74°**, so it is **acute isosceles**.
- **An equilateral triangle:** Sides **2, 2, 2** give area √3 ≈ **1.73** and three angles of exactly **60°** each.

## Assumptions & Limitations

- Every side must be greater than zero, and the triangle inequality must hold: each pair of sides must sum to more than the third. Violations show an error and blank the results.
- Angles are rounded to two decimal places, so the three displayed angles may appear to sum to 179.99° or 180.01°; the unrounded values always sum to exactly 180°.
- This calculator works from three sides (SSS). If you know two sides and the included angle, or a base and height, convert first — area is also ½ × base × height — or use the unit converter for mixed units before entering sides.
