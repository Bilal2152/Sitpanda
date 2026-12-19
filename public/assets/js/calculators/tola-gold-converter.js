(function initTolaGoldConverter() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const GRAMS_PER_TOLA = 11.6638038;
  const GRAMS_PER_MASHA = GRAMS_PER_TOLA / 12;
  const GRAMS_PER_RATTI = GRAMS_PER_TOLA / 96;
  const GRAMS_PER_OZ = 31.1034768;

  const UNIT_LABELS = {
    tola: 'Tola',
    gram: 'g',
    masha: 'Masha',
    ratti: 'Ratti',
    oz: 'oz t'
  };

  function calculate() {
    const unit = document.getElementById('goldUnit').value;
    const RESULT_IDS = [
      'resGoldGrams', 'resGoldTola', 'resGoldMasha',
      'resGoldRatti', 'resGoldOz', 'resGoldValue'
    ];
    const v = U.validateFields({
      weight: ['goldWeight', { label: 'the gold weight', min: 0 }]
    });
    if (!v.ok) return C.showError(v.error, RESULT_IDS);

    // Rate is optional (empty shows "Enter rate above"), but if entered it must be > 0.
    const rateInput = document.getElementById('goldRatePerTola');
    const rawRate = rateInput ? String(rateInput.value || '').trim() : '';
    let ratePerTola = 0;
    if (rawRate !== '') {
      const r = U.field('goldRatePerTola', {
        label: 'the gold rate per tola', min: 0, minExclusive: true
      });
      if (r.error) return C.showError(r.error, RESULT_IDS);
      ratePerTola = r.value;
    }
    C.clearError();
    const weight = v.values.weight;
    const hasRate = rawRate !== '';

    const suffixEl = document.getElementById('goldUnitSuffix');
    if (suffixEl) suffixEl.textContent = UNIT_LABELS[unit] || unit;

    let grams = 0;
    switch (unit) {
      case 'tola':
        grams = weight * GRAMS_PER_TOLA;
        break;
      case 'gram':
        grams = weight;
        break;
      case 'masha':
        grams = weight * GRAMS_PER_MASHA;
        break;
      case 'ratti':
        grams = weight * GRAMS_PER_RATTI;
        break;
      case 'oz':
        grams = weight * GRAMS_PER_OZ;
        break;
    }

    const tola = grams / GRAMS_PER_TOLA;
    const masha = grams / GRAMS_PER_MASHA;
    const ratti = grams / GRAMS_PER_RATTI;
    const oz = grams / GRAMS_PER_OZ;
    const estValue = tola * ratePerTola;

    document.getElementById('resGoldGrams').textContent = `${U.formatNumber(grams, 4)} g`;
    document.getElementById('resGoldTola').textContent = U.formatNumber(tola, 4);
    document.getElementById('resGoldMasha').textContent = U.formatNumber(masha, 2);
    document.getElementById('resGoldRatti').textContent = U.formatNumber(ratti, 2);
    document.getElementById('resGoldOz').textContent = U.formatNumber(oz, 4);
    document.getElementById('resGoldValue').textContent = hasRate
      ? U.formatCurrency(estValue, 'PKR', 0)
      : 'Enter rate above';
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyGoldResult', () => {
    const grams = document.getElementById('resGoldGrams').textContent;
    const tola = document.getElementById('resGoldTola').textContent;
    const masha = document.getElementById('resGoldMasha').textContent;
    const val = document.getElementById('resGoldValue').textContent;
    return `SitPanda Gold Weight Conversion\nGrams: ${grams} | Tola: ${tola} | Masha: ${masha}\nEstimated Value: ${val}\nhttps://sitpanda.com/everyday/tola-gold-converter/`;
  });

  C.bindReset(
    'resetGoldForm',
    { goldUnit: 'tola', goldWeight: 1, goldRatePerTola: '' },
    calculate
  );

  calculate();
})();
