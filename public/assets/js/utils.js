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

  // Safe numeric input parser (prevents NaN or negative crashes)
  num(val, fallback = 0) {
    const parsed = parseFloat(val);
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
