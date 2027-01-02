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
          <input type="range" id="bmiWeightKgSlider" aria-label="Weight (kg) slider" min="30" max="180" step="0.5" value="72">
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
          <input type="range" id="bmiHeightCmSlider" aria-label="Height (cm) slider" min="120" max="220" step="0.5" value="173">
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
        <button type="button" class="btn-copy" id="copyBmiResult">Copy Result</button>
        <button type="button" class="btn-reset" id="resetBmiForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How is Body Mass Index (BMI) calculated?"
    a: "In metric units, BMI equals weight in kilograms divided by height in meters squared: BMI = weight (kg) ÷ [height (m)]². In imperial units, BMI = 703 × weight (lbs) ÷ [height (in)]²."
  - q: "What is a healthy BMI range for adults?"
    a: "According to the World Health Organization (WHO), a BMI between 18.5 and 24.9 kg/m² is classified as Normal Weight for adults. Values below 18.5 indicate Underweight, 25.0 to 29.9 indicate Overweight, and 30.0 or higher indicate Obesity."
  - q: "How do I calculate BMI in kg and cm?"
    a: "Convert height from centimetres to metres (divide by 100), square it, then divide weight in kilograms by that number. Example: 72 kg at 173 cm is 72 ÷ (1.73 × 1.73) = 72 ÷ 2.9929 = 24.1. This calculator's metric mode does the kg/cm conversion for you."
  - q: "Is BMI accurate for athletes and muscular people?"
    a: "BMI does not distinguish muscle from fat, so muscular athletes often register an overweight or even obese BMI despite low body fat. If you train with weights, pair BMI with a body fat estimate and waist measurement for a fairer picture."
  - q: "Can children and teenagers use this BMI calculator?"
    a: "No. Adult cutoffs do not apply under age 20. Children and teenagers need age- and sex-specific BMI-for-age percentiles from CDC or WHO growth charts, interpreted by a paediatrician."
  - q: "Does BMI have limitations for South Asian populations?"
    a: "WHO and South Asian health guidelines note that metabolic risk (such as type 2 diabetes) can begin at a slightly lower BMI, around 23.0 kg/m², in South Asian populations. Treat 23.0–24.9 as a zone to discuss with a doctor rather than assuming zero risk."
  - q: "How often should I check my BMI?"
    a: "Every few weeks is plenty. Weight fluctuates daily with water, food and hormones, so weigh at the same time of day and follow the trend over a month rather than reacting to single readings. Recheck BMI when your weight changes by about 2–3 kg."
  - q: "What waist size is healthy for my height?"
    a: "A widely used rule of thumb is to keep your waist under half your height — a waist-to-height ratio below 0.5. At 173 cm that means a waist under 86.5 cm; at 160 cm, under 80 cm. CDC guidance also flags higher risk above about 102 cm (40 in) for men and 88 cm (35 in) for women. Measure at the midpoint between the lowest rib and hip bone, breathing out normally."
  - q: "Can my BMI be healthy but my waist still be a risk?"
    a: "Yes. BMI does not show where fat is carried. A person at 72 kg and 173 cm has a healthy BMI of 24.1, but a 95 cm waist gives a waist-to-height ratio of 0.55, above the 0.5 rule of thumb, which signals higher metabolic risk. Check both numbers together, and discuss concerns with a doctor."
---

## How to Use the BMI Calculator

1. **Choose Measurement System:** Select **Metric (kg & cm)** or **Imperial / US (lbs & ft/in)**.
2. **Enter Your Weight & Height:** Input your current body weight and standing height.
3. **Review Your BMI & Healthy Range:** Instantly see your numeric BMI, WHO classification, healthy target weight range for your exact height, and BMI Prime. Use the **Share** button to send the result link to a trainer or doctor.

## BMI Formula: Metric (kg) and Imperial

<p class="formula-block">BMI (Metric) = Weight (kg) ÷ [Height (m)]²</p>

<p class="formula-block">BMI (Imperial) = 703 × Weight (lbs) ÷ [Height (in)]²</p>

The **bmi calculator kg** method is the one most of the world uses: take height in centimetres, divide by 100 to get metres, square that number, then divide weight in kilograms by the result. The imperial version multiplies by 703 to convert pounds and inches into the same kg/m² scale, so both systems give the same BMI for the same person (allowing for rounding of the inputs).

### Worked Examples in kg and cm

