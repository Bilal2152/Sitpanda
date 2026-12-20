(function initRetirement() {
  const U = window.SitPandaUtils, C = window.SitPandaCalc;
  const IDS = ['resRetCorpus','resRetToday','resRetContrib','resRetGrowth','resRetYears'];
  function calculate() {
    const cur = document.getElementById('retCurrency').value || 'USD';
    ['pfxRetSavings','pfxRetMonthly'].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = cur; });
    const v = U.validateFields({
      age: ['retAge', { label: 'your current age', min: 0, max: 100 }],
      retireAge: ['retRetireAge', { label: 'the retirement age', min: 0, max: 110 }],
      savings: ['retSavings', { label: 'current savings (0 is allowed)', min: 0 }],
      monthly: ['retMonthly', { label: 'the monthly contribution (0 is allowed)', min: 0 }],
      ret: ['retReturn', { label: 'the expected annual return', min: 0, max: 50 }],
      inflation: ['retInflation', { label: 'inflation (0% is allowed)', min: 0, max: 20 }]
    });
    if (!v.ok) return C.showError(v.error, IDS);
    const { age, retireAge, savings, monthly, ret, inflation } = v.values;
    if (retireAge <= age) return C.showError('Retirement age must be greater than your current age.', IDS);
    const years = retireAge - age;
    const term = U.termMonths(years, 'the time until retirement');
    if (term.error) return C.showError(term.error, IDS);
    const n = term.months, r = ret / 1200;
    const corpus = savings * Math.pow(1 + r, n) + (r === 0 ? monthly * n : monthly * ((Math.pow(1 + r, n) - 1) / r));
    const contrib = savings + monthly * n;
    const todayMoney = corpus / Math.pow(1 + inflation / 100, years);
    if (!U.isFiniteResult(corpus, todayMoney, contrib, corpus - contrib)) {
      return C.showError(U.OVERFLOW_ERROR, IDS);
    }
    C.clearError();
    document.getElementById('resRetCorpus').textContent = U.formatCurrency(corpus, cur, 0);
    document.getElementById('resRetToday').textContent = U.formatCurrency(todayMoney, cur, 0);
    document.getElementById('resRetContrib').textContent = U.formatCurrency(contrib, cur, 0);
    document.getElementById('resRetGrowth').textContent = U.formatCurrency(corpus - contrib, cur, 0);
    document.getElementById('resRetYears').textContent = `${Number(years.toFixed(2))} years`;
  }
  C.onAnyChange(calculate);
  C.bindCopy('copyRetResult', () => `SitPanda Retirement Projection\nCorpus: ${document.getElementById('resRetCorpus').textContent}\nIn today's money: ${document.getElementById('resRetToday').textContent}\nhttps://sitpanda.com/finance/retirement-calculator/`);
  C.bindReset('resetRetForm', { retCurrency: 'USD', retAge: 30, retRetireAge: 65, retSavings: 20000, retMonthly: 500, retReturn: 7, retInflation: 3 }, calculate);
  calculate();
})();
