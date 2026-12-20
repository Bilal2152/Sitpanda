(function initWorkingDaysCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const RESULT_IDS = ['resWdWorking', 'resWdTotal', 'resWdWeekends', 'resWdWeeks'];
  const MS_PER_DAY = 24 * 60 * 60 * 1000;

  // Build a UTC-midnight date without the 1900-offset Date.UTC applies
  // to years 0-99, so all arithmetic is timezone- and DST-proof.
  function makeUtcDate(year, monthZeroIndexed, day) {
    const dt = new Date(0);
    dt.setUTCFullYear(year, monthZeroIndexed, day);
    dt.setUTCHours(0, 0, 0, 0);
    return dt;
  }

  // Strict YYYY-MM-DD parse: rejects malformed strings and impossible
  // dates such as 2026-02-30 that Date would silently roll over.
  function parseUtcDate(isoStr) {
    if (!isoStr || !/^\d{4}-\d{2}-\d{2}$/.test(isoStr)) return null;
    const [y, m, d] = isoStr.split('-').map(Number);
    const dt = makeUtcDate(y, m - 1, d);
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
      return null;
    }
    return dt;
  }

  function plural(count, unit) {
    return `${U.formatNumber(count, 0)} ${unit}${count === 1 ? '' : 's'}`;
  }

  function calculate() {
    const startInput = document.getElementById('wdStart');
    const endInput = document.getElementById('wdEnd');
    if (!startInput || !endInput) return;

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
        'The end date must be on or after the start date. Swap the dates to count the working days.',
        RESULT_IDS
      );
    }

    const v = U.validateFields({
      holidays: ['wdHolidays', { label: 'the number of weekday public holidays', min: 0 }]
    });
    if (!v.ok) return C.showError(v.error, RESULT_IDS);
    const holidays = v.values.holidays;
    if (!Number.isInteger(holidays)) {
      return C.showError(
        'The number of weekday public holidays must be a whole number.',
        RESULT_IDS
      );
    }

    // Inclusive of both endpoints.
    const totalDays = Math.round((end - start) / MS_PER_DAY) + 1;

    // Weekend days: 2 per full week, plus any Sat/Sun in the remainder
    // (at most 6 days checked individually, however long the range is).
    const fullWeeks = Math.floor(totalDays / 7);
    let weekendDays = fullWeeks * 2;
    const startWeekday = start.getUTCDay(); // 0 = Sunday, 6 = Saturday
    for (let i = fullWeeks * 7; i < totalDays; i += 1) {
      const weekday = (startWeekday + i) % 7;
      if (weekday === 0 || weekday === 6) weekendDays += 1;
    }

    const weekdays = totalDays - weekendDays;
    if (holidays > weekdays) {
      return C.showError(
        `Weekday public holidays cannot exceed the ${plural(weekdays, 'weekday')} in this date range.`,
        RESULT_IDS
      );
    }
    C.clearError();

    const workingDays = weekdays - holidays;
    const workingWeeks = workingDays / 5;

    const workingEl = document.getElementById('resWdWorking');
    const totalEl = document.getElementById('resWdTotal');
    const weekendsEl = document.getElementById('resWdWeekends');
    const weeksEl = document.getElementById('resWdWeeks');

    if (workingEl) workingEl.textContent = plural(workingDays, 'day');
    if (totalEl) totalEl.textContent = plural(totalDays, 'day');
    if (weekendsEl) weekendsEl.textContent = plural(weekendDays, 'day');
    if (weeksEl) {
      weeksEl.textContent = `${U.formatNumber(workingWeeks, 1)} week${workingWeeks === 1 ? '' : 's'}`;
    }
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyWdResult', () => {
    const start = document.getElementById('wdStart')?.value || '';
    const end = document.getElementById('wdEnd')?.value || '';
    const holidays = document.getElementById('wdHolidays')?.value || '0';
    const working = document.getElementById('resWdWorking')?.textContent || '';
    const total = document.getElementById('resWdTotal')?.textContent || '';
    const weekends = document.getElementById('resWdWeekends')?.textContent || '';
    const weeks = document.getElementById('resWdWeeks')?.textContent || '';
    return `Working Days: ${start} to ${end} = ${working} (${total} total, ${weekends} weekend, ${holidays} weekday holidays; ${weeks})\nCalculated via SitPanda (https://sitpanda.com/date/working-days-calculator/)`;
  });

  C.bindReset(
    'resetWdForm',
    { wdStart: '2026-12-01', wdEnd: '2026-12-31', wdHolidays: 0 },
    calculate
  );

  calculate();
})();
