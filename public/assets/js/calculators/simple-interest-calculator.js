(function initSimpleInterestCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  function calculate() {
    const currency = document.getElementById('siCurrency').value || 'USD';
    ['pfxSiPrincipal'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = currency;
    });
    const RESULT_IDS = ['resSiTotal', 'resSiInterest', 'resSiMonthly'];

    const v = U.validateFields({
      principal: ['siPrincipal', { label: 'the principal amount', min: 0, minExclusive: true }],
      rate: ['siRate', { label: 'the annual interest rate', min: 0, max: 50 }],
      years: ['siYears', { label: 'the time period in years', min: 0, minExclusive: true, max: 50 }]
    });
    if (!v.ok) return C.showError(v.error, RESULT_IDS);

    const { principal, rate, years } = v.values;

    // I = P x r x t / 100 — interest on the original principal only.
    const interest = (principal * rate * years) / 100;
    const total = principal + interest;
    const monthly = interest / (years * 12);
    if (!U.isFiniteResult(interest, total, monthly)) {
      return C.showError(U.OVERFLOW_ERROR, RESULT_IDS);
    }
    C.clearError();

    document.getElementById('resSiTotal').textContent = U.formatCurrency(total, currency, 0);
    document.getElementById('resSiInterest').textContent = U.formatCurrency(interest, currency, 0);
    document.getElementById('resSiMonthly').textContent = U.formatCurrency(monthly, currency, 0);
  }

  C.onAnyChange(calculate);

  C.bindCopy('copySiResult', () => {
    const total = document.getElementById('resSiTotal').textContent;
    const interest = document.getElementById('resSiInterest').textContent;
    const monthly = document.getElementById('resSiMonthly').textContent;
    return `SitPanda Simple Interest Result\nTotal Interest: ${interest}\nAverage Interest per Month: ${monthly}\nTotal Amount: ${total}\nhttps://sitpanda.com/finance/simple-interest-calculator/`;
  });

  C.bindReset(
    'resetSiForm',
    { siCurrency: 'USD', siPrincipal: 100000, siRate: 10, siYears: 3 },
    calculate
  );

  calculate();
})();
