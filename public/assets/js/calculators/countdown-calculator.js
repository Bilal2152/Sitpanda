(function initCountdownCalculator() {
  const C = window.SitPandaCalc;
  const IDS = ['resCdLabel', 'resCdPrimary', 'resCdStatus', 'resCdHms', 'resCdTotalHours', 'resCdWeeks'];

  // Relative default: 30 days from when the page is opened (rounded up
  // to the next whole hour so the headline reads "30 days left"), so
  // the default never expires into elapsed mode. A shared-link
  // cdTarget parameter, applied by calculator-core after this script,
  // still overrides it.
  function defaultTargetValue() {
    const d = new Date(Date.now() + 30 * 86400000);
    d.setMinutes(0, 0, 0);
    d.setHours(d.getHours() + 1);
    const p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
  }

  function calculate() {
    const raw = document.getElementById('cdTarget').value;
    const target = raw ? new Date(raw) : null;
    if (!target || Number.isNaN(target.getTime())) {
      return C.showError('Please choose a valid target date and time.', IDS);
    }
    const diffMs = target.getTime() - Date.now();
    const past = diffMs < 0;
    const abs = Math.abs(diffMs);
    const totalSeconds = Math.floor(abs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const weeks = Math.floor(days / 7);
    C.clearError();
    const label = document.getElementById('resCdLabel');
    if (label) label.textContent = past ? 'Time Elapsed' : 'Time Remaining';
    document.getElementById('resCdPrimary').textContent = past
      ? `${days.toLocaleString('en-US')} ${days === 1 ? 'day' : 'days'} ago`
      : `${days.toLocaleString('en-US')} ${days === 1 ? 'day' : 'days'} left`;
    document.getElementById('resCdStatus').textContent = past ? 'Elapsed' : 'Remaining';
    document.getElementById('resCdHms').textContent = `${hours}h ${minutes}m ${seconds}s`;
    document.getElementById('resCdTotalHours').textContent =
      `${Math.floor(totalSeconds / 3600).toLocaleString('en-US')} hours`;
    document.getElementById('resCdWeeks').textContent =
      `${weeks.toLocaleString('en-US')} ${weeks === 1 ? 'week' : 'weeks'}, ${days % 7} ${days % 7 === 1 ? 'day' : 'days'}`;
  }

  const targetInput = document.getElementById('cdTarget');
  if (targetInput && !targetInput.value) targetInput.value = defaultTargetValue();

  C.onAnyChange(calculate);
  C.bindCopy('copyCdResult', () =>
    `SitPanda Countdown\n${document.getElementById('resCdPrimary').textContent} (${document.getElementById('resCdHms').textContent})\nhttps://sitpanda.com/date/countdown-calculator/`);
  const resetBtn = document.getElementById('resetCdForm');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      // Reset returns to a fresh relative default, not a fixed date.
      document.getElementById('cdTarget').value = defaultTargetValue();
      calculate();
    });
  }
  calculate();
  // Live ticking; unref in Node test harness so the process can exit.
  const timer = setInterval(calculate, 1000);
  if (timer && typeof timer.unref === 'function') timer.unref();
})();
