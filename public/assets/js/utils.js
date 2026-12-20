window.SitPandaUtils = {
  // True only when every value is a finite number. Calculators can use
  // this to blank/error on overflow instead of displaying a result.
  isFiniteResult(...values) {
    return values.every((value) => Number.isFinite(value));
  },

  // Shared user-facing message when finite inputs overflow/underflow
  // into a result that cannot be represented (Infinity/NaN). Calculators
  // show this and blank every result instead of a partial "—".
  OVERFLOW_ERROR:
    'Those values produce a result too large to represent. Please use smaller values.',

  // Convert a term in years to whole months for monthly-payment
  // calculators. A term under 1 month, or one that is not a whole
  // number of months (0.04y, 0.1y, 3.33y), is a validation error —
  // never silently rounded to 0 or 1 month. Decimal years that are
  // whole months (0.25, 0.5, 2.5) are fine.
  // Returns { months, error } with a user-facing error or null.
  termMonths(years, label = 'the term') {
    const exact = years * 12;
    const months = Math.round(exact);
    if (!Number.isFinite(exact) || months < 1 || Math.abs(exact - months) > 1e-9) {
      return {
        months: NaN,
        error: `${label} must be at least 1 month and a whole number of months (for example 0.25, 0.5, 1 or 2.5 years).`
      };
    }
    return { months, error: null };
  },

  // Format number with commas and fixed decimals.
  // Non-finite results (overflow, NaN) render as an em dash, never as a
  // confident-looking 0.
  formatNumber(num, decimals = 2) {
    if (!Number.isFinite(num)) return '—';
    const out = num.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
    // Normalize "-0" / "-0.0" (tiny negatives rounding to zero) to "0".
    return /^-0(\.0+)?$/.test(out) ? out.slice(1) : out;
  },

  // Format currency (PKR, USD, INR, etc.)
  formatCurrency(amount, currency = 'USD', decimals = 0) {
    if (!Number.isFinite(amount)) return '—';
    const formatted = Math.abs(amount).toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
    const sign = amount < 0 && Number(formatted.replace(/,/g, '')) !== 0 ? '-' : '';
    return `${sign}${currency} ${formatted}`;
  },

  // Safe numeric parser: accepts raw value, DOM element, or element ID string
  num(valOrId, fallback = 0) {
    let raw = valOrId;
    if (typeof valOrId === 'string') {
      const el = document.getElementById(valOrId);
      if (el) raw = el.value;
    } else if (valOrId && typeof valOrId === 'object' && 'value' in valOrId) {
      raw = valOrId.value;
    }
    const parsed = parseFloat(raw);
    return Number.isFinite(parsed) ? parsed : fallback;
  },

  // Clamp value between min and max
  clamp(val, min, max) {
    return Math.min(Math.max(val, min), max);
  },

  // Calendar years/months/days between two dates (end >= start), given as
  // { year, month, day } with month 1-12. Borrows the exact length of the
  // preceding month; when the start day does not exist in that month
  // (e.g. 31 Jan -> 1 Mar borrows a 28-day February and would leave
  // negative days), the completed-months anchor clamps to that month's
  // last day (28 Feb), so 31 Jan -> 1 Mar is 1 month, 1 day.
  calendarBreakdown(start, end) {
    const daysInMonth = (year, month) =>
      [31, (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 ? 29 : 28,
       31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1];
    // Days since civil epoch (Howard Hinnant's algorithm); exact for any
    // year, unlike Date.UTC which offsets years 0-99.
    const dayNumber = ({ year, month, day }) => {
      const y = month <= 2 ? year - 1 : year;
      const era = Math.floor(y / 400);
      const yoe = y - era * 400;
      const mp = (month + 9) % 12;
      const doy = Math.floor((153 * mp + 2) / 5) + day - 1;
      const doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
      return era * 146097 + doe;
    };

    let totalMonths = (end.year - start.year) * 12 + (end.month - start.month);
    let days = end.day - start.day;
    if (days < 0) {
      totalMonths -= 1;
      const prevMonth = end.month === 1 ? 12 : end.month - 1;
      const prevYear = end.month === 1 ? end.year - 1 : end.year;
      days += daysInMonth(prevYear, prevMonth);
    }
    if (days < 0) {
      // Start day exceeds the borrowed month's length: anchor on the
      // clamped month-anniversary and count the remaining days from it.
      const anchorIndex = start.year * 12 + (start.month - 1) + totalMonths;
      const anchorYear = Math.floor(anchorIndex / 12);
      const anchorMonth = (anchorIndex % 12) + 1;
      const anchor = {
        year: anchorYear,
        month: anchorMonth,
        day: Math.min(start.day, daysInMonth(anchorYear, anchorMonth))
      };
      days = dayNumber(end) - dayNumber(anchor);
    }
    return {
      years: Math.floor(totalMonths / 12),
      months: totalMonths % 12,
      days
    };
  },

  // Read a numeric field without silently substituting a default.
  // Returns { value, error } — error is a user-facing message or null.
  // opts: { label, min, max, minExclusive, maxExclusive, integer }
  field(id, opts = {}) {
    const el = document.getElementById(id);
    const label = opts.label || id;
    const raw = el ? String(el.value).trim() : '';
    if (raw === '') return { value: NaN, error: `Please enter ${label}.` };
    const value = Number(raw);
    if (!Number.isFinite(value)) return { value: NaN, error: `${label} must be a number.` };
    if (opts.integer && !Number.isInteger(value))
      return { value, error: `${label} must be a whole number.` };
    if (opts.min !== undefined) {
      if (opts.minExclusive && value <= opts.min)
        return { value, error: `${label} must be greater than ${opts.min}.` };
      if (!opts.minExclusive && value < opts.min)
        return { value, error: `${label} must be at least ${opts.min}.` };
    }
    if (opts.max !== undefined) {
      if (opts.maxExclusive && value >= opts.max)
        return { value, error: `${label} must be less than ${opts.max}.` };
      if (!opts.maxExclusive && value > opts.max)
        return { value, error: `${label} must be at most ${opts.max}.` };
    }
    return { value, error: null };
  },

  // Validate several fields at once: specs = { key: [id, opts] }
  // Returns { ok, values, error } with the first error found.
  validateFields(specs) {
    const values = {};
    for (const [key, [id, opts]] of Object.entries(specs)) {
      const r = this.field(id, opts);
      if (r.error) return { ok: false, values, error: r.error };
      values[key] = r.value;
    }
    return { ok: true, values, error: null };
  },

  // Load versioned JSON data file from /data/
  async loadData(filename) {
    const res = await fetch(`/data/${filename}`);
    if (!res.ok) throw new Error(`Failed to load ${filename}`);
    return res.json();
  }
};
