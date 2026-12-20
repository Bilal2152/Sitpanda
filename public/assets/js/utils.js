window.SitPandaUtils = {
  // True only when every value is a finite number. Calculators can use
  // this to blank/error on overflow instead of displaying a result.
  isFiniteResult(...values) {
    return values.every((value) => Number.isFinite(value));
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
