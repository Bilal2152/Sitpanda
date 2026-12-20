(function initRatioCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const IDS = ['resRatioPrimary', 'resRatioX', 'resRatioDecimal', 'resRatioUnit', 'resRatioShare'];
  function gcd(a, b) { while (b) { const t = a % b; a = b; b = t; } return a; }
  function trim(n, d) { return String(Number(n.toFixed(d))); }
  function calculate() {
    const v = U.validateFields({
      a: ['ratioA', { label: 'the first value (A)', min: 0, minExclusive: true }],
      b: ['ratioB', { label: 'the second value (B)', min: 0, minExclusive: true }],
      c: ['ratioC', { label: 'the proportion value (C)', min: 0, minExclusive: true }]
    });
    if (!v.ok) return C.showError(v.error, IDS);
    const { a, b, c } = v.values;
    // Scale decimals to integers so the GCD simplification is exact.
    const scale = Math.pow(10, Math.max(
      (String(a).split('.')[1] || '').length,
      (String(b).split('.')[1] || '').length));
    const ai = Math.round(a * scale);
    const bi = Math.round(b * scale);
    if (!Number.isSafeInteger(ai) || !Number.isSafeInteger(bi)) {
      return C.showError('Those numbers are too large to simplify exactly. Please use smaller values.', IDS);
    }
    const g = gcd(ai, bi);
    C.clearError();
    document.getElementById('resRatioPrimary').textContent = `${ai / g} : ${bi / g}`;
    document.getElementById('resRatioX').textContent = trim((b * c) / a, 4);
    document.getElementById('resRatioDecimal').textContent = U.formatNumber(a / b, 4);
    document.getElementById('resRatioUnit').textContent = `1 : ${trim(b / a, 4)}`;
    document.getElementById('resRatioShare').textContent =
      `${trim((a / (a + b)) * 100, 2)}% : ${trim((b / (a + b)) * 100, 2)}%`;
  }
  C.onAnyChange(calculate);
  C.bindCopy('copyRatioResult', () =>
    `SitPanda Ratio Calculation\n${document.getElementById('ratioA').value} : ${document.getElementById('ratioB').value} = ${document.getElementById('resRatioPrimary').textContent} (x = ${document.getElementById('resRatioX').textContent})\nhttps://sitpanda.com/math/ratio-calculator/`);
  C.bindReset('resetRatioForm', { ratioA: 12, ratioB: 18, ratioC: 20 }, calculate);
  calculate();
})();
