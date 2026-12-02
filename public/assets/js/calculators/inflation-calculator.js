(function initInflationCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  function calculate() {
    const currency = document.getElementById('infCurrency').value;
    const pfxEl = document.getElementById('pfxInfAmount');
    if (pfxEl) pfxEl.textContent = currency;

    const amount = Math.max(0, U.num(document.getElementById('infAmount').value, 0));
    const ratePct = Math.max(0, U.num(document.getElementById('infRate').value, 0));
    const years = Math.max(1, U.num(document.getElementById('infYears').value, 10));

    const amtLabel = document.getElementById('infAmountLabel');
    if (amtLabel) amtLabel.textContent = U.formatCurrency(amount, currency, 0);

    const rateLabel = document.getElementById('infRateLabel');
    if (rateLabel) rateLabel.textContent = `${U.formatNumber(ratePct, 1)}%`;

    const yearsLabel = document.getElementById('infYearsLabel');
    if (yearsLabel) yearsLabel.textContent = `${U.formatNumber(years, 0)} Years`;

    const factor = Math.pow(1 + ratePct / 100, years);
    const futureCost = amount * factor;
    const purchasingPower = factor > 0 ? amount / factor : amount;
    const cumulativeIncreasePct = (factor - 1) * 100;
    const valueLostPct = amount > 0 ? ((amount - purchasingPower) / amount) * 100 : 0;

    document.getElementById('resInfFutureCost').textContent = U.formatCurrency(futureCost, currency, 0);
    document.getElementById('resInfToday').textContent = U.formatCurrency(amount, currency, 0);
    document.getElementById('resInfPurchasingPower').textContent = U.formatCurrency(purchasingPower, currency, 0);
    document.getElementById('resInfCumulativePct').textContent = `+${U.formatNumber(cumulativeIncreasePct, 1)}%`;
    document.getElementById('resInfValueLost').textContent = `-${U.formatNumber(valueLostPct, 1)}%`;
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
      infCurrency: 'PKR',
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
