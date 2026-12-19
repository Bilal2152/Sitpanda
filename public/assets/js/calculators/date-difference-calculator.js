(function initDateDifferenceCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const RESULT_IDS = ['resDdDays', 'resDdWeeks', 'resDdBreakdown', 'resDdInclusive'];
  const MS_PER_DAY = 24 * 60 * 60 * 1000;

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
    const dt = makeUtcDate(y, m - 1, d);
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
      return null;
    }
    return dt;
  }

  function daysInMonth(year, monthZeroIndexed) {
    // Day 0 of the next month is the last day of this month.
    return makeUtcDate(year, monthZeroIndexed + 1, 0).getUTCDate();
  }

  function plural(count, unit) {
    return `${U.formatNumber(count, 0)} ${unit}${count === 1 ? '' : 's'}`;
  }

  // Calendar years/months/days from start to end (end >= start), borrowing
  // the exact length of the preceding month, as in the age calculator.
  function calendarBreakdown(start, end) {
    let years = end.getUTCFullYear() - start.getUTCFullYear();
    let months = end.getUTCMonth() - start.getUTCMonth();
    let days = end.getUTCDate() - start.getUTCDate();

    if (days < 0) {
      months -= 1;
      const prevMonthIndex = (end.getUTCMonth() - 1 + 12) % 12;
      const prevMonthYear =
        prevMonthIndex === 11 ? end.getUTCFullYear() - 1 : end.getUTCFullYear();
      days += daysInMonth(prevMonthYear, prevMonthIndex);
    }

    if (months < 0) {
      years -= 1;
      months += 12;
    }

    return { years, months, days };
  }

  function calculate() {
    const startInput = document.getElementById('ddStart');
    const endInput = document.getElementById('ddEnd');
    const inclusiveInput = document.getElementById('ddInclusive');
    if (!startInput || !endInput || !inclusiveInput) return;

    const start = parseUtcDate(startInput.value);
    const end = parseUtcDate(endInput.value);

    if (!start) {
      return C.showError('Please enter a valid start date.', RESULT_IDS);
    }
    if (!end) {
      return C.showError('Please enter a valid end date.', RESULT_IDS);
    }
    if (end < start) {
      return C.showError(
        'The end date must be on or after the start date. Swap the dates to measure the gap.',
        RESULT_IDS
      );
    }
    C.clearError();

    const inclusive = inclusiveInput.value === 'yes';
    const diffDays = Math.round((end - start) / MS_PER_DAY);
    const totalDays = inclusive ? diffDays + 1 : diffDays;

    const weeks = Math.floor(totalDays / 7);
    const remDays = totalDays % 7;

    // Inclusive counting adds one day, so break down start -> end + 1 day.
    const breakdownEnd = inclusive
      ? new Date(end.getTime() + MS_PER_DAY)
      : end;
    const { years, months, days } = calendarBreakdown(start, breakdownEnd);

    const daysEl = document.getElementById('resDdDays');
    const weeksEl = document.getElementById('resDdWeeks');
    const breakdownEl = document.getElementById('resDdBreakdown');
    const inclusiveEl = document.getElementById('resDdInclusive');

    if (daysEl) daysEl.textContent = plural(totalDays, 'day');
    if (weeksEl) {
      weeksEl.textContent = `${plural(weeks, 'week')}, ${plural(remDays, 'day')}`;
    }
    if (breakdownEl) {
      breakdownEl.textContent =
        `${plural(years, 'year')}, ${plural(months, 'month')}, ${plural(days, 'day')}`;
    }
    if (inclusiveEl) {
      inclusiveEl.textContent = inclusive
        ? `${plural(totalDays, 'day')} (both endpoints counted)`
        : `${plural(diffDays + 1, 'day')} if counting both endpoints`;
    }
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyDdResult', () => {
    const start = document.getElementById('ddStart')?.value || '';
    const end = document.getElementById('ddEnd')?.value || '';
    const days = document.getElementById('resDdDays')?.textContent || '';
    const weeks = document.getElementById('resDdWeeks')?.textContent || '';
    const breakdown = document.getElementById('resDdBreakdown')?.textContent || '';
    return `Date Difference: ${start} to ${end} = ${days} (${weeks}; ${breakdown})\nCalculated via SitPanda (https://sitpanda.com/date/date-difference-calculator/)`;
  });

  C.bindReset(
    'resetDdForm',
    { ddStart: '2026-01-01', ddEnd: '2026-12-20', ddInclusive: 'no' },
    calculate
  );

  calculate();
})();
