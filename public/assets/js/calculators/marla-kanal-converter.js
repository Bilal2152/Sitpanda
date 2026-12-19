(function initMarlaKanalConverter() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const SQFT_PER_GAJ = 9;
  const SQFT_PER_ACRE = 43560;
  const SQM_PER_SQFT = 0.09290304;

  function calculate() {
    const std = U.num(document.getElementById('marlaStandard').value, 272.25);
    const unit = document.getElementById('inputUnit').value;
    const v = U.validateFields({
      val: ['areaValue', { label: 'the area value', min: 0 }]
    });
    if (!v.ok) {
      return C.showError(v.error, [
        'resSqFt', 'resMarla', 'resKanal', 'resSqYd', 'resSqM', 'resAcre'
      ]);
    }
    C.clearError();
    const val = v.values.val;

    const suffixEl = document.getElementById('unitSuffix');
    if (suffixEl) {
      suffixEl.textContent = {
        marla: 'Marla', kanal: 'Kanal', sqft: 'Sq Ft',
        sqyd: 'Sq Yd', sqm: 'Sq M', acre: 'Acre'
      }[unit] || unit;
    }

    let sqFt = 0;
    switch (unit) {
      case 'marla':
        sqFt = val * std;
        break;
      case 'kanal':
        sqFt = val * 20 * std;
        break;
      case 'sqft':
        sqFt = val;
        break;
      case 'sqyd':
        sqFt = val * SQFT_PER_GAJ;
        break;
      case 'acre':
        sqFt = val * SQFT_PER_ACRE;
        break;
      case 'sqm':
        sqFt = val / SQM_PER_SQFT;
        break;
    }

    const marla = sqFt / std;
    const kanal = marla / 20;
    const gaj = sqFt / SQFT_PER_GAJ;
    const sqM = sqFt * SQM_PER_SQFT;
    const acre = sqFt / SQFT_PER_ACRE;

    document.getElementById('resSqFt').textContent = `${U.formatNumber(sqFt, 2)} sq ft`;
    document.getElementById('resMarla').textContent = U.formatNumber(marla, 4);
    document.getElementById('resKanal').textContent = U.formatNumber(kanal, 4);
    document.getElementById('resSqYd').textContent = U.formatNumber(gaj, 2);
    document.getElementById('resSqM').textContent = U.formatNumber(sqM, 2);
    document.getElementById('resAcre').textContent = U.formatNumber(acre, 4);
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyMarlaResult', () => {
    const std = document.getElementById('marlaStandard').value;
    const sqFt = document.getElementById('resSqFt').textContent;
    const marla = document.getElementById('resMarla').textContent;
    const kanal = document.getElementById('resKanal').textContent;
    const gaj = document.getElementById('resSqYd').textContent;
    return `SitPanda Land Conversion (${std} sq ft/Marla)\nArea: ${sqFt}\nMarla: ${marla} | Kanal: ${kanal} | Gaj: ${gaj}\nhttps://sitpanda.com/everyday/marla-kanal-converter/`;
  });

  C.bindReset(
    'resetMarlaForm',
    { marlaStandard: '272.25', inputUnit: 'marla', areaValue: 5 },
    calculate
  );

  calculate();
})();
