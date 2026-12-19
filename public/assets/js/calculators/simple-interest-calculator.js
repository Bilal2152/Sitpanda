(function initSimpleInterestCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  function calculate() {
    const RESULT_IDS = ['resSiTotal', 'resSiInterest', 'resSiMonthly'];

    const v = U.validateFields({
      principal: ['siPrincipal', { label: 'the principal amount', min: 0, minExclusive: true }],
      rate: ['siRate', { label: 'the annual interest rate', min: 0, max: 100 }],
      years: ['siYears', { label: 'the time period in years', min: 0, minExclusive: true, max: 50 }]
    });
    if (!v.ok) return C.showError(v.error, RESULT_IDS);
    C.clearError();

    const { principal, rate, years } = v.values;

    // I = P x r x t / 100 — interest on the original principal only.
    const interest = (principal * rate * years) / 100;
    const total = principal + interest;
    const monthly = interest / (years * 12);

    document.getElementById('resSiTotal').textContent = U.formatCurrency(total, 'PKR', 0);
    document.getElementById('resSiInterest').textContent = U.formatCurrency(interest, 'PKR', 0);
    document.getElementById('resSiMonthly').textContent = U.formatCurrency(monthly, 'PKR', 0);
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
    { siPrincipal: 100000, siRate: 10, siYears: 3 },
    calculate
  );

  calculate();
})();
