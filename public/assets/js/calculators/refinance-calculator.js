(function initRefinance() {
  const U = window.SitPandaUtils, C = window.SitPandaCalc;
  const IDS = ['resRfSaving','resRfCurPay','resRfNewPay','resRfBreakEven','resRfInterestSaved','resRfNet'];
  const pmt = (P, annual, n) => { const r = annual / 1200; return r === 0 ? P / n : P * r / (1 - Math.pow(1 + r, -n)); };
  function calculate() {
    const cur = document.getElementById('rfCurrency').value || 'USD';
    ['pfxRfBalance','pfxRfClosing'].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = cur; });
    const v = U.validateFields({
      balance: ['rfBalance', { label: 'the current balance', min: 0, minExclusive: true }],
      curRate: ['rfCurRate', { label: 'the current rate', min: 0, max: 50 }],
      curYears: ['rfCurYears', { label: 'the years remaining', min: 0, minExclusive: true, max: 50 }],
      newRate: ['rfNewRate', { label: 'the new rate', min: 0, max: 50 }],
      newYears: ['rfNewYears', { label: 'the new term in years', min: 0, minExclusive: true, max: 50 }],
      closing: ['rfClosing', { label: 'the closing costs (0 is allowed)', min: 0 }]
    });
    if (!v.ok) return C.showError(v.error, IDS);
    const { balance, curRate, curYears, newRate, newYears, closing } = v.values;
    const curTerm = U.termMonths(curYears, 'the years remaining on the current loan');
    if (curTerm.error) return C.showError(curTerm.error, IDS);
    const newTerm = U.termMonths(newYears, 'the new loan term');
    if (newTerm.error) return C.showError(newTerm.error, IDS);
    const curN = curTerm.months, newN = newTerm.months;
    const curPay = pmt(balance, curRate, curN), newPay = pmt(balance, newRate, newN);
    const saving = curPay - newPay;
    const interestSaved = (curPay * curN - balance) - (newPay * newN - balance);
    if (!U.isFiniteResult(curPay, newPay, saving, interestSaved, interestSaved - closing,
        saving > 0 ? closing / saving : 0)) {
      return C.showError(U.OVERFLOW_ERROR, IDS);
    }
    C.clearError();
    document.getElementById('resRfSaving').textContent = U.formatCurrency(saving, cur, 0);
    document.getElementById('resRfCurPay').textContent = U.formatCurrency(curPay, cur, 0);
    document.getElementById('resRfNewPay').textContent = U.formatCurrency(newPay, cur, 0);
    document.getElementById('resRfBreakEven').textContent = saving > 0 ? `${Math.ceil(closing / saving)} months` : 'Never — no monthly saving';
    document.getElementById('resRfInterestSaved').textContent = U.formatCurrency(interestSaved, cur, 0);
    document.getElementById('resRfNet').textContent = U.formatCurrency(interestSaved - closing, cur, 0);
  }
  C.onAnyChange(calculate);
  C.bindCopy('copyRfResult', () => `SitPanda Refinance\nMonthly saving: ${document.getElementById('resRfSaving').textContent}\nBreak-even: ${document.getElementById('resRfBreakEven').textContent}\nhttps://sitpanda.com/finance/refinance-calculator/`);
  C.bindReset('resetRfForm', { rfCurrency: 'USD', rfBalance: 300000, rfCurRate: 6.5, rfCurYears: 25, rfNewRate: 5.5, rfNewYears: 25, rfClosing: 6000 }, calculate);
  calculate();
})();
