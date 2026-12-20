(function initSolarCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const CURR_PRESETS = {
    USD: { tariff: 0.16, costPerKw: 1800 },
    EUR: { tariff: 0.28, costPerKw: 1500 },
    GBP: { tariff: 0.24, costPerKw: 1400 },
    AED: { tariff: 0.30, costPerKw: 3500 },
    SAR: { tariff: 0.18, costPerKw: 3200 },
    PKR: { tariff: 55, costPerKw: 135000 },
    INR: { tariff: 8, costPerKw: 55000 }
  };

  function applyCurrencyDefaults(curr) {
    const p = CURR_PRESETS[curr] || CURR_PRESETS.USD;
    document.getElementById('solTariff').value = p.tariff;
    document.getElementById('solCostPerKw').value = p.costPerKw;
  }

  function calculate() {
    const curr = document.getElementById('solCurrency').value || 'USD';
    const c1 = document.getElementById('solCurr1');
    const c2 = document.getElementById('solCurr2');
    if (c1) c1.textContent = `${curr} / kWh`;
    if (c2) c2.textContent = `${curr} / kW`;

    const v = U.validateFields({
      monthlyUnits: ['solMonthlyUnits', { label: 'your monthly units (kWh)', min: 0, minExclusive: true }],
      tariff: ['solTariff', { label: 'the tariff per kWh', min: 0, minExclusive: true }],
      sunHours: ['solSunHours', { label: 'peak sun hours per day', min: 0, minExclusive: true, max: 24 }],
      offsetPct: ['solOffset', { label: 'the bill offset percentage (at most 100% of your bill)', min: 0, minExclusive: true, max: 100 }],
      costPerKw: ['solCostPerKw', { label: 'the cost per kW', min: 0, minExclusive: true }]
    });
    if (!v.ok) {
      return C.showError(v.error, [
        'resSolSize', 'resSolDailyKwh', 'resSolMonthlySave',
        'resSolYearlySave', 'resSolTotalCost', 'resSolPayback'
      ]);
    }
    const { monthlyUnits, tariff, sunHours, offsetPct, costPerKw } = v.values;

    const dailyTargetKwh = (monthlyUnits / 30) * (offsetPct / 100);
    const effectiveSun = sunHours * 0.8;
    const systemKw = effectiveSun > 0 ? dailyTargetKwh / effectiveSun : 0;

    const monthlyKwhGenerated = dailyTargetKwh * 30;
    const monthlySavings = monthlyKwhGenerated * tariff;
    const yearlySavings = monthlySavings * 12;
    const totalCost = systemKw * costPerKw;
    const paybackYears = yearlySavings > 0 ? totalCost / yearlySavings : 0;
    if (!U.isFiniteResult(dailyTargetKwh, systemKw, monthlySavings, yearlySavings, totalCost, paybackYears) ||
        yearlySavings <= 0 || paybackYears <= 0) {
      return C.showError(U.OVERFLOW_ERROR, [
        'resSolSize', 'resSolDailyKwh', 'resSolMonthlySave',
        'resSolYearlySave', 'resSolTotalCost', 'resSolPayback'
      ]);
    }
    C.clearError();

    document.getElementById('resSolSize').textContent = `${U.formatNumber(systemKw, 2)} kW`;
    document.getElementById('resSolDailyKwh').textContent = `${U.formatNumber(dailyTargetKwh, 1)} kWh / day`;
    document.getElementById('resSolMonthlySave').textContent = U.formatCurrency(monthlySavings, curr, 0);
    document.getElementById('resSolYearlySave').textContent = U.formatCurrency(yearlySavings, curr, 0);
    document.getElementById('resSolTotalCost').textContent = U.formatCurrency(totalCost, curr, 0);
    document.getElementById('resSolPayback').textContent =
      paybackYears > 0 ? `${U.formatNumber(paybackYears, 1)} Years` : '—';
  }

  const currSelect = document.getElementById('solCurrency');
  if (currSelect) {
    currSelect.addEventListener('change', (e) => {
      applyCurrencyDefaults(e.target.value);
      calculate();
    });
  }

  C.onAnyChange(calculate);

  C.bindCopy('copySolResult', () => {
    const size = document.getElementById('resSolSize').textContent;
    const annual = document.getElementById('resSolYearlySave').textContent;
    const payback = document.getElementById('resSolPayback').textContent;
    return `SitPanda Solar Estimate\nRecommended Size: ${size}\nAnnual Savings: ${annual}\nPayback Period: ${payback}\nhttps://sitpanda.com/everyday/solar-savings-calculator/`;
  });

  const resetBtn = document.getElementById('resetSolForm');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      document.getElementById('solCurrency').value = 'USD';
      document.getElementById('solMonthlyUnits').value = 900;
      applyCurrencyDefaults('USD');
      document.getElementById('solSunHours').value = 4.5;
      document.getElementById('solOffset').value = 100;
      calculate();
    });
  }

  calculate();
})();
