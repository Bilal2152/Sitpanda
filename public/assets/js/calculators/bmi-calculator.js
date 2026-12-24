(function initBmiCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  function getCategory(bmi) {
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal Weight';
    if (bmi < 30) return 'Overweight';
    if (bmi < 35) return 'Obesity Class I';
    if (bmi < 40) return 'Obesity Class II';
    return 'Obesity Class III';
  }

  function calculate() {
    const system = document.getElementById('bmiUnitSystem').value;
    const metricBox = document.getElementById('bmiMetricInputs');
    const imperialBox = document.getElementById('bmiImperialInputs');

    if (metricBox && imperialBox) {
      metricBox.style.display = system === 'metric' ? 'block' : 'none';
      imperialBox.style.display = system === 'imperial' ? 'block' : 'none';
    }

    let weightKg = 0;
    let heightM = 0;
    const RESULT_IDS = ['resBmiValue', 'resBmiCategory', 'resBmiHealthyRange', 'resBmiPrime'];

    if (system === 'metric') {
      const v = U.validateFields({
        // Plausibility bounds matching the HTML min/max, enforced in
        // JS because typed/shared-URL values bypass HTML attributes
        // (10,000 kg at 10 cm previously gave BMI 1,000,000.0).
        weightKg: ['bmiWeightKg', { label: 'your weight in kg', min: 20, max: 300 }],
        heightCm: ['bmiHeightCm', { label: 'your height in cm', min: 90, max: 250 }]
      });
      if (!v.ok) return C.showError(v.error, RESULT_IDS);
      weightKg = v.values.weightKg;
      heightM = v.values.heightCm / 100;

      const wLabel = document.getElementById('bmiWeightKgLabel');
      if (wLabel) wLabel.textContent = `${U.formatNumber(weightKg, 1)} kg`;

      const hLabel = document.getElementById('bmiHeightCmLabel');
      if (hLabel) hLabel.textContent = `${U.formatNumber(v.values.heightCm, 1)} cm`;
    } else {
      const v = U.validateFields({
        weightLbs: ['bmiWeightLbs', { label: 'your weight in lbs', min: 45, max: 660 }],
        ft: ['bmiHeightFt', { label: 'your height in feet', min: 3, max: 8, integer: true }],
        inches: ['bmiHeightIn', { label: 'your height in inches (under 12 — carry whole feet into the feet field)', min: 0, max: 11.5 }]
      });
      if (!v.ok) return C.showError(v.error, RESULT_IDS);
      const totalInches = v.values.ft * 12 + v.values.inches;
      if (totalInches <= 0) return C.showError('Please enter your height.', RESULT_IDS);

      weightKg = v.values.weightLbs * 0.45359237;
      heightM = totalInches * 0.0254;
    }
    const bmi = heightM > 0 ? weightKg / (heightM * heightM) : 0;
    const bmiPrime = bmi / 25;

    const minHealthyKg = 18.5 * heightM * heightM;
    const maxHealthyKg = 24.9 * heightM * heightM;

    if (!U.isFiniteResult(bmi, bmiPrime, minHealthyKg, maxHealthyKg,
        minHealthyKg / 0.45359237, maxHealthyKg / 0.45359237)) {
      return C.showError(U.OVERFLOW_ERROR, RESULT_IDS);
    }
    C.clearError();
    const healthyRangeText =
      system === 'metric'
        ? `${U.formatNumber(minHealthyKg, 1)} – ${U.formatNumber(maxHealthyKg, 1)} kg`
        : `${U.formatNumber(minHealthyKg / 0.45359237, 0)} – ${U.formatNumber(maxHealthyKg / 0.45359237, 0)} lbs`;

    document.getElementById('resBmiValue').textContent = U.formatNumber(bmi, 1);
    // Category from the BMI as displayed (1 decimal), so a shown 25.0
    // is never labelled Normal Weight or a shown 18.5 Underweight.
    document.getElementById('resBmiCategory').textContent = getCategory(Math.round(bmi * 10) / 10);
    document.getElementById('resBmiHealthyRange').textContent = healthyRangeText;
    document.getElementById('resBmiPrime').textContent = U.formatNumber(bmiPrime, 2);
    C.showWorking([
      `Height = ${U.formatNumber(heightM, 2)} m, so height² = ${U.formatNumber(heightM, 2)} × ${U.formatNumber(heightM, 2)} = ${U.formatNumber(heightM * heightM, 4)}`,
      `BMI = weight ÷ height² = ${U.formatNumber(weightKg, 1)} kg ÷ ${U.formatNumber(heightM * heightM, 4)} = ${U.formatNumber(bmi, 1)}`,
      `Healthy range for this height = 18.5 × ${U.formatNumber(heightM * heightM, 4)} to 24.9 × ${U.formatNumber(heightM * heightM, 4)} = ${healthyRangeText}`
    ]);
  }

  C.bindSlider('bmiWeightKg', 'bmiWeightKgSlider', calculate);
  C.bindSlider('bmiHeightCm', 'bmiHeightCmSlider', calculate);
  C.onAnyChange(calculate);

  C.bindCopy('copyBmiResult', () => {
    const bmi = document.getElementById('resBmiValue').textContent;
    const cat = document.getElementById('resBmiCategory').textContent;
    const range = document.getElementById('resBmiHealthyRange').textContent;
    return `SitPanda BMI Result\nBMI: ${bmi} (${cat})\nHealthy Weight Range: ${range}\nhttps://sitpanda.com/health/bmi-calculator/`;
  });

  C.bindReset(
    'resetBmiForm',
    {
      bmiUnitSystem: 'metric',
      bmiWeightKg: 72,
      bmiWeightKgSlider: 72,
      bmiHeightCm: 173,
      bmiHeightCmSlider: 173,
      bmiWeightLbs: 159,
      bmiHeightFt: 5,
      bmiHeightIn: 8
    },
    calculate
  );

  calculate();
})();
