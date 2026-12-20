(function initStandardDeviationCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const IDS = ['resSdPop', 'resSdSample', 'resSdMean', 'resSdVarPop', 'resSdVarSample', 'resSdCount'];
  function calculate() {
    const raw = document.getElementById('sdInput').value.trim();
    if (!raw) return C.showError('Please enter at least two numbers.', IDS);
    const parts = raw.split(/[\s,;]+/).filter(Boolean);
    const nums = [];
    for (const p of parts) {
      const n = Number(p);
      if (!Number.isFinite(n)) {
        return C.showError(`"${p}" is not a valid number. Please fix that entry.`, IDS);
      }
      nums.push(n);
    }
    if (nums.length < 2) {
      return C.showError('Please enter at least two numbers — spread cannot be measured from a single value.', IDS);
    }
    // Scaled by the largest magnitude so huge values (1e200, 2e200)
    // do not overflow intermediate squares; a variance that is itself
    // beyond representation still errors below instead of dashing.
    let scale = 0;
    nums.forEach((n) => { scale = Math.max(scale, Math.abs(n)); });
    const mean = scale === 0
      ? 0
      : scale * (nums.reduce((s, n) => s + n / scale, 0) / nums.length);
    const ssScaled = scale === 0
      ? 0
      : nums.reduce((s, n) => { const d = (n - mean) / scale; return s + d * d; }, 0);
    const varPop = (ssScaled / nums.length) * scale * scale;
    const varSample = (ssScaled / (nums.length - 1)) * scale * scale;
    if (!U.isFiniteResult(mean, varPop, varSample, Math.sqrt(varPop), Math.sqrt(varSample))) {
      return C.showError(U.OVERFLOW_ERROR, IDS);
    }
    C.clearError();
    document.getElementById('resSdPop').textContent = U.formatNumber(Math.sqrt(varPop), 2);
    document.getElementById('resSdSample').textContent = U.formatNumber(Math.sqrt(varSample), 2);
    document.getElementById('resSdMean').textContent = U.formatNumber(mean, 2);
    document.getElementById('resSdVarPop').textContent = U.formatNumber(varPop, 2);
    document.getElementById('resSdVarSample').textContent = U.formatNumber(varSample, 2);
    document.getElementById('resSdCount').textContent = String(nums.length);
  }
  C.onAnyChange(calculate);
  C.bindCopy('copySdResult', () =>
    `SitPanda Standard Deviation\nPopulation σ = ${document.getElementById('resSdPop').textContent}, Sample s = ${document.getElementById('resSdSample').textContent}, Mean = ${document.getElementById('resSdMean').textContent}\nhttps://sitpanda.com/math/standard-deviation-calculator/`);
  C.bindReset('resetSdForm', { sdInput: '2, 4, 4, 4, 5, 5, 7, 9' }, calculate);
  calculate();
})();
