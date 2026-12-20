(function initRandomNumberGenerator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const IDS = ['resRngNumbers', 'resRngRange', 'resRngCount', 'resRngUnique'];

  // Uniform integer in [0, range) from crypto.getRandomValues with
  // rejection sampling, so no value is favoured by modulo bias.
  // Math.random is never used: it is predictable.
  function secureBelow(range) {
    if (range <= 256) {
      const limit = Math.floor(256 / range) * range;
      const buf = new Uint8Array(1);
      let value;
      do {
        window.crypto.getRandomValues(buf);
        value = buf[0];
      } while (value >= limit);
      return value % range;
    }
    const limit = Math.floor(4294967296 / range) * range;
    const buf = new Uint32Array(1);
    let value;
    do {
      window.crypto.getRandomValues(buf);
      value = buf[0];
    } while (value >= limit);
    return value % range;
  }

  function generate() {
    const v = U.validateFields({
      min: ['rngMin', { label: 'the minimum' }],
      max: ['rngMax', { label: 'the maximum' }],
      count: ['rngCount', { label: 'how many numbers', min: 1, max: 1000, integer: true }]
    });
    if (!v.ok) return C.showError(v.error, IDS);
    const { min, max, count } = v.values;
    if (!Number.isInteger(min) || !Number.isInteger(max) || !Number.isInteger(count)) {
      return C.showError('Minimum, maximum and count must all be whole numbers.', IDS);
    }
    if (min > max) {
      return C.showError('The minimum cannot be greater than the maximum.', IDS);
    }
    const unique = document.getElementById('rngUnique').checked;
    const range = max - min + 1;
    // secureBelow draws from a 32-bit source: a wider range would make
    // the rejection limit 0 and loop forever, freezing the tab.
    if (!Number.isSafeInteger(range) || range > 4294967296) {
      return C.showError('That range is too wide — the span from minimum to maximum can be at most 4,294,967,296 values.', IDS);
    }
    if (unique && count > range) {
      return C.showError(
        `Cannot pick ${count} unique numbers from a range of only ${range}. Widen the range or reduce the count.`,
        IDS);
    }
    const numbers = [];
    const seen = new Set();
    while (numbers.length < count) {
      const n = min + secureBelow(range);
      if (unique && seen.has(n)) continue;
      seen.add(n);
      numbers.push(n);
    }
    C.clearError();
    // Numbers live only in this result element — never in an input, so
    // the generic share-URL code can never put them in the address bar.
    document.getElementById('resRngNumbers').textContent = numbers.join(', ');
    document.getElementById('resRngRange').textContent = `${min} – ${max}`;
    document.getElementById('resRngCount').textContent = String(count);
    document.getElementById('resRngUnique').textContent = unique ? 'Yes' : 'No';
  }

  C.onAnyChange(generate);
  const regen = document.getElementById('regenRng');
  if (regen) regen.addEventListener('click', generate);
  C.bindCopy('copyRngResult', () => document.getElementById('resRngNumbers').textContent);
  const reset = document.getElementById('resetRngForm');
  if (reset) {
    reset.addEventListener('click', () => {
      document.getElementById('rngMin').value = 1;
      document.getElementById('rngMax').value = 100;
      document.getElementById('rngCount').value = 5;
      document.getElementById('rngUnique').checked = false;
      generate();
    });
  }
  generate();
})();
