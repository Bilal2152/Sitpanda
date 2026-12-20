---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="bfSex">Biological Sex</label>
        <div class="input-row">
          <select id="bfSex">
            <option value="male" selected>Male</option>
            <option value="female">Female</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="bfHeight">Height (cm)</label>
        <div class="input-row">
          <input type="number" id="bfHeight" value="173" min="100" max="250" step="0.5">
          <span class="input-suffix">cm</span>
        </div>
      </div>

      <div class="form-group">
        <label for="bfNeck">Neck Circumference (cm)</label>
        <div class="input-row">
          <input type="number" id="bfNeck" value="38" min="20" max="200" step="0.5">
          <span class="input-suffix">cm</span>
        </div>
      </div>

      <div class="form-group">
        <label for="bfWaist">Waist Circumference (cm)</label>
        <div class="input-row">
          <input type="number" id="bfWaist" value="85" min="20" max="200" step="0.5">
          <span class="input-suffix">cm</span>
        </div>
      </div>

      <div class="form-group" id="bfHipGroup">
        <label for="bfHip">Hip Circumference (cm)</label>
        <div class="input-row">
          <input type="number" id="bfHip" value="95" min="20" max="200" step="0.5">
          <span class="input-suffix">cm</span>
        </div>
      </div>

      <p class="data-source-note">Estimated with the U.S. Navy circumference method. This is an estimate from tape measurements, not a medical measurement.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Estimated Body Fat</div>
      <div class="result-primary-value" id="resBfPercent">17.3%</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Category (ACE)</span>
          <strong id="resBfCategory">Fitness</strong>
        </div>
        <div class="breakdown-row">
          <span>Method</span>
          <strong id="resBfMethod">U.S. Navy circumference</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyBfResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetBfForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How does the U.S. Navy body fat method work?"
    a: "It estimates body fat percentage from height and tape-measure circumferences instead of weight. For men it uses neck and waist measurements; for women it uses neck, waist, and hip measurements. The measurements go into a logarithmic formula developed for the U.S. Navy to estimate body composition quickly without specialised equipment."
  - q: "Where exactly should I measure my waist, neck, and hips?"
    a: "Measure your neck just below the larynx (Adam's apple), keeping the tape level. Men measure the waist horizontally at the navel; women measure at the narrowest point of the waist and the hips at their widest point. Keep the tape snug but not compressing the skin, stand relaxed, and measure after a normal exhale."
  - q: "What is a healthy body fat percentage?"
    a: "Using American Council on Exercise (ACE) categories, fitness ranges are 14–17% for men and 21–24% for women, while average ranges are 18–24% for men and 25–31% for women, and obese starts at 25% for men and 32% for women. A decimal result stays in the lower category until the next one starts, so 17.3% for a man is Fitness and 24.3% is Average, not Obese. Athletes are typically lower, and essential fat — the minimum needed for health — is about 2–5% for men and 10–13% for women."
  - q: "How accurate is a tape-measure body fat estimate?"
    a: "It is a useful estimate, typically within a few percentage points for most adults, but it is not as accurate as DEXA scans or hydrostatic weighing. Small measuring errors matter: a waist measurement off by 1 cm can shift the result noticeably, so measure carefully and track trends over time rather than single readings."
---

## How to Use the Body Fat Calculator

1. **Select Your Biological Sex:** The formula differs for men and women, and women also need a hip measurement, which appears when you select **Female**.
2. **Enter Your Measurements:** Type your height and your neck, waist, and (for women) hip circumferences in **centimetres (`cm`)**. Use a flexible tape measure, keep it horizontal and snug without squeezing the skin, and measure standing relaxed after a normal exhale.
3. **Read Your Result:** The panel shows your **estimated body fat percentage** and its **American Council on Exercise (ACE) category**, from Essential Fat and Athlete through Fitness and Average to Obese.

For consistent readings, measure at the same time of day, ideally in the morning before eating, and always at the same points on your body: neck just below the Adam's apple, waist at the navel for men or the narrowest point for women, and hips at their widest for women.

## U.S. Navy Body Fat Formula

This calculator uses the **U.S. Navy circumference method**, with all measurements in centimetres and `log10` meaning the base-10 logarithm:

<p class="formula-block">Body Fat % (Men) = 495 ÷ (1.0324 − 0.19077 × log10(Waist − Neck) + 0.15456 × log10(Height)) − 450</p>

<p class="formula-block">Body Fat % (Women) = 495 ÷ (1.29579 − 0.35004 × log10(Waist + Hip − Neck) + 0.22100 × log10(Height)) − 450</p>

The result is then classified using ACE ranges: for men, Essential Fat below 6%, Athlete 6–13%, Fitness 14–17%, Average 18–24%, and Obese 25% or more; for women, Essential Fat below 14%, Athlete 14–20%, Fitness 21–24%, Average 25–31%, and Obese 32% or more. Decimal results stay in the lower category until the next category's stated start: a man at 13.5% is Athlete, at 17.3% Fitness, and at 24.3% Average — Obese begins only at 25% (32% for women, so a woman at 31.5% is still Average).

### Worked Examples

- **Default Example (Man):** A man who is **173 cm** tall with a **38 cm** neck and an **85 cm** waist has waist − neck = 47 cm. Substituting into the men's formula gives 495 ÷ (1.0324 − 0.19077 × log10(47) + 0.15456 × log10(173)) − 450 ≈ **17.3%** body fat, which falls in the **Fitness** category (14–17% for men, staying Fitness until Average starts at 18%).
- **Woman:** A woman who is **165 cm** tall with a **32 cm** neck, **75 cm** waist, and **95 cm** hips has waist + hip − neck = 138 cm. The women's formula gives 495 ÷ (1.29579 − 0.35004 × log10(138) + 0.22100 × log10(165)) − 450 ≈ **27.4%** body fat, in the **Average** category for women.
- **Why the Waist Matters Most:** Because the waist measurement sits inside the logarithm with the largest coefficient, losing 2 cm from your waist at the same height and neck size lowers the estimate noticeably — which is why this method tracks fat loss around the midsection well.

## Assumptions & Limitations

- **This is an estimate, not a medical measurement.** The Navy method predicts body fat from circumferences and can be off by several percentage points, especially for very lean, very muscular, or very high body fat individuals. It does not replace assessment by a healthcare professional, DEXA scanning, or other clinical methods.
- Accuracy depends entirely on careful measuring. A tape pulled too tight, held at an angle, or placed at a different point each time will produce inconsistent results. Measure two or three times and use the average.
- The formula assumes typical adult body proportions. It may be unreliable during pregnancy, for teenagers, or for people whose fat distribution differs markedly from the population the method was developed on.
- Body fat percentage is only one health marker. Compare your weight with your height using our [BMI Calculator](/health/bmi-calculator/), check a healthy weight range with the [Ideal Weight Calculator](/health/ideal-weight-calculator/), and estimate resting calorie burn with the [BMR Calculator](/health/bmr-calculator/).

## Sources

The formulas, thresholds and methods above follow these references:

- [Hodgdon & Beckett US Navy circumference method (PubMed search)](https://pubmed.ncbi.nlm.nih.gov/?term=Hodgdon+Beckett+body+fat) — the original Navy tape-measure body-fat equations used here.
- [U.S. Centers for Disease Control and Prevention (CDC) — About BMI](https://www.cdc.gov/bmi/) — CDC guidance on BMI categories and their limits.
