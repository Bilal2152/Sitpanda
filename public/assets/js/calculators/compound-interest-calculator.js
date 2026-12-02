(function initCompoundInterestCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  function calculate() {
    const currency = document.getElementById('ciCurrency').value;
    ['pfxCiPrincipal', 'pfxCiMonthly'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = currency;
    });

    const principal = Math.max(0, U.num(document.getElementById('ciPrincipal').value, 0));
    const monthlyAdd = Math.max(0, U.num(document.getElementById('ciMonthlyAdd').value, 0));
    const annualRate = Math.max(0, U.num(document.getElementById('ciRate').value, 0));
    const years = Math.max(1, U.num(document.getElementById('ciYears').value, 10));
    const compFreq = Math.max(1, U.num(document.getElementById('ciCompoundFreq').value, 12));

    const pLabel = document.getElementById('ciPrincipalLabel');
    if (pLabel) pLabel.textContent = U.formatCurrency(principal, currency, 0);

    const mLabel = document.getElementById('ciMonthlyLabel');
    if (mLabel) mLabel.textContent = `${U.formatCurrency(monthlyAdd, currency, 0)} / mo`;

    const rLabel = document.getElementById('ciRateLabel');
    if (rLabel) rLabel.textContent = `${U.formatNumber(annualRate, 1)}%`;

    const yLabel = document.getElementById('ciYearsLabel');
    if (yLabel) yLabel.textContent = `${U.formatNumber(years, 0)} Years`;

    const r = annualRate / 100;
    const totalMonths = Math.round(years * 12);

    // Effective annual yield (APY)
    const apy = r > 0 ? (Math.pow(1 + r / compFreq, compFreq) - 1) * 100 : 0;

    // Effective monthly rate aligned with compounding frequency
    const effectiveMonthlyRate = r > 0 ? Math.pow(1 + r / compFreq, compFreq / 12) - 1 : 0;

    const fvPrincipal = principal * Math.pow(1 + effectiveMonthlyRate, totalMonths);
    const fvContributions =
      effectiveMonthlyRate === 0
        ? monthlyAdd * totalMonths
        : monthlyAdd * ((Math.pow(1 + effectiveMonthlyRate, totalMonths) - 1) / effectiveMonthlyRate);

    const futureValue = fvPrincipal + fvContributions;
    const totalContributions = monthlyAdd * totalMonths;
    const totalPrincipal = principal + totalContributions;
    const interestEarned = Math.max(0, futureValue - totalPrincipal);

    document.getElementById('resCiFutureValue').textContent = U.formatCurrency(futureValue, currency, 0);
    document.getElementById('resCiInitial').textContent = U.formatCurrency(principal, currency, 0);
    document.getElementById('resCiContributions').textContent = U.formatCurrency(totalContributions, currency, 0);
    document.getElementById('resCiTotalPrincipal').textContent = U.formatCurrency(totalPrincipal, currency, 0);
    document.getElementById('resCiInterestEarned').textContent = U.formatCurrency(interestEarned, currency, 0);
    document.getElementById('resCiApy').textContent = `${U.formatNumber(apy, 2)}%`;
  }

  C.bindSlider('ciPrincipal', 'ciPrincipalSlider', calculate);
  C.bindSlider('ciMonthlyAdd', 'ciMonthlySlider', calculate);
  C.bindSlider('ciRate', 'ciRateSlider', calculate);
  C.bindSlider('ciYears', 'ciYearsSlider', calculate);
  C.onAnyChange(calculate);

  C.bindCopy('copyCiResult', () => {
    const fv = document.getElementById('resCiFutureValue').textContent;
    const contrib = document.getElementById('resCiTotalPrincipal').textContent;
    const earned = document.getElementById('resCiInterestEarned').textContent;
    return `SitPanda Compound Interest Projection\nTotal Invested: ${contrib}\nInterest Earned: ${earned}\nFuture Value: ${fv}\nhttps://sitpanda.com/finance/compound-interest-calculator/`;
  });

  C.bindReset(
    'resetCiForm',
    {
      ciCurrency: 'PKR',
      ciPrincipal: 100000,
      ciPrincipalSlider: 100000,
      ciMonthlyAdd: 10000,
      ciMonthlySlider: 10000,
      ciRate: 12,
      ciRateSlider: 12,
      ciYears: 10,
      ciYearsSlider: 10,
      ciCompoundFreq: '12'
    },
    calculate
  );

  calculate();
})();
