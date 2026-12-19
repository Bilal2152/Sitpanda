(function initAverageCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const RESULT_IDS = [
    'resAvgMean', 'resAvgMedian', 'resAvgMode',
    'resAvgRange', 'resAvgSum', 'resAvgCount'
  ];

  // Plain decimal numbers only (optional sign, fraction, exponent);
  // rejects hex, Infinity, and trailing junk that Number() would accept.
  const NUMBER_RE = /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/;

  function calculate() {
    const input = document.getElementById('avgInput');
    if (!input) return;

    const tokens = String(input.value).split(/[\s,]+/).filter((t) => t !== '');

    if (tokens.length === 0) {
      return C.showError('Please enter at least one number.', RESULT_IDS);
    }

    const values = [];
    for (const token of tokens) {
      if (!NUMBER_RE.test(token) || !Number.isFinite(Number(token))) {
        return C.showError(
          `"${token}" is not a valid number. Please enter numbers separated by commas, spaces, or new lines.`,
          RESULT_IDS
        );
      }
      values.push(Number(token));
    }
    C.clearError();

    const count = values.length;
    const sum = values.reduce((acc, v) => acc + v, 0);
    const mean = sum / count;

    const sorted = [...values].sort((a, b) => a - b);
    const mid = Math.floor(count / 2);
    const median =
      count % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;

    const range = sorted[count - 1] - sorted[0];

    const frequencies = new Map();
    values.forEach((v) => frequencies.set(v, (frequencies.get(v) || 0) + 1));
    const maxFrequency = Math.max(...frequencies.values());
    const modes =
      maxFrequency <= 1
        ? []
        : [...frequencies.entries()]
            .filter(([, freq]) => freq === maxFrequency)
            .map(([value]) => value)
            .sort((a, b) => a - b);

    const meanEl = document.getElementById('resAvgMean');
    const medianEl = document.getElementById('resAvgMedian');
    const modeEl = document.getElementById('resAvgMode');
    const rangeEl = document.getElementById('resAvgRange');
    const sumEl = document.getElementById('resAvgSum');
    const countEl = document.getElementById('resAvgCount');

    if (meanEl) meanEl.textContent = U.formatNumber(mean, 2);
    if (medianEl) medianEl.textContent = U.formatNumber(median, 2);
    if (modeEl) {
      modeEl.textContent = modes.length
        ? modes.map((m) => U.formatNumber(m, 2)).join(', ')
        : 'No mode';
    }
    if (rangeEl) rangeEl.textContent = U.formatNumber(range, 2);
    if (sumEl) sumEl.textContent = U.formatNumber(sum, 2);
    if (countEl) countEl.textContent = U.formatNumber(count, 0);
  }

  C.onAnyChange(calculate);
  // onAnyChange only binds input/select elements, so bind the textarea too.
  const avgInput = document.getElementById('avgInput');
  if (avgInput) {
    avgInput.addEventListener('input', calculate);
    avgInput.addEventListener('change', calculate);
  }

  C.bindCopy('copyAvgResult', () => {
    const mean = document.getElementById('resAvgMean')?.textContent || '';
    const median = document.getElementById('resAvgMedian')?.textContent || '';
    const mode = document.getElementById('resAvgMode')?.textContent || '';
    const count = document.getElementById('resAvgCount')?.textContent || '';
    return `Average of ${count} numbers: Mean ${mean}, Median ${median}, Mode ${mode}\nCalculated via SitPanda (https://sitpanda.com/math/average-calculator/)`;
  });

  C.bindReset(
    'resetAvgForm',
    { avgInput: '10, 20, 30, 40, 50' },
    calculate
  );

  calculate();
})();
