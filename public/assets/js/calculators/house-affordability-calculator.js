(function initHouseAffordabilityCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const RESULT_IDS = ['resHaVerdict','resHaPrice','resHaLoan','resHaDown','resHaPI','resHaTax','resHaInsHoa','resHaPmi','resHaTotal','resHaDti','resHaCash','resHaNote'];
  const num = (x, d = 2) => U.formatNumber(x, d);
  const money = (x) => `USD ${num(x)}`;
  const trim = (x) => num(x, 2).replace(/\.?0+$/, '');
  function fail(msg) {
    const body = document.getElementById('haTableBody');
    if (body) body.innerHTML = '';
    return C.showError(msg, RESULT_IDS);
  }
  // Solve max price P from a monthly housing budget B.
  // H(P) = (P-D)*a + P*t + F + PMI, a = annuity factor per unit loan,
  // t = tax rate/12, F = insurance + HOA, PMI = (P-D)*p when D/P < 20%.
  // PMI switches off exactly at P = 5D, which makes H jump there: if the
  // budget sits inside that jump, the true maximum is P = 5D itself.
  function solvePrice(B, D, a, t, F, p) {
    const pNo = (B - F + D * a) / (a + t);
    if (p <= 0 || (D > 0 && D / pNo >= 0.2)) return { price: pNo, pmiApplies: false, threshold: false };
    const pPmi = (B - F + D * (a + p)) / (a + t + p);
    if (D === 0 || pPmi > 5 * D) return { price: pPmi, pmiApplies: true, threshold: false };
    return { price: 5 * D, pmiApplies: false, threshold: true };
  }
  function calculate() {
    const mode = document.getElementById('haMode').value;
    const v = U.validateFields({
      income: ['haIncome', { label: 'your gross annual income', min: 0.01 }],
      debts: ['haDebts', { label: 'your other monthly debts', min: 0 }],
      budget: ['haBudget', { label: 'your monthly housing budget', min: 0.01 }],
      front: ['haFront', { label: 'the housing ratio', min: 0.01, max: 100 }],
      back: ['haBack', { label: 'the total-debt ratio', min: 0.01, max: 100 }],
      down: ['haDown', { label: 'your down payment cash', min: 0 }],
      rate: ['haRate', { label: 'the mortgage rate', min: 0, max: 50 }],
      years: ['haYears', { label: 'the loan term in years', min: 1, max: 50 }],
      taxPct: ['haTaxPct', { label: 'the property tax rate', min: 0, max: 20 }],
      insurance: ['haInsurance', { label: 'monthly home insurance', min: 0 }],
      hoa: ['haHoa', { label: 'monthly HOA / service charges', min: 0 }],
      pmiPct: ['haPmiPct', { label: 'the mortgage insurance rate', min: 0, max: 10 }],
      closingPct: ['haClosingPct', { label: 'closing costs', min: 0, max: 30 }]
    });
    if (!v.ok) return fail(v.error);
    const { income, debts, budget, front, back, down, rate, years, taxPct, insurance, hoa, pmiPct, closingPct } = v.values;
    if (back < front) return fail('The total-debt ratio is normally at least the housing ratio — check the two percentages (28 and 36 are the common guideline).');
    const monthlyIncome = income / 12;
    const frontCap = monthlyIncome * front / 100;
    const backCap = monthlyIncome * back / 100 - debts;
    let B; let limiting;
    if (mode === 'budget') { B = budget; limiting = 'your fixed monthly budget'; }
    else if (frontCap <= backCap) { B = frontCap; limiting = `the ${trim(front)}% housing ratio`; }
    else { B = backCap; limiting = `the ${trim(back)}% total-debt ratio after your other debts`; }
    if (B <= 0) return fail('Your other monthly debts already use the whole total-debt allowance, so no housing payment fits these ratios. Lower the debts, or use the fixed-budget mode with a payment you can truly sustain.');
    const F = insurance + hoa;
    if (B <= F) return fail('Insurance and HOA alone use the whole housing budget, leaving nothing for principal, interest and tax. Check those figures or raise the budget.');
    const r = rate / 1200;
    const n = Math.round(years * 12);
    const a = r > 0 ? r / (1 - Math.pow(1 + r, -n)) : 1 / n;
    const t = taxPct / 1200;
    const p = pmiPct / 1200;
    const solved = solvePrice(B, down, a, t, F, p);
    const price = solved.price;
    const loan = price - down;
    if (!(price > 0) || loan <= 0) return fail('That budget does not support a loan on top of this down payment once tax, insurance and HOA are included. Raise the budget or lower those monthly costs.');
    const pi = loan * a;
    const tax = price * t;
    const pmi = solved.pmiApplies ? loan * p : 0;
    const total = pi + tax + F + pmi;
    const downPct = down / price * 100;
    const closing = price * closingPct / 100;
    const cash = down + closing;
    const frontDti = total / monthlyIncome * 100;
    const backDti = (total + debts) / monthlyIncome * 100;
    const leftover = B - total;
    C.clearError();
    document.getElementById('resHaVerdict').textContent =
      `On ${money(income)} a year${mode === 'budget' ? ` with a ${money(budget)} monthly housing budget` : ''}, you can afford about ${money(price)} — a ${money(loan)} loan at ${money(total)} a month all-in.`;
    document.getElementById('resHaPrice').textContent = money(price);
    document.getElementById('resHaLoan').textContent = money(loan);
    document.getElementById('resHaDown').textContent = `${money(down)} (${num(downPct)}% of price)`;
    document.getElementById('resHaPI').textContent = money(pi);
    document.getElementById('resHaTax').textContent = money(tax);
    document.getElementById('resHaInsHoa').textContent = money(F);
    document.getElementById('resHaPmi').textContent = solved.pmiApplies ? money(pmi) : 'USD 0.00 — down payment is 20% or more, or rate set to 0';
    document.getElementById('resHaTotal').textContent = money(total);
    document.getElementById('resHaDti').textContent = `${num(frontDti)}% housing · ${num(backDti)}% with other debts`;
    document.getElementById('resHaCash').textContent = `${money(cash)} (down ${money(down)} + closing ${money(closing)})`;
    document.getElementById('resHaNote').textContent = solved.threshold
      ? `Capped at exactly 20% down: a higher price would add mortgage insurance and jump over your budget, leaving ${money(leftover)} a month unused`
      : `Limited by ${limiting}; estimate only, not a lender approval`;
    // Sensitivity table: same inputs, income varied (budget mode: budget varied).
    const rows = (mode === 'budget' ? [0.8, 0.9, 1, 1.1, 1.25] : [80000, 100000, 120000, 150000, 200000]).map((x) => {
      let b2; let label;
      if (mode === 'budget') { b2 = budget * x; label = `${money(b2)} / month`; }
      else { b2 = Math.min(x / 12 * front / 100, x / 12 * back / 100 - debts); label = money(x); }
      if (b2 <= F) return `<tr><td>${label}</td><td>—</td><td>—</td><td>—</td></tr>`;
      const s2 = solvePrice(b2, down, a, t, F, p);
      const l2 = s2.price - down;
      if (l2 <= 0) return `<tr><td>${label}</td><td>—</td><td>—</td><td>—</td></tr>`;
      const h2 = l2 * a + s2.price * t + F + (s2.pmiApplies ? l2 * p : 0);
      return `<tr><td>${label}</td><td>${money(s2.price)}</td><td>${money(l2)}</td><td>${money(h2)}</td></tr>`;
    }).join('');
    document.getElementById('haTableBody').innerHTML = rows;
    document.getElementById('haTableTitle').textContent = mode === 'budget'
      ? 'What a bigger monthly budget buys'
      : 'How much house at different incomes';
    const working = [];
    if (mode === 'budget') working.push(`Monthly housing budget = ${money(budget)}, as entered — income is only used for the debt ratios below`);
    else working.push(`Gross monthly income = ${money(income)} / 12 = ${money(monthlyIncome)}; ${trim(front)}% housing cap = ${money(frontCap)}; ${trim(back)}% total-debt cap minus ${money(debts)} other debts = ${money(backCap)}; the lower one, ${money(B)}, is the housing budget (limited by ${limiting})`);
    working.push(`Loan maths: monthly rate = ${trim(rate)}% / 12, payments = ${n}; each 1,000 borrowed costs ${money(1000 * a)} a month in principal and interest`);
    working.push(`Solving budget = principal and interest + tax + insurance/HOA${solved.pmiApplies ? ' + mortgage insurance (down payment under 20%)' : ''} for the price gives ${money(price)}; loan = price - down payment = ${money(price)} - ${money(down)} = ${money(loan)} (${num(downPct)}% down)`);
    working.push(`Monthly split: principal and interest ${money(pi)} + property tax ${money(tax)} (${trim(taxPct)}% of price a year) + insurance/HOA ${money(F)}${solved.pmiApplies ? ` + mortgage insurance ${money(pmi)} (${trim(pmiPct)}% of loan a year)` : ''} = ${money(total)}`);
    if (solved.threshold) working.push(`At exactly 20% down the payment is ${money(total)}, ${money(leftover)} under budget — one step higher in price would trigger mortgage insurance on the whole loan and jump past the budget, so ${money(price)} is the true maximum`);
    working.push(`Debt ratios at this price: housing ${num(frontDti)}% of gross monthly income; housing plus other debts ${num(backDti)}%`);
    working.push(`Cash to close = down payment ${money(down)} + closing costs ${trim(closingPct)}% of price (${money(closing)}) = ${money(cash)} — keep an emergency fund on top of this, not inside it`);
    working.push('Estimate only: lenders also check credit, employment, reserves and the property itself, and tax, insurance and rates move. The 28/36 ratios are a US/Canada-style guideline, editable above — not an approval rule everywhere');
    C.showWorking(working);
  }
  C.onAnyChange(calculate);
  C.bindCopy('copyHaResult', () => `SitPanda House Affordability Calculator\n${document.getElementById('resHaVerdict').textContent}\nhttps://sitpanda.com/finance/house-affordability-calculator/`);
  C.bindReset('resetHaForm', { haMode: 'income', haIncome: 120000, haDebts: 500, haBudget: 2800, haFront: 28, haBack: 36, haDown: 75000, haRate: 6.5, haYears: 30, haTaxPct: 1.1, haInsurance: 150, haHoa: 0, haPmiPct: 0.5, haClosingPct: 2 }, calculate);
  calculate();
})();
