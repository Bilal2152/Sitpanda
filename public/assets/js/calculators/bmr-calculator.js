(function initBmrCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  function calculate() {
    const RESULT_IDS = ['resBmrValue', 'resBmrTdee', 'resBmrLoss', 'resBmrGain'];
    const sex = document.getElementById('bmrSex').value;
    const activity = parseFloat(document.getElementById('bmrActivity').value);

    const v = U.validateFields({
      age: ['bmrAge', { label: 'your age', min: 10, max: 100 }],
      weight: ['bmrWeight', { label: 'your weight in kg', min: 20, max: 400 }],
      height: ['bmrHeight', { label: 'your height in cm', min: 100, max: 250 }]
    });
    if (!v.ok) return C.showError(v.error, RESULT_IDS);
    if (!Number.isFinite(activity) || activity <= 0) {
      return C.showError('Please select your daily activity level.', RESULT_IDS);
    }
    C.clearError();

    const { age, weight, height } = v.values;

    // Mifflin-St Jeor: men +5, women -161.
    const bmr = 10 * weight + 6.25 * height - 5 * age + (sex === 'female' ? -161 : 5);
    const tdee = bmr * activity;

    document.getElementById('resBmrValue').textContent = `${U.formatNumber(bmr, 0)} kcal/day`;
    document.getElementById('resBmrTdee').textContent = `${U.formatNumber(tdee, 0)} kcal/day`;
    document.getElementById('resBmrLoss').textContent = `${U.formatNumber(tdee - 500, 0)} kcal/day`;
    document.getElementById('resBmrGain').textContent = `${U.formatNumber(tdee + 500, 0)} kcal/day`;
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyBmrResult', () => {
    const bmr = document.getElementById('resBmrValue').textContent;
    const tdee = document.getElementById('resBmrTdee').textContent;
    const loss = document.getElementById('resBmrLoss').textContent;
    const gain = document.getElementById('resBmrGain').textContent;
    return `SitPanda BMR Result\nBMR: ${bmr}\nMaintenance Calories (TDEE): ${tdee}\nWeight Loss Target: ${loss}\nWeight Gain Target: ${gain}\nhttps://sitpanda.com/health/bmr-calculator/`;
  });

  C.bindReset(
    'resetBmrForm',
    {
      bmrSex: 'male',
      bmrAge: 30,
      bmrWeight: 72,
      bmrHeight: 173,
      bmrActivity: '1.55'
    },
    calculate
  );

  calculate();
})();
