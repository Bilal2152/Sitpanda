(function initPregnancyDueDate() {
  const U = window.SitPandaUtils, C = window.SitPandaCalc;
  const IDS = ['resPdDue','resPdWeek','resPdTrimester','resPdConception','resPdDays'];
  const DAY = 86400000;
  function parseDate(id) {
    const raw = document.getElementById(id).value;
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw || '');
    if (!m) return null;
    const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return (d.getUTCFullYear() === +m[1] && d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3]) ? d : null;
  }
  function fmt(d) {
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  }
  function calculate() {
    const lmp = parseDate('pdLmp');
    if (!lmp) return C.showError('Please enter a valid last period date.', IDS);
    const v = U.validateFields({ cycle: ['pdCycle', { label: 'cycle length', min: 20, max: 45, integer: true }] });
    if (!v.ok) return C.showError(v.error, IDS);
    // Local calendar today (not UTC): east of UTC in the early morning
    // the UTC date is still yesterday, which rejected LMP = local today
    // as "in the future" and shifted the week count by a day.
    const now = new Date();
    const today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
    if (lmp > today) return C.showError('Last period date cannot be in the future.', IDS);
    // Gestational age uses the same cycle-adjusted dating as the due
    // date: a longer cycle means later ovulation, so fewer days of
    // pregnancy have elapsed than the raw LMP age. This keeps
    // age + days-to-go = 280 for every cycle length.
    const gestDays = Math.round((today - lmp) / DAY) - (v.values.cycle - 28);
    if (gestDays < 0) return C.showError('That LMP is too recent for a ' + v.values.cycle + '-day cycle — estimated conception would still be in the future. Please check the date and cycle length.', IDS);
    if (gestDays > 308) return C.showError('That LMP is more than 44 weeks ago on cycle-adjusted dating — please check the date.', IDS);
    C.clearError();
    const due = new Date(lmp.getTime() + (280 + v.values.cycle - 28) * DAY);
    const conception = new Date(lmp.getTime() + (v.values.cycle - 14) * DAY);
    const week = Math.floor(gestDays / 7), day = gestDays % 7;
    document.getElementById('resPdDue').textContent = fmt(due);
    document.getElementById('resPdWeek').textContent = week + ' weeks, ' + day + (day === 1 ? ' day' : ' days');
    document.getElementById('resPdTrimester').textContent = week < 14 ? 'First trimester' : week < 28 ? 'Second trimester' : 'Third trimester';
    document.getElementById('resPdConception').textContent = fmt(conception);
    const left = Math.round((due - today) / DAY);
    document.getElementById('resPdDays').textContent = left >= 0 ? left + ' days' : Math.abs(left) + ' days past due date';
  }
  // Relative default: LMP 110 days before the page is opened, so the
  // example is always ~15w5d and never ages into the >44-week error.
  // A shared-link pdLmp parameter, applied by calculator-core after
  // this script, still overrides it.
  function defaultLmpValue() {
    const now = new Date();
    const d = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - 110 * DAY);
    return d.toISOString().slice(0, 10);
  }
  const lmpInput = document.getElementById('pdLmp');
  if (lmpInput && !lmpInput.value) lmpInput.value = defaultLmpValue();
  C.onAnyChange(calculate);
  C.bindCopy('copyPdResult', () => `SitPanda Due Date\nEstimated due date: ${document.getElementById('resPdDue').textContent}\nhttps://sitpanda.com/health/pregnancy-due-date-calculator/`);
  const resetBtn = document.getElementById('resetPdForm');
  if (resetBtn) resetBtn.addEventListener('click', () => {
    document.getElementById('pdLmp').value = defaultLmpValue();
    document.getElementById('pdCycle').value = 28;
    calculate();
  });
  calculate();
})();
