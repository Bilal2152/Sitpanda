(function initTipCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const IDS = ['resTipPerPerson', 'resTipAmount', 'resTipTax', 'resTipTotal'];
  const money = (n) => `$${U.formatNumber(n, 2)}`;

  function calculate() {
    const v = U.validateFields({
      bill: ['tipBill', { label: 'the bill amount', min: 0, minExclusive: true }],
      tipPct: ['tipPercent', { label: 'the tip percentage', min: 0, max: 200 }],
      people: ['tipPeople', { label: 'the number of people', min: 1, max: 100, integer: true }],
      taxPct: ['tipTax', { label: 'the tax percentage', min: 0, max: 100 }]
    });
    if (!v.ok) return C.showError(v.error, IDS);
    if (!Number.isInteger(v.values.people)) {
      return C.showError('The number of people must be a whole number.', IDS);
    }
    const { bill, tipPct, people, taxPct } = v.values;
    const tip = bill * (tipPct / 100);
    const tax = bill * (taxPct / 100);
    const total = bill + tip + tax;
    let perPerson = total / people;
    if (document.getElementById('tipRound').value === 'up') perPerson = Math.ceil(perPerson);
    if (!U.isFiniteResult(tip, tax, total, perPerson)) {
      return C.showError(U.OVERFLOW_ERROR, IDS);
    }
    C.clearError();
    document.getElementById('resTipPerPerson').textContent = money(perPerson);
    document.getElementById('resTipAmount').textContent = money(tip);
    document.getElementById('resTipTax').textContent = money(tax);
    document.getElementById('resTipTotal').textContent = money(total);
  }

  C.onAnyChange(calculate);
  C.bindCopy('copyTipResult', () => {
    const t = (id) => document.getElementById(id).textContent;
    return `SitPanda Tip & Bill Split\nPer Person: ${t('resTipPerPerson')}\nTip: ${t('resTipAmount')}\nTotal: ${t('resTipTotal')}\nhttps://sitpanda.com/everyday/tip-calculator/`;
  });
  C.bindReset('resetTipForm', { tipBill: 100, tipPercent: 15, tipPeople: 4, tipTax: 0, tipRound: 'none' }, calculate);
  calculate();
})();
