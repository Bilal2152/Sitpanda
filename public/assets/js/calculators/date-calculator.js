(function initDateCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const RESULT_IDS = ['resDcPrimary', 'resDcWeekday', 'resDcDetail', 'resDcSpan'];
  const MS_PER_DAY = 24 * 60 * 60 * 1000;
  const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Build a UTC-midnight date without the 1900-offset Date.UTC applies
  // to years 0-99, so all arithmetic is timezone- and DST-proof.
  function makeUtcDate(year, monthZeroIndexed, day) {
    const dt = new Date(0);
    dt.setUTCFullYear(year, monthZeroIndexed, day);
    dt.setUTCHours(0, 0, 0, 0);
    return dt;
  }

  function parseUtcDate(isoStr) {
    if (!isoStr || !/^\d{4}-\d{2}-\d{2}$/.test(isoStr)) return null;
    const [y, m, d] = isoStr.split('-').map(Number);
    if (y < 1) return null;
    const dt = makeUtcDate(y, m - 1, d);
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
      return null;
    }
    return dt;
  }

  function daysInMonth(year, monthOneIndexed) {
    return [
      31,
      (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 ? 29 : 28,
      31, 30, 31, 30, 31, 31, 30, 31, 30, 31
    ][monthOneIndexed - 1];
  }

  function formatDate(dt) {
    return `${WEEKDAYS[dt.getUTCDay()]}, ${dt.getUTCDate()} ${MONTHS[dt.getUTCMonth()]} ${dt.getUTCFullYear()}`;
  }

  function plural(count, unit) {
    return `${U.formatNumber(count, 0)} ${unit}${count === 1 ? '' : 's'}`;
  }

  // Add whole calendar months, clamping the day to the target month's
  // last day when it does not exist there (31 Jan + 1 month -> 28 Feb
  // in a non-leap year; 29 Feb 2024 + 1 year -> 28 Feb 2025).
  function addMonthsClamped(dt, monthsToAdd) {
    const index = dt.getUTCFullYear() * 12 + dt.getUTCMonth() + monthsToAdd;
    const year = Math.floor(index / 12);
    const monthZero = index - year * 12;
    const day = Math.min(dt.getUTCDate(), daysInMonth(year, monthZero + 1));
    return makeUtcDate(year, monthZero, day);
  }

  function setResults(primary, weekday, detail, span) {
    const values = {
      resDcPrimary: primary,
      resDcWeekday: weekday,
      resDcDetail: detail,
      resDcSpan: span
    };
    Object.entries(values).forEach(([id, text]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    });
  }

  function setLabel(text) {
    const el = document.getElementById('resDcLabel');
    if (el) el.textContent = text;
  }

  function calculate() {
    const modeInput = document.getElementById('dcMode');
    const startInput = document.getElementById('dcStart');
    if (!modeInput || !startInput) return;

    const start = parseUtcDate(startInput.value);
    if (!start) {
      return C.showError('Please enter a valid start date.', RESULT_IDS);
    }

    if (modeInput.value === 'between') {
      const endInput = document.getElementById('dcEnd');
      const end = endInput ? parseUtcDate(endInput.value) : null;
      if (!end) {
        return C.showError('Please enter a valid end date.', RESULT_IDS);
      }
      C.clearError();
      setLabel('Days Between Dates');

      const diffDays = Math.round((end - start) / MS_PER_DAY);
      const absDays = Math.abs(diffDays);
      const weeks = Math.floor(absDays / 7);
      const remDays = absDays % 7;
      const earlier = diffDays < 0 ? end : start;
      const later = diffDays < 0 ? start : end;
      const breakdown = U.calendarBreakdown(
        { year: earlier.getUTCFullYear(), month: earlier.getUTCMonth() + 1, day: earlier.getUTCDate() },
        { year: later.getUTCFullYear(), month: later.getUTCMonth() + 1, day: later.getUTCDate() }
      );
      const sign = diffDays < 0 ? '−' : '';

      setResults(
        `${sign}${plural(absDays, 'day')}`,
        formatDate(end),
        `${sign}${plural(weeks, 'week')}, ${plural(remDays, 'day')}`,
        `${sign}${plural(breakdown.years, 'year')}, ${plural(breakdown.months, 'month')}, ${plural(breakdown.days, 'day')}` +
          (diffDays < 0 ? ' (end date is before start date)' : '')
      );
      C.showWorking([
        `${formatDate(start)} to ${formatDate(end)} is ${sign}${plural(absDays, 'day')} (counted in UTC, so daylight saving never shifts the count)`,
        `${absDays} ÷ 7 = ${plural(weeks, 'week')} with ${plural(remDays, 'day')} remaining`
      ]);
      return;
    }

    // Add / subtract mode. Years and months are applied first as whole
    // calendar months (with month-end clamping), then weeks and days
    // as exact day counts.
    const directionInput = document.getElementById('dcDirection');
    const sign = directionInput && directionInput.value === 'subtract' ? -1 : 1;

    const v = U.validateFields({
      years: ['dcYears', { label: 'Years', min: 0, max: 500, integer: true }],
      months: ['dcMonths', { label: 'Months', min: 0, max: 6000, integer: true }],
      weeks: ['dcWeeks', { label: 'Weeks', min: 0, max: 26000, integer: true }],
      days: ['dcDays', { label: 'Days', min: 0, max: 182500, integer: true }]
    });
    if (!v.ok) return C.showError(v.error, RESULT_IDS);

    const totalMonths = sign * (v.values.years * 12 + v.values.months);
    const totalDays = sign * (v.values.weeks * 7 + v.values.days);
    const shifted = addMonthsClamped(start, totalMonths);
    const result = new Date(shifted.getTime() + totalDays * MS_PER_DAY);
    const resultYear = result.getUTCFullYear();
    if (!Number.isFinite(result.getTime()) || resultYear < 1 || resultYear > 9999) {
      return C.showError(
        'That offset lands outside the supported year range (1–9999). Please use a smaller offset.',
        RESULT_IDS
      );
    }
    C.clearError();
    setLabel(sign < 0 ? 'Date After Subtracting' : 'Date After Adding');

    const spanDays = Math.round((result - start) / MS_PER_DAY);
    const parts = [];
    if (v.values.years) parts.push(plural(v.values.years, 'year'));
    if (v.values.months) parts.push(plural(v.values.months, 'month'));
    if (v.values.weeks) parts.push(plural(v.values.weeks, 'week'));
    if (v.values.days) parts.push(plural(v.values.days, 'day'));
    const offsetText = parts.length
      ? `${sign < 0 ? '−' : '+'} ${parts.join(', ')}`
      : 'No offset (same date)';

    setResults(
      formatDate(result),
      WEEKDAYS[result.getUTCDay()],
      offsetText,
      spanDays === 0
        ? 'Same date as the start'
        : `${plural(Math.abs(spanDays), 'day')} ${spanDays > 0 ? 'after' : 'before'} the start date`
    );
    C.showWorking([
      totalMonths === 0
        ? `Start: ${formatDate(start)} (no whole months to add or subtract)`
        : `${formatDate(start)} ${totalMonths > 0 ? '+' : '−'} ${plural(Math.abs(totalMonths), 'calendar month')} = ${formatDate(shifted)} (month-end dates clamp, e.g. 31 January + 1 month = 28 February)`,
      totalDays === 0
        ? `No extra weeks or days, so the result is ${formatDate(result)}`
        : `${formatDate(shifted)} ${totalDays > 0 ? '+' : '−'} ${plural(Math.abs(totalDays), 'day')} = ${formatDate(result)} (${WEEKDAYS[result.getUTCDay()]})`
    ]);
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyDcResult', () => {
    const mode = document.getElementById('dcMode')?.value || 'add';
    const start = document.getElementById('dcStart')?.value || '';
    const primary = document.getElementById('resDcPrimary')?.textContent || '';
    if (mode === 'between') {
      const end = document.getElementById('dcEnd')?.value || '';
      return `Date Calculator: ${start} to ${end} = ${primary}\nCalculated via SitPanda (https://sitpanda.com/date/date-calculator/)`;
    }
    const detail = document.getElementById('resDcDetail')?.textContent || '';
    return `Date Calculator: ${start} ${detail} = ${primary}\nCalculated via SitPanda (https://sitpanda.com/date/date-calculator/)`;
  });

  C.bindReset(
    'resetDcForm',
    {
      dcMode: 'add',
      dcStart: '2026-12-22',
      dcDirection: 'add',
      dcYears: '0',
      dcMonths: '0',
      dcWeeks: '0',
      dcDays: '90',
      dcEnd: '2027-03-22'
    },
    calculate
  );

  calculate();
})();
