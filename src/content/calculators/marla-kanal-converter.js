(function initMarlaKanalConverter() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const SQFT_PER_SQYD = 9;
  const SQFT_PER_SQM = 10.7639104167;
  const UNIT_LABELS = {
    marla: 'Marla',
    kanal: 'Kanal',
    sqft: 'Sq Ft',
    sqyd: 'Gaj',
    sqm: 'Sq M',
    acre: 'Acre'
  };

  function calculate() {
    const marlaSqFt = U.num(document.getElementById('marlaStandard').value, 272.25);
    const unit = document.getElementById('inputUnit').value;
    const val = Math.max(0, U.num(document.getElementById('areaValue').value, 0));

    const suffixEl = document.getElementById('unitSuffix');
    if (suffixEl) suffixEl.textContent = UNIT_LABELS[unit] || unit;

    const kanalSqFt = marlaSqFt * 20;
    const acreSqFt = kanalSqFt * 8; // 160 Marlas

    let totalSqFt = 0;
    switch (unit) {
      case 'marla':
        totalSqFt = val * marlaSqFt;
        break;
      case 'kanal':
        totalSqFt = val * kanalSqFt;
        break;
      case 'sqft':
        totalSqFt = val;
        break;
      case 'sqyd':
        totalSqFt = val * SQFT_PER_SQYD;
        break;
      case 'sqm':
        totalSqFt = val * SQFT_PER_SQM;
        break;
      case 'acre':
        totalSqFt = val * acreSqFt;
        break;
    }

    const marlas = totalSqFt / marlaSqFt;
    const kanals = totalSqFt / kanalSqFt;
    const sqYds = totalSqFt / SQFT_PER_SQYD;
    const sqMs = totalSqFt / SQFT_PER_SQM;
    const acres = totalSqFt / acreSqFt;

    document.getElementById('resSqFt').textContent = `${U.formatNumber(totalSqFt, 2)} sq ft`;
    document.getElementById('resMarla').textContent = U.formatNumber(marlas, 2);
    document.getElementById('resKanal').textContent = U.formatNumber(kanals, 3);
    document.getElementById('resSqYd').textContent = U.formatNumber(sqYds, 2);
    document.getElementById('resSqM').textContent = U.formatNumber(sqMs, 2);
    document.getElementById('resAcre').textContent = U.formatNumber(acres, 4);
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyMarlaResult', () => {
    const std = document.getElementById('marlaStandard').value;
    const sqFt = document.getElementById('resSqFt').textContent;
    const marla = document.getElementById('resMarla').textContent;
    const kanal = document.getElementById('resKanal').textContent;
    const gaj = document.getElementById('resSqYd').textContent;
    return `SitPanda Land Conversion (${std} sq ft/Marla)\nArea: ${sqFt}\nMarla: ${marla} | Kanal: ${kanal} | Gaj: ${gaj}\nhttps://sitpanda.com/pakistan/marla-kanal-converter/`;
  });

  C.bindReset(
    'resetMarlaForm',
    { marlaStandard: '272.25', inputUnit: 'marla', areaValue: 5 },
    calculate
  );

  calculate();
})();
