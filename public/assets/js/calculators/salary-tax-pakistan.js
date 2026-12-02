(async function initPakistanSalaryTax() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  let taxConfig = {
    taxYear: '2026-27',
    lastReviewed: '2026-12-02',
    surcharge: { thresholdAnnual: 10000000, ratePercent: 10 },
    slabs: [
      { min: 0, max: 600000, fixedTax: 0, ratePercent: 0 },
      { min: 600000, max: 1200000, fixedTax: 0, ratePercent: 5 },
      { min: 1200000, max: 2200000, fixedTax: 30000, ratePercent: 15 },
      { min: 2200000, max: 3200000, fixedTax: 180000, ratePercent: 25 },
      { min: 3200000, max: 4100000, fixedTax: 430000, ratePercent: 30 },
      { min: 4100000, max: null, fixedTax: 700000, ratePercent: 35 }
    ]
  };

  try {
    taxConfig = await U.loadData('tax-slabs-pk.json');
  } catch (_) {}

  const sourceNote = document.getElementById('taxSourceNote');
  if (sourceNote) {
    sourceNote.textContent = `Dataset: FBR Tax Year ${taxConfig.taxYear} • Reviewed: ${taxConfig.lastReviewed}`;
  }

  function computeAnnualTax(annualTaxable) {
    if (annualTaxable <= 0) return 0;
    const slab = taxConfig.slabs.find(
      (s) => annualTaxable > s.min && (s.max === null || annualTaxable <= s.max)
    );
    if (!slab) return 0;

    let tax = slab.fixedTax + ((annualTaxable - slab.min) * slab.ratePercent) / 100;

    if (
      taxConfig.surcharge &&
      annualTaxable > taxConfig.surcharge.thresholdAnnual
    ) {
      tax += (tax * taxConfig.surcharge.ratePercent) / 100;
    }
    return tax;
  }

  function calculate() {
    const period = document.getElementById('payPeriod').value;
    const rawSalary = Math.max(0, U.num(document.getElementById('salaryInput').value, 0));
    const monthlyExempt = Math.max(0, U.num(document.getElementById('exemptAllowance').value, 0));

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
    return `SitPanda PK Salary Tax (${taxConfig.taxYear})\nAnnual Gross: ${gross}\nMonthly Tax: ${tax}\nNet Monthly Pay: ${net}\nhttps://sitpanda.com/pakistan/salary-tax-pakistan/`;
  });

  C.bindReset(
    'resetTaxForm',
    { payPeriod: 'monthly', salaryInput: 150000, salarySlider: 150000, exemptAllowance: 0 },
    calculate
  );

  calculate();
})();
