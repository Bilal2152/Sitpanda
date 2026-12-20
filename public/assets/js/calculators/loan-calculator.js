(function initLoanCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  function computeSchedule(principal, monthlyRate, totalMonths, extraMonthly) {
    if (principal <= 0 || totalMonths <= 0) {
      return { basePayment: 0, totalPaid: 0, totalInterest: 0, actualMonths: 0 };
    }

    const basePayment =
      monthlyRate === 0
        ? principal / totalMonths
        : (principal * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
          (Math.pow(1 + monthlyRate, totalMonths) - 1);

    let balance = principal;
    let totalPaid = 0;
    let totalInterest = 0;
    let months = 0;
    const maxGuard = totalMonths * 2 + 120;

    while (balance > Math.max(0.01, principal * 1e-10) && months < maxGuard) {
      months++;
      const interestForMonth = balance * monthlyRate;
      let payment = basePayment + extraMonthly;
      if (payment > balance + interestForMonth) {
        payment = balance + interestForMonth;
      }
      const principalPaid = payment - interestForMonth;
      if (principalPaid <= 0) break;

      balance -= principalPaid;
      totalPaid += payment;
      totalInterest += interestForMonth;
    }

    return { basePayment, totalPaid, totalInterest, actualMonths: months };
  }

  function calculate() {
    const currency = document.getElementById('loanCurrency').value;
    ['pfxLoanAmt', 'pfxLoanExtra'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = currency;
    });

    const v = U.validateFields({
      principal: ['loanAmount', { label: 'the loan amount', min: 0, minExclusive: true }],
      annualRate: ['loanRate', { label: 'the interest rate (0% is allowed)', min: 0, max: 50 }],
      years: ['loanTermYears', { label: 'the loan term in years', min: 0, minExclusive: true, max: 50 }],
      extraPayment: ['loanExtraPayment', { label: 'the extra monthly payment', min: 0 }]
    });
    if (!v.ok) {
      return C.showError(v.error, [
        'resLoanMonthly', 'resLoanPrincipal', 'resLoanInterest',
        'resLoanTotalPaid', 'resLoanPayoffTime', 'resLoanSaved'
      ]);
    }
    const { principal, annualRate, years, extraPayment } = v.values;
    const term = U.termMonths(years, 'the loan term');
    if (term.error) {
      return C.showError(term.error, [
        'resLoanMonthly', 'resLoanPrincipal', 'resLoanInterest',
        'resLoanTotalPaid', 'resLoanPayoffTime', 'resLoanSaved'
      ]);
    }
    const totalMonths = term.months;
    const monthlyRate = annualRate / 100 / 12;

    const amtLabel = document.getElementById('loanAmountLabel');
    if (amtLabel) amtLabel.textContent = U.formatCurrency(principal, currency, 0);

    const rateLabel = document.getElementById('loanRateLabel');
    if (rateLabel) rateLabel.textContent = `${U.formatNumber(annualRate, 1)}%`;

    const termLabel = document.getElementById('loanTermLabel');
    if (termLabel) termLabel.textContent = `${Number(years.toFixed(2))} Years (${totalMonths} mos)`;

    const baseline = computeSchedule(principal, monthlyRate, totalMonths, 0);
    const actual =
      extraPayment > 0
        ? computeSchedule(principal, monthlyRate, totalMonths, extraPayment)
        : baseline;

    const interestSaved = Math.max(0, baseline.totalInterest - actual.totalInterest);
    // Displayed monthly is what is actually paid in a normal month, capped
    // at the amount that clears the loan (huge extra payments otherwise
    // show a monthly figure larger than the whole debt).
    const firstMonthDue = principal + principal * monthlyRate;
    const effectiveMonthly = Math.min(
      actual.basePayment + (extraPayment > 0 ? extraPayment : 0),
      firstMonthDue
    );
    // An overflowing base payment (Infinity) used to cap to the
    // first-month due and silently report a 1-month payoff.
    if (!U.isFiniteResult(baseline.basePayment, baseline.totalPaid, baseline.totalInterest,
        actual.basePayment, actual.totalPaid, actual.totalInterest, interestSaved, effectiveMonthly)) {
      return C.showError(U.OVERFLOW_ERROR, [
        'resLoanMonthly', 'resLoanPrincipal', 'resLoanInterest',
        'resLoanTotalPaid', 'resLoanPayoffTime', 'resLoanSaved'
      ]);
    }
    C.clearError();

    document.getElementById('resLoanMonthly').textContent = U.formatCurrency(effectiveMonthly, currency, 0);
    document.getElementById('resLoanPrincipal').textContent = U.formatCurrency(principal, currency, 0);
    document.getElementById('resLoanInterest').textContent = U.formatCurrency(actual.totalInterest, currency, 0);
    document.getElementById('resLoanTotalPaid').textContent = U.formatCurrency(actual.totalPaid, currency, 0);
    document.getElementById('resLoanPayoffTime').textContent = `${actual.actualMonths} ${actual.actualMonths === 1 ? 'Month' : 'Months'} (${U.formatNumber(actual.actualMonths / 12, 1)} yrs)`;
    document.getElementById('resLoanSaved').textContent = U.formatCurrency(interestSaved, currency, 0);
  }

  C.bindSlider('loanAmount', 'loanAmountSlider', calculate);
  C.bindSlider('loanRate', 'loanRateSlider', calculate);
  C.bindSlider('loanTermYears', 'loanTermSlider', calculate);
  C.onAnyChange(calculate);

  C.bindCopy('copyLoanResult', () => {
    const monthly = document.getElementById('resLoanMonthly').textContent;
    const interest = document.getElementById('resLoanInterest').textContent;
    const total = document.getElementById('resLoanTotalPaid').textContent;
    return `SitPanda Loan Calculation\nMonthly Payment: ${monthly}\nTotal Interest: ${interest}\nTotal Repaid: ${total}\nhttps://sitpanda.com/finance/loan-calculator/`;
  });

  C.bindReset(
    'resetLoanForm',
    {
      loanCurrency: 'USD',
      loanAmount: 25000,
      loanAmountSlider: 25000,
      loanRate: 11,
      loanRateSlider: 11,
      loanTermYears: 5,
      loanTermSlider: 5,
      loanExtraPayment: 0
    },
    calculate
  );

  calculate();
})();
