(function initPakistanSolarSavings() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const PERFORMANCE_RATIO = 0.80; // Accounts for heat, dust & inverter losses

  function calculate() {
    const peakSunHours = U.num(document.getElementById('solarCity').value, 5.2);
    const monthlyUnits = Math.max(0, U.num(document.getElementById('solarMonthlyUnits').value, 0));
    const avgTariff = Math.max(0, U.num(document.getElementById('solarAvgTariff').value, 0));
    const costPerKw = Math.max(0, U.num(document.getElementById('solarCostPerKw').value, 0));

    const rangeLabel = document.getElementById('solarUnitsLabel');
    if (rangeLabel) rangeLabel.textContent = `${U.formatNumber(monthlyUnits, 0)} kWh`;

    const monthlyKwhPerKw = peakSunHours * PERFORMANCE_RATIO * 30;
    const rawKw = monthlyKwhPerKw > 0 ? monthlyUnits / monthlyKwhPerKw : 0;
    // Round up to nearest 0.5 kW standard installation size
    const recommendedKw = rawKw > 0 ? Math.max(1, Math.ceil(rawKw * 2) / 2) : 0;

    const estMonthlyGen = recommendedKw * monthlyKwhPerKw;
    const offsetUnits = Math.min(monthlyUnits, estMonthlyGen);
    const monthlySavings = offsetUnits * avgTariff;
    const annualSavings = monthlySavings * 12;
    const totalSystemCost = recommendedKw * costPerKw;
    const paybackYears = annualSavings > 0 ? totalSystemCost / annualSavings : 0;

    document.getElementById('resSolarKw').textContent = `${U.formatNumber(recommendedKw, 1)} kW`;
    document.getElementById('resSolarGen').textContent = `${U.formatNumber(estMonthlyGen, 0)} kWh`;
    document.getElementById('resSolarMonthlySave').textContent = U.formatCurrency(monthlySavings, 'PKR', 0);
    document.getElementById('resSolarAnnualSave').textContent = U.formatCurrency(annualSavings, 'PKR', 0);
    document.getElementById('resSolarTotalCost').textContent = U.formatCurrency(totalSystemCost, 'PKR', 0);
    document.getElementById('resSolarPayback').textContent =
      paybackYears > 0 ? `${U.formatNumber(paybackYears, 1)} Years` : '—';
  }

  C.bindSlider('solarMonthlyUnits', 'solarUnitsSlider', calculate);
  C.onAnyChange(calculate);

  C.bindCopy('copySolarResult', () => {
    const kw = document.getElementById('resSolarKw').textContent;
    const save = document.getElementById('resSolarMonthlySave').textContent;
    const cost = document.getElementById('resSolarTotalCost').textContent;
    const payback = document.getElementById('resSolarPayback').textContent;
    return `SitPanda Solar Estimate\nRecommended Size: ${kw}\nEst. Monthly Savings: ${save}\nEst. Cost: ${cost} | Payback: ${payback}\nhttps://sitpanda.com/pakistan/solar-savings-pakistan/`;
  });

  C.bindReset(
    'resetSolarForm',
    {
      solarCity: '5.2',
      solarMonthlyUnits: 700,
      solarUnitsSlider: 700,
      solarAvgTariff: 55,
      solarCostPerKw: 135000
    },
    calculate
  );

  calculate();
})();
