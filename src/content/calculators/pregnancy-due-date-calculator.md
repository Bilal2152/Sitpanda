---
ui: |
  <div class="calc-split"><div class="calc-inputs"><div class="form-group"><label for="pdLmp">First day of last period (LMP)</label><div class="input-row"><input type="date" id="pdLmp" value="2026-09-01"></div></div><div class="form-group"><label for="pdCycle">Usual cycle length</label><div class="input-row"><input type="number" id="pdCycle" value="28" step="any"><span class="input-suffix">days</span></div></div><p class="data-source-note">An estimate only — only about 1 in 20 babies arrive on the due date. Ultrasound dating is more accurate; follow your clinician.</p></div><div class="result-panel" aria-live="polite"><div class="result-primary-label">Estimated Due Date</div><div class="result-primary-value" id="resPdDue">8 June 2027</div><div class="result-breakdown"><div class="breakdown-row"><span>You are about</span><strong id="resPdWeek">—</strong></div><div class="breakdown-row"><span>Trimester</span><strong id="resPdTrimester">—</strong></div><div class="breakdown-row"><span>Estimated conception</span><strong id="resPdConception">15 September 2026</strong></div><div class="breakdown-row"><span>Days to go</span><strong id="resPdDays">—</strong></div></div><div class="calc-actions"><button type="button" class="btn-copy" id="copyPdResult">📋 Copy Result</button><button type="button" class="btn-reset" id="resetPdForm">↺ Reset</button></div></div></div>
faqs:
  - q: "How is the due date calculated from LMP?"
    a: "Add 280 days (40 weeks) to the first day of the last period, then adjust by cycle length minus 28. An LMP of 1 September 2026 with a 28-day cycle gives 8 June 2027."
  - q: "Why does cycle length change the due date?"
    a: "Ovulation usually happens about 14 days before the next period, so a longer cycle means later conception and a later due date; a shorter cycle means the reverse."
  - q: "How accurate is an LMP due date?"
    a: "It is an estimate: only about 1 in 20 babies arrive on the exact date, and most are born within two weeks either side. A first-trimester ultrasound dates pregnancy more accurately."
  - q: "When do trimesters start and end?"
    a: "By the common convention the first trimester is weeks 1-13, the second weeks 14-27, and the third runs from week 28 until birth."
---

## How to Use the Pregnancy Due Date Calculator

1. Enter the **first day of your last menstrual period (LMP)**.
2. Enter your **usual cycle length** in days (28 if unsure).
3. Read the **estimated due date**, how far along you are today, and the trimester.

## Formula Used

<p class="formula-block">Due date = LMP + 280 days + (cycle length − 28) days</p>

This is Naegele's rule adjusted for cycle length. Pregnancy is dated from the LMP, so at conception you are already counted as roughly two weeks pregnant, and a full-term pregnancy lasts 40 weeks (280 days) from the LMP. A longer cycle usually means later ovulation, so the due date shifts later by the extra days; a shorter cycle shifts it earlier. Estimated conception is shown as 14 days before the next expected period (LMP + cycle length − 14).

### Worked Example

With an LMP of **1 September 2026** and a 28-day cycle, the due date is 1 September + 280 days = **8 June 2027**, and estimated conception is about **15 September 2026**. With a 35-day cycle the same LMP gives a due date seven days later, **15 June 2027**. Trimesters here follow the common convention: first trimester weeks 1–13, second 14–27, third from week 28.

## Assumptions & Limitations

- Only about 5% of babies are born on the exact due date; the normal window is roughly 37–42 weeks.
- Irregular cycles, recent hormonal contraception, or an uncertain LMP make LMP dating unreliable — a first-trimester ultrasound is the reference standard.
- This is general information, not medical advice. Antenatal care, screening dates and any concerns belong with your midwife or doctor. Related: [Ovulation Calculator](/health/ovulation-calculator/), [Age Calculator](/date/age-calculator/), [Date Difference Calculator](/date/date-difference-calculator/).

## Key Milestones by Week

Dating anchors the whole antenatal schedule: the dating scan usually happens around weeks 11–14, the anomaly scan around weeks 18–21, and glucose screening commonly around weeks 24–28, though exact timing varies by country and provider. Knowing the week count also frames common symptoms — nausea typically peaks in the first trimester, movements are usually felt from around weeks 18–20 in a first pregnancy, and from week 37 the pregnancy is considered early term. If your LMP date and scan date disagree by more than about a week, clinicians generally trust the early scan.

## Sources

The formulas, thresholds and methods above follow these references:

- [American College of Obstetricians and Gynecologists (ACOG)](https://www.acog.org/) — due-date estimation and ultrasound dating guidance.
- [NHS — Due date calculator guidance](https://www.nhs.uk/) — 40 weeks from LMP and cycle-length adjustment.
