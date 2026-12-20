(function initAutoLoanCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const RESULT_IDS = [
    'resAutoMonthly', 'resAutoLoan', 'resAutoDown',
    'resAutoInterest', 'resAutoTotalCost'
  ];

  function calculate() {
    const currency = document.getElementById('autoCurrency').value || 'USD';
    ['pfxAutoPrice'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = currency;
    });
    const v = U.validateFields({
      price: ['autoPrice', { label: 'the car price', min: 0, minExclusive: true }],
      downPct: ['autoDownPct', { label: 'the down payment percentage (0% is allowed)', min: 0, max: 90 }],
      rate: ['autoRate', { label: 'the annual interest rate (0% is allowed)', min: 0, max: 50 }],
      term: ['autoTerm', { label: 'the loan term in months', min: 1, max: 120, integer: true }]
    });
    if (!v.ok) {
      return C.showError(v.error, RESULT_IDS);
    }
    const { price, downPct, rate, term } = v.values;
    if (!Number.isInteger(term)) {
      return C.showError('Please enter the loan term as a whole number of months.', RESULT_IDS);
    }
    const down = price * (downPct / 100);
    const loan = price - down;
    const r = rate / 1200;
    const monthly = r === 0
      ? loan / term
      : (loan * r * Math.pow(1 + r, term)) / (Math.pow(1 + r, term) - 1);
    const interest = monthly * term - loan;
    const totalCost = down + monthly * term;
    if (!U.isFiniteResult(down, loan, monthly, interest, totalCost)) {
      return C.showError(U.OVERFLOW_ERROR, RESULT_IDS);
    }
    C.clearError();

    document.getElementById('resAutoMonthly').textContent = U.formatCurrency(monthly, currency, 0);
    document.getElementById('resAutoLoan').textContent = U.formatCurrency(loan, currency, 0);
    document.getElementById('resAutoDown').textContent = U.formatCurrency(down, currency, 0);
    document.getElementById('resAutoInterest').textContent = U.formatCurrency(interest, currency, 0);
    document.getElementById('resAutoTotalCost').textContent = U.formatCurrency(totalCost, currency, 0);
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyAutoResult', () => {
    const monthly = document.getElementById('resAutoMonthly').textContent;
    const loan = document.getElementById('resAutoLoan').textContent;
    const down = document.getElementById('resAutoDown').textContent;
    const interest = document.getElementById('resAutoInterest').textContent;
    const totalCost = document.getElementById('resAutoTotalCost').textContent;
    return `SitPanda Auto Loan Calculation\nMonthly Payment: ${monthly}\nLoan Amount: ${loan}\nDown Payment: ${down}\nTotal Interest: ${interest}\nTotal Cost of Car: ${totalCost}\nhttps://sitpanda.com/finance/auto-loan-calculator/`;
  });

  C.bindReset(
    'resetAutoForm',
    { autoCurrency: 'USD', autoPrice: 4000000, autoDownPct: 20, autoRate: 18, autoTerm: 60 },
    calculate
  );

  calculate();
})();
