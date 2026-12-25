(function initFlatVsReducingCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const RESULT_IDS = [
    'resFrVerdict', 'resFrFlatMonthly', 'resFrFlatInterest', 'resFrFlatTotal',
    'resFrRedMonthly', 'resFrRedInterest', 'resFrRedTotal',
    'resFrDiff', 'resFrEquiv', 'resFrBreakEven'
  ];

  function emi(principal, annualRate, months) {
    const r = annualRate / 1200;
    if (r === 0) return principal / months;
    const g = Math.pow(1 + r, months);
    return principal * r * g / (g - 1);
  }

  // Reducing-balance annual rate whose EMI equals the flat monthly payment.
  function equivalentReducingRate(principal, flatMonthly, months) {
    if (flatMonthly <= principal / months) return 0;
    let lo = 0;
    let hi = 200;
    for (let k = 0; k < 80; k += 1) {
      const mid = (lo + hi) / 2;
      if (emi(principal, mid, months) < flatMonthly) lo = mid;
      else hi = mid;
    }
    return (lo + hi) / 2;
  }

  function calculate() {
    const currency = document.getElementById('frCurrency').value;
    const pfx = document.getElementById('pfxFrPrincipal');
    if (pfx) pfx.textContent = currency;

    const v = U.validateFields({
      principal: ['frPrincipal', { label: 'the loan amount', min: 1 }],
      rate: ['frRate', { label: 'the quoted annual rate', min: 0, max: 100 }],
      months: ['frMonths', { label: 'the term in months', min: 1, max: 600 }]
    });
    if (!v.ok) return C.showError(v.error, RESULT_IDS);
    const { principal, rate, months } = v.values;
    if (!Number.isInteger(months)) {
      return C.showError('Please enter the term as whole months.', RESULT_IDS);
    }
    const years = months / 12;

    const flatInterest = principal * (rate / 100) * years;
    const flatTotal = principal + flatInterest;
    const flatMonthly = flatTotal / months;

    const redMonthly = emi(principal, rate, months);
    const redTotal = redMonthly * months;
    const redInterest = redTotal - principal;

    const diff = flatInterest - redInterest;
    const equiv = equivalentReducingRate(principal, flatMonthly, months);
    const breakEvenFlat = years > 0 ? (redInterest / principal / years) * 100 : 0;

    if (!U.isFiniteResult(flatInterest, flatMonthly, redMonthly, redInterest, diff, equiv)) {
      return C.showError(U.OVERFLOW_ERROR, RESULT_IDS);
    }
    C.clearError();

    const money = (x) => U.formatCurrency(x, currency, 0);
    document.getElementById('resFrVerdict').textContent = rate === 0
      ? 'At 0% both methods cost the same: no interest either way.'
      : `${U.formatNumber(rate, 2)}% flat is really about ${U.formatNumber(equiv, 2)}% on a reducing balance — it costs ${money(diff)} more in interest over ${months} months.`;
    document.getElementById('resFrFlatMonthly').textContent = money(flatMonthly);
    document.getElementById('resFrFlatInterest').textContent = money(flatInterest);
    document.getElementById('resFrFlatTotal').textContent = money(flatTotal);
    document.getElementById('resFrRedMonthly').textContent = money(redMonthly);
    document.getElementById('resFrRedInterest').textContent = money(redInterest);
    document.getElementById('resFrRedTotal').textContent = money(redTotal);
    document.getElementById('resFrDiff').textContent = money(diff);
    document.getElementById('resFrEquiv').textContent = `${U.formatNumber(equiv, 2)}% / yr reducing`;
    document.getElementById('resFrBreakEven').textContent = `${U.formatNumber(breakEvenFlat, 2)}% flat`;

    C.showWorking([
      `Flat: interest = ${money(principal)} × ${U.formatNumber(rate, 2)}% × ${U.formatNumber(years, 2)} years = ${money(flatInterest)}; monthly = (${money(principal)} + ${money(flatInterest)}) ÷ ${months} = ${money(flatMonthly)}`,
      `Reducing: EMI = P × r(1+r)^n ÷ ((1+r)^n − 1) with r = ${U.formatNumber(rate, 2)}% ÷ 12 and n = ${months}, giving ${money(redMonthly)} a month and ${money(redInterest)} total interest`,
      `Difference = ${money(flatInterest)} − ${money(redInterest)} = ${money(diff)} more interest under the flat quote at the same headline rate`,
      `Equivalent reducing rate: the reducing rate whose EMI equals the flat payment of ${money(flatMonthly)} is about ${U.formatNumber(equiv, 2)}% a year; a flat quote would need to be about ${U.formatNumber(breakEvenFlat, 2)}% to cost the same as ${U.formatNumber(rate, 2)}% reducing`
    ]);
  }

  C.bindSlider('frPrincipal', 'frPrincipalSlider', calculate);
  C.bindSlider('frRate', 'frRateSlider', calculate);
  C.bindSlider('frMonths', 'frMonthsSlider', calculate);
  C.onAnyChange(calculate);

  C.bindCopy('copyFrResult', () => {
    const verdict = document.getElementById('resFrVerdict').textContent;
    return `SitPanda Flat vs Reducing Balance\n${verdict}\nhttps://sitpanda.com/finance/flat-vs-reducing-balance-calculator/`;
  });

  C.bindReset('resetFrForm', {
    frCurrency: 'USD', frPrincipal: 500000, frPrincipalSlider: 500000,
    frRate: 10, frRateSlider: 10, frMonths: 36, frMonthsSlider: 36
  }, calculate);

  calculate();
})();
