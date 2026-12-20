---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group"><label for="gpaInput">Courses — one per line: grade, then credits (e.g. A 3)</label><div class="input-row"><textarea id="gpaInput" rows="5" placeholder="A 3&#10;B+ 3&#10;A- 4" style="flex:1;width:100%;border:none;outline:none;background:transparent;color:var(--ink);font:inherit;font-weight:600;padding:11px 14px;resize:vertical;">A 3
      B 3
      A- 4</textarea></div></div>
      <p class="data-source-note">Grade points: A+ = 4.0, A = 4.0, A− = 3.7, B+ = 3.3, B = 3.0, B− = 2.7, C+ = 2.3, C = 2.0, C− = 1.7, D+ = 1.3, D = 1.0, D− = 0.7, F+ = F = F− = 0.</p>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">GPA (4.0 Scale)</div>
      <div class="result-primary-value" id="resGpaPrimary">3.58</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>Total Credits</span><strong id="resGpaCredits">10</strong></div>
        <div class="breakdown-row"><span>Total Grade Points</span><strong id="resGpaPoints">35.80</strong></div>
        <div class="breakdown-row"><span>Courses Counted</span><strong id="resGpaCourses">3</strong></div>
        <div class="breakdown-row"><span>Standing</span><strong id="resGpaStanding">Excellent</strong></div>
      </div>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyGpaResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetGpaForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How is GPA calculated on a 4.0 scale?"
    a: "Multiply each course's grade points by its credits, add those products together, then divide by the total credits. For A (3 credits), B (3) and A− (4): points are 12 + 9 + 14.8 = 35.8 over 10 credits, giving a GPA of 3.58."
  - q: "What grade points does each letter grade carry?"
    a: "On the standard 4.0 scale used here: A+ = 4.0, A = 4.0, A− = 3.7, B+ = 3.3, B = 3.0, B− = 2.7, C+ = 2.3, C = 2.0, C− = 1.7, D+ = 1.3, D = 1.0, D− = 0.7, and F+, F and F− all = 0. There is no E grade. A few schools weight honours courses higher — check your institution's scale."
  - q: "Why do credits matter in GPA?"
    a: "Credits weight each grade by how much of your timetable the course occupies. An A in a 4-credit course lifts your GPA more than an A in a 1-credit course, and a poor grade in a heavy course hurts more. That weighting is exactly what the points-times-credits step captures."
  - q: "What is a good GPA?"
    a: "It depends on your school and goals, but broadly 3.5 and above is excellent, 3.0–3.49 is good, 2.5–2.99 is average, and below 2.0 often triggers academic probation. Graduate programmes and scholarships commonly look for 3.0 or higher."
---

## How to Use the GPA Calculator

1. **List Your Courses:** Enter one course per line as a letter grade followed by its credits — for example `A 3`, `B+ 3`, `A- 4`. Plus and minus grades are supported, and you can paste a whole semester at once.
2. **Read Your GPA:** The headline result is your credit-weighted GPA on the 4.0 scale, with total credits, total grade points, courses counted, and a plain-English standing below.
3. **Plan Ahead:** Add a hypothetical course or change a grade to see exactly how much one result moves your GPA before results day arrives.

Because credits weight every grade, a simple average of letter grades misleads. This calculator applies the standard points-times-credits method universities use, so the figure matches your transcript for the courses entered.

## GPA Formula

<p class="formula-block">GPA = Σ (grade points × credits) ÷ Σ credits</p>

Grade points on the standard 4.0 scale used here are A+ = 4.0, A = 4.0, A− = 3.7, B+ = 3.3, B = 3.0, B− = 2.7, C+ = 2.3, C = 2.0, C− = 1.7, D+ = 1.3, D = 1.0, D− = 0.7, and F+ = F = F− = 0 — exactly the grade set the calculator accepts (there is no E grade). Each course contributes its points multiplied by its credits; dividing the total by all credits gives the weighted average.

### Worked Examples

- **A three-course semester (the default):** **A (3 credits), B (3), A− (4)** earns 4.0 × 3 + 3.0 × 3 + 3.7 × 4 = 12 + 9 + 14.8 = **35.80 points** over **10 credits**, so the GPA is 35.8 ÷ 10 = **3.58**.
- **Straight A's:** Any combination of A grades gives **4.00**, however the credits are distributed, because every course contributes the maximum points per credit.
- **Recovering from an F:** An F in a 3-credit course beside an A in another 3-credit course gives (0 + 12) ÷ 6 = **2.00** — one failed heavy course halves an otherwise perfect term, which is why retake policies matter.

## Assumptions & Limitations

- The standard unweighted 4.0 scale is used. Schools that award A+ = 4.3, weight honours or AP courses, or use a 5.0 scale will produce different figures; enter grades on the scale your institution reports.
- Every line must be one of the accepted grades — A+, A, A−, B+, B, B−, C+, C, C−, D+, D, D−, F+, F or F− (no E grade) — followed by positive credits. A+ counts the same as A (4.0) and every F variant counts 0. An unknown grade or missing credits is named in an error and the results are blanked, rather than silently skipped.
- Pass/fail, withdrawn and audited courses normally carry no grade points and should be left out. The standing label is general guidance only — your institution's own thresholds decide honours and probation.
