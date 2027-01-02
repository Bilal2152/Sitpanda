---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group"><label for="gpaInput">Courses — one per line: grade, credits, optional AP/H (e.g. A 3 AP)</label><div class="input-row"><textarea id="gpaInput" rows="5" placeholder="A 3&#10;B+ 3&#10;A- 4" style="flex:1;width:100%;border:none;outline:none;background:transparent;color:var(--ink);font:inherit;font-weight:600;padding:11px 14px;resize:vertical;">A 3
      B 3
      A- 4</textarea></div></div>
      <p class="data-source-note">Weighted: add AP or IB (+1.0) or H for Honours (+0.5) after credits — e.g. A 3 AP. Grade points: A+ = 4.0, A = 4.0, A− = 3.7, B+ = 3.3, B = 3.0, B− = 2.7, C+ = 2.3, C = 2.0, C− = 1.7, D+ = 1.3, D = 1.0, D− = 0.7, F+ = F = F− = 0.</p>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">GPA (4.0 Scale)</div>
      <div class="result-primary-value" id="resGpaPrimary">3.58</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>Total Credits</span><strong id="resGpaCredits">10</strong></div>
        <div class="breakdown-row"><span>Total Grade Points</span><strong id="resGpaPoints">35.80</strong></div>
        <div class="breakdown-row"><span>Courses Counted</span><strong id="resGpaCourses">3</strong></div>
        <div class="breakdown-row"><span>Weighted GPA</span><strong id="resGpaWeighted">3.58</strong></div>
        <div class="breakdown-row"><span>Standing</span><strong id="resGpaStanding">Excellent</strong></div>
      </div>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyGpaResult">Copy Result</button>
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
  - q: "What is weighted GPA and how is it calculated?"
    a: "Weighted GPA adds a bonus for harder courses — commonly +0.5 for Honours and +1.0 for AP or IB, so an A in an AP course counts as 5.0 and the result can exceed 4.0. Add AP, IB or H after the credits here: A 3 AP, B+ 3 H, A- 4 and B 3 give 45.70 unweighted points (GPA 3.52) and 50.20 weighted points (weighted GPA 3.86) over 13 credits. An F earns no bonus. Schools set their own bonuses, so check your handbook."
  - q: "How do I calculate cumulative GPA (CGPA)?"
    a: "Add grade points and credits across every term, then divide total points by total credits — do not average the term GPAs unless each term has equal credits. With 90 credits at 3.20, a 15-credit term at 4.00 gives (90 × 3.20 + 15 × 4.00) ÷ 105 = 3.31. To use this calculator for cumulative GPA, paste every course, or enter your prior record as one line only if you convert it to points first — the guide shows the maths."
  - q: "How do I raise my GPA to a target?"
    a: "Required average = (target GPA × total credits after) − (current GPA × credits done), divided by new credits. From 60 credits at 3.00 aiming for 3.20, you need a 4.00 average over the next 15 credits, 3.60 over 30 credits, or 3.40 over 60 credits. If the required average is above 4.0, the target is unreachable in that timeframe."
  - q: "How do I convert GPA to a percentage?"
    a: "There is no universal conversion, because schools set their own percentage boundaries for each letter. A rough linear estimate multiplies GPA by 25 — 3.50 becomes about 87.5% and 3.00 about 75% — but use your institution's official table for applications and treat any generic formula as an estimate only."
  - q: "Is this a high school or college GPA calculator?"
    a: "Both. High school students usually enter semester classes (often 0.5 or 1 credit each, with AP or Honours weighting), while college students enter credit hours (often 3 or 4 per course). The formula is identical; only the credit values and weighting differ."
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


## Grade Points Table (4.0 Scale)

| Grade | Points | Honours (+0.5) | AP / IB (+1.0) |
| :--- | :--- | :--- | :--- |
| A+ / A | 4.0 | 4.5 | 5.0 |
| A− | 3.7 | 4.2 | 4.7 |
| B+ | 3.3 | 3.8 | 4.3 |
| B | 3.0 | 3.5 | 4.0 |
| B− | 2.7 | 3.2 | 3.7 |
| C+ | 2.3 | 2.8 | 3.3 |
| C | 2.0 | 2.5 | 3.0 |
| C− | 1.7 | 2.2 | 2.7 |
| D+ | 1.3 | 1.8 | 2.3 |
| D | 1.0 | 1.5 | 2.0 |
| D− | 0.7 | 1.2 | 1.7 |
| F | 0 | 0 | 0 |

