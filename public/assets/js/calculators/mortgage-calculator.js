(function initMortgageCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  function calculate() {
    const currency = document.getElementById('mortCurrency').value;
    ['pfxHomePrice', 'pfxTaxIns'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = currency;
    });

    const homePrice = Math.max(0, U.num(document.getElementById('homePrice').value, 0));
    const downPct = U.clamp(U.num(document.getElementById('downPaymentPercent').value, 20), 0, 99);
    const annualRate = Math.max(0, U.num(document.getElementById('mortRate').value, 0));
    const years = Math.max(1, U.num(document.getElementById('mortTermYears').value, 15));
    const annualTaxIns = Math.max(0, U.num(document.getElementById('annualTaxIns').value, 0));

    const downPaymentAmt = homePrice * (downPct / 100);
    const loanAmount = Math.max(0, homePrice - downPaymentAmt);
    const totalMonths = Math.round(years * 12);
    const monthlyRate = annualRate / 100 / 12;

    const priceLabel = document.getElementById('homePriceLabel');
    if (priceLabel) priceLabel.textContent = U.formatCurrency(homePrice, currency, 0);

    const downLabel = document.getElementById('downPaymentLabel');
    if (downLabel) downLabel.textContent = `${U.formatNumber(downPct, 0)}% (${U.formatCurrency(downPaymentAmt, currency, 0)})`;

    const rateLabel = document.getElementById('mortRateLabel');
    if (rateLabel) rateLabel.textContent = `${U.formatNumber(annualRate, 1)}%`;

    const termLabel = document.getElementById('mortTermLabel');
    if (termLabel) termLabel.textContent = `${U.formatNumber(years, 0)} Years`;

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
      mortCurrency: 'PKR',
      homePrice: 15000000,
      homePriceSlider: 15000000,
      downPaymentPercent: 20,
      downPaymentSlider: 20,
      mortRate: 14.5,
      mortRateSlider: 14.5,
      mortTermYears: 15,
      mortTermSlider: 15,
      annualTaxIns: 0
    },
    calculate
  );

  calculate();
})();
