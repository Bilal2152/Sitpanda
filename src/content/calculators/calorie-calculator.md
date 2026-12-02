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
          <input type="number" id="calAge" value="30" min="15" max="90" step="1">
          <span class="input-suffix">years</span>
        </div>
        <input type="range" id="calAgeSlider" min="15" max="80" step="1" value="30">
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
        <input type="range" id="calWeightSlider" min="35" max="160" step="0.5" value="75">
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
        <input type="range" id="calHeightSlider" min="130" max="215" step="0.5" value="173">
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

      <p class="data-source-note">Calculated using the clinically validated Mifflin-St Jeor BMR & TDEE equation.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Daily Maintenance Calories (TDEE)</div>
      <div class="result-primary-value" id="resCalMaintain">2,320 kcal/day</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Basal Metabolic Rate (BMR)</span>
          <strong id="resCalBmr">1,687 kcal/day</strong>
        </div>
        <div class="breakdown-row">
          <span>Mild Weight Loss (-0.25 kg/wk)</span>
          <strong id="resCalMildLoss">2,070 kcal/day</strong>
        </div>
        <div class="breakdown-row">
          <span>Steady Weight Loss (-0.5 kg/wk)</span>
          <strong id="resCalLoss">1,820 kcal/day</strong>
        </div>
        <div class="breakdown-row">
          <span>Lean Weight Gain (+0.5 kg/wk)</span>
          <strong id="resCalGain">2,820 kcal/day</strong>
        </div>
      </div>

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

Clinical dietitians widely rely on the **Mifflin-St Jeor** formula to estimate resting Basal Metabolic Rate (BMR):

$$\text{BMR (Men)} = (10 \times \text{Weight in kg}) + (6.25 \times \text{Height in cm}) - (5 \times \text{Age}) + 5$$

$$\text{BMR (Women)} = (10 \times \text{Weight in kg}) + (6.25 \times \text{Height in cm}) - (5 \times \text{Age}) - 161$$

$$\text{Maintenance Calories (TDEE)} = \text{BMR} \times \text{Activity Multiplier}$$

### Worked Example

For a **30-year-old man** weighing **75 kg**, **173 cm** tall, who is **Lightly Active (`1.375`)**:

1. **BMR:** $(10 \times 75) + (6.25 \times 173) - (5 \times 30) + 5 = 750 + 1081.25 - 150 + 5 = \mathbf{1,686\text{ kcal/day}}$
2. **Maintenance (TDEE):** $1,686.25 \times 1.375 = \mathbf{2,319\text{ kcal/day}}$
3. **Steady Weight Loss (-500 kcal):** $2,319 - 500 = \mathbf{1,819\text{ kcal/day}}$

## Assumptions & Limitations

- Equations provide statistical estimates; individual metabolism varies slightly based on lean muscle mass, thyroid/hormonal health, sleep quality, and non-exercise movement (NEAT).
- For safety, the weight-loss target floors recommended intake at `1,200 kcal/day` for women and `1,500 kcal/day` for men unless supervised by a doctor.
- Check where your current weight stands relative to height using our [BMI Calculator](/health/bmi-calculator/).

## Frequently Asked Questions

### How are daily maintenance calories (TDEE) calculated?
Your resting **BMR** (via Mifflin-St Jeor) is multiplied by your daily physical activity multiplier (`1.2` for sedentary up to `1.9` for extra active).

### How many calories should I cut to lose 0.5 kg (1 lb) per week?
A daily deficit of **500 kcal** below maintenance equals 3,500 kcal per week, leading to roughly **0.45–0.5 kg** of fat loss weekly.

### Should I eat fewer calories than my BMR?
Eating far below your resting BMR for prolonged periods is not recommended without medical guidance, as it can impair recovery and lean muscle retention.
