---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="macroCalories">Daily Calorie Target</label>
        <div class="input-row">
          <input type="number" id="macroCalories" value="2500" min="800" max="6000" step="50">
          <span class="input-suffix">kcal/day</span>
        </div>
      </div>

      <div class="form-group">
        <label for="macroGoal">Macro Split</label>
        <div class="input-row">
          <select id="macroGoal">
            <option value="balanced" selected>Balanced (30% protein · 40% carbs · 30% fat)</option>
            <option value="high-protein">High-Protein (40% protein · 30% carbs · 30% fat)</option>
            <option value="low-carb">Low-Carb (40% protein · 20% carbs · 40% fat)</option>
          </select>
        </div>
      </div>

      <p class="data-source-note">Protein and carbs provide 4 kcal per gram; fat provides 9 kcal per gram. Grams are rounded to the nearest gram.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Daily Protein</div>
      <div class="result-primary-value" id="resMacroProtein">188 g</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Carbohydrates</span>
          <strong id="resMacroCarbs">250 g</strong>
        </div>
        <div class="breakdown-row">
          <span>Fat</span>
          <strong id="resMacroFat">83 g</strong>
        </div>
        <div class="breakdown-row">
          <span>Split</span>
          <strong id="resMacroSplit">30% P · 40% C · 30% F</strong>
        </div>
        <div class="breakdown-row">
          <span>Protein Calories</span>
          <strong id="resMacroProteinKcal">750 kcal</strong>
        </div>
        <div class="breakdown-row">
          <span>Carb Calories</span>
          <strong id="resMacroCarbsKcal">1,000 kcal</strong>
        </div>
        <div class="breakdown-row">
          <span>Fat Calories</span>
          <strong id="resMacroFatKcal">750 kcal</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyMacroResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetMacroForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How many grams of protein, carbs, and fat are in 2,500 calories on a balanced split?"
    a: "On the balanced 30/40/30 split, 2,500 kcal gives 750 kcal of protein (750 ÷ 4 = 187.5, rounded to 188 g), 1,000 kcal of carbs (1,000 ÷ 4 = 250 g), and 750 kcal of fat (750 ÷ 9 = 83.3, rounded to 83 g)."
  - q: "Which macro split should I choose?"
    a: "Balanced (30% protein, 40% carbs, 30% fat) suits general health and steady energy. High-protein (40/30/30) is popular for muscle building and fat loss because protein supports muscle retention and fullness. Low-carb (40/20/40) shifts more calories to fat for people who prefer fewer carbohydrates. The best split is the one you can stick to while hitting your calorie target."
  - q: "Why do protein and carbs divide by 4 but fat divides by 9?"
    a: "These are the standard Atwater energy values used on nutrition labels: protein and carbohydrate each provide about 4 kcal per gram, while fat provides about 9 kcal per gram. So the same calories produce far fewer grams of fat than of protein or carbs."
  - q: "How do I find my daily calorie target first?"
    a: "Start with your maintenance calories. Our BMR Calculator estimates calories burned at rest and your maintenance level (TDEE) from age, sex, weight, height, and activity; the Calorie Calculator then adjusts that figure for weight loss or gain. Enter the resulting daily target here to split it into grams."
---

## How to Use the Macro Calculator

1. **Enter Your Daily Calorie Target:** Type your target in **kcal per day** (between 800 and 6,000). If you do not know it yet, estimate your maintenance calories with our [BMR Calculator](/health/bmr-calculator/) or a goal-based target with our [Calorie Calculator](/health/calorie-calculator/) first.
2. **Choose a Macro Split:** Pick **Balanced** for general health, **High-Protein** for muscle building or fat loss, or **Low-Carb** if you prefer fewer carbohydrates and more fat.
3. **Read Your Grams:** The headline shows your daily **protein** in grams, with **carbohydrates**, **fat**, the split percentages, and the calories behind each macro in the breakdown. Results update as you type.

Use these gram targets to plan meals and check food labels across the day, rather than trying to hit them exactly at every meal.

<div class="formula-block">Protein (g) = Calories × Protein % ÷ 4 &nbsp;·&nbsp; Carbs (g) = Calories × Carbs % ÷ 4 &nbsp;·&nbsp; Fat (g) = Calories × Fat % ÷ 9</div>

## How the Calculation Works

Each preset first slices your calorie target by percentage, then converts those calories into grams using the standard energy values: **protein and carbohydrates provide 4 kcal per gram, fat provides 9 kcal per gram**. Grams are rounded to the nearest gram, so multiplying the rounded grams back may differ from your target by a few calories — that is normal rounding, not an error. The three presets are **Balanced (30% protein · 40% carbs · 30% fat)** for everyday eating, **High-Protein (40/30/30)** to support muscle retention and satiety while dieting or training, and **Low-Carb (40/20/40)** for people who feel and perform better with fewer carbs. Total calories drive weight change most; the split mainly affects fullness, performance, and how easy the target is to stick to.

### Worked Examples

- **Default example:** At **2,500 kcal** on the **Balanced** split, protein is 2,500 × 30% = 750 kcal ÷ 4 = 187.5, rounded to **188 g**; carbs are 1,000 kcal ÷ 4 = **250 g**; fat is 750 kcal ÷ 9 = 83.3, rounded to **83 g**.
- **High-protein at the same calories:** 2,500 kcal at 40/30/30 gives **250 g protein**, **188 g carbs** (750 ÷ 4 = 187.5), and **83 g fat** — more protein for the same total energy.
- **Low-carb at the same calories:** 2,500 kcal at 40/20/40 gives **250 g protein**, **125 g carbs** (500 ÷ 4), and **111 g fat** (1,000 ÷ 9 = 111.1).

## Assumptions & Limitations

- The presets are **starting points, not prescriptions**. Ideal protein also depends on body weight and training, and very low or very high calorie targets may need a different split.
- Fibre, sugar alcohols, and alcohol (7 kcal/g) are not modelled separately; label calories already fold these into the totals approximately.
- This calculator is **general nutrition information, not medical advice**. If you have diabetes, kidney disease, are pregnant, or take medication affected by diet, set your calorie and macro targets with a doctor or registered dietitian.
- Pair this with our [BMR Calculator](/health/bmr-calculator/) for maintenance calories and the [Calorie Calculator](/health/calorie-calculator/) for loss or gain targets before splitting the result into macros.

## Sources

The formulas, thresholds and methods above follow these references:

- [Dietary Guidelines for Americans](https://www.dietaryguidelines.gov/) — US federal dietary guidance behind the macro splits.
- [NIH Office of Dietary Supplements](https://ods.od.nih.gov/) — NIH reference intakes for protein and other nutrients.
