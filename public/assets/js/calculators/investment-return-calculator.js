(function initInvestmentReturnCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const IDS = ['resRoiPercent', 'resRoiCagr', 'resRoiProfit', 'resRoiInvested'];
  const money = (n) => U.formatCurrency(n, document.getElementById('roiCurrency').value || 'USD', 2);

  function calculate() {
    const v = U.validateFields({
      initial: ['roiInitial', { label: 'the initial investment', min: 0, minExclusive: true }],
      final: ['roiFinal', { label: 'the final value', min: 0 }],
      years: ['roiYears', { label: 'the number of years', min: 0, minExclusive: true }],
      contrib: ['roiContrib', { label: 'the additional contributions', min: 0 }]
    });
    if (!v.ok) return C.showError(v.error, IDS);
    const { initial, final, years, contrib } = v.values;
    ['roiCurr1', 'roiCurr2', 'roiCurr3'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = document.getElementById('roiCurrency').value || 'USD';
    });
    const invested = initial + contrib;
    const profit = final - invested;
    const roi = (profit / invested) * 100;
    const cagr = (Math.pow(final / invested, 1 / years) - 1) * 100;
    if (!U.isFiniteResult(invested, profit, roi, cagr)) {
      return C.showError(U.OVERFLOW_ERROR, IDS);
    }
    C.clearError();
    document.getElementById('resRoiPercent').textContent = `${U.formatNumber(roi, 2)}%`;
    document.getElementById('resRoiCagr').textContent = `${U.formatNumber(cagr, 2)}%`;
    document.getElementById('resRoiProfit').textContent = money(profit);
    document.getElementById('resRoiInvested').textContent = money(invested);
  }

  C.onAnyChange(calculate);
  C.bindCopy('copyRoiResult', () => {
    const t = (id) => document.getElementById(id).textContent;
    return `SitPanda Investment Return\nROI: ${t('resRoiPercent')}\nCAGR: ${t('resRoiCagr')} per year\nProfit: ${t('resRoiProfit')}\nhttps://sitpanda.com/finance/investment-return-calculator/`;
  });
  C.bindReset('resetRoiForm', { roiInitial: 10000, roiFinal: 15000, roiYears: 5, roiContrib: 0 }, calculate);
  calculate();
})();
