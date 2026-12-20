---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="bmrSex">Biological Sex</label>
        <div class="input-row">
          <select id="bmrSex">
            <option value="male" selected>Male</option>
            <option value="female">Female</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="bmrAge">Age (Years)</label>
        <div class="input-row">
          <input type="number" id="bmrAge" value="30" min="18" max="100" step="1">
          <span class="input-suffix">years</span>
        </div>
      </div>

      <div class="form-group">
        <label for="bmrWeight">Weight (kg)</label>
        <div class="input-row">
          <input type="number" id="bmrWeight" value="72" min="20" max="400" step="0.5">
          <span class="input-suffix">kg</span>
        </div>
      </div>

      <div class="form-group">
        <label for="bmrHeight">Height (cm)</label>
        <div class="input-row">
          <input type="number" id="bmrHeight" value="173" min="100" max="250" step="0.5">
          <span class="input-suffix">cm</span>
        </div>
      </div>

      <div class="form-group">
        <label for="bmrActivity">Daily Activity Level</label>
        <div class="input-row">
          <select id="bmrActivity">
            <option value="1.2">Sedentary (Desk job, little or no exercise)</option>
            <option value="1.375">Light (Light exercise 1–3 days/week)</option>
            <option value="1.55" selected>Moderate (Moderate exercise 3–5 days/week)</option>
            <option value="1.725">Active (Hard exercise 6–7 days/week)</option>
            <option value="1.9">Athlete (Physical job + intense daily training)</option>
          </select>
        </div>
      </div>

      <p class="data-source-note">Calculated using the Mifflin-St Jeor equation. BMR is an estimate of calories burned at complete rest, not a medical measurement.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Your Basal Metabolic Rate (BMR)</div>
      <div class="result-primary-value" id="resBmrValue">1,656 kcal/day</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Maintenance Calories (TDEE)</span>
          <strong id="resBmrTdee">2,567 kcal/day</strong>
        </div>
        <div class="breakdown-row">
          <span>Weight Loss Target (TDEE − 500, minimum-floored)</span>
          <strong id="resBmrLoss">2,067 kcal/day</strong>
        </div>
        <div class="breakdown-row">
          <span>Weight Gain Target (TDEE + 500)</span>
          <strong id="resBmrGain">3,067 kcal/day</strong>
        </div>
      </div>
      <p class="data-source-note" id="bmrLossNote" hidden></p>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyBmrResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetBmrForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "What is Basal Metabolic Rate (BMR)?"
    a: "BMR is the number of calories your body burns at complete rest to keep vital functions running — breathing, circulation, body temperature, and cell repair. It is the largest part of most people's daily calorie burn, typically around 60–75% of total daily energy expenditure."
  - q: "How is BMR calculated with the Mifflin-St Jeor equation?"
    a: "For men: BMR = (10 × weight in kg) + (6.25 × height in cm) − (5 × age) + 5. For women the same formula ends with − 161 instead of + 5. For example, a 30-year-old man weighing 72 kg at 173 cm has a BMR of 720 + 1,081.25 − 150 + 5 = 1,656 kcal/day."
  - q: "What is the difference between BMR and TDEE?"
    a: "BMR counts only resting calorie burn, while TDEE (Total Daily Energy Expenditure) multiplies BMR by an activity factor from 1.2 (sedentary) to 1.9 (athlete) to estimate your full daily maintenance calories, including movement and exercise."
  - q: "Should I eat fewer calories than my BMR to lose weight?"
    a: "Generally no — consistently eating below your BMR without medical supervision can cause fatigue, muscle loss, and nutrient deficiencies. A steadier approach is eating about 500 kcal below your maintenance TDEE, which produces roughly 0.5 kg of weight loss per week. This calculator floors the weight-loss target at the higher of your BMR and 1,500 kcal/day for men or 1,200 kcal/day for women, so for smaller or sedentary people the shown deficit is smaller than 500 kcal/day."
---

## How to Use the BMR Calculator

