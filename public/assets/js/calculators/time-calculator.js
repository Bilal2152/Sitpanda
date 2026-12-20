(function initTimeCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const IDS = ['resTimePrimary', 'resTimeMinutes', 'resTimeDecimal', 'resTimeNote', 'resTimeLabel'];

  function parseTime(id) {
    const raw = String(document.getElementById(id).value || '').trim();
    const m = raw.match(/^(\d{1,2}):(\d{2})$/);
    if (!m) return null;
    const h = Number(m[1]);
    const min = Number(m[2]);
    if (h > 23 || min > 59) return null;
    return h * 60 + min;
  }

  const fmtDuration = (mins) => `${Math.floor(mins / 60)}h ${String(mins % 60).padStart(2, '0')}m`;
  const fmtClock = (mins) => {
    const wrapped = ((mins % 1440) + 1440) % 1440;
    return `${String(Math.floor(wrapped / 60)).padStart(2, '0')}:${String(wrapped % 60).padStart(2, '0')}`;
  };

  function calculate() {
    const mode = document.getElementById('timeMode').value;
    const start = parseTime('timeStart');
    if (start === null) return C.showError('Please enter a valid start time (HH:MM).', IDS);
    const label = document.getElementById('resTimeLabel');

    if (mode === 'add') {
      const v = U.validateFields({
        hours: ['timeAddHours', { label: 'the hours to add or subtract', min: 0, max: 10000 }],
        minutes: ['timeAddMinutes', { label: 'the minutes to add or subtract', min: 0, max: 10000 }]
      });
      if (!v.ok) return C.showError(v.error, IDS);
      C.clearError();
      const delta = v.values.hours * 60 + v.values.minutes;
      const subtract = document.getElementById('timeOp').value === 'subtract';
      const result = subtract ? start - delta : start + delta;
      const dayNote = result >= 1440 ? 'Next day' : result < 0 ? 'Previous day' : 'Same day';
      if (label) label.textContent = subtract ? 'Resulting Time' : 'Resulting Time';
      document.getElementById('resTimePrimary').textContent = fmtClock(result);
      document.getElementById('resTimeMinutes').textContent = `${U.formatNumber(delta, 0)} minutes`;
      document.getElementById('resTimeDecimal').textContent = `${U.formatNumber(delta / 60, 2)} hours`;
      document.getElementById('resTimeNote').textContent = dayNote;
      return;
    }

    const end = parseTime('timeEnd');
    if (end === null) return C.showError('Please enter a valid end time (HH:MM).', IDS);
    const nextDay = document.getElementById('timeNextDay').value === 'yes';
    let duration = end - start + (nextDay ? 1440 : 0);
    if (duration < 0) {
      return C.showError('The end time is before the start time. Choose "ends next day" for overnight shifts.', IDS);
    }
    C.clearError();
    if (label) label.textContent = 'Duration';
    document.getElementById('resTimePrimary').textContent = fmtDuration(duration);
    document.getElementById('resTimeMinutes').textContent = `${U.formatNumber(duration, 0)} minutes`;
    document.getElementById('resTimeDecimal').textContent = `${U.formatNumber(duration / 60, 2)} hours`;
    document.getElementById('resTimeNote').textContent = nextDay ? 'Ends next day' : 'Same day';
  }

  C.onAnyChange(calculate);
  C.bindCopy('copyTimeResult', () => {
    const t = (id) => document.getElementById(id).textContent;
    return `SitPanda Time Calculation\n${t('resTimeLabel')}: ${t('resTimePrimary')} (${t('resTimeDecimal')})\nhttps://sitpanda.com/date/time-calculator/`;
  });
  C.bindReset('resetTimeForm', {
    timeMode: 'duration', timeStart: '09:00', timeEnd: '17:30', timeNextDay: 'no',
    timeOp: 'add', timeAddHours: 2, timeAddMinutes: 30
  }, calculate);
  calculate();
})();