| Weight | Height | Calculation | BMI | Category |
| :--- | :--- | :--- | ---: | :--- |
| **72 kg** | **173 cm** | 72 ÷ 1.73² | **24.1** | Normal Weight |
| 60 kg | 165 cm | 60 ÷ 1.65² | 22.0 | Normal Weight |
| 90 kg | 175 cm | 90 ÷ 1.75² | 29.4 | Overweight |
| 50 kg | 160 cm | 50 ÷ 1.60² | 19.5 | Normal Weight |

The first row is this calculator's default. In imperial units the same person is about 159 lbs at 5 ft 8 in: 703 × 159 ÷ 68² = 24.2, the small difference coming from rounding 72 kg and 173 cm to whole pounds and inches.

## WHO BMI Categories for Adults

| BMI Range (kg/m²) | WHO Adult Classification |
| :--- | :--- |
| **Below 18.5** | Underweight |
| **18.5 – 24.9** | Normal / Healthy Weight |
| **25.0 – 29.9** | Overweight |
| **30.0 – 34.9** | Obesity Class I |
| **35.0 – 39.9** | Obesity Class II |
| **40.0 and above** | Obesity Class III |

These cutoffs apply to adults aged 20 and over. They are screening thresholds, not diagnoses: two people with the same BMI can have very different body composition and health risk.

## Healthy Weight Range by Height

Rearranging the formula, the healthy weight range for a height is 18.5 × height² to 24.9 × height²:

| Height | Healthy Weight Range |
| :--- | :--- |
| 150 cm | 41.6 – 56.0 kg |
| 160 cm | 47.4 – 63.7 kg |
| 170 cm | 53.5 – 72.0 kg |
| 173 cm | 55.4 – 74.5 kg |
| 180 cm | 59.9 – 80.7 kg |
| 190 cm | 66.8 – 89.9 kg |

For every height from 150 to 190 cm with overweight and obesity thresholds, see the full [BMI chart and healthy weight range guide](/guides/bmi-chart-healthy-weight-range/). For a personal target, the [Ideal Weight Calculator](/health/ideal-weight-calculator/) shows several established formulas side by side — more honest than any single number.

## Limitations: When BMI Misleads

- **Muscle mass:** BMI cannot tell muscle from fat. A strength athlete at 90 kg and 175 cm scores 29.4, "overweight," even at low body fat. Pair BMI with the [Body Fat Calculator](/health/body-fat-calculator/), which estimates fat percentage from waist, neck and hip measurements.
- **Age:** Older adults naturally lose muscle and may carry more fat at the same BMI, while a slightly higher BMI can be protective in later life. Interpret results with a clinician.
- **Pregnancy:** BMI cutoffs do not apply during pregnancy; pre-pregnancy BMI guides recommended weight gain ranges instead. Ask your midwife or doctor.
- **Children and teenagers:** Under-20s need BMI-for-age percentiles, not adult categories.
- **Ethnicity:** Metabolic risk can begin around BMI 23.0 in South Asian populations, below the standard 25.0 overweight cutoff, so a "normal" result near the top of the range still deserves attention.
- **Fat distribution:** Where fat sits matters. A large waist circumference signals higher risk than the same weight carried on hips and thighs, whatever the BMI says.

## What to Do With Your Result

- **In the healthy range:** Maintain with balanced eating and regular activity. The [BMR Calculator](/health/bmr-calculator/) estimates calories burned at rest, and the [Calorie Calculator](/health/calorie-calculator/) turns that into daily targets for maintenance, loss or gain.
- **Above the range:** A modest deficit works better than crash dieting; the calorie calculator's loss targets assume roughly 0.5 kg per week. Recheck BMI monthly and watch the trend.
- **Below the range:** Gaining weight healthily also takes a plan — calorie surplus, adequate protein, resistance training — and unexplained weight loss should always be checked by a doctor.
- **Any result:** Treat BMI as a first screen. Waist measurement, body fat percentage, blood pressure, blood sugar and how you feel complete the picture.


## BMI Prime and Reading Your Result

This calculator also shows **BMI Prime**, your BMI divided by 25.0, the top of the healthy range. A prime between 0.74 and 1.0 sits inside the healthy band (below 0.74 is underweight, above 1.0 is overweight or obesity); the default example (BMI 24.1) gives 0.96, close to the upper edge. A prime of 1.20 means 20% above the healthy ceiling, which some people find easier to track than the raw index because it reads like a percentage of the limit.

Small changes move BMI more than most people expect. At 173 cm, every kilogram changes BMI by about 0.33 points, so losing or gaining 3 kg shifts the result by roughly a full point. That is why the healthy range for that height spans 55.4 to 74.5 kg — nearly 20 kg wide. There is no single "correct" weight inside it; where you feel and function best, supported by other health markers, matters more than landing on a particular decimal. If you are tracking progress, record weight, waist and BMI together once a month: waist shrinking while weight holds steady usually means fat loss with muscle preserved, a pattern BMI alone would miss entirely.

