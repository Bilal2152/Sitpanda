---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="waterWeight">Body Weight</label>
        <div class="input-row">
          <input type="number" id="waterWeight" value="70" min="0" step="any">
          <span class="input-suffix">kg</span>
        </div>
      </div>
      <div class="form-group">
        <label for="waterActivity">Daily Exercise</label>
        <div class="input-row">
          <select id="waterActivity">
            <option value="0" selected>None / light activity</option>
            <option value="350">About 30 minutes</option>
            <option value="700">About 60 minutes</option>
            <option value="1050">About 90 minutes or more</option>
          </select>
        </div>
      </div>
      <div class="form-group">
        <label for="waterClimate">Climate</label>
        <div class="input-row">
          <select id="waterClimate">
            <option value="0" selected>Temperate</option>
            <option value="500">Hot</option>
            <option value="1000">Very hot / humid</option>
          </select>
        </div>
      </div>
      <p class="data-source-note">Estimate only, based on 35 ml per kg of body weight. Thirst, food moisture and medical conditions all change your real needs — this is not medical advice.</p>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Daily Water Intake</div>
      <div class="result-primary-value" id="resWaterLiters">2.45 L</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>Millilitres</span><strong id="resWaterMl">2,450 ml</strong></div>
        <div class="breakdown-row"><span>Glasses (250 ml)</span><strong id="resWaterGlasses">9.8 glasses</strong></div>
        <div class="breakdown-row"><span>Fluid Ounces</span><strong id="resWaterOz">82.8 fl oz</strong></div>
      </div>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyWaterResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetWaterForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How much water should a 70 kg person drink per day?"
    a: "Using the common 35 ml per kg guideline: 70 × 35 = 2,450 ml, about 2.45 litres or 9.8 glasses of 250 ml. Exercise and hot weather increase the estimate; food also provides roughly a fifth of daily water."
  - q: "Is the 8 glasses a day rule accurate?"
    a: "It is a rough average, not a prescription. Eight 250 ml glasses is 2 litres, close to the estimate for a 57 kg person. Heavier people, athletes and hot climates need more; smaller, sedentary people in cool climates need less. Thirst is a reliable guide for most healthy adults."
  - q: "Do tea, coffee and food count toward hydration?"
    a: "Yes. All fluids count, including tea, coffee, milk and juice, and food typically provides about 20% of daily water — fruit, vegetables, soups and yoghurt are mostly water. You do not need to drink the full estimate as plain water."
  - q: "Can drinking too much water be harmful?"
    a: "Yes, though it is uncommon. Drinking far beyond thirst, especially during prolonged exercise without electrolytes, can dilute blood sodium (hyponatraemia). People with kidney, heart or liver conditions should follow their doctor's fluid guidance, not a general calculator."
---

## How to Use the Water Intake Calculator

1. **Enter your body weight** in kilograms. If you know it in pounds, divide by 2.2046 or use the [Unit Converter](/everyday/unit-converter/).
2. **Select your daily exercise** — roughly 350 ml extra per 30 minutes of activity replaces typical sweat losses.
3. **Select your climate.** Hot weather adds about 500 ml and very hot or humid conditions about 1,000 ml to the estimate.

## Water Intake Formula

<p class="formula-block">Daily Water (ml) = Weight (kg) × 35 + Exercise Adjustment + Climate Adjustment</p>

The 35 ml/kg base sits within the range commonly used in hydration guidance for adults, and total water needs from all sources (drinks plus food) are often quoted around 2.7 L/day for women and 3.7 L/day for men in US dietary references — figures that include food moisture, which is why a drinks-only estimate like this one is lower.

### Worked Examples

- **Average adult:** 70 kg, light activity, temperate climate: 70 × 35 = **2,450 ml (2.45 L)**, about **9.8 glasses** of 250 ml spread across the day.
- **Active and hot:** 80 kg with 60 minutes of exercise in a hot climate: 2,800 + 700 + 500 = **4,000 ml (4.00 L)**, or 16 glasses — a reminder to carry a bottle and drink before, during and after training.
- **Smaller adult:** 55 kg with no exercise adjustment: 55 × 35 = **1,925 ml (1.93 L)**, about 7.7 glasses. Forcing a generic 3 litres would overshoot this estimate by more than a litre.

## Spreading Intake Through the Day

Total volume matters less than steady intake. Drinking a litre at once mostly produces a trip to the bathroom, while a glass with each meal and regular sips between keeps hydration even. A practical pattern for the 2.45 L estimate is a glass on waking, one with breakfast, a bottle through the morning, a glass with lunch and dinner, and one in the evening. During exercise, drink small amounts regularly rather than waiting until you feel very thirsty, and for sessions over an hour — especially in heat — include electrolytes, since sweat removes sodium as well as water. Weighing yourself before and after long training gives a personal sweat rate: each kilogram lost is roughly a litre to replace.

## Assumptions & Limitations

- This is a general estimate, not medical advice. Pregnancy, breastfeeding, fever, vomiting, diarrhoea, kidney or heart conditions, and some medications all change fluid needs — follow professional guidance in those cases.
- The formula does not separate water from food. If you eat plenty of fruit, vegetables and soups, your drinking target can be somewhat lower.
- Pale-yellow urine and drinking to thirst are practical checks for most healthy adults. Pair this with the [Calorie Calculator](/health/calorie-calculator/) and [BMI Calculator](/health/bmi-calculator/) for a fuller daily-health picture.

## Sources

The formulas, thresholds and methods above follow these references:

- [National Academies of Sciences, Engineering, and Medicine](https://www.nationalacademies.org/) — Dietary Reference Intakes for water, the basis of daily-intake estimates.
- [U.S. Centers for Disease Control and Prevention (CDC)](https://www.cdc.gov/) — public-health guidance on hydration.
