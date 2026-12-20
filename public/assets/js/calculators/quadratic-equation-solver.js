(function initQuadraticSolver() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const IDS = ['resQuadRoots', 'resQuadDisc', 'resQuadType', 'resQuadVertex', 'resQuadAxis'];
  function trim(n) { return String(Number(n.toFixed(4))); }
  function calculate() {
    const v = U.validateFields({
      a: ['quadA', { label: 'the coefficient a' }],
      b: ['quadB', { label: 'the coefficient b' }],
      c: ['quadC', { label: 'the constant c' }]
    });
    if (!v.ok) return C.showError(v.error, IDS);
    const { a, b, c } = v.values;
    if (a === 0) {
      return C.showError('a cannot be zero — with a = 0 the equation is linear, not quadratic.', IDS);
    }
    const disc = b * b - 4 * a * c;
    if (!Number.isFinite(disc)) {
      return C.showError('Those coefficients are too large to solve reliably. Please use smaller values.', IDS);
    }
    const h = -b / (2 * a);
    const k = a * h * h + b * h + c;
    let roots;
    let type;
    let rootValues;
    if (disc > 0) {
      const s = Math.sqrt(disc);
      rootValues = [(-b + s) / (2 * a), (-b - s) / (2 * a)];
      roots = `x = ${trim(rootValues[0])} or x = ${trim(rootValues[1])}`;
      type = 'Two real roots';
    } else if (disc === 0) {
      rootValues = [h];
      roots = `x = ${trim(h)} (repeated)`;
      type = 'One repeated real root';
    } else {
      const imagValue = Math.sqrt(-disc) / Math.abs(2 * a);
      rootValues = [h, imagValue];
      roots = `x = ${trim(h)} + ${trim(imagValue)}i or x = ${trim(h)} − ${trim(imagValue)}i`;
      type = 'Two complex roots';
    }
    // A tiny a (e.g. 5e-324) makes the vertex/roots overflow to
    // Infinity/NaN even when the discriminant is finite.
    if (!U.isFiniteResult(h, k, ...rootValues)) {
      return C.showError(U.OVERFLOW_ERROR, IDS);
    }
    C.clearError();
    document.getElementById('resQuadRoots').textContent = roots;
    document.getElementById('resQuadDisc').textContent = trim(disc);
    document.getElementById('resQuadType').textContent = type;
    document.getElementById('resQuadVertex').textContent = `(${trim(h)}, ${trim(k)})`;
    document.getElementById('resQuadAxis').textContent = `x = ${trim(h)}`;
  }
  C.onAnyChange(calculate);
  C.bindCopy('copyQuadResult', () =>
    `SitPanda Quadratic Solver\n${document.getElementById('resQuadRoots').textContent} (discriminant ${document.getElementById('resQuadDisc').textContent})\nhttps://sitpanda.com/math/quadratic-equation-solver/`);
  C.bindReset('resetQuadForm', { quadA: 1, quadB: -5, quadC: 6 }, calculate);
  calculate();
})();