## The Waist Check: BMI's Missing Half

BMI says nothing about where weight sits, and abdominal fat carries more metabolic risk than the same weight on hips and thighs. Two simple checks complete the picture:

**Waist-to-height ratio.** Divide waist circumference by height in the same units. A widely used public-health rule of thumb is to keep your waist under half your height (ratio below 0.5):

| Height | Waist at ratio 0.5 | Example waist | Ratio | Reading |
| :--- | ---: | ---: | ---: | --- |
| 160 cm | 80 cm | 80 cm | 0.50 | At the boundary |
| 173 cm | 86.5 cm | 95 cm | 0.55 | Above — worth attention |
| 180 cm | 90 cm | 90 cm | 0.50 | At the boundary |

So the default example person (72 kg, 173 cm, BMI 24.1) is in the healthy BMI band, but a 95 cm waist would still flag risk that BMI alone misses. Measure waist at the midpoint between the lowest rib and the hip bone, breathing out normally, tape snug but not compressing.

**Waist circumference thresholds.** CDC guidance flags higher risk above about 102 cm (40 in) for men and 88 cm (35 in) for women, particularly alongside a BMI of 25 or more. These are screening cutoffs, not diagnoses, and they vary by population — the same caution about South Asian risk beginning at lower values applies here too.

**Reading both together:** healthy BMI plus waist under half your height is reassuring. Healthy BMI with a large waist, or high BMI with a small waist (common in muscular builds), both deserve the fuller check — body fat estimate, blood pressure, blood sugar — rather than a verdict from either number alone. Our guide [why BMI can mislead](/guides/bmi-and-healthy-weight-explained/) covers how the measures fit together.

## Quick Answers: Healthy Weight by Height

**What is a healthy weight for 170 cm?** Using the WHO healthy BMI band of 18.5–24.9, a height of 170 cm gives a healthy weight range of about **53.5–72.0 kg**. The range is wide on purpose: where you feel and function best inside it, supported by waist size and other markers, matters more than one exact number.

| Height | Healthy weight range (BMI 18.5–24.9) |
| :--- | ---: |
| 160 cm | 47.4–63.7 kg |
| 165 cm | 50.4–67.8 kg |
| 170 cm | 53.5–72.0 kg |
| 175 cm | 56.7–76.3 kg |
| 180 cm | 59.9–80.7 kg |

**Is BMI accurate for children and teenagers?** No — adult cutoffs do not apply under 20. Children and teens are assessed by BMI-for-age percentile instead; use our [Kids & Teen BMI Calculator](/health/bmi-kids-calculator/), which uses CDC growth-chart parameters. For a target weight from height alone, the [Ideal Weight Calculator](/health/ideal-weight-calculator/) compares several standard formulas side by side.

## One centimetre can move your category — measure like it matters

BMI divides by height squared, so a small height error is counted twice. At 72 kg, a height of 1.70 m gives BMI 24.9, inside the healthy band. Record the same person as 1.69 m — one centimetre shorter, easy if you measure in shoes one day and barefoot the next, or round down from memory — and BMI becomes 25.2, across the overweight line. At 1.71 m it is 24.6. Nothing about the body changed; only the tape measure did.

My habit: measure height barefoot, back to a wall, in the morning, and use the same figure every time so trends are comparable. If your result sits within about half a BMI point of a category boundary, treat the category as approximate and look at waist circumference and how your clothes fit before drawing conclusions. A boundary is a screening line, not a verdict on one centimetre.

## Assumptions & Limitations

- The category is taken from the BMI as displayed (one decimal place), so the number and its category always agree at boundaries such as 18.5 and 25.0. Inputs outside plausible adult ranges (20–300 kg, 90–250 cm, or imperial equivalents) are rejected rather than calculated.
- BMI is a population-level screening tool for **adults aged 20 and older**, not a direct measurement of body fat percentage or muscle mass, and not medical advice.
- Height should be measured barefoot against a wall; weight is most comparable first thing in the morning.
- If your result concerns you, or you are pregnant, managing a medical condition, or planning significant diet changes, talk to a doctor or registered dietitian.

## Sources

The formulas, thresholds and methods above follow these references:

- [World Health Organization — Obesity and overweight fact sheet](https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight) — WHO adult BMI classifications and healthy-weight ranges.
- [U.S. Centers for Disease Control and Prevention (CDC) — About BMI](https://www.cdc.gov/bmi/) — CDC guidance on BMI categories and their limits.
