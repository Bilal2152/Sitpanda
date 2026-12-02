(function initCalorieCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  function calculate() {
    const gender = document.getElementById('calGender').value;
    const age = U.clamp(U.num(document.getElementById('calAge').value, 30), 10, 110);
    const weight = Math.max(20, U.num(document.getElementById('calWeight').value, 75));
    const height = Math.max(80, U.num(document.getElementById('calHeight').value, 173));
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

    const safeFloor = gender === 'male' ? 1500 : 1200;
    const mildLoss = Math.max(safeFloor, tdee - 250);
    const steadyLoss = Math.max(safeFloor, tdee - 500);
    const leanGain = tdee + 500;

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
