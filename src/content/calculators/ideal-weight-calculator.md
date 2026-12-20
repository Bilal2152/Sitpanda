---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="iwSex">Biological Sex</label>
        <div class="input-row">
          <select id="iwSex">
            <option value="male" selected>Male</option>
            <option value="female">Female</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="iwHeight">Height (cm)</label>
        <div class="input-row">
          <input type="number" id="iwHeight" value="173" min="100" max="250" step="0.5">
          <span class="input-suffix">cm</span>
        </div>
      </div>

      <p class="data-source-note">The headline range is the healthy BMI range (18.5–24.9) for your height. The four named formulas below it are older clinical estimates shown for comparison.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Healthy Weight Range (BMI 18.5–24.9)</div>
      <div class="result-primary-value" id="resIwRange">55.4 – 74.5 kg</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Devine Formula</span>
          <strong id="resIwDevine">68.7 kg</strong>
        </div>
        <div class="breakdown-row">
          <span>Robinson Formula</span>
          <strong id="resIwRobinson">67.4 kg</strong>
        </div>
        <div class="breakdown-row">
          <span>Miller Formula</span>
          <strong id="resIwMiller">67.6 kg</strong>
        </div>
        <div class="breakdown-row">
          <span>Hamwi Formula</span>
          <strong id="resIwHamwi">69.9 kg</strong>
        </div>
      </div>

      <p class="data-source-note" id="iwExtrapolationNote" hidden></p>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyIwResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetIwForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "What is the ideal weight for my height?"
    a: "There is no single ideal number, which is why this calculator leads with a range: the weights that give a healthy BMI of 18.5–24.9 for your height. For a height of 173 cm that range is 55.4–74.5 kg. Where you sit best inside the range depends on muscle mass, frame size, and overall health."
  - q: "What are the Devine, Robinson, Miller, and Hamwi formulas?"
    a: "They are clinical formulas from the 1960s and 1970s that estimate an 'ideal' body weight from height and sex alone. Each starts from a base weight at 5 feet (152.4 cm) tall, adds a fixed amount per inch above that, and subtracts the same amount per inch below it — below 5 feet the result is an extrapolation and is flagged as such. They were created for drug dosing and nutrition calculations, not as personal weight targets."
  - q: "Why do the four formulas give different answers?"
    a: "Each was derived from different data and assumptions, with different base weights and per-inch increments. At 173 cm for a man they span 67.4–69.9 kg. That spread is exactly why a healthy range is more meaningful than any one formula's single figure."
  - q: "Does ideal weight account for muscle or body frame?"
    a: "No. Height-only formulas and BMI cannot distinguish muscle from fat or allow for a large or small frame, so muscular people may weigh above the range while remaining healthy, and vice versa. Body fat percentage and waist measurements give a fuller picture alongside weight."
---

## How to Use the Ideal Weight Calculator

1. **Select Your Biological Sex:** The four named formulas use different base weights for men and women.
2. **Enter Your Height:** Type your height in **centimetres (`cm`)**, measured barefoot standing straight against a wall.
3. **Read Your Results:** The headline figure is your **healthy weight range** — every weight that gives a BMI between 18.5 and 24.9 at your height. Below it, the **Devine, Robinson, Miller, and Hamwi** formulas each give a single comparison estimate.

Treat the range, not any single formula, as the answer: your best point inside it depends on muscle, frame, age, and health markers.

## Ideal Weight Formulas

The headline range comes from the Body Mass Index definition, rearranged to solve for weight:

<p class="formula-block">Healthy Weight Range = 18.5 × Height(m)² to 24.9 × Height(m)²</p>

The four named formulas all share one shape: a base weight for a height of exactly 5 feet (152.4 cm), plus a fixed amount for every inch above 5 feet — and the same amount subtracted per inch below it:

<p class="formula-block">Ideal Weight = Base Weight + (Per-Inch Amount × Inches Over 5 Feet)</p>

| Formula | Men: Base + Per Inch | Women: Base + Per Inch | Origin |
| :--- | :--- | :--- | :--- |
| **Devine** | 50 kg + 2.3 kg | 45.5 kg + 2.3 kg | 1974, for drug dosing |
| **Robinson** | 52 kg + 1.9 kg | 49 kg + 1.7 kg | 1983, revision of Devine |
| **Miller** | 56.2 kg + 1.41 kg | 53.1 kg + 1.36 kg | 1983, revision of Devine |
| **Hamwi** | 48 kg + 2.7 kg | 45.5 kg + 2.2 kg | 1964, for nutrition/diabetes care |

### Worked Examples

- **Default Example (Man, 173 cm):** Height in metres is 1.73, so the healthy range is 18.5 × 1.73² to 24.9 × 1.73² = **55.4 – 74.5 kg**. He is about 8.1 inches over 5 feet, so Devine gives 50 + 2.3 × 8.1 ≈ **68.7 kg**, Robinson 52 + 1.9 × 8.1 ≈ **67.4 kg**, Miller 56.2 + 1.41 × 8.1 ≈ **67.6 kg**, and Hamwi 48 + 2.7 × 8.1 ≈ **69.9 kg** — all comfortably inside the healthy range.
- **Woman, 165 cm:** Her healthy range is 18.5 × 1.65² to 24.9 × 1.65² = **50.4 – 67.8 kg**. At about 5.0 inches over 5 feet, Devine gives 45.5 + 2.3 × 5.0 ≈ **56.9 kg**, Robinson ≈ **57.4 kg**, Miller ≈ **59.8 kg**, and Hamwi ≈ **56.4 kg**.
- **Below 5 Feet:** The same per-inch amount is subtracted, and the calculator shows the extrapolated values with a note. A man of 147 cm is about 2.1 inches under 5 feet, so Devine gives 50 − 2.3 × 2.1 ≈ **45.1 kg** (Robinson ≈ 48.0 kg, Miller ≈ 53.2 kg, Hamwi ≈ 42.3 kg), while his BMI healthy range is **40.0 – 53.8 kg**.

## Assumptions & Limitations

- **These are estimates, not medical advice or personal targets.** The named formulas were designed in the 1960s–1980s for medication dosing and clinical nutrition, not to tell an individual what they should weigh.
- Height-only methods ignore muscle mass, frame size, fat distribution, age, and ethnicity. Athletes may sit above the BMI range with low body fat, while a weight inside it can still carry excess abdominal fat.
- BMI is a population screening tool; pair it with waist and body fat measures, and discuss personal targets with a healthcare professional.
- Below the formulas' 5 ft (152.4 cm) baseline the named estimates are extrapolations, flagged on the result; far below it they break down entirely (a formula that would give zero or a negative weight is marked "Below formula range"), so rely on the healthy BMI range there.
- Check where your current weight falls with our [BMI Calculator](/health/bmi-calculator/), estimate body composition with the [Body Fat Calculator](/health/body-fat-calculator/), and find your resting calorie burn with the [BMR Calculator](/health/bmr-calculator/).

## Sources

The formulas, thresholds and methods above follow these references:

- [World Health Organization — Obesity and overweight fact sheet](https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight) — WHO adult BMI classifications and healthy-weight ranges.
- [U.S. Centers for Disease Control and Prevention (CDC) — About BMI](https://www.cdc.gov/bmi/) — CDC guidance on BMI categories and their limits.
