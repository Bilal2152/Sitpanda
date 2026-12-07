(function initMarlaKanalConverter() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const SQFT_PER_GAJ = 9;
  const SQFT_PER_ACRE = 43560;
  const SQM_PER_SQFT = 0.09290304;

  function calculate() {
    const std = U.num(document.getElementById('marlaStandard').value, 272.25);
    const unit = document.getElementById('marlaUnit').value;
    const val = Math.max(0, U.num(document.getElementById('marlaInput').value, 0));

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

    document.getElementById('resAreaSqFt').textContent = `${U.formatNumber(sqFt, 2)} sq ft`;
    document.getElementById('resAreaMarla').textContent = `${U.formatNumber(marla, 4)} Marla`;
    document.getElementById('resAreaKanal').textContent = `${U.formatNumber(kanal, 4)} Kanal`;
    document.getElementById('resAreaGaj').textContent = `${U.formatNumber(gaj, 2)} sq yd`;
    document.getElementById('resAreaSqM').textContent = `${U.formatNumber(sqM, 2)} sq m`;
    document.getElementById('resAreaAcre').textContent = `${U.formatNumber(acre, 4)} Acres`;
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyMarlaResult', () => {
    const std = document.getElementById('marlaStandard').value;
    const sqFt = document.getElementById('resAreaSqFt').textContent;
    const marla = document.getElementById('resAreaMarla').textContent;
    const kanal = document.getElementById('resAreaKanal').textContent;
    const gaj = document.getElementById('resAreaGaj').textContent;
    return `SitPanda Land Conversion (${std} sq ft/Marla)\nArea: ${sqFt}\nMarla: ${marla} | Kanal: ${kanal} | Gaj: ${gaj}\nhttps://sitpanda.com/everyday/marla-kanal-converter/`;
  });

  C.bindReset(
    'resetMarlaForm',
    { marlaStandard: '272.25', marlaUnit: 'marla', marlaInput: 5 },
    calculate
  );

  calculate();
})();
