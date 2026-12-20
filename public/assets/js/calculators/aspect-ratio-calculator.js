(function initAspectRatioCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const IDS = ['resArRatio', 'resArDecimal', 'resArScaled', 'resArOrientation', 'resArTargetLabel'];

  function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }
  // Significant figures for tiny non-zero sizes that 2dp would show
  // as 0 (target 0.001 at 16:9 is 0.001 x 0.0005625, not "0 x 0").
  const sig = (n) =>
    n === 0 ? '0' : parseFloat(n.toPrecision(8)).toLocaleString('en-US', { maximumFractionDigits: 12 });
  const trim = (n) => {
    if (n !== 0 && Math.abs(n) < 0.01) return sig(n);
    const r = Math.round(n * 100) / 100;
    return Number.isInteger(r) ? String(r) : U.formatNumber(r, 2);
  };

  function calculate() {
    const v = U.validateFields({
      width: ['arWidth', { label: 'the original width', min: 0, minExclusive: true }],
      height: ['arHeight', { label: 'the original height', min: 0, minExclusive: true }],
      target: ['arTarget', { label: 'the target size', min: 0, minExclusive: true }]
    });
    if (!v.ok) return C.showError(v.error, IDS);
    const { width, height, target } = v.values;
    const solveFor = document.getElementById('arSolveFor').value;
    let ratioText;
    if (Number.isInteger(width) && Number.isInteger(height)) {
      const g = gcd(width, height);
      ratioText = `${width / g}:${height / g}`;
    } else {
      ratioText = `${trim(width / height)}:1`;
    }
    let scaledW, scaledH;
    if (solveFor === 'width') { scaledH = target; scaledW = (target * width) / height; }
    else { scaledW = target; scaledH = (target * height) / width; }
    if (!U.isFiniteResult(width / height, scaledW, scaledH)) {
      return C.showError(U.OVERFLOW_ERROR, IDS);
    }
    C.clearError();
    document.getElementById('resArRatio').textContent = ratioText;
    const decimal = width / height;
    document.getElementById('resArDecimal').textContent =
      decimal !== 0 && Math.abs(decimal) < 0.00005 ? sig(decimal) : U.formatNumber(decimal, 4);
    document.getElementById('resArScaled').textContent = `${trim(scaledW)} × ${trim(scaledH)}`;
    document.getElementById('resArOrientation').textContent =
      width > height ? 'Landscape' : width < height ? 'Portrait' : 'Square';
    const label = document.getElementById('resArTargetLabel');
    if (label) label.textContent = solveFor === 'width' ? 'New Width (for target height)' : 'New Height (for target width)';
  }

  C.onAnyChange(calculate);
  C.bindCopy('copyArResult', () => {
    const t = (id) => document.getElementById(id).textContent;
    return `SitPanda Aspect Ratio\nRatio: ${t('resArRatio')}\nScaled Size: ${t('resArScaled')}\nhttps://sitpanda.com/everyday/aspect-ratio-calculator/`;
  });
  C.bindReset('resetArForm', { arWidth: 1920, arHeight: 1080, arSolveFor: 'height', arTarget: 1280 }, calculate);
  calculate();
})();
