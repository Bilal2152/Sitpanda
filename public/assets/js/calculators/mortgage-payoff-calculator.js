(function initMortgagePayoff() {
  const U = window.SitPandaUtils, C = window.SitPandaCalc;
  const IDS = ['resMpSaved','resMpPayment','resMpTime','resMpSavedTime','resMpInterest','resMpDate'];
  const pmt = (P, annual, n) => { const r = annual / 1200; return r === 0 ? P / n : P * r / (1 - Math.pow(1 + r, -n)); };
  function sim(P, annual, pay, extra) {
    const r = annual / 1200; let bal = P, months = 0, interest = 0;
    while (bal > 0.005 && months < 1200) { const i = bal * r; interest += i; bal -= Math.min(bal, pay + extra - i); months++; }
    return { months, interest };
  }
  const fmtTime = (m) => `${Math.floor(m / 12)} years ${m % 12} months (${m} months)`;
  function calculate() {
    const cur = document.getElementById('mpCurrency').value || 'USD';
    ['pfxMpBalance','pfxMpExtra','pfxMpLump'].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = cur; });
    const v = U.validateFields({
      balance: ['mpBalance', { label: 'the remaining balance', min: 0, minExclusive: true }],
      rate: ['mpRate', { label: 'the interest rate (0% is allowed)', min: 0, max: 50 }],
      years: ['mpYears', { label: 'the remaining term in years', min: 0, minExclusive: true, max: 50 }],
      extra: ['mpExtra', { label: 'the extra monthly payment (0 is allowed)', min: 0 }],
      lump: ['mpLump', { label: 'the lump sum (0 is allowed)', min: 0 }]
    });
    if (!v.ok) return C.showError(v.error, IDS);
    const { balance, rate, years, extra, lump } = v.values;
    if (lump >= balance) return C.showError('The lump sum covers the whole balance — you would be mortgage-free immediately.', IDS);
    const term = U.termMonths(years, 'the remaining term');
    if (term.error) return C.showError(term.error, IDS);
    const n = term.months;
    const pay = pmt(balance, rate, n);
    const base = sim(balance, rate, pay, 0);
    const fast = sim(balance - lump, rate, pay, extra);
    const savedMonths = base.months - fast.months;
    if (!U.isFiniteResult(pay, base.interest, fast.interest, base.interest - fast.interest)) {
      return C.showError(U.OVERFLOW_ERROR, IDS);
    }
    C.clearError();
    const d = new Date(); d.setMonth(d.getMonth() + fast.months);
    document.getElementById('resMpSaved').textContent = U.formatCurrency(base.interest - fast.interest, cur, 0);
    document.getElementById('resMpPayment').textContent = U.formatCurrency(pay, cur, 0);
    document.getElementById('resMpTime').textContent = fmtTime(fast.months);
    document.getElementById('resMpSavedTime').textContent = savedMonths > 0 ? `${Math.floor(savedMonths / 12)} years ${savedMonths % 12} months earlier` : 'No time saved';
    document.getElementById('resMpInterest').textContent = U.formatCurrency(fast.interest, cur, 0);
    document.getElementById('resMpDate').textContent = d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  }
  C.onAnyChange(calculate);
  C.bindCopy('copyMpResult', () => `SitPanda Mortgage Payoff\nInterest saved: ${document.getElementById('resMpSaved').textContent}\nPayoff: ${document.getElementById('resMpTime').textContent}\nhttps://sitpanda.com/finance/mortgage-payoff-calculator/`);
  C.bindReset('resetMpForm', { mpCurrency: 'USD', mpBalance: 300000, mpRate: 6, mpYears: 25, mpExtra: 200, mpLump: 0 }, calculate);
  calculate();
})();
