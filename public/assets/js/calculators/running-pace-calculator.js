(function initRunningPace() {
  const U = window.SitPandaUtils, C = window.SitPandaCalc;
  const IDS = ['resRpPaceKm','resRpPaceMile','resRpSpeed','resRp5k','resRpHalf','resRpMarathon'];
  function fmt(sec) {
    sec = Math.round(sec);
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    const mm = h > 0 ? String(m).padStart(2, '0') : String(m);
    return (h > 0 ? h + ':' : '') + mm + ':' + String(s).padStart(2, '0');
  }
  function calculate() {
    const v = U.validateFields({
      distance: ['rpDistance', { label: 'distance', min: 0, minExclusive: true, max: 1000 }],
      hours: ['rpHours', { label: 'hours', min: 0, max: 100, integer: true }],
      minutes: ['rpMinutes', { label: 'minutes', min: 0, max: 59, integer: true }],
      seconds: ['rpSeconds', { label: 'seconds', min: 0, max: 59, integer: true }]
    });
    if (!v.ok) return C.showError(v.error, IDS);
    const total = v.values.hours * 3600 + v.values.minutes * 60 + v.values.seconds;
    if (total <= 0) return C.showError('Please enter a time greater than zero.', IDS);
    const paceKm = total / v.values.distance;
    const speed = v.values.distance / (total / 3600);
    if (!U.isFiniteResult(paceKm, paceKm * 1.609344, speed, paceKm * 42.195)) {
      return C.showError(U.OVERFLOW_ERROR, IDS);
    }
    C.clearError();
    document.getElementById('resRpPaceKm').textContent = fmt(paceKm) + ' /km';
    document.getElementById('resRpPaceMile').textContent = fmt(paceKm * 1.609344) + ' /mile';
    document.getElementById('resRpSpeed').textContent = U.formatNumber(speed, 1) + ' km/h';
    document.getElementById('resRp5k').textContent = fmt(paceKm * 5);
    document.getElementById('resRpHalf').textContent = fmt(paceKm * 21.0975);
    document.getElementById('resRpMarathon').textContent = fmt(paceKm * 42.195);
  }
  C.onAnyChange(calculate);
  C.bindCopy('copyRpResult', () => `SitPanda Running Pace\nPace: ${document.getElementById('resRpPaceKm').textContent} (${document.getElementById('resRpPaceMile').textContent})\nhttps://sitpanda.com/health/running-pace-calculator/`);
  C.bindReset('resetRpForm', { rpDistance: 10, rpHours: 0, rpMinutes: 50, rpSeconds: 0 }, calculate);
  calculate();
})();
