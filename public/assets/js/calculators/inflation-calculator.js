(function initInflationCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  function calculate() {
    const currency = document.getElementById('infCurrency').value;
    const pfxEl = document.getElementById('pfxInfAmount');
    if (pfxEl) pfxEl.textContent = currency;

    const v = U.validateFields({
      amount: ['infAmount', { label: "today's amount", min: 0 }],
      ratePct: ['infRate', { label: 'the annual inflation rate', min: 0, max: 50 }],
      years: ['infYears', { label: 'the time period in years', min: 0, minExclusive: true, max: 50 }]
    });
    if (!v.ok) {
      return C.showError(v.error, [
        'resInfFutureCost', 'resInfToday', 'resInfPurchasingPower',
        'resInfCumulativePct', 'resInfValueLost'
      ]);
    }
    const { amount, ratePct, years } = v.values;

    const amtLabel = document.getElementById('infAmountLabel');
    if (amtLabel) amtLabel.textContent = U.formatCurrency(amount, currency, 0);

    const rateLabel = document.getElementById('infRateLabel');
    if (rateLabel) rateLabel.textContent = `${U.formatNumber(ratePct, 1)}%`;

    const yearsLabel = document.getElementById('infYearsLabel');
    if (yearsLabel) yearsLabel.textContent = `${U.formatNumber(years, 0)} ${years === 1 ? 'Year' : 'Years'}`;

    const factor = Math.pow(1 + ratePct / 100, years);
    const futureCost = amount * factor;
    const purchasingPower = factor > 0 ? amount / factor : amount;
    const cumulativeIncreasePct = (factor - 1) * 100;
    const valueLostPct = amount > 0 ? ((amount - purchasingPower) / amount) * 100 : 0;
    if (!U.isFiniteResult(factor, futureCost, purchasingPower, cumulativeIncreasePct, valueLostPct)) {
      return C.showError(U.OVERFLOW_ERROR, [
        'resInfFutureCost', 'resInfToday', 'resInfPurchasingPower',
        'resInfCumulativePct', 'resInfValueLost'
      ]);
    }
    C.clearError();

    document.getElementById('resInfFutureCost').textContent = U.formatCurrency(futureCost, currency, 0);
    document.getElementById('resInfToday').textContent = U.formatCurrency(amount, currency, 0);
    document.getElementById('resInfPurchasingPower').textContent = U.formatCurrency(purchasingPower, currency, 0);
    const cumTxt = U.formatNumber(cumulativeIncreasePct, 1);
    const lostTxt = U.formatNumber(valueLostPct, 1);
    document.getElementById('resInfCumulativePct').textContent =
      cumTxt === '0.0' ? '0.0%' : `+${cumTxt}%`;
    document.getElementById('resInfValueLost').textContent =
      lostTxt === '0.0' ? '0.0%' : `-${lostTxt}%`;
  }

  C.bindSlider('infAmount', 'infAmountSlider', calculate);
  C.bindSlider('infRate', 'infRateSlider', calculate);
  C.bindSlider('infYears', 'infYearsSlider', calculate);
  C.onAnyChange(calculate);

  C.bindCopy('copyInfResult', () => {
    const today = document.getElementById('resInfToday').textContent;
    const future = document.getElementById('resInfFutureCost').textContent;
    const power = document.getElementById('resInfPurchasingPower').textContent;
    return `SitPanda Inflation Projection\nToday's Amount: ${today}\nFuture Equivalent Cost: ${future}\nFuture Purchasing Power: ${power}\nhttps://sitpanda.com/finance/inflation-calculator/`;
  });

  C.bindReset(
    'resetInfForm',
    {
      infCurrency: 'USD',
      infAmount: 100000,
      infAmountSlider: 100000,
      infRate: 9.5,
      infRateSlider: 9.5,
      infYears: 10,
      infYearsSlider: 10
    },
    calculate
  );

  calculate();
})();
