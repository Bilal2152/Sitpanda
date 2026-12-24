(function initLoanCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const RESULT_IDS = [
    'resLoanMonthly', 'resLoanPrincipal', 'resLoanInterest',
    'resLoanTotalPaid', 'resLoanPayoffTime', 'resLoanSaved'
  ];
  const COMPARE_KEYS = ['Monthly', 'Interest', 'TotalPaid', 'Months'];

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

  // One loan scenario (with its extra payment), identical maths for
  // Scenario A and Scenario B.
  function computeScenario({ principal, annualRate, totalMonths, extraPayment }) {
    const monthlyRate = annualRate / 100 / 12;
    const baseline = computeSchedule(principal, monthlyRate, totalMonths, 0);
    const actual =
      extraPayment > 0
        ? computeSchedule(principal, monthlyRate, totalMonths, extraPayment)
        : baseline;
    const interestSaved = Math.max(0, baseline.totalInterest - actual.totalInterest);
    const firstMonthDue = principal + principal * monthlyRate;
    const effectiveMonthly = Math.min(
      actual.basePayment + (extraPayment > 0 ? extraPayment : 0),
      firstMonthDue
    );
    return { baseline, actual, interestSaved, effectiveMonthly };
  }

  function scenarioFinite(s) {
    return U.isFiniteResult(
      s.baseline.basePayment, s.baseline.totalPaid, s.baseline.totalInterest,
      s.actual.basePayment, s.actual.totalPaid, s.actual.totalInterest,
      s.interestSaved, s.effectiveMonthly
    );
  }

  let compare = { isOn: () => false };
  let lastVerdict = '';

  function blankCompare(message) {
    COMPARE_KEYS.forEach((key) => {
      ['A', 'B', 'D'].forEach((side) => {
        const el = document.getElementById(`cmpLoan${side}${key}`);
        if (el) el.textContent = '—';
      });
    });
    const verdict = document.getElementById('cmpLoanVerdict');
    if (verdict) verdict.textContent = '';
    lastVerdict = '';
    const err = document.getElementById('cmpLoanError');
    if (err) {
      err.textContent = message || '';
      err.style.display = message ? 'block' : 'none';
    }
  }

  function renderCompare(a, currency) {
    const panel = document.getElementById('cmpLoanPanel');
    if (panel) panel.hidden = !compare.isOn();
    ['cmpLoanPfxAmt', 'cmpLoanPfxExtra'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = currency;
    });
    if (!compare.isOn()) return;
    if (!a) {
      blankCompare('Fix Scenario A above to see the comparison.');
      return;
    }
    const v = U.validateFields({
      principal: ['cmpLoanAmount', { label: 'the Scenario B loan amount', min: 0, minExclusive: true }],
      annualRate: ['cmpLoanRate', { label: 'the Scenario B interest rate (0% is allowed)', min: 0, max: 50 }],
      years: ['cmpLoanTermYears', { label: 'the Scenario B term in years', min: 0, minExclusive: true, max: 50 }],
      extraPayment: ['cmpLoanExtra', { label: 'the Scenario B extra monthly payment', min: 0 }]
    });
    if (!v.ok) {
      blankCompare(v.error.charAt(0).toUpperCase() + v.error.slice(1));
      return;
    }
    const term = U.termMonths(v.values.years, 'the Scenario B term');
    if (term.error) {
      blankCompare(term.error.charAt(0).toUpperCase() + term.error.slice(1));
      return;
    }
    const b = computeScenario({ ...v.values, totalMonths: term.months });
    if (!scenarioFinite(b)) {
      blankCompare(U.OVERFLOW_ERROR);
      return;
    }
    const err = document.getElementById('cmpLoanError');
    if (err) { err.textContent = ''; err.style.display = 'none'; }

    const money = (x) => U.formatCurrency(x, currency, 0);
    const rows = {
      Monthly: [a.effectiveMonthly, b.effectiveMonthly, money],
      Interest: [a.actual.totalInterest, b.actual.totalInterest, money],
      TotalPaid: [a.actual.totalPaid, b.actual.totalPaid, money],
      Months: [
        a.actual.actualMonths,
        b.actual.actualMonths,
        (x) => `${U.formatNumber(x, 0)}`
      ]
    };
    COMPARE_KEYS.forEach((key) => {
      const [av, bv, fmt] = rows[key];
      document.getElementById(`cmpLoanA${key}`).textContent =
        key === 'Months' ? `${fmt(av)} months` : fmt(av);
      document.getElementById(`cmpLoanB${key}`).textContent =
        key === 'Months' ? `${fmt(bv)} months` : fmt(bv);
      document.getElementById(`cmpLoanD${key}`).textContent =
        key === 'Months'
          ? C.formatDelta(bv - av, (x) => `${U.formatNumber(x, 0)} months`)
          : C.formatDelta(bv - av, fmt);
    });

    const monthlyDelta = b.effectiveMonthly - a.effectiveMonthly;
    const interestDelta = b.actual.totalInterest - a.actual.totalInterest;
    const monthsDelta = b.actual.actualMonths - a.actual.actualMonths;
    const monthlyPart =
      Math.abs(monthlyDelta) < 0.5
        ? 'Scenario B has the same monthly payment as Scenario A'
        : `Scenario B costs ${money(Math.abs(monthlyDelta))} ${monthlyDelta > 0 ? 'more' : 'less'} per month`;
    const interestPart =
      Math.abs(interestDelta) < 0.5
        ? 'with the same total interest'
        : `${interestDelta < 0 ? 'and saves' : 'and costs'} ${money(Math.abs(interestDelta))} ${interestDelta < 0 ? 'in' : 'more in'} total interest`;
    const monthsPart =
      monthsDelta === 0
        ? ''
        : `, finishing ${Math.abs(monthsDelta)} ${Math.abs(monthsDelta) === 1 ? 'month' : 'months'} ${monthsDelta < 0 ? 'earlier' : 'later'}`;
    lastVerdict = `${monthlyPart} ${interestPart}${monthsPart}.`;
    document.getElementById('cmpLoanVerdict').textContent = lastVerdict;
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
      renderCompare(null, currency);
      return C.showError(v.error, RESULT_IDS);
    }
    const { principal, annualRate, years, extraPayment } = v.values;
    const term = U.termMonths(years, 'the loan term');
    if (term.error) {
      renderCompare(null, currency);
      return C.showError(term.error, RESULT_IDS);
    }
    const a = computeScenario({
      principal, annualRate, extraPayment, totalMonths: term.months
    });
    if (!scenarioFinite(a)) {
      renderCompare(null, currency);
      return C.showError(U.OVERFLOW_ERROR, RESULT_IDS);
    }
    C.clearError();

    const amtLabel = document.getElementById('loanAmountLabel');
    if (amtLabel) amtLabel.textContent = U.formatCurrency(principal, currency, 0);
    const rateLabel = document.getElementById('loanRateLabel');
    if (rateLabel) rateLabel.textContent = `${U.formatNumber(annualRate, 1)}%`;
    const termLabel = document.getElementById('loanTermLabel');
    if (termLabel) termLabel.textContent = `${Number(years.toFixed(2))} Years (${term.months} mos)`;

    document.getElementById('resLoanMonthly').textContent = U.formatCurrency(a.effectiveMonthly, currency, 0);
    document.getElementById('resLoanPrincipal').textContent = U.formatCurrency(principal, currency, 0);
    document.getElementById('resLoanInterest').textContent = U.formatCurrency(a.actual.totalInterest, currency, 0);
    document.getElementById('resLoanTotalPaid').textContent = U.formatCurrency(a.actual.totalPaid, currency, 0);
    document.getElementById('resLoanPayoffTime').textContent = `${a.actual.actualMonths} ${a.actual.actualMonths === 1 ? 'Month' : 'Months'} (${U.formatNumber(a.actual.actualMonths / 12, 1)} yrs)`;
    document.getElementById('resLoanSaved').textContent = U.formatCurrency(a.interestSaved, currency, 0);

    const loanRate = annualRate / 100 / 12;
    C.showWorking([
      `Monthly rate r = ${U.formatNumber(annualRate, 2)}% ÷ 12 = ${U.formatNumber(loanRate, 6)}; payments n = ${term.months}`,
      loanRate === 0
        ? `Monthly payment = ${U.formatCurrency(principal, currency, 0)} ÷ ${term.months} = ${U.formatCurrency(a.baseline.basePayment, currency, 2)}`
        : `Monthly payment = P × r(1+r)^n ÷ ((1+r)^n − 1) with P = ${U.formatCurrency(principal, currency, 0)} = ${U.formatCurrency(a.baseline.basePayment, currency, 2)}`,
      ...(extraPayment > 0 ? [`With ${U.formatCurrency(extraPayment, currency, 0)} extra each month you pay ${U.formatCurrency(a.effectiveMonthly, currency, 2)} and finish in ${a.actual.actualMonths} months, saving ${U.formatCurrency(a.interestSaved, currency, 0)} interest`] : []),
      `Total interest = ${U.formatCurrency(a.actual.totalPaid, currency, 0)} repaid − ${U.formatCurrency(principal, currency, 0)} borrowed = ${U.formatCurrency(a.actual.totalInterest, currency, 0)}`
    ]);
    renderCompare(a, currency);
  }

  function copyAToB() {
    const pairs = [
      ['loanAmount', 'cmpLoanAmount'],
      ['loanRate', 'cmpLoanRate'],
      ['loanTermYears', 'cmpLoanTermYears'],
      ['loanExtraPayment', 'cmpLoanExtra']
    ];
    pairs.forEach(([from, to]) => {
      document.getElementById(to).value = document.getElementById(from).value;
    });
  }

  compare = C.bindCompare({
    toggleId: 'cmpLoanOn',
    panelId: 'cmpLoanPanel',
    copyButtonId: 'cmpLoanCopyA',
    fieldIdsB: ['cmpLoanAmount', 'cmpLoanRate', 'cmpLoanTermYears', 'cmpLoanExtra'],
    // First open: mirror A with a 2-point lower APR — the classic
    // "what if I get a better offer?" comparison.
    seedB() {
      copyAToB();
      const aRate = parseFloat(document.getElementById('loanRate').value);
      if (Number.isFinite(aRate)) {
        document.getElementById('cmpLoanRate').value =
          Math.max(0, Math.round((aRate - 2) * 10) / 10);
      }
    },
    copyA: copyAToB
  });

  C.bindSlider('loanAmount', 'loanAmountSlider', calculate);
  C.bindSlider('loanRate', 'loanRateSlider', calculate);
  C.bindSlider('loanTermYears', 'loanTermSlider', calculate);
  C.onAnyChange(calculate);

  C.bindCopy('copyLoanResult', () => {
    const monthly = document.getElementById('resLoanMonthly').textContent;
    const interest = document.getElementById('resLoanInterest').textContent;
    const total = document.getElementById('resLoanTotalPaid').textContent;
    const compareLine =
      compare.isOn() && lastVerdict ? `\nComparison: ${lastVerdict}` : '';
    return `SitPanda Loan Calculation\nMonthly Payment: ${monthly}\nTotal Interest: ${interest}\nTotal Repaid: ${total}${compareLine}\nhttps://sitpanda.com/finance/loan-calculator/`;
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
      loanExtraPayment: 0,
      cmpLoanOn: false,
      cmpLoanAmount: 25000,
      cmpLoanRate: 9,
      cmpLoanTermYears: 5,
      cmpLoanExtra: 0
    },
    calculate
  );

  calculate();
})();