1. **Enter Your Details:** Select your biological sex and type your age in years, weight in **kilograms (`kg`)**, and height in **centimetres (`cm`)**.
2. **Choose Your Activity Level:** Pick the option that best matches your typical week, from **Sedentary** (desk job, little exercise) to **Athlete** (physical job plus intense daily training).
3. **Read Your Results:** See your **BMR** (calories burned at complete rest), your **maintenance calories (TDEE)**, and daily targets for steady weight loss or gain at 500 kcal below or above maintenance.

## Mifflin-St Jeor BMR Formula

This calculator uses the **Mifflin-St Jeor** equation, the formula most widely recommended by dietitians for estimating resting calorie burn in adults:

<p class="formula-block">BMR (Men) = (10 × Weight in kg) + (6.25 × Height in cm) − (5 × Age) + 5</p>

<p class="formula-block">BMR (Women) = (10 × Weight in kg) + (6.25 × Height in cm) − (5 × Age) − 161</p>

<p class="formula-block">Maintenance Calories (TDEE) = BMR × Activity Multiplier</p>

| Activity Level | Multiplier | Typical Week |
| :--- | :--- | :--- |
| **Sedentary** | 1.2 | Desk job, little or no exercise |
| **Light** | 1.375 | Light exercise 1–3 days/week |
| **Moderate** | 1.55 | Moderate exercise 3–5 days/week |
| **Active** | 1.725 | Hard exercise 6–7 days/week |
| **Athlete** | 1.9 | Physical job + intense daily training |

### Worked Examples

- **Default Example:** A **30-year-old man** weighing **72 kg** at **173 cm** has a BMR of (10 × 72) + (6.25 × 173) − (5 × 30) + 5 = 720 + 1,081.25 − 150 + 5 = **1,656 kcal/day**. At a **Moderate** activity level his maintenance TDEE is 1,656.25 × 1.55 ≈ **2,567 kcal/day**, giving a weight-loss target of **2,067 kcal/day** and a weight-gain target of **3,067 kcal/day**.
- **Same Stats, Female:** A **30-year-old woman** at **72 kg** and **173 cm** has a BMR of 720 + 1,081.25 − 150 − 161 = **1,490 kcal/day** — about 166 kcal/day lower, reflecting the different constant in the equation.
- **Activity Matters:** That same man's maintenance need ranges from about **1,988 kcal/day** when Sedentary (1,656.25 × 1.2) to about **3,147 kcal/day** at Athlete level (1,656.25 × 1.9), even though his BMR itself never changes.

## Assumptions & Limitations

- **BMR and TDEE are estimates, not measurements.** The Mifflin-St Jeor equation predicts resting metabolism from age, sex, weight, and height, but individual metabolism varies with lean muscle mass, thyroid and hormonal health, sleep, medications, and non-exercise movement (NEAT). Treat the result as a starting point and adjust based on how your weight actually responds over two to three weeks.
- The ±500 kcal/day targets assume roughly 3,500 kcal per 0.45 kg of body fat, giving about 0.5 kg of change per week. The weight-loss target is floored at the minimum recommended intake — the higher of your BMR and about 1,200 kcal/day for women or 1,500 kcal/day for men — and a note appears when that floor makes the deficit smaller than 500 kcal/day. Avoid eating below that floor without medical supervision.
- This calculator is intended for adults aged 18 and over (younger ages are rejected — Mifflin-St Jeor is an adult equation); children, teenagers, and people who are pregnant or breastfeeding have different energy needs and should seek professional advice. This page is general information, not medical advice.
- Check how your weight compares with your height using our [BMI Calculator](/health/bmi-calculator/), and plan full daily calorie targets for different goals with our [Calorie Calculator](/health/calorie-calculator/).

## Sources

The formulas, thresholds and methods above follow these references:

- [Mifflin et al., “A new predictive equation for resting energy expenditure in healthy individuals” (PubMed)](https://pubmed.ncbi.nlm.nih.gov/2305711/) — the original Mifflin-St Jeor equation used for BMR/TDEE here.
- [National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK)](https://www.niddk.nih.gov/) — NIH institute guidance on weight, nutrition and energy needs.
