window.SitPandaUtils = {
  // Format number with commas and fixed decimals
  formatNumber(num, decimals = 2) {
    if (!Number.isFinite(num)) return '0';
    return num.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  },

  // Format currency (PKR, USD, INR, etc.)
  formatCurrency(amount, currency = 'PKR', decimals = 0) {
    if (!Number.isFinite(amount)) return `${currency} 0`;
    const formatted = Math.abs(amount).toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
    const sign = amount < 0 ? '-' : '';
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

  // Load versioned JSON data file from /data/
  async loadData(filename) {
    const res = await fetch(`/data/${filename}`);
    if (!res.ok) throw new Error(`Failed to load ${filename}`);
    return res.json();
  }
};
