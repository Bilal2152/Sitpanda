(function initHeartRateZones() {
  const U = window.SitPandaUtils, C = window.SitPandaCalc;
  const IDS = ['resHrMax','resHrZ1','resHrZ2','resHrZ3','resHrZ4','resHrZ5'];
  function calculate() {
    const v = U.validateFields({
      age: ['hrAge', { label: 'your age', min: 10, max: 100 }],
      resting: ['hrResting', { label: 'resting heart rate (0 to skip)', min: 0, max: 120 }]
    });
    if (!v.ok) return C.showError(v.error, IDS);
    const { age, resting } = v.values;
    const method = document.getElementById('hrMethod').value;
    const max = method === 'classic' ? 220 - age : 208 - 0.7 * age;
    if (resting > 0 && resting >= max) return C.showError('Resting heart rate must be below your estimated maximum heart rate.', IDS);
    C.clearError();
    const zone = (lo, hi) => {
      const a = resting > 0 ? resting + lo * (max - resting) : lo * max;
      const b = resting > 0 ? resting + hi * (max - resting) : hi * max;
      return `${Math.round(a)}–${Math.round(b)} bpm`;
    };
    document.getElementById('resHrMax').textContent = `${Math.round(max)} bpm`;
    document.getElementById('resHrZ1').textContent = zone(0.5, 0.6);
    document.getElementById('resHrZ2').textContent = zone(0.6, 0.7);
    document.getElementById('resHrZ3').textContent = zone(0.7, 0.8);
    document.getElementById('resHrZ4').textContent = zone(0.8, 0.9);
    document.getElementById('resHrZ5').textContent = zone(0.9, 1.0);
  }
  C.onAnyChange(calculate);
  C.bindCopy('copyHrResult', () => `SitPanda Heart Rate Zones\nMax HR: ${document.getElementById('resHrMax').textContent}\nZone 2: ${document.getElementById('resHrZ2').textContent}\nhttps://sitpanda.com/health/heart-rate-zones-calculator/`);
  C.bindReset('resetHrForm', { hrAge: 40, hrResting: 60, hrMethod: 'tanaka' }, calculate);
  calculate();
})();
