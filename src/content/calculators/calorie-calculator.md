---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="calGender">Biological Sex</label>
        <div class="input-row">
          <select id="calGender">
            <option value="male" selected>Male</option>
            <option value="female">Female</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="calAge">
          <span>Age (Years)</span>
          <span id="calAgeLabel">30 yrs</span>
        </label>
        <div class="input-row">
          <input type="number" id="calAge" value="30" min="18" max="100" step="1">
          <span class="input-suffix">years</span>
        </div>
        <input type="range" id="calAgeSlider" aria-label="Age (Years) slider" min="18" max="80" step="1" value="30">
      </div>

      <div class="form-group">
        <label for="calWeight">
          <span>Weight (kg)</span>
          <span id="calWeightLabel">75 kg</span>
        </label>
        <div class="input-row">
          <input type="number" id="calWeight" value="75" min="30" max="250" step="0.5">
          <span class="input-suffix">kg</span>
        </div>
        <input type="range" id="calWeightSlider" aria-label="Weight (kg) slider" min="35" max="160" step="0.5" value="75">
      </div>

      <div class="form-group">
        <label for="calHeight">
          <span>Height (cm)</span>
          <span id="calHeightLabel">173 cm</span>
        </label>
        <div class="input-row">
          <input type="number" id="calHeight" value="173" min="110" max="240" step="0.5">
          <span class="input-suffix">cm</span>
        </div>
        <input type="range" id="calHeightSlider" aria-label="Height (cm) slider" min="130" max="215" step="0.5" value="173">
      </div>

      <div class="form-group">
        <label for="calActivity">Daily Activity Level</label>
        <div class="input-row">
          <select id="calActivity">
            <option value="1.2">Sedentary (Desk job, little or no exercise)</option>
            <option value="1.375" selected>Lightly Active (Light exercise 1–3 days/week)</option>
            <option value="1.55">Moderately Active (Moderate exercise 3–5 days/week)</option>
            <option value="1.725">Very Active (Hard exercise 6–7 days/week)</option>
            <option value="1.9">Extra Active (Physical job + daily intense training)</option>
          </select>
        </div>
      </div>

      <p class="data-source-note">Adults aged 18 and over only. Estimated with the Mifflin-St Jeor BMR equation and a generic activity multiplier — an estimate, not medical advice.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Daily Maintenance Calories (TDEE)</div>
      <div class="result-primary-value" id="resCalMaintain">2,319 kcal/day</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Basal Metabolic Rate (BMR)</span>
          <strong id="resCalBmr">1,686 kcal/day</strong>
        </div>
        <div class="breakdown-row">
          <span>Mild Weight Loss (-0.25 kg/wk)</span>
          <strong id="resCalMildLoss">2,069 kcal/day</strong>
        </div>
        <div class="breakdown-row">
          <span>Steady Weight Loss (-0.5 kg/wk)</span>
          <strong id="resCalLoss">1,819 kcal/day</strong>
        </div>
        <div class="breakdown-row">
          <span>Lean Weight Gain (+0.5 kg/wk)</span>
          <strong id="resCalGain">2,819 kcal/day</strong>
        </div>
      </div>
      <p class="data-source-note" id="calLossNote" hidden></p>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyCalResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetCalForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How are daily maintenance calories (TDEE) calculated?"
    a: "First, your Basal Metabolic Rate (BMR)—the calories your body burns at complete rest—is calculated using the Mifflin-St Jeor formula. Next, BMR is multiplied by an activity factor (1.2 to 1.9) to determine Total Daily Energy Expenditure (TDEE)."
  - q: "How many calories should I cut to lose 0.5 kg (1 lb) per week?"
    a: "Since roughly 3,500 kcal equals 1 pound (0.45 kg) of body fat, eating about 500 kcal below your daily maintenance TDEE produces a steady, sustainable weight loss of approximately 0.45 to 0.5 kg per week."
  - q: "Should I eat fewer calories than my BMR?"
    a: "Consistently eating below your Basal Metabolic Rate without medical supervision is generally discouraged, as severe calorie restriction can cause fatigue, muscle loss, and nutrient deficiencies."
---

## How to Use the Daily Calorie Calculator

1. **Enter Personal Metrics:** Select biological sex, age, weight (`kg`), and height (`cm`).
2. **Choose Activity Level:** Pick the option that best matches your weekly movement (including walking, household work, and structured indoor or gym workouts).
3. **Review Maintenance & Goal Targets:** Use your **TDEE** to maintain weight, subtract `250–500 kcal/day` for gradual fat loss, or add `250–500 kcal/day` for healthy weight gain.

## Mifflin-St Jeor Equation

Dietitians widely use the **Mifflin-St Jeor** formula to estimate resting Basal Metabolic Rate (BMR) in adults:

<p class="formula-block">BMR (Men) = (10 × Weight in kg) + (6.25 × Height in cm) − (5 × Age) + 5</p>

<p class="formula-block">BMR (Women) = (10 × Weight in kg) + (6.25 × Height in cm) − (5 × Age) − 161</p>

<p class="formula-block">Maintenance Calories (TDEE) = BMR × Activity Multiplier</p>

### Worked Example

For a **30-year-old man** weighing **75 kg**, **173 cm** tall, who is **Lightly Active (`1.375`)**:

1. **BMR:** (10 × 75) + (6.25 × 173) - (5 × 30) + 5 = 750 + 1081.25 - 150 + 5 = **1,686 kcal/day**
2. **Maintenance (TDEE):** 1,686.25 × 1.375 = **2,319 kcal/day**
3. **Steady Weight Loss (-500 kcal):** 2,319 - 500 = **1,819 kcal/day**

## Assumptions & Limitations

- **Adults only (18+):** Mifflin-St Jeor is an adult equation, so ages under 18 are rejected. Children and teenagers, and people who are pregnant or breastfeeding, have different energy needs and should seek professional advice. This page is general information, not medical advice.
- Equations provide statistical estimates; individual metabolism varies based on lean muscle mass, thyroid/hormonal health, sleep quality, and non-exercise movement (NEAT). Activity multipliers (1.2–1.9) are generic categories, not measurements.
- For safety, the weight-loss targets are floored at the minimum recommended intake — the higher of your BMR and `1,200 kcal/day` for women or `1,500 kcal/day` for men — unless supervised by a doctor. When that floor binds, a note under the results says the deficit is smaller than the labelled rate, or that no deficit is shown.
- Check where your current weight stands relative to height using our [BMI Calculator](/health/bmi-calculator/).

## Sources

The formulas, thresholds and methods above follow these references:

- [Mifflin et al., “A new predictive equation for resting energy expenditure in healthy individuals” (PubMed)](https://pubmed.ncbi.nlm.nih.gov/2305711/) — the original Mifflin-St Jeor equation used for BMR/TDEE here.
- [National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK)](https://www.niddk.nih.gov/) — NIH institute guidance on weight, nutrition and energy needs.
