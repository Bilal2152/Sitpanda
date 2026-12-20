(function initIncomeTax() {
  const U = window.SitPandaUtils, C = window.SitPandaCalc;
  const IDS = ['resTaxTax','resTaxTaxable','resTaxEffective','resTaxMarginal','resTaxTakeHome'];
  function calculate() {
    const cur = document.getElementById('taxCurrency').value || 'USD';
    ['pfxTaxIncome','pfxTaxDeductions'].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = cur; });
    const v = U.validateFields({
      income: ['taxIncome', { label: 'the annual income (0 is allowed)', min: 0 }],
      deductions: ['taxDeductions', { label: 'deductions (0 is allowed)', min: 0 }]
    });
    if (!v.ok) return C.showError(v.error, IDS);
    const lines = document.getElementById('taxBrackets').value.split('\n').map((s) => s.trim()).filter(Boolean);
    const brackets = [];
    for (let i = 0; i < lines.length; i++) {
      const parts = lines[i].replace(/,/g, '').split(/\s+/);
      const threshold = Number(parts[0]), rate = Number(parts[1]);
      if (parts.length !== 2 || !Number.isFinite(threshold) || !Number.isFinite(rate) || threshold < 0 || rate < 0 || rate > 100) {
        return C.showError(`Bracket line ${i + 1} ("${lines[i]}") is not valid — use: threshold rate, for example "40000 20".`, IDS);
      }
      brackets.push({ threshold, rate });
    }
    if (!brackets.length) return C.showError('Enter at least one tax bracket, for example "0 0".', IDS);
    brackets.sort((a, b) => a.threshold - b.threshold);
    if (brackets[0].threshold !== 0) return C.showError('The first bracket must start at threshold 0 so all income is covered.', IDS);
    for (let i = 1; i < brackets.length; i++) {
      if (brackets[i].threshold === brackets[i - 1].threshold) {
        return C.showError(`Bracket threshold ${brackets[i].threshold} is entered twice — each threshold can start only one rate.`, IDS);
      }
    }
    const { income, deductions } = v.values;
    const taxable = Math.max(0, income - deductions);
    let tax = 0;
    for (let i = 0; i < brackets.length; i++) {
      const start = brackets[i].threshold;
      const end = i + 1 < brackets.length ? brackets[i + 1].threshold : Infinity;
      if (taxable > start) tax += (Math.min(taxable, end) - start) * brackets[i].rate / 100;
    }
    // Marginal rate = rate on the NEXT unit of income (page FAQ). At
    // taxable income exactly on a threshold the next unit falls in the
    // bracket starting there (taxable 40,000 -> 20%, not 10%). While
    // deductions still exceed income, the next unit is fully deducted.
    let marginal = 0;
    if (income >= deductions) {
      marginal = brackets[0].rate;
      for (const b of brackets) if (taxable >= b.threshold) marginal = b.rate;
    }
    const effective = income > 0 ? tax / income * 100 : 0;
    if (!U.isFiniteResult(taxable, tax, effective, income - tax)) {
      return C.showError(U.OVERFLOW_ERROR, IDS);
    }
    C.clearError();
    document.getElementById('resTaxTax').textContent = U.formatCurrency(tax, cur, 0);
    document.getElementById('resTaxTaxable').textContent = U.formatCurrency(taxable, cur, 0);
    document.getElementById('resTaxEffective').textContent = `${U.formatNumber(effective, 2)}%`;
    document.getElementById('resTaxMarginal').textContent = `${marginal}%`;
    document.getElementById('resTaxTakeHome').textContent = U.formatCurrency(income - tax, cur, 0);
  }
  C.onAnyChange(calculate);
  C.bindCopy('copyTaxResult', () => `SitPanda Income Tax Estimate\nTax: ${document.getElementById('resTaxTax').textContent}\nTake-home: ${document.getElementById('resTaxTakeHome').textContent}\nhttps://sitpanda.com/finance/income-tax-calculator/`);
  C.bindReset('resetTaxForm', { taxCurrency: 'USD', taxIncome: 80000, taxDeductions: 10000, taxBrackets: '0 0\n10000 10\n40000 20\n100000 30' }, calculate);
  calculate();
})();
