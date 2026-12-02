---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="bmiUnitSystem">Measurement System</label>
        <div class="input-row">
          <select id="bmiUnitSystem">
            <option value="metric" selected>Metric (kg & cm)</option>
            <option value="imperial">Imperial / US (lbs & ft/in)</option>
          </select>
        </div>
      </div>

      <div id="bmiMetricInputs">
        <div class="form-group">
          <label for="bmiWeightKg">
            <span>Weight (kg)</span>
            <span id="bmiWeightKgLabel">72 kg</span>
          </label>
          <div class="input-row">
            <input type="number" id="bmiWeightKg" value="72" min="20" max="300" step="0.5">
            <span class="input-suffix">kg</span>
          </div>
          <input type="range" id="bmiWeightKgSlider" min="30" max="180" step="0.5" value="72">
        </div>

        <div class="form-group">
          <label for="bmiHeightCm">
            <span>Height (cm)</span>
            <span id="bmiHeightCmLabel">173 cm</span>
          </label>
          <div class="input-row">
            <input type="number" id="bmiHeightCm" value="173" min="90" max="250" step="0.5">
            <span class="input-suffix">cm</span>
          </div>
          <input type="range" id="bmiHeightCmSlider" min="120" max="220" step="0.5" value="173">
        </div>
      </div>

      <div id="bmiImperialInputs" style="display:none;">
        <div class="form-group">
          <label for="bmiWeightLbs">Weight (lbs)</label>
          <div class="input-row">
            <input type="number" id="bmiWeightLbs" value="159" min="45" max="660" step="0.5">
            <span class="input-suffix">lbs</span>
          </div>
        </div>

        <div class="form-group">
          <label>Height (Feet & Inches)</label>
          <div class="input-row">
            <input type="number" id="bmiHeightFt" value="5" min="3" max="8" step="1" aria-label="Height in feet">
            <span class="input-suffix">ft</span>
            <input type="number" id="bmiHeightIn" value="8" min="0" max="11.5" step="0.5" aria-label="Height in inches">
            <span class="input-suffix">in</span>
          </div>
        </div>
      </div>

      <p class="data-source-note">Standard adult WHO Body Mass Index classification (ages 20+).</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Your Body Mass Index (BMI)</div>
      <div class="result-primary-value" id="resBmiValue">24.1</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>WHO Weight Category</span>
          <strong id="resBmiCategory">Normal Weight</strong>
        </div>
        <div class="breakdown-row">
          <span>Healthy BMI Range</span>
          <strong>18.5 – 24.9 kg/m²</strong>
        </div>
        <div class="breakdown-row">
          <span>Healthy Weight for Your Height</span>
          <strong id="resBmiHealthyRange">55.4 – 74.5 kg</strong>
        </div>
        <div class="breakdown-row">
          <span>BMI Prime (Ratio to 25.0)</span>
          <strong id="resBmiPrime">0.96</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyBmiResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetBmiForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How is Body Mass Index (BMI) calculated?"
    a: "In metric units, BMI equals weight in kilograms divided by height in meters squared: BMI = weight (kg) ÷ [height (m)]². In imperial units, BMI = 703 × weight (lbs) ÷ [height (in)]²."
  - q: "What is a healthy BMI range for adults?"
    a: "According to the World Health Organization (WHO), a BMI between 18.5 and 24.9 kg/m² is classified as Normal Weight for adults. Values below 18.5 indicate Underweight, 25.0 to 29.9 indicate Overweight, and 30.0 or higher indicate Obesity."
  - q: "Does BMI have limitations for athletes or South Asians?"
    a: "Yes. BMI does not distinguish between muscle mass and body fat, so muscular athletes may register an overweight BMI despite low body fat. Additionally, WHO and South Asian health guidelines note that metabolic risk can begin at a slightly lower BMI (around 23.0 kg/m²) in South Asian populations."
---

## How to Use the BMI Calculator

1. **Choose Measurement System:** Select **Metric (kg & cm)** or **Imperial / US (lbs & ft/in)**.
2. **Enter Your Weight & Height:** Input your current body weight and standing height.
3. **Review Your BMI & Healthy Range:** Instantly see your numeric BMI, WHO classification, and the healthy target weight range for your exact height.

## BMI Formula & WHO Classification Table

$$\text{BMI (Metric)} = \frac{\text{Weight (kg)}}{\left[\text{Height (m)}\right]^2}$$

$$\text{BMI (Imperial)} = 703 \times \frac{\text{Weight (lbs)}}{\left[\text{Height (in)}\right]^2}$$

| BMI Range ($\text{kg/m}^2$) | WHO Adult Classification |
| :--- | :--- |
| **Below 18.5** | Underweight |
| **18.5 – 24.9** | Normal / Healthy Weight |
| **25.0 – 29.9** | Overweight |
| **30.0 – 34.9** | Obesity Class I |
| **35.0 – 39.9** | Obesity Class II |
| **40.0 and above** | Obesity Class III |

### Worked Example

For an adult weighing **72 kg** with a height of **173 cm (`1.73 m`)**:

1. **Height Squared:** $1.73 \times 1.73 = 2.9929\text{ m}^2$
2. **BMI Calculation:** $72 \div 2.9929 = \mathbf{24.06\text{ kg/m}^2}$ (**Normal Weight**)
3. **Healthy Weight Range:** $18.5 \times 2.9929 = \mathbf{55.4\text{ kg}}$ to $24.9 \times 2.9929 = \mathbf{74.5\text{ kg}}$

## Assumptions & Limitations

- BMI is a population-level screening tool for **adults aged 20 and older**, not a direct measurement of body fat percentage or muscle mass.
- Children and teenagers require age- and sex-specific CDC/WHO BMI-for-age growth percentiles rather than adult cutoffs.
- Planning daily nutrition to reach your healthy weight range? Calculate your daily maintenance and weight-loss calorie targets using our [Calorie Calculator](/health/calorie-calculator/).

## Frequently Asked Questions

### How is Body Mass Index (BMI) calculated?
Divide your weight in kilograms by the square of your height in meters ($\text{kg/m}^2$).

### What is a healthy BMI range for adults?
The WHO standard healthy range for adults is **18.5 to 24.9 kg/m²**.

### Does BMI have limitations for athletes or South Asians?
BMI cannot separate lean muscle from fat tissue, and South Asian clinical guidelines often treat a BMI of **23.0 kg/m² or above** as an early indicator of elevated metabolic risk.
