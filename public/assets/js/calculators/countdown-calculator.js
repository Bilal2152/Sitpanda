(function initCountdownCalculator() {
  const C = window.SitPandaCalc;
  const IDS = ['resCdPrimary', 'resCdStatus', 'resCdHms', 'resCdTotalHours', 'resCdWeeks'];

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
    document.getElementById('resCdPrimary').textContent = past
      ? `${days} ${days === 1 ? 'day' : 'days'} ago`
      : `${days} ${days === 1 ? 'day' : 'days'} left`;
    document.getElementById('resCdStatus').textContent = past ? 'Elapsed' : 'Remaining';
    document.getElementById('resCdHms').textContent = `${hours}h ${minutes}m ${seconds}s`;
    document.getElementById('resCdTotalHours').textContent =
      `${Math.floor(totalSeconds / 3600).toLocaleString('en-US')} hours`;
    document.getElementById('resCdWeeks').textContent =
      `${weeks} ${weeks === 1 ? 'week' : 'weeks'}, ${days % 7} ${days % 7 === 1 ? 'day' : 'days'}`;
  }

  C.onAnyChange(calculate);
  C.bindCopy('copyCdResult', () =>
    `SitPanda Countdown\n${document.getElementById('resCdPrimary').textContent} (${document.getElementById('resCdHms').textContent})\nhttps://sitpanda.com/date/countdown-calculator/`);
  C.bindReset('resetCdForm', { cdTarget: '2027-01-01T00:00' }, calculate);
  calculate();
  // Live ticking; unref in Node test harness so the process can exit.
  const timer = setInterval(calculate, 1000);
  if (timer && typeof timer.unref === 'function') timer.unref();
})();
