(function initTipCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const IDS = ['resTipPerPerson', 'resTipAmount', 'resTipTax', 'resTipTotal'];
  const money = (n) => U.formatCurrency(n, document.getElementById('tipCurrency').value || 'USD', 2);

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
    const noteEl = document.getElementById('tipSplitNote');
    if (noteEl) { noteEl.textContent = ''; noteEl.hidden = true; }
    const pfx = document.getElementById('tipCurr1');
    if (pfx) pfx.textContent = document.getElementById('tipCurrency').value || 'USD';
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
    // Cent-exact split: when the total does not divide evenly, the
    // rounded per-person figure times the headcount misses the total
    // by a few cents (33.33 x 3 = 99.99, not 100.00). Allocate the
    // remainder cents largest-remainder style and say who pays what.
    if (noteEl && document.getElementById('tipRound').value !== 'up' && people > 1) {
      const totalCents = Math.round(total * 100);
      const baseCents = Math.floor(totalCents / people);
      const extraPeople = totalCents - baseCents * people;
      if (extraPeople > 0) {
        noteEl.textContent = `Cent-exact split: ${extraPeople} ${extraPeople === 1 ? 'person pays' : 'people pay'} ${money((baseCents + 1) / 100)} and ${people - extraPeople} ${people - extraPeople === 1 ? 'pays' : 'pay'} ${money(baseCents / 100)}, so the shares sum to ${money(totalCents / 100)} exactly.`;
        noteEl.hidden = false;
      }
    }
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
