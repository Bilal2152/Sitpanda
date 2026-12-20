(function initSleepCycleCalculator() {
  const C = window.SitPandaCalc;
  const IDS = ['resSleepPrimary', 'resSleep6', 'resSleep4', 'resSleepLatency', 'resSleepMode'];
  const CYCLE_MIN = 90;
  const LATENCY_MIN = 15;
  function fmt(mins) {
    const m = ((mins % 1440) + 1440) % 1440;
    const h = Math.floor(m / 60);
    const mm = m % 60;
    return `${String(h).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
  }
  function calculate() {
    const mode = document.getElementById('sleepMode').value;
    const raw = document.getElementById('sleepTime').value;
    const match = /^(\d{1,2}):(\d{2})$/.exec(raw || '');
    if (!match) return C.showError('Please enter a valid time.', IDS);
    const base = Number(match[1]) * 60 + Number(match[2]);
    if (Number(match[1]) > 23 || Number(match[2]) > 59) {
      return C.showError('Please enter a valid time.', IDS);
    }
    const at = (cycles) => mode === 'wake'
      ? fmt(base - cycles * CYCLE_MIN - LATENCY_MIN)
      : fmt(base + LATENCY_MIN + cycles * CYCLE_MIN);
    C.clearError();
    document.getElementById('resSleepPrimary').textContent = at(5);
    document.getElementById('resSleep6').textContent = at(6);
    document.getElementById('resSleep4').textContent = at(4);
    document.getElementById('resSleepLatency').textContent = `${LATENCY_MIN} minutes`;
    document.getElementById('resSleepMode').textContent =
      mode === 'wake' ? `Wake up at ${fmt(base)}` : `Go to bed at ${fmt(base)}`;
  }
  C.onAnyChange(calculate);
  C.bindCopy('copySleepResult', () =>
    `SitPanda Sleep Cycle Calculation\nBest time (5 cycles): ${document.getElementById('resSleepPrimary').textContent}\nhttps://sitpanda.com/date/sleep-cycle-calculator/`);
  C.bindReset('resetSleepForm', { sleepMode: 'wake', sleepTime: '07:00' }, calculate);
  calculate();
})();
