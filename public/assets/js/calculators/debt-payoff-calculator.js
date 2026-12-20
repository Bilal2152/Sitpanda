(function initDebtPayoff() {
  const U = window.SitPandaUtils, C = window.SitPandaCalc;
  const IDS = ['resCcTime','resCcInterest','resCcTotal','resCcFirstInterest','resCcDate'];
  // Add months with the day clamped to the target month's length:
  // Jan 31 + 1 month is Feb 28, not Mar 3 (setMonth overflow), so the
  // payoff month never skips February.
  function addMonthsClamped(from, months) {
    const idx = from.getFullYear() * 12 + from.getMonth() + months;
    const year = Math.floor(idx / 12), month = idx % 12;
    const lastDay = new Date(year, month + 1, 0).getDate();
    return new Date(year, month, Math.min(from.getDate(), lastDay));
  }
  function calculate() {
    const cur = document.getElementById('ccCurrency').value || 'USD';
    ['pfxCcBalance','pfxCcPayment'].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = cur; });
    const v = U.validateFields({
      balance: ['ccBalance', { label: 'the card balance', min: 0, minExclusive: true }],
      apr: ['ccApr', { label: 'the APR (0% is allowed)', min: 0, max: 100 }],
      payment: ['ccPayment', { label: 'the monthly payment', min: 0, minExclusive: true }]
    });
    if (!v.ok) return C.showError(v.error, IDS);
    const { balance, apr, payment } = v.values;
    const firstInterest = balance * apr / 1200;
    if (!Number.isFinite(firstInterest)) return C.showError(U.OVERFLOW_ERROR, IDS);
    if (payment <= firstInterest) return C.showError(`That payment does not cover the first month's interest (${U.formatCurrency(firstInterest, cur, 0)}), so the balance would never fall. Increase the monthly payment.`, IDS);
    // Simulate to true payoff. The 12,000-month (1,000-year) bound only
    // guards against pathological inputs; hitting it is an explicit
    // error, never a silently truncated payoff date or interest total.
    let bal = balance, months = 0, interest = 0;
    while (bal > 0.005 && months < 12000) { const i = bal * apr / 1200; interest += i; bal -= Math.min(bal, payment - i); months++; }
    if (bal > 0.005) return C.showError('At that payment the balance would take over 1,000 years (12,000 months) to clear, so no payoff date is shown. Increase the monthly payment.', IDS);
    if (!U.isFiniteResult(interest, balance + interest)) {
      return C.showError(U.OVERFLOW_ERROR, IDS);
    }
    C.clearError();
    const d = addMonthsClamped(new Date(), months);
    document.getElementById('resCcTime').textContent = `${Math.floor(months / 12)} years ${months % 12} months (${months} months)`;
    document.getElementById('resCcInterest').textContent = U.formatCurrency(interest, cur, 0);
    document.getElementById('resCcTotal').textContent = U.formatCurrency(balance + interest, cur, 0);
    document.getElementById('resCcFirstInterest').textContent = U.formatCurrency(firstInterest, cur, 0);
    document.getElementById('resCcDate').textContent = d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  }
  C.onAnyChange(calculate);
  C.bindCopy('copyCcResult', () => `SitPanda Credit Card Payoff\nDebt-free in: ${document.getElementById('resCcTime').textContent}\nTotal interest: ${document.getElementById('resCcInterest').textContent}\nhttps://sitpanda.com/finance/debt-payoff-calculator/`);
  C.bindReset('resetCcForm', { ccCurrency: 'USD', ccBalance: 5000, ccApr: 22, ccPayment: 150 }, calculate);
  calculate();
})();
