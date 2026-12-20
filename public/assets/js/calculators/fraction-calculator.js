(function initFractionCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const RESULT_IDS = [
    'resFracPrimary', 'resFracMixed', 'resFracDecimal', 'resFracSimplified'
  ];

  function gcd(a, b) {
    let x = Math.abs(a);
    let y = Math.abs(b);
    while (y !== 0) {
      const remainder = x % y;
      x = y;
      y = remainder;
    }
    return x;
  }

  function calculate() {
    const v = U.validateFields({
      a1: ['fracA1', { label: 'the first numerator' }],
      b1: ['fracB1', { label: 'the first denominator' }],
      a2: ['fracA2', { label: 'the second numerator' }],
      b2: ['fracB2', { label: 'the second denominator' }]
    });
    if (!v.ok) return C.showError(v.error, RESULT_IDS);
    const { a1, b1, a2, b2 } = v.values;

    const fields = [
      [a1, 'The first numerator'],
      [b1, 'The first denominator'],
      [a2, 'The second numerator'],
      [b2, 'The second denominator']
    ];
    for (const [value, label] of fields) {
      if (!Number.isInteger(value)) {
        return C.showError(`${label} must be a whole number.`, RESULT_IDS);
      }
    }
    if (b1 === 0) {
      return C.showError(
        'The first denominator cannot be zero, because division by zero is undefined.',
        RESULT_IDS
      );
    }
    if (b2 === 0) {
      return C.showError(
        'The second denominator cannot be zero, because division by zero is undefined.',
        RESULT_IDS
      );
    }

    const opEl = document.getElementById('fracOp');
    const op = opEl ? opEl.value : 'add';
    if (op === 'div' && a2 === 0) {
      return C.showError(
        'Cannot divide by zero: the second fraction is zero, so the division is undefined.',
        RESULT_IDS
      );
    }

    let numerator;
    let denominator;
    switch (op) {
      case 'sub':
        numerator = a1 * b2 - a2 * b1;
        denominator = b1 * b2;
        break;
      case 'mul':
        numerator = a1 * a2;
        denominator = b1 * b2;
        break;
      case 'div':
        numerator = a1 * b2;
        denominator = b1 * a2;
        break;
      case 'add':
      default:
        numerator = a1 * b2 + a2 * b1;
        denominator = b1 * b2;
        break;
    }

    if (
      !Number.isSafeInteger(numerator) ||
      !Number.isSafeInteger(denominator)
    ) {
      return C.showError(
        'Those numbers are too large to calculate exactly. Please use smaller whole numbers.',
        RESULT_IDS
      );
    }

    // Sign always sits on the numerator; denominator stays positive.
    if (denominator < 0) {
      numerator = -numerator;
      denominator = -denominator;
    }
    if (numerator === 0) denominator = Math.abs(denominator);

    const divisor = gcd(numerator, denominator);
    const simplifiedNumerator = numerator / divisor;
    const simplifiedDenominator = denominator / divisor;

    C.clearError();

    const primaryEl = document.getElementById('resFracPrimary');
    if (primaryEl) {
      primaryEl.textContent =
        simplifiedDenominator === 1
          ? `${simplifiedNumerator}`
          : `${simplifiedNumerator}/${simplifiedDenominator}`;
    }

    const mixedEl = document.getElementById('resFracMixed');
    if (mixedEl) {
      const absNumerator = Math.abs(simplifiedNumerator);
      if (absNumerator > simplifiedDenominator) {
        const whole = Math.floor(absNumerator / simplifiedDenominator);
        const remainder = absNumerator % simplifiedDenominator;
        const sign = simplifiedNumerator < 0 ? '-' : '';
        mixedEl.textContent =
          remainder === 0
            ? `${sign}${whole}`
            : `${sign}${whole} ${remainder}/${simplifiedDenominator}`;
      } else {
        mixedEl.textContent = '—';
      }
    }

    const decimalEl = document.getElementById('resFracDecimal');
    if (decimalEl) {
      decimalEl.textContent = U.formatNumber(
        simplifiedNumerator / simplifiedDenominator,
        4
      );
    }

    const simplifiedEl = document.getElementById('resFracSimplified');
    if (simplifiedEl) {
      simplifiedEl.textContent =
        divisor > 1
          ? `Simplified from ${numerator}/${denominator} (÷${divisor})`
          : 'Already in lowest terms';
    }
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyFracResult', () => {
    const a1 = document.getElementById('fracA1')?.value || '';
    const b1 = document.getElementById('fracB1')?.value || '';
    const a2 = document.getElementById('fracA2')?.value || '';
    const b2 = document.getElementById('fracB2')?.value || '';
    const op = document.getElementById('fracOp')?.value || 'add';
    const symbol = { add: '+', sub: '−', mul: '×', div: '÷' }[op] || '+';
    const primary = document.getElementById('resFracPrimary')?.textContent || '';
    const mixed = document.getElementById('resFracMixed')?.textContent || '';
    const decimal = document.getElementById('resFracDecimal')?.textContent || '';
    return `SitPanda Fraction Calculation\n${a1}/${b1} ${symbol} ${a2}/${b2} = ${primary} (mixed: ${mixed}, decimal: ${decimal})\nhttps://sitpanda.com/math/fraction-calculator/`;
  });

  C.bindReset(
    'resetFracForm',
    { fracA1: 3, fracB1: 4, fracOp: 'add', fracA2: 5, fracB2: 6 },
    calculate
  );

  calculate();
})();
