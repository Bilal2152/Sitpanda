(function initSavingsGoalCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const RESULT_IDS = [
    'resSaveMonthly', 'resSaveContrib',
    'resSaveInterest', 'resSaveProjected'
  ];

  function calculate() {
    const currency = document.getElementById('saveCurrency').value || 'USD';
    ['pfxSaveTarget', 'pfxSaveSaved'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = currency;
    });
    const noteEl = document.getElementById('saveOnTrackNote');
    const v = U.validateFields({
      target: ['saveTarget', { label: 'the savings goal amount', min: 0, minExclusive: true }],
      saved: ['saveSaved', { label: 'the amount already saved (0 is allowed)', min: 0 }],
      months: ['saveMonths', { label: 'the number of months', min: 1, max: 600, integer: true }],
      annualReturn: ['saveReturn', { label: 'the expected annual return (0% is allowed)', min: 0, max: 50 }]
    });
    if (!v.ok) {
      if (noteEl) noteEl.style.display = 'none';
      return C.showError(v.error, RESULT_IDS);
    }
    const { target, saved, months, annualReturn } = v.values;

    const r = annualReturn / 1200;
    const growth = Math.pow(1 + r, months);
    const futureSaved = saved * growth;
    const gap = target - futureSaved;

    let monthly = 0;
    if (gap > 0) {
      monthly = r === 0 ? gap / months : (gap * r) / (growth - 1);
    }

    const contributions = monthly * months;
    const projected =
      futureSaved + (r === 0 ? contributions : monthly * ((growth - 1) / r));
    const interest = Math.max(0, projected - saved - contributions);
    if (!U.isFiniteResult(futureSaved, monthly, contributions, projected, interest)) {
      if (noteEl) noteEl.style.display = 'none';
      return C.showError(U.OVERFLOW_ERROR, RESULT_IDS);
    }
    C.clearError();

    document.getElementById('resSaveMonthly').textContent = U.formatCurrency(monthly, currency, 0);
    document.getElementById('resSaveContrib').textContent = U.formatCurrency(contributions, currency, 0);
    document.getElementById('resSaveInterest').textContent = U.formatCurrency(interest, currency, 0);
    document.getElementById('resSaveProjected').textContent = U.formatCurrency(projected, currency, 0);
    if (noteEl) noteEl.style.display = gap <= 0 ? 'block' : 'none';
  }

  C.onAnyChange(calculate);

  C.bindCopy('copySaveResult', () => {
    const monthly = document.getElementById('resSaveMonthly').textContent;
    const contrib = document.getElementById('resSaveContrib').textContent;
    const interest = document.getElementById('resSaveInterest').textContent;
    const projected = document.getElementById('resSaveProjected').textContent;
    return `SitPanda Savings Goal Calculation\nSave Monthly: ${monthly}\nTotal Contributions: ${contrib}\nInterest Earned: ${interest}\nProjected Balance: ${projected}\nhttps://sitpanda.com/finance/savings-goal-calculator/`;
  });

  C.bindReset(
    'resetSaveForm',
    { saveCurrency: 'USD', saveTarget: 1000000, saveSaved: 200000, saveMonths: 24, saveReturn: 0 },
    calculate
  );

  calculate();
})();
