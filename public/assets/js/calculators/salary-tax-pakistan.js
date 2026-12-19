(function initPakistanSalaryTax() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  let taxConfig = {
    taxYear: '2026-27',
    lastReviewed: '2026-12-08',
    surcharge: { thresholdAnnual: 0, ratePercent: 0 },
    slabs: [
      { min: 0, max: 600000, fixedTax: 0, ratePercent: 0 },
      { min: 600000, max: 1200000, fixedTax: 0, ratePercent: 1 },
      { min: 1200000, max: 2200000, fixedTax: 6000, ratePercent: 11 },
      { min: 2200000, max: 3200000, fixedTax: 116000, ratePercent: 20 },
      { min: 3200000, max: 4100000, fixedTax: 316000, ratePercent: 25 },
      { min: 4100000, max: 5600000, fixedTax: 541000, ratePercent: 29 },
      { min: 5600000, max: 7000000, fixedTax: 976000, ratePercent: 32 },
      { min: 7000000, max: null, fixedTax: 1424000, ratePercent: 35 }
    ]
  };

  function updateSourceNote() {
    const sourceNote = document.getElementById('taxSourceNote');
    if (sourceNote) {
      sourceNote.textContent = `Dataset: FBR Tax Year ${taxConfig.taxYear} (Finance Act 2026) • Reviewed: ${taxConfig.lastReviewed}`;
    }
  }
  updateSourceNote();

  function computeAnnualTax(annualTaxable) {
    if (annualTaxable <= 0) return 0;
    const slab = taxConfig.slabs.find(
      (s) => annualTaxable > s.min && (s.max === null || annualTaxable <= s.max)
    );
    if (!slab) return 0;

    let tax = slab.fixedTax + ((annualTaxable - slab.min) * slab.ratePercent) / 100;

    if (
      taxConfig.surcharge &&
      taxConfig.surcharge.ratePercent > 0 &&
      annualTaxable > taxConfig.surcharge.thresholdAnnual
    ) {
      tax += (tax * taxConfig.surcharge.ratePercent) / 100;
    }
    return tax;
  }

  function calculate() {
    const period = document.getElementById('payPeriod').value;
    const v = U.validateFields({
      rawSalary: ['salaryInput', { label: 'your salary', min: 0 }],
      monthlyExempt: ['exemptAllowance', { label: 'the exempt allowance', min: 0 }]
    });
    if (!v.ok) {
      return C.showError(v.error, [
        'resMonthlyNet', 'resMonthlyTax', 'resAnnualGross',
        'resAnnualTax', 'resAnnualNet', 'resEffectiveRate'
      ]);
    }
    C.clearError();
    const { rawSalary, monthlyExempt } = v.values;

    const rangeLabel = document.getElementById('salaryRangeLabel');
    if (rangeLabel) rangeLabel.textContent = U.formatCurrency(rawSalary, 'PKR', 0);

    const annualGross = period === 'monthly' ? rawSalary * 12 : rawSalary;
    const monthlyGross = annualGross / 12;
    const annualExempt = monthlyExempt * 12;
    const annualTaxable = Math.max(0, annualGross - annualExempt);

    const annualTax = computeAnnualTax(annualTaxable);
    const monthlyTax = annualTax / 12;
    const annualNet = Math.max(0, annualGross - annualTax);
    const monthlyNet = Math.max(0, monthlyGross - monthlyTax);
    const effectiveRate = annualGross > 0 ? (annualTax / annualGross) * 100 : 0;

    document.getElementById('resMonthlyNet').textContent = U.formatCurrency(monthlyNet, 'PKR', 0);
    document.getElementById('resMonthlyTax').textContent = U.formatCurrency(monthlyTax, 'PKR', 0);
    document.getElementById('resAnnualGross').textContent = U.formatCurrency(annualGross, 'PKR', 0);
    document.getElementById('resAnnualTax').textContent = U.formatCurrency(annualTax, 'PKR', 0);
    document.getElementById('resAnnualNet').textContent = U.formatCurrency(annualNet, 'PKR', 0);
    document.getElementById('resEffectiveRate').textContent = `${U.formatNumber(effectiveRate, 2)}%`;
  }

  C.bindSlider('salaryInput', 'salarySlider', calculate);
  C.onAnyChange(calculate);

  C.bindCopy('copyTaxResult', () => {
    const net = document.getElementById('resMonthlyNet').textContent;
    const tax = document.getElementById('resMonthlyTax').textContent;
    const gross = document.getElementById('resAnnualGross').textContent;
    return `SitPanda PK Salary Tax (${taxConfig.taxYear})\nAnnual Gross: ${gross}\nMonthly Tax: ${tax}\nNet Monthly Pay: ${net}\nhttps://sitpanda.com/finance/salary-tax-pakistan/`;
  });

  C.bindReset(
    'resetTaxForm',
    { payPeriod: 'monthly', salaryInput: 150000, salarySlider: 150000, exemptAllowance: 0 },
    calculate
  );

  // Bind and calculate immediately with the embedded fallback slabs so the
  // tool works instantly; refresh from the versioned dataset when it loads.
  calculate();
  U.loadData('tax-slabs-pk.json')
    .then((data) => {
      if (data && Array.isArray(data.slabs)) {
        taxConfig = data;
        updateSourceNote();
        calculate();
      }
    })
    .catch(() => {});
})();
