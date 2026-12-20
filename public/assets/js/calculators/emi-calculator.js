(function initEmiCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  function calculate() {
    const currency = document.getElementById('emiCurrency').value;
    const pfxEl = document.getElementById('pfxEmiPrincipal');
    if (pfxEl) pfxEl.textContent = currency;

    const tenureUnit = document.getElementById('emiTenureUnit').value;
    const v = U.validateFields({
      principal: ['emiPrincipal', { label: 'the financed amount', min: 0, minExclusive: true }],
      annualRate: ['emiRate', { label: 'the interest rate (0% is allowed)', min: 0, max: 50 }],
      rawTenure: ['emiTenure', { label: 'the loan tenure', min: 0, minExclusive: true }]
    });
    if (!v.ok) {
      return C.showError(v.error, [
        'resEmiMonthly', 'resEmiPrincipal', 'resEmiInterest',
        'resEmiTotal', 'resEmiInterestShare', 'resEmiMonths'
      ]);
    }
    const { principal, annualRate, rawTenure } = v.values;
    // Tenure in months must be whole (no silent 36.5 -> 37 rounding);
    // decimal years are fine and convert to whole months.
    if (tenureUnit !== 'years' && !Number.isInteger(rawTenure)) {
      return C.showError('The loan tenure in months must be a whole number.', [
        'resEmiMonthly', 'resEmiPrincipal', 'resEmiInterest',
        'resEmiTotal', 'resEmiInterestShare', 'resEmiMonths'
      ]);
    }
    // Years must convert to whole months, at least 1: 0.04y used to
    // round to 0 months and silently show USD 0.
    let totalMonths;
    if (tenureUnit === 'years') {
      const term = U.termMonths(rawTenure, 'the loan tenure');
      if (term.error) return C.showError(term.error, [
        'resEmiMonthly', 'resEmiPrincipal', 'resEmiInterest',
        'resEmiTotal', 'resEmiInterestShare', 'resEmiMonths'
      ]);
      totalMonths = term.months;
    } else {
      totalMonths = rawTenure;
    }
    if (rawTenure > (tenureUnit === 'years' ? 50 : 600)) {
      return C.showError(
        tenureUnit === 'years'
          ? 'The loan tenure must be at most 50 years.'
          : 'The loan tenure must be at most 600 months.',
        ['resEmiMonthly', 'resEmiPrincipal', 'resEmiInterest',
         'resEmiTotal', 'resEmiInterestShare', 'resEmiMonths']
      );
    }
    const monthlyRate = annualRate / 100 / 12;

    const principalLabel = document.getElementById('emiPrincipalLabel');
    if (principalLabel) principalLabel.textContent = U.formatCurrency(principal, currency, 0);

    const rateLabel = document.getElementById('emiRateLabel');
    if (rateLabel) rateLabel.textContent = `${U.formatNumber(annualRate, 1)}%`;

    const suffixEl = document.getElementById('emiTenureSuffix');
    if (suffixEl) suffixEl.textContent = tenureUnit === 'years' ? (rawTenure === 1 ? 'Year' : 'Years') : (rawTenure === 1 ? 'Month' : 'Months');

    const tenureLabel = document.getElementById('emiTenureLabel');
    if (tenureLabel) {
      tenureLabel.textContent =
        tenureUnit === 'years'
          ? `${Number(rawTenure.toFixed(2))} ${rawTenure === 1 ? 'Year' : 'Years'} (${totalMonths} ${totalMonths === 1 ? 'mo' : 'mos'})`
          : `${totalMonths} ${totalMonths === 1 ? 'Month' : 'Months'}`;
    }

    let emi = 0;
    if (principal > 0 && totalMonths > 0) {
      emi =
        monthlyRate === 0
          ? principal / totalMonths
          : (principal * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
            (Math.pow(1 + monthlyRate, totalMonths) - 1);
    }

    const totalPayable = emi * totalMonths;
    const totalInterest = Math.max(0, totalPayable - principal);
    const interestShare = totalPayable > 0 ? (totalInterest / totalPayable) * 100 : 0;
    if (!U.isFiniteResult(emi, totalPayable, totalInterest, interestShare)) {
      return C.showError(U.OVERFLOW_ERROR, [
        'resEmiMonthly', 'resEmiPrincipal', 'resEmiInterest',
        'resEmiTotal', 'resEmiInterestShare', 'resEmiMonths'
      ]);
    }
    C.clearError();

    document.getElementById('resEmiMonthly').textContent = U.formatCurrency(emi, currency, 0);
    document.getElementById('resEmiPrincipal').textContent = U.formatCurrency(principal, currency, 0);
    document.getElementById('resEmiInterest').textContent = U.formatCurrency(totalInterest, currency, 0);
    document.getElementById('resEmiTotal').textContent = U.formatCurrency(totalPayable, currency, 0);
    document.getElementById('resEmiInterestShare').textContent = `${U.formatNumber(interestShare, 2)}%`;
    document.getElementById('resEmiMonths').textContent = `${totalMonths} ${totalMonths === 1 ? 'Month' : 'Months'}`;
  }

  C.bindSlider('emiPrincipal', 'emiPrincipalSlider', calculate);
  C.bindSlider('emiRate', 'emiRateSlider', calculate);
  C.bindSlider('emiTenure', 'emiTenureSlider', calculate);
  C.onAnyChange(calculate);

  C.bindCopy('copyEmiResult', () => {
    const emi = document.getElementById('resEmiMonthly').textContent;
    const interest = document.getElementById('resEmiInterest').textContent;
    const total = document.getElementById('resEmiTotal').textContent;
    const months = document.getElementById('resEmiMonths').textContent;
    return `SitPanda EMI Calculation (${months})\nMonthly EMI: ${emi}\nTotal Interest: ${interest}\nTotal Payable: ${total}\nhttps://sitpanda.com/finance/emi-calculator/`;
  });

  C.bindReset(
    'resetEmiForm',
    {
      emiCurrency: 'USD',
      emiPrincipal: 500000,
      emiPrincipalSlider: 500000,
      emiRate: 16,
      emiRateSlider: 16,
      emiTenureUnit: 'months',
      emiTenure: 36,
      emiTenureSlider: 36
    },
    calculate
  );

  calculate();
})();
