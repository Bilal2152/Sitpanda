(function initBmrCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  function calculate() {
    const RESULT_IDS = ['resBmrValue', 'resBmrTdee', 'resBmrLoss', 'resBmrGain'];
    const noteEl = document.getElementById('bmrLossNote');
    if (noteEl) { noteEl.textContent = ''; noteEl.hidden = true; }
    const sex = document.getElementById('bmrSex').value;
    const activity = parseFloat(document.getElementById('bmrActivity').value);

    const v = U.validateFields({
      age: ['bmrAge', { label: 'your age (adults 18 and over — this equation is not for children)', min: 18, max: 100, integer: true }],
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

    // Loss target floored at the minimum recommended intake: never
    // below BMR and never below 1,500 (men) / 1,200 (women) kcal/day
    // without medical supervision, and never above maintenance (a
    // floor above TDEE must not prescribe eating more to lose weight).
    // When the floor binds, the deficit is smaller than 500 — say so.
    const floor = Math.max(bmr, sex === 'female' ? 1200 : 1500);
    const loss = Math.min(tdee, Math.max(floor, tdee - 500));
    const floored = loss > tdee - 500;
    if (noteEl && floored) {
      noteEl.textContent = loss >= tdee
        ? 'Minimum recommended floor applied: maintenance is already at or below the minimum recommended intake, so no calorie deficit is shown. Do not restrict intake without medical supervision.'
        : `Minimum recommended floor applied: this target is the lowest recommended intake, so the deficit is about ${U.formatNumber(tdee - loss, 0)} kcal/day, smaller than 500. Do not eat below it without medical supervision.`;
      noteEl.hidden = false;
    }

    document.getElementById('resBmrValue').textContent = `${U.formatNumber(bmr, 0)} kcal/day`;
    document.getElementById('resBmrTdee').textContent = `${U.formatNumber(tdee, 0)} kcal/day`;
    document.getElementById('resBmrLoss').textContent = `${U.formatNumber(loss, 0)} kcal/day`;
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
