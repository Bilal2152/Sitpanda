(function initGpaCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const IDS = ['resGpaPrimary', 'resGpaCredits', 'resGpaPoints', 'resGpaCourses', 'resGpaStanding'];
  // Exact documented grade set: A+ counts as 4.0 (same as A), D- as 0.7,
  // and F+, F and F- are all fails worth 0. There is no E grade.
  const POINTS = {
    'A+': 4.0, A: 4.0, 'A-': 3.7,
    'B+': 3.3, B: 3.0, 'B-': 2.7,
    'C+': 2.3, C: 2.0, 'C-': 1.7,
    'D+': 1.3, D: 1.0, 'D-': 0.7,
    'F+': 0, F: 0, 'F-': 0
  };
  function standing(gpa) {
    if (gpa >= 3.5) return 'Excellent';
    if (gpa >= 3.0) return 'Good';
    if (gpa >= 2.5) return 'Average';
    if (gpa >= 2.0) return 'Below average';
    return 'At risk';
  }
  function calculate() {
    const raw = document.getElementById('gpaInput').value.trim();
    if (!raw) return C.showError('Please enter at least one course, like "A 3".', IDS);
    const lines = raw.split(/\n+/).map((l) => l.trim()).filter(Boolean);
    let points = 0;
    let credits = 0;
    const terms = [];
    for (const line of lines) {
      const m = line.match(/^([A-Fa-f][+-]?)\s*[, ]\s*(\d+(?:\.\d+)?)$/);
      if (!m) {
        return C.showError(`"${line}" is not in the format "grade credits" (for example "B+ 3").`, IDS);
      }
      const grade = m[1].toUpperCase();
      if (!(grade in POINTS)) {
        return C.showError(`"${grade}" is not a recognised grade. Use A+, A, A-, B+, B, B-, C+, C, C-, D+, D, D-, F+, F or F- (there is no E grade).`, IDS);
      }
      const cr = Number(m[2]);
      if (!(cr > 0)) {
        return C.showError(`Credits must be greater than zero in "${line}".`, IDS);
      }
      if (!Number.isFinite(cr)) {
        return C.showError(U.OVERFLOW_ERROR, IDS);
      }
      terms.push(`${grade} (${POINTS[grade].toFixed(1)}) × ${cr} = ${(POINTS[grade] * cr).toFixed(2)}`);
      points += POINTS[grade] * cr;
      credits += cr;
    }
    const gpa = points / credits;
    if (!U.isFiniteResult(gpa, points, credits)) {
      return C.showError(U.OVERFLOW_ERROR, IDS);
    }
    C.clearError();
    document.getElementById('resGpaPrimary').textContent = gpa.toFixed(2);
    document.getElementById('resGpaCredits').textContent =
      String(Number(credits.toFixed(2)));
    document.getElementById('resGpaPoints').textContent = points.toFixed(2);
    document.getElementById('resGpaCourses').textContent = String(lines.length);
    document.getElementById('resGpaStanding').textContent = standing(gpa);
    C.showWorking([
      ...terms,
      `Total grade points = ${points.toFixed(2)}; total credits = ${String(Number(credits.toFixed(2)))}`,
      `GPA = ${points.toFixed(2)} ÷ ${String(Number(credits.toFixed(2)))} = ${gpa.toFixed(2)}`
    ]);
  }
  C.onAnyChange(calculate);
  C.bindCopy('copyGpaResult', () =>
    `SitPanda GPA Calculation\nGPA = ${document.getElementById('resGpaPrimary').textContent} over ${document.getElementById('resGpaCredits').textContent} credits\nhttps://sitpanda.com/math/gpa-calculator/`);
  C.bindReset('resetGpaForm', { gpaInput: 'A 3\nB 3\nA- 4' }, calculate);
  calculate();
})();
