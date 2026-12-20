---
ui: |
  <div class="calc-split"><div class="calc-inputs"><div class="form-group"><label for="kbSex">Sex</label><div class="input-row"><select id="kbSex"><option value="male" selected>Boy</option><option value="female">Girl</option></select></div></div><div class="form-group"><label for="kbAgeYears">Age — years</label><div class="input-row"><input type="number" id="kbAgeYears" value="10" step="any"><span class="input-suffix">years</span></div></div><div class="form-group"><label for="kbAgeMonths">Age — extra months</label><div class="input-row"><input type="number" id="kbAgeMonths" value="0" step="any"><span class="input-suffix">months</span></div></div><div class="form-group"><label for="kbHeight">Height</label><div class="input-row"><input type="number" id="kbHeight" value="140" step="any"><span class="input-suffix">cm</span></div></div><div class="form-group"><label for="kbWeight">Weight</label><div class="input-row"><input type="number" id="kbWeight" value="35" step="any"><span class="input-suffix">kg</span></div></div><p class="data-source-note">Percentile uses CDC BMI-for-age LMS parameters (ages 2–19). This is a screening estimate, not a diagnosis — discuss growth concerns with a paediatrician.</p></div><div class="result-panel" aria-live="polite"><div class="result-primary-label">BMI-for-Age Percentile</div><div class="result-primary-value" id="resKbPct">70.6th percentile</div><div class="result-breakdown"><div class="breakdown-row"><span>BMI</span><strong id="resKbBmi">17.9</strong></div><div class="breakdown-row"><span>Category (CDC bands)</span><strong id="resKbCat">Healthy weight</strong></div><div class="breakdown-row"><span>Healthy BMI range for age/sex (5th–85th)</span><strong id="resKbRange">—</strong></div><div class="breakdown-row"><span>z-score</span><strong id="resKbZ">0.54</strong></div></div><div class="calc-actions"><button type="button" class="btn-copy" id="copyKbResult">📋 Copy Result</button><button type="button" class="btn-reset" id="resetKbForm">↺ Reset</button></div></div></div>
faqs:
  - q: "What percentile is a 10-year-old boy with BMI 17.9?"
    a: "About the 71st percentile on the CDC BMI-for-age chart (z-score roughly 0.54), which is inside the healthy-weight band of the 5th to below the 85th percentile."
  - q: "Why can't I use adult BMI cut-offs for my child?"
    a: "Healthy BMI changes as children grow and differs between boys and girls, so paediatricians compare a child's BMI with same-age, same-sex reference data and report a percentile instead of the adult 18.5/25/30 bands."
  - q: "What do the CDC percentile bands mean?"
    a: "Below the 5th percentile is underweight, 5th to below 85th is healthy weight, 85th to below 95th is overweight, and 95th or above is obesity. Bands are screening categories, not diagnoses."
  - q: "How accurate is this percentile?"
    a: "It uses the published CDC LMS parameters interpolated between half-year ages, so it should match the CDC chart closely. Above the 95th percentile, CDC extended charts refine the exact value; the category stays the same."
---

## How to Use the Kids & Teen BMI Calculator

1. Choose **boy or girl** — CDC growth references are sex-specific.
2. Enter **age** in years plus extra months (ages 2 to 19), **height** in centimetres and **weight** in kilograms.
3. Read the **BMI-for-age percentile** and the CDC category band it falls in.

## Why Children Use Percentiles, Not Adult Cut-Offs

Adult BMI bands (18.5, 25, 30) do not apply to children, whose healthy BMI changes with age and differs by sex. A BMI of 18 is high for a 6-year-old and unremarkable for a 16-year-old. Paediatric practice therefore plots BMI on an age- and sex-specific growth chart and reports a **percentile**: the share of the reference population of the same age and sex with a lower BMI. The CDC bands are: below the 5th percentile **underweight**, 5th to below 85th **healthy weight**, 85th to below 95th **overweight**, and 95th and above **obesity**.

## Formula Used

<p class="formula-block">BMI = weight (kg) ÷ height (m)²;  z = ((BMI ÷ M)^L − 1) ÷ (L × S);  percentile = Φ(z) × 100</p>

L, M and S are the CDC 2000 BMI-for-age LMS parameters for the child's sex and age in months. This calculator embeds the published CDC table at half-year ages and interpolates linearly between rows, then converts the z-score to a percentile with the standard normal distribution. Above the 95th percentile the CDC's 2022 extended charts refine the exact percentile; the category is unaffected.

### Worked Example

A **10-year-old boy, 140 cm, 35 kg** has BMI 35 ÷ 1.40² = **17.9**. With the CDC parameters at 120 months (L ≈ −2.77, M ≈ 16.65, S ≈ 0.120) the z-score is about **0.54**, the **70.6th percentile** — inside the healthy-weight band, above the median but well below the 85th-percentile overweight threshold. An 8-year-old girl at 128 cm and 32 kg has BMI 19.5, about the 91.8th percentile, in the overweight band.

## Assumptions & Limitations

- Screening tool only: BMI does not measure body fat directly, and muscular or early/late-maturing children can plot high or low without a health problem.
- The category is taken from the percentile as displayed (one decimal place), extreme percentiles are shown capped as <0.1th or >99.9th rather than as exact 0.0th/100.0th values, and height/weight combinations giving an implausible BMI are rejected as likely unit or entry errors.
- Percentiles are only as good as the height and weight entered; measure height without shoes and weight in light clothing.
- A single percentile matters less than the **trend** over time on the growth chart. This is general information, not medical advice. Adults should use the [BMI Calculator](/health/bmi-calculator/); see also [Ideal Weight](/health/ideal-weight-calculator/) and [Calorie Calculator](/health/calorie-calculator/).

## Sources

The formulas, thresholds and methods above follow these references:

- [CDC Growth Charts — percentile data files with LMS values](https://www.cdc.gov/growthcharts/cdc-data-files.htm) — BMI-for-age L, M, S parameters by sex and month of age.
- [CDC — Child and Teen BMI categories](https://www.cdc.gov/) — 5th/85th/95th percentile category bands.
- [World Health Organization (WHO)](https://www.who.int/) — child growth standards background.
