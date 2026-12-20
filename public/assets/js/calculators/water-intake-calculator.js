(function initWaterIntakeCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const IDS = ['resWaterLiters', 'resWaterMl', 'resWaterGlasses', 'resWaterOz'];

  function calculate() {
    const v = U.validateFields({
      weight: ['waterWeight', { label: 'your body weight', min: 0, minExclusive: true, max: 500 }]
    });
    if (!v.ok) return C.showError(v.error, IDS);
    C.clearError();
    const activity = Number(document.getElementById('waterActivity').value) || 0;
    const climate = Number(document.getElementById('waterClimate').value) || 0;
    // Estimate: 35 ml per kg body weight, +350 ml per 30 min exercise,
    // +500 ml hot climate / +1,000 ml very hot (see guide; not medical advice).
    const ml = v.values.weight * 35 + activity + climate;
    document.getElementById('resWaterLiters').textContent = `${U.formatNumber(ml / 1000, 2)} L`;
    document.getElementById('resWaterMl').textContent = `${U.formatNumber(ml, 0)} ml`;
    document.getElementById('resWaterGlasses').textContent = `${U.formatNumber(ml / 250, 1)} glasses`;
    document.getElementById('resWaterOz').textContent = `${U.formatNumber(ml / 29.5735, 1)} fl oz`;
  }

  C.onAnyChange(calculate);
  C.bindCopy('copyWaterResult', () => {
    const t = (id) => document.getElementById(id).textContent;
    return `SitPanda Daily Water Intake\n${t('resWaterLiters')} per day (${t('resWaterMl')}, about ${t('resWaterGlasses')})\nhttps://sitpanda.com/health/water-intake-calculator/`;
  });
  C.bindReset('resetWaterForm', { waterWeight: 70, waterActivity: '0', waterClimate: '0' }, calculate);
  calculate();
})();
