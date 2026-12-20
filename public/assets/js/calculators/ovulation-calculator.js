(function initOvulation() {
  const U = window.SitPandaUtils, C = window.SitPandaCalc;
  const IDS = ['resOvDay','resOvWindow','resOvPeak','resOvNext','resOvCycleDay'];
  const DAY = 86400000;
  function parseDate(id) {
    const raw = document.getElementById(id).value;
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw || '');
    if (!m) return null;
    const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return (d.getUTCFullYear() === +m[1] && d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3]) ? d : null;
  }
  function fmt(d) { return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }); }
  function fmtShort(d) { return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' }); }
  function range(a, b) {
    return a.getUTCMonth() === b.getUTCMonth() && a.getUTCFullYear() === b.getUTCFullYear()
      ? a.getUTCDate() + ' – ' + fmt(b) : fmtShort(a) + ' – ' + fmt(b);
  }
  function calculate() {
    const lmp = parseDate('ovLmp');
    if (!lmp) return C.showError('Please enter a valid last period date.', IDS);
    const v = U.validateFields({ cycle: ['ovCycle', { label: 'cycle length', min: 20, max: 45, integer: true }] });
    if (!v.ok) return C.showError(v.error, IDS);
    // Local calendar today (not UTC), so LMP = local today is never
    // rejected as "in the future" east of UTC in the early morning.
    const now = new Date();
    const today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
    if (lmp > today) return C.showError('Last period date cannot be in the future.', IDS);
    C.clearError();
    const ov = new Date(lmp.getTime() + (v.values.cycle - 14) * DAY);
    document.getElementById('resOvDay').textContent = fmt(ov);
    // Six-day fertile window as documented: the five days before
    // ovulation plus ovulation day itself. Most fertile: the two days
    // before ovulation and ovulation day, matching the page FAQ.
    document.getElementById('resOvWindow').textContent = range(new Date(ov.getTime() - 5 * DAY), ov);
    document.getElementById('resOvPeak').textContent = range(new Date(ov.getTime() - 2 * DAY), ov);
    document.getElementById('resOvNext').textContent = fmt(new Date(lmp.getTime() + v.values.cycle * DAY));
    document.getElementById('resOvCycleDay').textContent = 'Day ' + (v.values.cycle - 13);
  }
  // Relative default: LMP 7 days before the page is opened, so the
  // fertile window is always upcoming, never entirely in the past.
  // A shared-link ovLmp parameter still overrides it.
  function defaultLmpValue() {
    const now = new Date();
    const d = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - 7 * DAY);
    return d.toISOString().slice(0, 10);
  }
  const lmpInput = document.getElementById('ovLmp');
  if (lmpInput && !lmpInput.value) lmpInput.value = defaultLmpValue();
  C.onAnyChange(calculate);
  C.bindCopy('copyOvResult', () => `SitPanda Ovulation\nEstimated ovulation: ${document.getElementById('resOvDay').textContent}, fertile window ${document.getElementById('resOvWindow').textContent}\nhttps://sitpanda.com/health/ovulation-calculator/`);
  const resetBtn = document.getElementById('resetOvForm');
  if (resetBtn) resetBtn.addEventListener('click', () => {
    document.getElementById('ovLmp').value = defaultLmpValue();
    document.getElementById('ovCycle').value = 28;
    calculate();
  });
  calculate();
})();
