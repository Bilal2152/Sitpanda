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
    // True net position after m months, versus keeping the old loan:
    // cumulative interest saved minus closing costs. This is identical
    // to cumulative payment savings minus closing costs minus the extra
    // balance still owed on the new loan, so a term restart (lower
    // payment, slower balance fall) cannot fake an early break-even.
    // Search only within the loans' lives: a break-even beyond the
    // longer term is reported as never, not as a month count.
    let curBal = balance, newBal = balance, net = -closing, breakEven = null;
    const horizon = Math.max(curN, newN);
    for (let m = 1; m <= horizon; m++) {
      const curInt = m <= curN ? curBal * curRate / 1200 : 0;
      const newInt = m <= newN ? newBal * newRate / 1200 : 0;
      if (m <= curN) curBal -= Math.min(curBal, curPay - curInt);
      if (m <= newN) newBal -= Math.min(newBal, newPay - newInt);
      net += curInt - newInt;
      if (breakEven === null && net >= 0) breakEven = m;
    }
    if (!U.isFiniteResult(curPay, newPay, saving, interestSaved, interestSaved - closing, net)) {
      return C.showError(U.OVERFLOW_ERROR, IDS);
    }
    C.clearError();
    document.getElementById('resRfSaving').textContent = U.formatCurrency(saving, cur, 0);
    document.getElementById('resRfCurPay').textContent = U.formatCurrency(curPay, cur, 0);
    document.getElementById('resRfNewPay').textContent = U.formatCurrency(newPay, cur, 0);
    // Net can cross zero then fall back below it (term restart): say so
    // instead of implying the refinance stays ahead after break-even.
    document.getElementById('resRfBreakEven').textContent =
      breakEven === null ? 'Never within loan term'
        : net < 0 ? `${breakEven} months (temporary only — net loss by term end)`
        : closing === 0 && breakEven === 1 ? '0 months'
        : `${breakEven} months`;
    document.getElementById('resRfInterestSaved').textContent = U.formatCurrency(interestSaved, cur, 0);
    document.getElementById('resRfNet').textContent = U.formatCurrency(interestSaved - closing, cur, 0);
  }
  C.onAnyChange(calculate);
  C.bindCopy('copyRfResult', () => `SitPanda Refinance\nMonthly saving: ${document.getElementById('resRfSaving').textContent}\nBreak-even: ${document.getElementById('resRfBreakEven').textContent}\nhttps://sitpanda.com/finance/refinance-calculator/`);
  C.bindReset('resetRfForm', { rfCurrency: 'USD', rfBalance: 300000, rfCurRate: 6.5, rfCurYears: 25, rfNewRate: 5.5, rfNewYears: 25, rfClosing: 6000 }, calculate);
  calculate();
})();
