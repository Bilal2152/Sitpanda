(function initCompoundInterestCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  function calculate() {
    const currency = document.getElementById('ciCurrency').value;
    ['pfxCiPrincipal', 'pfxCiMonthly'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = currency;
    });

    const v = U.validateFields({
      principal: ['ciPrincipal', { label: 'the initial deposit', min: 0 }],
      monthlyAdd: ['ciMonthlyAdd', { label: 'the monthly contribution', min: 0 }],
      annualRate: ['ciRate', { label: 'the annual return rate', min: 0, max: 50 }],
      years: ['ciYears', { label: 'the investment period in years', min: 0, minExclusive: true, max: 50 }]
    });
    if (!v.ok) {
      return C.showError(v.error, [
        'resCiFutureValue', 'resCiInitial', 'resCiContributions',
        'resCiTotalPrincipal', 'resCiInterestEarned', 'resCiApy'
      ]);
    }
    const { principal, monthlyAdd, annualRate, years } = v.values;
    const term = U.termMonths(years, 'the investment period');
    if (term.error) {
      return C.showError(term.error, [
        'resCiFutureValue', 'resCiInitial', 'resCiContributions',
        'resCiTotalPrincipal', 'resCiInterestEarned', 'resCiApy'
      ]);
    }
    const compFreq = Math.max(1, U.num(document.getElementById('ciCompoundFreq').value, 12));

    const pLabel = document.getElementById('ciPrincipalLabel');
    if (pLabel) pLabel.textContent = U.formatCurrency(principal, currency, 0);

    const mLabel = document.getElementById('ciMonthlyLabel');
    if (mLabel) mLabel.textContent = `${U.formatCurrency(monthlyAdd, currency, 0)} / mo`;

    const rLabel = document.getElementById('ciRateLabel');
    if (rLabel) rLabel.textContent = `${U.formatNumber(annualRate, 1)}%`;

    const yLabel = document.getElementById('ciYearsLabel');
    if (yLabel) yLabel.textContent = `${Number(years.toFixed(2))} ${years === 1 ? 'Year' : 'Years'}`;

    const r = annualRate / 100;
    const totalMonths = term.months;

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
    if (!U.isFiniteResult(futureValue, totalContributions, totalPrincipal, interestEarned, apy)) {
      return C.showError(U.OVERFLOW_ERROR, [
        'resCiFutureValue', 'resCiInitial', 'resCiContributions',
        'resCiTotalPrincipal', 'resCiInterestEarned', 'resCiApy'
      ]);
    }
    C.clearError();

    document.getElementById('resCiFutureValue').textContent = U.formatCurrency(futureValue, currency, 0);
    document.getElementById('resCiInitial').textContent = U.formatCurrency(principal, currency, 0);
    document.getElementById('resCiContributions').textContent = U.formatCurrency(totalContributions, currency, 0);
    document.getElementById('resCiTotalPrincipal').textContent = U.formatCurrency(totalPrincipal, currency, 0);
    document.getElementById('resCiInterestEarned').textContent = U.formatCurrency(interestEarned, currency, 0);
    document.getElementById('resCiApy').textContent = `${U.formatNumber(apy, 2)}%`;
    C.showWorking([
      `Monthly growth rate = (1 + ${U.formatNumber(r, 4)} ÷ ${compFreq})^(${compFreq} ÷ 12) − 1 = ${U.formatNumber(effectiveMonthlyRate, 6)}; months = ${totalMonths}`,
      `Initial deposit grows to ${U.formatCurrency(principal, currency, 0)} × (1 + ${U.formatNumber(effectiveMonthlyRate, 6)})^${totalMonths} = ${U.formatCurrency(fvPrincipal, currency, 0)}`,
      `Monthly contributions of ${U.formatCurrency(monthlyAdd, currency, 0)} grow to ${U.formatCurrency(fvContributions, currency, 0)}`,
      `Future value = ${U.formatCurrency(fvPrincipal, currency, 0)} + ${U.formatCurrency(fvContributions, currency, 0)} = ${U.formatCurrency(futureValue, currency, 0)}; interest earned = ${U.formatCurrency(futureValue, currency, 0)} − ${U.formatCurrency(totalPrincipal, currency, 0)} invested = ${U.formatCurrency(interestEarned, currency, 0)}`
    ]);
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
      ciCurrency: 'USD',
      ciPrincipal: 10000,
      ciPrincipalSlider: 10000,
      ciMonthlyAdd: 500,
      ciMonthlySlider: 500,
      ciRate: 8,
      ciRateSlider: 8,
      ciYears: 20,
      ciYearsSlider: 20,
      ciCompoundFreq: '12'
    },
    calculate
  );

  calculate();
})();
