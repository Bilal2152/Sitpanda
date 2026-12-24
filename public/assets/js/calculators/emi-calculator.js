(function initEmiCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const RESULT_IDS = [
    'resEmiMonthly', 'resEmiPrincipal', 'resEmiInterest',
    'resEmiTotal', 'resEmiInterestShare', 'resEmiMonths'
  ];
  const COMPARE_KEYS = ['Monthly', 'Interest', 'Total', 'Share', 'Months'];

  // Validate one EMI scenario's tenure exactly as the main calculator
  // always has: whole months, decimal years only when they convert to
  // whole months, caps 50 years / 600 months. Returns {months,error}.
  function tenureMonths(rawTenure, tenureUnit, label) {
    if (tenureUnit !== 'years' && !Number.isInteger(rawTenure)) {
      return { months: NaN, error: `${label} in months must be a whole number.` };
    }
    let totalMonths;
    if (tenureUnit === 'years') {
      const term = U.termMonths(rawTenure, label);
      if (term.error) return { months: NaN, error: term.error };
      totalMonths = term.months;
    } else {
      totalMonths = rawTenure;
    }
    if (rawTenure > (tenureUnit === 'years' ? 50 : 600)) {
      return {
        months: NaN,
        error:
          tenureUnit === 'years'
            ? `${label} must be at most 50 years.`
            : `${label} must be at most 600 months.`
      };
    }
    return { months: totalMonths, error: null };
  }

  function computeScenario({ principal, annualRate, totalMonths }) {
    const monthlyRate = annualRate / 100 / 12;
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
    return { emi, totalPayable, totalInterest, interestShare, totalMonths };
  }

  let compare = { isOn: () => false };
  let lastVerdict = '';

  function blankCompare(message) {
    COMPARE_KEYS.forEach((key) => {
      ['A', 'B', 'D'].forEach((side) => {
        const el = document.getElementById(`cmpEmi${side}${key}`);
        if (el) el.textContent = '—';
      });
    });
    const verdict = document.getElementById('cmpEmiVerdict');
    if (verdict) verdict.textContent = '';
    lastVerdict = '';
    const err = document.getElementById('cmpEmiError');
    if (err) {
      err.textContent = message || '';
      err.style.display = message ? 'block' : 'none';
    }
  }

  function renderCompare(a, currency, tenureUnit) {
    const panel = document.getElementById('cmpEmiPanel');
    if (panel) panel.hidden = !compare.isOn();
    const pfx = document.getElementById('cmpEmiPfxPrincipal');
    if (pfx) pfx.textContent = currency;
    const suffix = document.getElementById('cmpEmiTenureSuffix');
    if (suffix) suffix.textContent = tenureUnit === 'years' ? 'Years' : 'Months';
    if (!compare.isOn()) return;
    if (!a) {
      blankCompare('Fix Scenario A above to see the comparison.');
      return;
    }
    const v = U.validateFields({
      principal: ['cmpEmiPrincipal', { label: 'the Scenario B financed amount', min: 0, minExclusive: true }],
      annualRate: ['cmpEmiRate', { label: 'the Scenario B interest rate (0% is allowed)', min: 0, max: 50 }],
      rawTenure: ['cmpEmiTenure', { label: 'the Scenario B loan tenure', min: 0, minExclusive: true }]
    });
    if (!v.ok) {
      blankCompare(v.error.charAt(0).toUpperCase() + v.error.slice(1));
      return;
    }
    const tenure = tenureMonths(v.values.rawTenure, tenureUnit, 'The Scenario B loan tenure');
    if (tenure.error) {
      blankCompare(tenure.error);
      return;
    }
    const b = computeScenario({ ...v.values, totalMonths: tenure.months });
    if (!U.isFiniteResult(b.emi, b.totalPayable, b.totalInterest, b.interestShare)) {
      blankCompare(U.OVERFLOW_ERROR);
      return;
    }
    const err = document.getElementById('cmpEmiError');
    if (err) { err.textContent = ''; err.style.display = 'none'; }

    const money = (x) => U.formatCurrency(x, currency, 0);
    const pct = (x) => `${U.formatNumber(x, 2)}%`;
    const monthsFmt = (x) => `${U.formatNumber(x, 0)} months`;
    const rows = {
      Monthly: [a.emi, b.emi, money],
      Interest: [a.totalInterest, b.totalInterest, money],
      Total: [a.totalPayable, b.totalPayable, money],
      Share: [a.interestShare, b.interestShare, pct],
      Months: [a.totalMonths, b.totalMonths, monthsFmt]
    };
    COMPARE_KEYS.forEach((key) => {
      const [av, bv, fmt] = rows[key];
      document.getElementById(`cmpEmiA${key}`).textContent = fmt(av);
      document.getElementById(`cmpEmiB${key}`).textContent = fmt(bv);
      document.getElementById(`cmpEmiD${key}`).textContent =
        key === 'Share'
          ? C.formatDelta(bv - av, (x) => `${U.formatNumber(x, 2)} pts`)
          : C.formatDelta(bv - av, fmt);
    });

    const monthlyDelta = b.emi - a.emi;
    const interestDelta = b.totalInterest - a.totalInterest;
    const monthlyPart =
      Math.abs(monthlyDelta) < 0.5
        ? 'Scenario B has the same monthly EMI as Scenario A'
        : `Scenario B costs ${money(Math.abs(monthlyDelta))} ${monthlyDelta > 0 ? 'more' : 'less'} per month`;
    const interestPart =
      Math.abs(interestDelta) < 0.5
        ? 'with the same total interest'
        : `${interestDelta < 0 ? 'and saves' : 'and costs'} ${money(Math.abs(interestDelta))} ${interestDelta < 0 ? 'in' : 'more in'} total interest`;
    lastVerdict = `${monthlyPart} ${interestPart}.`;
    document.getElementById('cmpEmiVerdict').textContent = lastVerdict;
  }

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
      renderCompare(null, currency, tenureUnit);
      return C.showError(v.error, RESULT_IDS);
    }
    const { principal, annualRate, rawTenure } = v.values;
    const tenure = tenureMonths(rawTenure, tenureUnit, 'The loan tenure');
    if (tenure.error) {
      renderCompare(null, currency, tenureUnit);
      return C.showError(tenure.error, RESULT_IDS);
    }
    const totalMonths = tenure.months;
    const a = computeScenario({ principal, annualRate, totalMonths });
    if (!U.isFiniteResult(a.emi, a.totalPayable, a.totalInterest, a.interestShare)) {
      renderCompare(null, currency, tenureUnit);
      return C.showError(U.OVERFLOW_ERROR, RESULT_IDS);
    }
    C.clearError();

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

    document.getElementById('resEmiMonthly').textContent = U.formatCurrency(a.emi, currency, 0);
    document.getElementById('resEmiPrincipal').textContent = U.formatCurrency(principal, currency, 0);
    document.getElementById('resEmiInterest').textContent = U.formatCurrency(a.totalInterest, currency, 0);
    document.getElementById('resEmiTotal').textContent = U.formatCurrency(a.totalPayable, currency, 0);
    document.getElementById('resEmiInterestShare').textContent = `${U.formatNumber(a.interestShare, 2)}%`;
    document.getElementById('resEmiMonths').textContent = `${totalMonths} ${totalMonths === 1 ? 'Month' : 'Months'}`;

    const emiRate = annualRate / 100 / 12;
    C.showWorking([
      `Monthly rate r = ${U.formatNumber(annualRate, 2)}% ÷ 12 = ${U.formatNumber(emiRate, 6)}; installments n = ${totalMonths}`,
      emiRate === 0
        ? `EMI = ${U.formatCurrency(principal, currency, 0)} ÷ ${totalMonths} = ${U.formatCurrency(a.emi, currency, 2)}`
        : `EMI = P × r(1+r)^n ÷ ((1+r)^n − 1) with P = ${U.formatCurrency(principal, currency, 0)} = ${U.formatCurrency(a.emi, currency, 2)}`,
      `Total payable = ${U.formatCurrency(a.emi, currency, 2)} × ${totalMonths} = ${U.formatCurrency(a.totalPayable, currency, 0)}`,
      `Total interest = ${U.formatCurrency(a.totalPayable, currency, 0)} − ${U.formatCurrency(principal, currency, 0)} = ${U.formatCurrency(a.totalInterest, currency, 0)} (${U.formatNumber(a.interestShare, 2)}% of total payable)`
    ]);
    renderCompare(a, currency, tenureUnit);
  }

  function copyAToB() {
    const pairs = [
      ['emiPrincipal', 'cmpEmiPrincipal'],
      ['emiRate', 'cmpEmiRate'],
      ['emiTenure', 'cmpEmiTenure']
    ];
    pairs.forEach(([from, to]) => {
      document.getElementById(to).value = document.getElementById(from).value;
    });
  }

  compare = C.bindCompare({
    toggleId: 'cmpEmiOn',
    panelId: 'cmpEmiPanel',
    copyButtonId: 'cmpEmiCopyA',
    fieldIdsB: ['cmpEmiPrincipal', 'cmpEmiRate', 'cmpEmiTenure'],
    // First open: mirror A with a 2-point lower rate — comparing two
    // lender offers on the same tenure.
    seedB() {
      copyAToB();
      const aRate = parseFloat(document.getElementById('emiRate').value);
      if (Number.isFinite(aRate)) {
        document.getElementById('cmpEmiRate').value =
          Math.max(0, Math.round((aRate - 2) * 10) / 10);
      }
    },
    copyA: copyAToB
  });

  C.bindSlider('emiPrincipal', 'emiPrincipalSlider', calculate);
  C.bindSlider('emiRate', 'emiRateSlider', calculate);
  C.bindSlider('emiTenure', 'emiTenureSlider', calculate);
  C.onAnyChange(calculate);

  C.bindCopy('copyEmiResult', () => {
    const emi = document.getElementById('resEmiMonthly').textContent;
    const interest = document.getElementById('resEmiInterest').textContent;
    const total = document.getElementById('resEmiTotal').textContent;
    const months = document.getElementById('resEmiMonths').textContent;
    const compareLine =
      compare.isOn() && lastVerdict ? `\nComparison: ${lastVerdict}` : '';
    return `SitPanda EMI Calculation (${months})\nMonthly EMI: ${emi}\nTotal Interest: ${interest}\nTotal Payable: ${total}${compareLine}\nhttps://sitpanda.com/finance/emi-calculator/`;
  });

  C.bindReset(
    'resetEmiForm',
    {
      emiCurrency: 'USD',
      emiPrincipal: 25000,
      emiPrincipalSlider: 25000,
      emiRate: 11,
      emiRateSlider: 11,
      emiTenureUnit: 'months',
      emiTenure: 60,
      emiTenureSlider: 60,
      cmpEmiOn: false,
      cmpEmiPrincipal: 25000,
      cmpEmiRate: 9,
      cmpEmiTenure: 60
    },
    calculate
  );

  calculate();
})();
