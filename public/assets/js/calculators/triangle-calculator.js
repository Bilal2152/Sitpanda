(function initTriangleCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const IDS = ['resTriArea', 'resTriPerimeter', 'resTriAngles', 'resTriType', 'resTriSemi'];
  function angleDeg(opposite, x, y) {
    const cos = (x * x + y * y - opposite * opposite) / (2 * x * y);
    return (Math.acos(Math.min(1, Math.max(-1, cos))) * 180) / Math.PI;
  }
  function calculate() {
    const v = U.validateFields({
      a: ['triA', { label: 'side a', min: 0, minExclusive: true }],
      b: ['triB', { label: 'side b', min: 0, minExclusive: true }],
      c: ['triC', { label: 'side c', min: 0, minExclusive: true }]
    });
    if (!v.ok) return C.showError(v.error, IDS);
    const { a, b, c } = v.values;
    if (a + b <= c || a + c <= b || b + c <= a) {
      return C.showError(
        'Those sides cannot form a triangle: any two sides added together must be longer than the third (triangle inequality).',
        IDS);
    }
    const s = (a + b + c) / 2;
    // Scale by the longest side first: squaring 1e200 (or 1e-200)
    // over/underflows the law of cosines and Heron product directly.
    const scale = Math.max(a, b, c);
    const sa = a / scale, sb = b / scale, sc = c / scale;
    const ss = (sa + sb + sc) / 2;
    const area = Math.sqrt(ss * (ss - sa) * (ss - sb) * (ss - sc)) * scale * scale;
    const angles = [angleDeg(sa, sb, sc), angleDeg(sb, sa, sc), angleDeg(sc, sa, sb)];
    const perimeter = a + b + c;
    if (!U.isFiniteResult(area, perimeter, s, ...angles) || area === 0) {
      return C.showError(U.OVERFLOW_ERROR, IDS);
    }
    const largest = Math.max(...angles);
    const angleType = Math.abs(largest - 90) < 1e-9 ? 'Right' : largest > 90 ? 'Obtuse' : 'Acute';
    const sideType = a === b && b === c ? 'equilateral' : (a === b || b === c || a === c) ? 'isosceles' : 'scalene';
    C.clearError();
    document.getElementById('resTriArea').textContent = U.formatNumber(area, 2);
    document.getElementById('resTriPerimeter').textContent = U.formatNumber(perimeter, 2);
    document.getElementById('resTriAngles').textContent =
      angles.map((x) => `${U.formatNumber(x, 2)}°`).join(' / ');
    document.getElementById('resTriType').textContent = `${angleType} ${sideType}`;
    document.getElementById('resTriSemi').textContent = U.formatNumber(s, 2);
  }
  C.onAnyChange(calculate);
  C.bindCopy('copyTriResult', () =>
    `SitPanda Triangle Calculation\nArea = ${document.getElementById('resTriArea').textContent}, Perimeter = ${document.getElementById('resTriPerimeter').textContent}, ${document.getElementById('resTriType').textContent}\nhttps://sitpanda.com/math/triangle-calculator/`);
  C.bindReset('resetTriForm', { triA: 3, triB: 4, triC: 5 }, calculate);
  calculate();
})();
