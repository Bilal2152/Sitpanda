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
    if (disc > 0) {
      const s = Math.sqrt(disc);
      roots = `x = ${trim((-b + s) / (2 * a))} or x = ${trim((-b - s) / (2 * a))}`;
      type = 'Two real roots';
    } else if (disc === 0) {
      roots = `x = ${trim(h)} (repeated)`;
      type = 'One repeated real root';
    } else {
      const real = trim(h);
      const imag = trim(Math.sqrt(-disc) / Math.abs(2 * a));
      roots = `x = ${real} + ${imag}i or x = ${real} − ${imag}i`;
      type = 'Two complex roots';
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
