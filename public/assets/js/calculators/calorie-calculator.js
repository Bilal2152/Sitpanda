(function initCalorieCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  function calculate() {
    const noteEl = document.getElementById('calLossNote');
    if (noteEl) { noteEl.textContent = ''; noteEl.hidden = true; }
    const gender = document.getElementById('calGender').value;
    const v = U.validateFields({
      age: ['calAge', { label: 'your age (adults 18 and over — this equation is not for children)', min: 18, max: 100, integer: true }],
      weight: ['calWeight', { label: 'your weight in kg', min: 20, max: 400 }],
      height: ['calHeight', { label: 'your height in cm', min: 100, max: 250 }]
    });
    if (!v.ok) {
      return C.showError(v.error, [
        'resCalMaintain', 'resCalBmr', 'resCalMildLoss', 'resCalLoss', 'resCalGain'
      ]);
    }
    C.clearError();
    const { age, weight, height } = v.values;
    const activity = U.num(document.getElementById('calActivity').value, 1.375);

    const ageLabel = document.getElementById('calAgeLabel');
    if (ageLabel) ageLabel.textContent = `${U.formatNumber(age, 0)} yrs`;

    const wLabel = document.getElementById('calWeightLabel');
    if (wLabel) wLabel.textContent = `${U.formatNumber(weight, 1)} kg`;

    const hLabel = document.getElementById('calHeightLabel');
    if (hLabel) hLabel.textContent = `${U.formatNumber(height, 1)} cm`;

    const sOffset = gender === 'male' ? 5 : -161;
    const bmr = 10 * weight + 6.25 * height - 5 * age + sOffset;
    const tdee = bmr * activity;

    // Loss targets never drop below the minimum recommended intake:
    // never below BMR and never below 1,500 (men) / 1,200 (women)
    // kcal/day without medical supervision, and never above
    // maintenance (a floor above TDEE would otherwise prescribe
    // eating MORE to lose weight than to maintain). When the floor
    // binds the labelled -0.25/-0.5 kg/wk rates no longer hold — the
    // note below says so instead of letting the labels lie.
    const safeFloor = Math.max(bmr, gender === 'male' ? 1500 : 1200);
    const mildLoss = Math.min(tdee, Math.max(safeFloor, tdee - 250));
    const steadyLoss = Math.min(tdee, Math.max(safeFloor, tdee - 500));
    const leanGain = tdee + 500;
    if (noteEl && (mildLoss > tdee - 250 || steadyLoss > tdee - 500)) {
      noteEl.textContent = steadyLoss >= tdee
        ? 'Minimum recommended floor applied: maintenance is already at or below the minimum recommended intake, so the loss rows show no deficit and will not produce the labelled weekly loss. Do not restrict intake without medical supervision.'
        : `Minimum recommended floor applied: the loss targets are held at the lowest recommended intake, so the actual deficit is about ${U.formatNumber(tdee - steadyLoss, 0)} kcal/day and loss will be slower than the labelled rate. Do not eat below it without medical supervision.`;
      noteEl.hidden = false;
    }

    document.getElementById('resCalMaintain').textContent = `${U.formatNumber(tdee, 0)} kcal/day`;
    document.getElementById('resCalBmr').textContent = `${U.formatNumber(bmr, 0)} kcal/day`;
    document.getElementById('resCalMildLoss').textContent = `${U.formatNumber(mildLoss, 0)} kcal/day`;
    document.getElementById('resCalLoss').textContent = `${U.formatNumber(steadyLoss, 0)} kcal/day`;
    document.getElementById('resCalGain').textContent = `${U.formatNumber(leanGain, 0)} kcal/day`;
  }

  C.bindSlider('calAge', 'calAgeSlider', calculate);
  C.bindSlider('calWeight', 'calWeightSlider', calculate);
  C.bindSlider('calHeight', 'calHeightSlider', calculate);
  C.onAnyChange(calculate);

  C.bindCopy('copyCalResult', () => {
    const tdee = document.getElementById('resCalMaintain').textContent;
    const bmr = document.getElementById('resCalBmr').textContent;
    const loss = document.getElementById('resCalLoss').textContent;
    return `SitPanda Daily Calorie Target\nMaintenance (TDEE): ${tdee}\nBMR: ${bmr} | Weight Loss: ${loss}\nhttps://sitpanda.com/health/calorie-calculator/`;
  });

  C.bindReset(
    'resetCalForm',
    {
      calGender: 'male',
      calAge: 30,
      calAgeSlider: 30,
      calWeight: 75,
      calWeightSlider: 75,
      calHeight: 173,
      calHeightSlider: 173,
      calActivity: '1.375'
    },
    calculate
  );

  calculate();
})();
