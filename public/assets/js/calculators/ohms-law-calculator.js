(function initOhmsLaw() {
  const U = window.SitPandaUtils, C = window.SitPandaCalc;
  const IDS = ['resOhmPrimary','resOhmV','resOhmI','resOhmR','resOhmP'];
  function calculate() {
    const raw = { V: 'ohmV', I: 'ohmI', R: 'ohmR', P: 'ohmP' };
    const given = {};
    for (const [key, id] of Object.entries(raw)) {
      const text = String(document.getElementById(id).value).trim();
      if (text === '') continue;
      const value = Number(text);
      if (!Number.isFinite(value) || value <= 0)
        return C.showError('Every entered value must be a positive number.', IDS);
      given[key] = value;
    }
    const keys = Object.keys(given);
    if (keys.length !== 2)
      return C.showError('Enter exactly two values and leave the other two blank (you entered ' + keys.length + ').', IDS);
    let { V, I, R, P } = given;
    if (V !== undefined && I !== undefined) { R = V / I; P = V * I; }
    else if (V !== undefined && R !== undefined) { I = V / R; P = V * I; }
    else if (V !== undefined && P !== undefined) { I = P / V; R = V / I; }
    else if (I !== undefined && R !== undefined) { V = I * R; P = V * I; }
    else if (I !== undefined && P !== undefined) { V = P / I; R = V / I; }
    else { I = Math.sqrt(P / R); V = I * R; }
    if (!U.isFiniteResult(V, I, R, P)) return C.showError('Those values produce a result too large to represent.', IDS);
    C.clearError();
    // Significant figures below 0.1 so small real values are not
    // shown as 0.00 (0.001 V at 1 A is 0.001 ohm, 0.001 W).
    const fmt = x => (x !== 0 && Math.abs(x) < 0.1)
      ? parseFloat(x.toPrecision(8)).toLocaleString('en-US', { maximumFractionDigits: 12 })
      : U.formatNumber(x, Number.isInteger(x) ? 0 : 2);
    document.getElementById('resOhmPrimary').textContent = fmt(R) + ' Ω';
    document.getElementById('resOhmV').textContent = fmt(V) + ' V';
    document.getElementById('resOhmI').textContent = fmt(I) + ' A';
    document.getElementById('resOhmR').textContent = fmt(R) + ' Ω';
    document.getElementById('resOhmP').textContent = fmt(P) + ' W';
  }
  C.onAnyChange(calculate);
  C.bindCopy('copyOhmResult', () => `SitPanda Ohm's Law\n${document.getElementById('resOhmV').textContent}, ${document.getElementById('resOhmI').textContent}, ${document.getElementById('resOhmR').textContent}, ${document.getElementById('resOhmP').textContent}\nhttps://sitpanda.com/everyday/ohms-law-calculator/`);
  C.bindReset('resetOhmForm', { ohmV: 12, ohmI: 2, ohmR: '', ohmP: '' }, calculate);
  calculate();
})();