## Weighted vs Unweighted GPA

Unweighted GPA treats every course alike and caps at 4.0. Weighted GPA rewards harder courses — commonly +0.5 for Honours and +1.0 for AP or IB — so it can exceed 4.0. Add `AP`, `IB` or `H` after the credits and this calculator shows both:

| Course | Credits | Unweighted points | Weighted points |
| :--- | :--- | :--- | :--- |
| A (AP) | 3 | 12.00 | 15.00 |
| B+ (Honours) | 3 | 9.90 | 11.40 |
| A− | 4 | 14.80 | 14.80 |
| B | 3 | 9.00 | 9.00 |
| **Total** | **13** | **45.70 → GPA 3.52** | **50.20 → weighted GPA 3.86** |

An F earns no bonus at any level. Weighting rules differ by school — some weight only AP, some cap the result — and many colleges recalculate an unweighted GPA from your transcript, so report the figure your school reports. Our guide, [How to Calculate GPA](/guides/how-to-calculate-gpa/), walks through both scales.

## Cumulative GPA (CGPA)

Cumulative GPA is total grade points across every term divided by total credits — a credit-weighted average, not a plain average of term GPAs. The more credits you have banked, the less one term moves it:

| Prior record | New 15-credit term | New cumulative GPA |
| :--- | :--- | :--- |
| 90 credits at 3.20 | 4.00 | 3.31 |
| 90 credits at 3.20 | 3.70 | 3.27 |
| 90 credits at 3.20 | 3.50 | 3.24 |
| 90 credits at 3.20 | 3.00 | 3.17 |
| 90 credits at 3.20 | 2.50 | 3.10 |

## What Average Do You Need to Reach a Target GPA?

Rearrange the formula: required average = (target × total credits after − current GPA × credits done) ÷ new credits. From **60 credits at 3.00**, aiming for **3.20**:

| New credits | Average needed |
| :--- | :--- |
| 15 | 4.00 — a perfect term |
| 30 | 3.60 |
| 45 | 3.47 |
| 60 | 3.40 |

If the required average comes out above 4.0, the target cannot be reached in that many credits — extend the horizon. One grade matters too: in a 15-credit term of straight B grades (3.00), lifting one 3-credit course to an A raises the term GPA to **3.20**.

## GPA to Percentage

There is no official universal conversion. A rough linear estimate multiplies GPA by 25 (3.50 ≈ 87.5%, 3.00 ≈ 75%, 2.50 ≈ 62.5%), but an A may start at 90% in one school and 93% in another. Use your institution's published table for applications; the [Percentage Calculator](/math/percentage-calculator/) handles the arithmetic for a quick estimate, and the [Average Calculator](/math/average-calculator/) covers plain averages of marks.

## Retaking a failed course: replacement rules change everything

Suppose you have completed 60 credits with a 3.0 GPA — 180 grade points — including a 3-credit F. You retake that course and earn an A, worth 12 points. Under a grade-replacement policy, the F is removed and the A counts in its place: (180 + 12) ÷ 60 = **3.20**. Under a policy where both attempts count, the same effort gives (180 + 12) ÷ 63 = **3.05**. Identical studying, very different transcript.

Universities differ, and some cap how many credits can be replaced or exclude certain courses. Before retaking anything for GPA reasons, read your institution's repeat policy in writing and check whether financial aid or visa enrolment rules treat the repeat differently. Then model both outcomes here by entering the course once, or twice, to match your policy. Choosing the wrong assumption is how students promise themselves a 3.2 and receive a 3.05.

## Assumptions & Limitations

- The headline GPA uses the standard unweighted 4.0 scale; the weighted figure adds the common +0.5 Honours / +1.0 AP-IB bonus (no bonus on an F). Schools that award A+ = 4.3, use different bonuses, or use a 5.0 scale will produce different figures; enter grades on the scale your institution reports and check its handbook.
- Every line must be one of the accepted grades — A+, A, A−, B+, B, B−, C+, C, C−, D+, D, D−, F+, F or F− (no E grade) — followed by positive credits. A+ counts the same as A (4.0) and every F variant counts 0. An unknown grade or missing credits is named in an error and the results are blanked, rather than silently skipped.
- Pass/fail, withdrawn and audited courses normally carry no grade points and should be left out. The standing label is general guidance only — your institution's own thresholds decide honours and probation.
