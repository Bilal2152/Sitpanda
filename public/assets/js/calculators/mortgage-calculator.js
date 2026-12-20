(function initMortgageCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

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
      return C.showError(v.error, [
        'resMortTotalMonthly', 'resMortPI', 'resMortEscrow',
        'resMortLoanAmt', 'resMortDownAmt', 'resMortTotalInterest'
      ]);
    }
    const { homePrice, downPct, annualRate, years, annualTaxIns } = v.values;
    const term = U.termMonths(years, 'the mortgage term');
    if (term.error) {
      return C.showError(term.error, [
        'resMortTotalMonthly', 'resMortPI', 'resMortEscrow',
        'resMortLoanAmt', 'resMortDownAmt', 'resMortTotalInterest'
      ]);
    }
    const downPaymentAmt = homePrice * (downPct / 100);
    const loanAmount = Math.max(0, homePrice - downPaymentAmt);
    const totalMonths = term.months;
    const monthlyRate = annualRate / 100 / 12;

    const priceLabel = document.getElementById('homePriceLabel');
    if (priceLabel) priceLabel.textContent = U.formatCurrency(homePrice, currency, 0);

    const downLabel = document.getElementById('downPaymentLabel');
    if (downLabel) downLabel.textContent = `${U.formatNumber(downPct, 0)}% (${U.formatCurrency(downPaymentAmt, currency, 0)})`;

    const rateLabel = document.getElementById('mortRateLabel');
    if (rateLabel) rateLabel.textContent = `${U.formatNumber(annualRate, 1)}%`;

    const termLabel = document.getElementById('mortTermLabel');
    if (termLabel) termLabel.textContent = `${Number(years.toFixed(2))} ${years === 1 ? 'Year' : 'Years'}`;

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
    if (!U.isFiniteResult(downPaymentAmt, loanAmount, monthlyPI, monthlyEscrow, totalMonthly, totalInterest)) {
      return C.showError(U.OVERFLOW_ERROR, [
        'resMortTotalMonthly', 'resMortPI', 'resMortEscrow',
        'resMortLoanAmt', 'resMortDownAmt', 'resMortTotalInterest'
      ]);
    }
    C.clearError();

    document.getElementById('resMortTotalMonthly').textContent = U.formatCurrency(totalMonthly, currency, 0);
    document.getElementById('resMortPI').textContent = U.formatCurrency(monthlyPI, currency, 0);
    document.getElementById('resMortEscrow').textContent = U.formatCurrency(monthlyEscrow, currency, 0);
    document.getElementById('resMortLoanAmt').textContent = U.formatCurrency(loanAmount, currency, 0);
    document.getElementById('resMortDownAmt').textContent = U.formatCurrency(downPaymentAmt, currency, 0);
    document.getElementById('resMortTotalInterest').textContent = U.formatCurrency(totalInterest, currency, 0);
  }

  C.bindSlider('homePrice', 'homePriceSlider', calculate);
  C.bindSlider('downPaymentPercent', 'downPaymentSlider', calculate);
  C.bindSlider('mortRate', 'mortRateSlider', calculate);
  C.bindSlider('mortTermYears', 'mortTermSlider', calculate);
  C.onAnyChange(calculate);

  C.bindCopy('copyMortResult', () => {
    const monthly = document.getElementById('resMortTotalMonthly').textContent;
    const loan = document.getElementById('resMortLoanAmt').textContent;
    const interest = document.getElementById('resMortTotalInterest').textContent;
    return `SitPanda Mortgage Estimate\nLoan Amount: ${loan}\nMonthly Payment: ${monthly}\nTotal Interest: ${interest}\nhttps://sitpanda.com/finance/mortgage-calculator/`;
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
      annualTaxIns: 0
    },
    calculate
  );

  calculate();
})();
