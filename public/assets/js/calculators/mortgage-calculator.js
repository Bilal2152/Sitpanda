(function initMortgageCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const RESULT_IDS = [
    'resMortTotalMonthly', 'resMortPI', 'resMortEscrow',
    'resMortLoanAmt', 'resMortDownAmt', 'resMortTotalInterest'
  ];
  const COMPARE_KEYS = ['Monthly', 'PI', 'LoanAmt', 'DownAmt', 'Interest', 'TotalCost'];

  // One mortgage scenario, computed identically for A and B so the
  // comparison can never drift from the main calculator's maths.
  function computeScenario({ homePrice, downPct, annualRate, totalMonths, annualTaxIns }) {
    const downPaymentAmt = homePrice * (downPct / 100);
    const loanAmount = Math.max(0, homePrice - downPaymentAmt);
    const monthlyRate = annualRate / 100 / 12;
    let monthlyPI = 0;
    if (loanAmount > 0 && totalMonths > 0) {
      monthlyPI =
        monthlyRate === 0
          ? loanAmount / totalMonths
          : (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
            (Math.pow(1 + monthlyRate, totalMonths) - 1);
    }
    const monthlyEscrow = annualTaxIns / 12;
    const totalMonthly = monthlyPI + monthlyEscrow;
    const totalInterest = Math.max(0, monthlyPI * totalMonths - loanAmount);
    const totalCost = downPaymentAmt + totalMonthly * totalMonths;
    return {
      downPaymentAmt, loanAmount, monthlyPI, monthlyEscrow,
      totalMonthly, totalInterest, totalCost, totalMonths
    };
  }

  function scenarioValues(s) {
    return {
      Monthly: s.totalMonthly,
      PI: s.monthlyPI,
      LoanAmt: s.loanAmount,
      DownAmt: s.downPaymentAmt,
      Interest: s.totalInterest,
      TotalCost: s.totalCost
    };
  }

  let compare = { isOn: () => false };
  let lastVerdict = '';

  function blankCompare(message) {
    COMPARE_KEYS.forEach((key) => {
      ['A', 'B', 'D'].forEach((side) => {
        const el = document.getElementById(`cmpMort${side}${key}`);
        if (el) el.textContent = '—';
      });
    });
    const verdict = document.getElementById('cmpMortVerdict');
    if (verdict) verdict.textContent = '';
    lastVerdict = '';
    const err = document.getElementById('cmpMortError');
    if (err) {
      err.textContent = message || '';
      err.style.display = message ? 'block' : 'none';
    }
  }

  function renderCompare(a, currency) {
    const panel = document.getElementById('cmpMortPanel');
    if (panel) panel.hidden = !compare.isOn();
    ['cmpMortPfxHome', 'cmpMortPfxTax'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = currency;
    });
    if (!compare.isOn()) return;
    if (!a) {
      blankCompare('Fix Scenario A above to see the comparison.');
      return;
    }
    const v = U.validateFields({
      homePrice: ['cmpMortHomePrice', { label: 'the Scenario B home price', min: 0, minExclusive: true }],
      downPct: ['cmpMortDownPct', { label: 'the Scenario B down payment percentage', min: 0, max: 100 }],
      annualRate: ['cmpMortRate', { label: 'the Scenario B interest rate (0% is allowed)', min: 0, max: 50 }],
      years: ['cmpMortTermYears', { label: 'the Scenario B term in years', min: 0, minExclusive: true, max: 50 }],
      annualTaxIns: ['cmpMortTaxIns', { label: 'the Scenario B annual tax & insurance', min: 0 }]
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
    if (!U.isFiniteResult(b.downPaymentAmt, b.loanAmount, b.monthlyPI,
        b.totalMonthly, b.totalInterest, b.totalCost)) {
      blankCompare(U.OVERFLOW_ERROR);
      return;
    }
    const err = document.getElementById('cmpMortError');
    if (err) { err.textContent = ''; err.style.display = 'none'; }

    const aVals = scenarioValues(a);
    const bVals = scenarioValues(b);
    const money = (x) => U.formatCurrency(x, currency, 0);
    COMPARE_KEYS.forEach((key) => {
      document.getElementById(`cmpMortA${key}`).textContent = money(aVals[key]);
      document.getElementById(`cmpMortB${key}`).textContent = money(bVals[key]);
      document.getElementById(`cmpMortD${key}`).textContent =
        C.formatDelta(bVals[key] - aVals[key], money);
    });

    const monthlyDelta = b.totalMonthly - a.totalMonthly;
    const interestDelta = b.totalInterest - a.totalInterest;
    const monthlyPart =
      Math.abs(monthlyDelta) < 0.5
        ? 'Scenario B has the same monthly payment as Scenario A'
        : `Scenario B costs ${money(Math.abs(monthlyDelta))} ${monthlyDelta > 0 ? 'more' : 'less'} per month`;
    const interestPart =
      Math.abs(interestDelta) < 0.5
        ? 'and the same total interest'
        : `but ${interestDelta < 0 ? 'saves' : 'costs'} ${money(Math.abs(interestDelta))} ${interestDelta < 0 ? 'in' : 'more in'} total interest`;
    lastVerdict = `${monthlyPart} ${interestPart}.`;
    document.getElementById('cmpMortVerdict').textContent = lastVerdict;
  }

  function calculate() {
    const currency = document.getElementById('mortCurrency').value;
    ['pfxHomePrice', 'pfxTaxIns'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = currency;
    });

    const v = U.validateFields({
      homePrice: ['homePrice', { label: 'the home price', min: 0, minExclusive: true }],
      downPct: ['downPaymentPercent', { label: 'the down payment percentage', min: 0, max: 100 }],
      annualRate: ['mortRate', { label: 'the interest rate (0% is allowed)', min: 0, max: 50 }],
      years: ['mortTermYears', { label: 'the mortgage term in years', min: 0, minExclusive: true, max: 50 }],
      annualTaxIns: ['annualTaxIns', { label: 'the annual tax & insurance', min: 0 }]
    });
    if (!v.ok) {
      renderCompare(null, currency);
      return C.showError(v.error, RESULT_IDS);
    }
    const { homePrice, downPct, annualRate, years, annualTaxIns } = v.values;
    const term = U.termMonths(years, 'the mortgage term');
    if (term.error) {
      renderCompare(null, currency);
      return C.showError(term.error, RESULT_IDS);
    }
    const a = computeScenario({
      homePrice, downPct, annualRate, annualTaxIns, totalMonths: term.months
    });
    if (!U.isFiniteResult(a.downPaymentAmt, a.loanAmount, a.monthlyPI, a.monthlyEscrow,
        a.totalMonthly, a.totalInterest, a.totalCost)) {
      renderCompare(null, currency);
      return C.showError(U.OVERFLOW_ERROR, RESULT_IDS);
    }
    C.clearError();

    const priceLabel = document.getElementById('homePriceLabel');
    if (priceLabel) priceLabel.textContent = U.formatCurrency(homePrice, currency, 0);
    const downLabel = document.getElementById('downPaymentLabel');
    if (downLabel) downLabel.textContent = `${U.formatNumber(downPct, 0)}% (${U.formatCurrency(a.downPaymentAmt, currency, 0)})`;
    const rateLabel = document.getElementById('mortRateLabel');
    if (rateLabel) rateLabel.textContent = `${U.formatNumber(annualRate, 1)}%`;
    const termLabel = document.getElementById('mortTermLabel');
    if (termLabel) termLabel.textContent = `${Number(years.toFixed(2))} ${years === 1 ? 'Year' : 'Years'}`;

    document.getElementById('resMortTotalMonthly').textContent = U.formatCurrency(a.totalMonthly, currency, 0);
    document.getElementById('resMortPI').textContent = U.formatCurrency(a.monthlyPI, currency, 0);
    document.getElementById('resMortEscrow').textContent = U.formatCurrency(a.monthlyEscrow, currency, 0);
    document.getElementById('resMortLoanAmt').textContent = U.formatCurrency(a.loanAmount, currency, 0);
    document.getElementById('resMortDownAmt').textContent = U.formatCurrency(a.downPaymentAmt, currency, 0);
    document.getElementById('resMortTotalInterest').textContent = U.formatCurrency(a.totalInterest, currency, 0);

    const mortRate = annualRate / 100 / 12;
    C.showWorking([
      `Loan amount = ${U.formatCurrency(homePrice, currency, 0)} − ${U.formatNumber(downPct, 2)}% down (${U.formatCurrency(a.downPaymentAmt, currency, 0)}) = ${U.formatCurrency(a.loanAmount, currency, 0)}`,
      `Monthly rate r = ${U.formatNumber(annualRate, 2)}% ÷ 12 = ${U.formatNumber(mortRate, 6)}; payments n = ${term.months}`,
      mortRate === 0
        ? `Monthly P&I = loan ÷ n = ${U.formatCurrency(a.loanAmount, currency, 0)} ÷ ${term.months} = ${U.formatCurrency(a.monthlyPI, currency, 2)}`
        : `Monthly P&I = L × r(1+r)^n ÷ ((1+r)^n − 1) with L = ${U.formatCurrency(a.loanAmount, currency, 0)} = ${U.formatCurrency(a.monthlyPI, currency, 2)}`,
      `Total interest = ${U.formatCurrency(a.monthlyPI, currency, 2)} × ${term.months} − ${U.formatCurrency(a.loanAmount, currency, 0)} = ${U.formatCurrency(a.totalInterest, currency, 0)}`,
      ...(a.monthlyEscrow > 0 ? [`Monthly tax & insurance = ${U.formatCurrency(annualTaxIns, currency, 0)} ÷ 12 = ${U.formatCurrency(a.monthlyEscrow, currency, 2)}; total monthly = ${U.formatCurrency(a.totalMonthly, currency, 2)}`] : [])
    ]);
    renderCompare(a, currency);
  }

  function copyAToB() {
    const pairs = [
      ['homePrice', 'cmpMortHomePrice'],
      ['downPaymentPercent', 'cmpMortDownPct'],
      ['mortRate', 'cmpMortRate'],
      ['mortTermYears', 'cmpMortTermYears'],
      ['annualTaxIns', 'cmpMortTaxIns']
    ];
    pairs.forEach(([from, to]) => {
      document.getElementById(to).value = document.getElementById(from).value;
    });
  }

  compare = C.bindCompare({
    toggleId: 'cmpMortOn',
    panelId: 'cmpMortPanel',
    copyButtonId: 'cmpMortCopyA',
    fieldIdsB: ['cmpMortHomePrice', 'cmpMortDownPct', 'cmpMortRate', 'cmpMortTermYears', 'cmpMortTaxIns'],
    // First open: mirror A, then flip the term (30 ↔ 15) so the classic
    // comparison is on screen immediately.
    seedB() {
      copyAToB();
      const aYears = parseFloat(document.getElementById('mortTermYears').value);
      document.getElementById('cmpMortTermYears').value =
        Number.isFinite(aYears) && aYears <= 15 ? 30 : 15;
    },
    copyA: copyAToB
  });

  C.bindSlider('homePrice', 'homePriceSlider', calculate);
  C.bindSlider('downPaymentPercent', 'downPaymentSlider', calculate);
  C.bindSlider('mortRate', 'mortRateSlider', calculate);
  C.bindSlider('mortTermYears', 'mortTermSlider', calculate);
  C.onAnyChange(calculate);

  C.bindCopy('copyMortResult', () => {
    const monthly = document.getElementById('resMortTotalMonthly').textContent;
    const loan = document.getElementById('resMortLoanAmt').textContent;
    const interest = document.getElementById('resMortTotalInterest').textContent;
    const compareLine =
      compare.isOn() && lastVerdict ? `\nComparison: ${lastVerdict}` : '';
    return `SitPanda Mortgage Estimate\nLoan Amount: ${loan}\nMonthly Payment: ${monthly}\nTotal Interest: ${interest}${compareLine}\nhttps://sitpanda.com/finance/mortgage-calculator/`;
  });

  C.bindReset(
    'resetMortForm',
    {
      mortCurrency: 'USD',
      homePrice: 375000,
      homePriceSlider: 375000,
      downPaymentPercent: 20,
      downPaymentSlider: 20,
      mortRate: 6.5,
      mortRateSlider: 6.5,
      mortTermYears: 30,
      mortTermSlider: 30,
      annualTaxIns: 0,
      cmpMortOn: false,
      cmpMortHomePrice: 375000,
      cmpMortDownPct: 20,
      cmpMortRate: 6.5,
      cmpMortTermYears: 15,
      cmpMortTaxIns: 0
    },
    calculate
  );

  calculate();
})();
