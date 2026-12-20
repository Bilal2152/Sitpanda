(function initRatioCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const IDS = ['resRatioPrimary', 'resRatioX', 'resRatioDecimal', 'resRatioUnit', 'resRatioShare'];
  function gcd(a, b) { while (b) { const t = a % b; a = b; b = t; } return a; }
  // Fixed decimals, but never display an exact 0 for a non-zero value:
  // fall back to significant digits (0.00001 stays 0.00001, not 0).
  function trim(n, d) {
    if (n === 0) return '0';
    const rounded = Number(n.toFixed(d));
    return String(rounded !== 0 ? rounded : Number(n.toPrecision(4)));
  }
  // Exact decimal parts of a positive finite number, honouring exponent
  // notation: 0.0000001 -> { coeff: 1n, exp: -7 }, 2e20 -> { coeff: 2n,
  // exp: 20 }. Scaling by magnitude this way keeps tiny and huge ratios
  // exact instead of rounding both sides to 0 (or past safe integers).
  function decimalParts(value) {
    const m = /^(\d+)(?:\.(\d+))?(?:e([+-]?\d+))?$/.exec(String(value));
    const frac = m[2] || '';
    return {
      coeff: BigInt((m[1] + frac).replace(/^0+(?=\d)/, '')),
      exp: Number(m[3] || 0) - frac.length
    };
  }
  function calculate() {
    const v = U.validateFields({
      a: ['ratioA', { label: 'the first value (A)', min: 0, minExclusive: true }],
      b: ['ratioB', { label: 'the second value (B)', min: 0, minExclusive: true }],
      c: ['ratioC', { label: 'the proportion value (C)', min: 0, minExclusive: true }]
    });
    if (!v.ok) return C.showError(v.error, IDS);
    const { a, b, c } = v.values;
    const x = (b * c) / a;
    const decimal = a / b;
    const unit = b / a;
    if (!U.isFiniteResult(x, decimal, unit)) {
      return C.showError('Those numbers are too far apart to show exactly. Please use values closer in size.', IDS);
    }
    // Align both sides to a common power of ten, then simplify by GCD.
    const pa = decimalParts(a);
    const pb = decimalParts(b);
    const commonExp = Math.min(pa.exp, pb.exp);
    const ai = pa.coeff * 10n ** BigInt(pa.exp - commonExp);
    const bi = pb.coeff * 10n ** BigInt(pb.exp - commonExp);
    const g = gcd(ai, bi);
    // Shares via the larger side, so a + b overflowing cannot leak NaN.
    const m = Math.max(a, b);
    const shareA = ((a / m) / (a / m + b / m)) * 100;
    const shareB = ((b / m) / (a / m + b / m)) * 100;
    C.clearError();
    document.getElementById('resRatioPrimary').textContent = `${ai / g} : ${bi / g}`;
    document.getElementById('resRatioX').textContent = trim(x, 4);
    document.getElementById('resRatioDecimal').textContent =
      Math.abs(decimal) >= 0.00005 ? U.formatNumber(decimal, 4) : trim(decimal, 4);
    document.getElementById('resRatioUnit').textContent = `1 : ${trim(unit, 4)}`;
    document.getElementById('resRatioShare').textContent =
      `${trim(shareA, 2)}% : ${trim(shareB, 2)}%`;
  }
  C.onAnyChange(calculate);
  C.bindCopy('copyRatioResult', () =>
    `SitPanda Ratio Calculation\n${document.getElementById('ratioA').value} : ${document.getElementById('ratioB').value} = ${document.getElementById('resRatioPrimary').textContent} (x = ${document.getElementById('resRatioX').textContent})\nhttps://sitpanda.com/math/ratio-calculator/`);
  C.bindReset('resetRatioForm', { ratioA: 12, ratioB: 18, ratioC: 20 }, calculate);
  calculate();
})();
