(function initBreakEven() {
  const U = window.SitPandaUtils, C = window.SitPandaCalc;
  const IDS = ['resBeUnits','resBeRevenue','resBeMargin','resBeRatio'];
  function calculate() {
    const cur = document.getElementById('beCurrency').value || 'USD';
    ['pfxBeFixed','pfxBePrice','pfxBeVar'].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = cur; });
    const v = U.validateFields({
      fixed: ['beFixed', { label: 'the fixed costs (0 is allowed)', min: 0 }],
      price: ['bePrice', { label: 'the selling price per unit', min: 0, minExclusive: true }],
      varCost: ['beVar', { label: 'the variable cost per unit (0 is allowed)', min: 0 }]
    });
    if (!v.ok) return C.showError(v.error, IDS);
    const { fixed, price, varCost } = v.values;
    if (price <= varCost) return C.showError('Price must be greater than variable cost per unit — otherwise every sale loses money and break-even is impossible.', IDS);
    const margin = price - varCost, units = fixed / margin;
    if (!U.isFiniteResult(margin, units, Math.ceil(units) * price, margin / price * 100)) {
      return C.showError(U.OVERFLOW_ERROR, IDS);
    }
    C.clearError();
    document.getElementById('resBeUnits').textContent = `${U.formatNumber(Math.ceil(units), 0)} units`;
    document.getElementById('resBeRevenue').textContent = U.formatCurrency(Math.ceil(units) * price, cur, 0);
    document.getElementById('resBeMargin').textContent = U.formatCurrency(margin, cur, 0);
    document.getElementById('resBeRatio').textContent = `${U.formatNumber(margin / price * 100, 2)}%`;
  }
  C.onAnyChange(calculate);
  C.bindCopy('copyBeResult', () => `SitPanda Break-Even\nBreak-even: ${document.getElementById('resBeUnits').textContent}\nRevenue: ${document.getElementById('resBeRevenue').textContent}\nhttps://sitpanda.com/finance/break-even-calculator/`);
  C.bindReset('resetBeForm', { beCurrency: 'USD', beFixed: 50000, bePrice: 50, beVar: 30 }, calculate);
  calculate();
})();
