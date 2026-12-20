(function initProfitMarginCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  function calculate() {
    const currency = document.getElementById('pmCurrency').value || 'USD';
    ['pfxPmCost', 'pfxPmSelling'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = currency;
    });
    const v = U.validateFields({
      cost: ['pmCost', { label: 'the cost price', min: 0, minExclusive: true }],
      selling: ['pmSelling', { label: 'the selling price', min: 0, minExclusive: true }]
    });
    if (!v.ok) {
      return C.showError(v.error, [
        'resPmProfit', 'resPmMargin', 'resPmMarkup', 'resPmStatus'
      ]);
    }
    const { cost, selling } = v.values;

    const profit = selling - cost;
    const margin = (profit / selling) * 100;
    const markup = (profit / cost) * 100;
    const status = profit > 0 ? 'Profit' : profit < 0 ? 'Loss' : 'Break-even';
    if (!U.isFiniteResult(profit, margin, markup)) {
      return C.showError(U.OVERFLOW_ERROR, [
        'resPmProfit', 'resPmMargin', 'resPmMarkup', 'resPmStatus'
      ]);
    }
    C.clearError();

    document.getElementById('resPmProfit').textContent = U.formatCurrency(profit, currency, 0);
    document.getElementById('resPmMargin').textContent = `${U.formatNumber(margin, 2)}%`;
    document.getElementById('resPmMarkup').textContent = `${U.formatNumber(markup, 2)}%`;
    document.getElementById('resPmStatus').textContent = status;
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyPmResult', () => {
    const profit = document.getElementById('resPmProfit').textContent;
    const margin = document.getElementById('resPmMargin').textContent;
    const markup = document.getElementById('resPmMarkup').textContent;
    const status = document.getElementById('resPmStatus').textContent;
    return `SitPanda Profit Margin Calculation\nGross Profit: ${profit}\nGross Margin: ${margin}\nMarkup: ${markup}\nStatus: ${status}\nhttps://sitpanda.com/finance/profit-margin-calculator/`;
  });

  C.bindReset(
    'resetPmForm',
    { pmCurrency: 'USD', pmCost: 800, pmSelling: 1000 },
    calculate
  );

  calculate();
})();
