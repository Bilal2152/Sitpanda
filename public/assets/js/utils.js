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

  // Format currency (PKR, USD, INR, etc.) as "CODE amount" with the
  // grouping convention of that currency (lakh/crore for INR/BDT/NPR
  // via en-IN; PKR keeps western grouping — Intl en-PK/ur-PK do not
  // lakh-group, and site copy/tests use western grouping for PKR).
  formatCurrency(amount, currency = 'USD', decimals = 0) {
    if (!Number.isFinite(amount)) return '—';
    const locale =
      (window.SitPandaCurrency &&
        window.SitPandaCurrency.localeForCurrency(currency)) ||
      'en-US';
    const formatted = Math.abs(amount).toLocaleString(locale, {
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

/* ------------------------------------------------------------------ */
/* Region-aware currency                                               */
/*                                                                     */
/* Every money calculator has a currency <select> whose id ends in     */
/* "Currency". This module (a) expands those selects to the full       */
/* currency list, (b) pre-selects the visitor's currency, and          */
/* (c) remembers an explicit user choice across calculators.          */
/*                                                                     */
/* Detection is client-side only — no permission prompts, no           */
/* third-party geo trackers: the region subtag of the browser          */
/* language (e.g. en-PK, de-DE) first, the IANA time zone as a         */
/* secondary signal. Precedence: ?currency=XXX URL parameter >         */
/* stored user choice (localStorage "sitpanda-currency") > detected    */
/* > the page's own default. A shared-link field parameter (e.g.       */
/* ?mortCurrency=PKR, applied by calculator-core initShare after       */
/* this runs) still wins over all of these.                            */
/*                                                                     */
/* Changing currency changes the label/grouping only — amounts are     */
/* never converted. Static worked examples stay labelled in their      */
/* original currency.                                                  */
/* ------------------------------------------------------------------ */
window.SitPandaCurrency = (function () {
  var STORAGE_KEY = 'sitpanda-currency';

  var CURRENCIES = [
    ['USD', 'US Dollar'], ['EUR', 'Euro'], ['GBP', 'British Pound'],
    ['PKR', 'Pakistani Rupee'], ['INR', 'Indian Rupee'],
    ['AED', 'UAE Dirham'], ['SAR', 'Saudi Riyal'],
    ['CAD', 'Canadian Dollar'], ['AUD', 'Australian Dollar'],
    ['NZD', 'New Zealand Dollar'], ['SGD', 'Singapore Dollar'],
    ['MYR', 'Malaysian Ringgit'], ['IDR', 'Indonesian Rupiah'],
    ['BDT', 'Bangladeshi Taka'], ['LKR', 'Sri Lankan Rupee'],
    ['NPR', 'Nepalese Rupee'], ['QAR', 'Qatari Riyal'],
    ['KWD', 'Kuwaiti Dinar'], ['OMR', 'Omani Rial'],
    ['BHD', 'Bahraini Dinar'], ['TRY', 'Turkish Lira'],
    ['ZAR', 'South African Rand'], ['NGN', 'Nigerian Naira'],
    ['KES', 'Kenyan Shilling'], ['EGP', 'Egyptian Pound'],
    ['JPY', 'Japanese Yen'], ['CNY', 'Chinese Yuan'],
    ['KRW', 'South Korean Won'], ['CHF', 'Swiss Franc'],
    ['SEK', 'Swedish Krona'], ['NOK', 'Norwegian Krone'],
    ['DKK', 'Danish Krone'], ['PLN', 'Polish Zloty'],
    ['BRL', 'Brazilian Real'], ['MXN', 'Mexican Peso'],
    ['HKD', 'Hong Kong Dollar']
  ];
  var KNOWN = {};
  CURRENCIES.forEach(function (pair) { KNOWN[pair[0]] = pair[1]; });

  var COUNTRY_CURRENCY = {
    US: 'USD', GB: 'GBP', PK: 'PKR', IN: 'INR', AE: 'AED', SA: 'SAR',
    CA: 'CAD', AU: 'AUD', NZ: 'NZD', SG: 'SGD', MY: 'MYR', ID: 'IDR',
    BD: 'BDT', LK: 'LKR', NP: 'NPR', QA: 'QAR', KW: 'KWD', OM: 'OMR',
    BH: 'BHD', TR: 'TRY', ZA: 'ZAR', NG: 'NGN', KE: 'KES', EG: 'EGP',
    JP: 'JPY', CN: 'CNY', KR: 'KRW', CH: 'CHF', SE: 'SEK', NO: 'NOK',
    DK: 'DKK', PL: 'PLN', BR: 'BRL', MX: 'MXN', HK: 'HKD',
    // Eurozone
    DE: 'EUR', FR: 'EUR', ES: 'EUR', IT: 'EUR', NL: 'EUR', BE: 'EUR',
    AT: 'EUR', IE: 'EUR', PT: 'EUR', FI: 'EUR', GR: 'EUR', LU: 'EUR',
    MT: 'EUR', CY: 'EUR', EE: 'EUR', LV: 'EUR', LT: 'EUR', SI: 'EUR',
    SK: 'EUR', HR: 'EUR'
  };

  var TIMEZONE_CURRENCY = {
    'America/New_York': 'USD', 'America/Chicago': 'USD',
    'America/Denver': 'USD', 'America/Phoenix': 'USD',
    'America/Los_Angeles': 'USD', 'America/Anchorage': 'USD',
    'Pacific/Honolulu': 'USD', 'America/Toronto': 'CAD',
    'America/Vancouver': 'CAD', 'America/Winnipeg': 'CAD',
    'America/Mexico_City': 'MXN', 'America/Sao_Paulo': 'BRL',
    'Europe/London': 'GBP', 'Europe/Dublin': 'EUR',
    'Europe/Berlin': 'EUR', 'Europe/Paris': 'EUR', 'Europe/Madrid': 'EUR',
    'Europe/Rome': 'EUR', 'Europe/Amsterdam': 'EUR',
    'Europe/Brussels': 'EUR', 'Europe/Vienna': 'EUR',
    'Europe/Lisbon': 'EUR', 'Europe/Helsinki': 'EUR',
    'Europe/Athens': 'EUR', 'Europe/Zurich': 'CHF',
    'Europe/Stockholm': 'SEK', 'Europe/Oslo': 'NOK',
    'Europe/Copenhagen': 'DKK', 'Europe/Warsaw': 'PLN',
    'Europe/Istanbul': 'TRY', 'Africa/Lagos': 'NGN',
    'Africa/Nairobi': 'KES', 'Africa/Cairo': 'EGP',
    'Africa/Johannesburg': 'ZAR', 'Asia/Karachi': 'PKR',
    'Asia/Kolkata': 'INR', 'Asia/Calcutta': 'INR', 'Asia/Dhaka': 'BDT',
    'Asia/Colombo': 'LKR', 'Asia/Kathmandu': 'NPR', 'Asia/Dubai': 'AED',
    'Asia/Riyadh': 'SAR', 'Asia/Qatar': 'QAR', 'Asia/Kuwait': 'KWD',
    'Asia/Muscat': 'OMR', 'Asia/Bahrain': 'BHD', 'Asia/Singapore': 'SGD',
    'Asia/Kuala_Lumpur': 'MYR', 'Asia/Jakarta': 'IDR', 'Asia/Tokyo': 'JPY',
    'Asia/Shanghai': 'CNY', 'Asia/Seoul': 'KRW', 'Asia/Hong_Kong': 'HKD',
    'Australia/Sydney': 'AUD', 'Australia/Melbourne': 'AUD',
    'Australia/Brisbane': 'AUD', 'Australia/Perth': 'AUD',
    'Australia/Adelaide': 'AUD', 'Pacific/Auckland': 'NZD'
  };

  // English locale whose grouping matches the currency. INR/BDT/NPR
  // lakh-crore group via en-IN; EUR uses en-IE (western grouping, dot
  // decimal) so the English site never mixes decimal commas in.
  var CURRENCY_LOCALE = {
    USD: 'en-US', EUR: 'en-IE', GBP: 'en-GB', PKR: 'en-PK',
    INR: 'en-IN', BDT: 'en-IN', NPR: 'en-IN', AED: 'en-AE',
    SAR: 'en-SA', CAD: 'en-CA', AUD: 'en-AU', NZD: 'en-NZ',
    SGD: 'en-SG', MYR: 'en-MY', LKR: 'en-LK', ZAR: 'en-ZA',
    NGN: 'en-NG', KES: 'en-KE', JPY: 'en-JP', CNY: 'en-CN',
    KRW: 'en-KR', HKD: 'en-HK'
  };

  function isKnown(code) {
    return typeof code === 'string' && KNOWN[code.toUpperCase()] !== undefined;
  }

  function currencyForCountry(country) {
    if (!country) return null;
    return COUNTRY_CURRENCY[String(country).toUpperCase()] || null;
  }

  function currencyForTimezone(timeZone) {
    if (!timeZone) return null;
    return TIMEZONE_CURRENCY[timeZone] || null;
  }

  // Region subtag of a BCP-47 tag: en-PK -> PK, zh-Hant-TW -> TW.
  // Script subtags (4 letters) and UN M49 regions (3 digits, e.g.
  // es-419) are skipped — they do not name a single country.
  function regionFromLanguage(tag) {
    if (!tag) return null;
    var parts = String(tag).split('-');
    for (var i = 1; i < parts.length; i++) {
      if (/^[A-Za-z]{2}$/.test(parts[i])) return parts[i].toUpperCase();
    }
    return null;
  }

  function currencyFromLanguages(languages) {
    var list = languages || [];
    for (var i = 0; i < list.length; i++) {
      var currency = currencyForCountry(regionFromLanguage(list[i]));
      if (currency) return currency;
    }
    return null;
  }

  // Pure detection: locale region first, time zone second, else null
  // (caller keeps the page default rather than guessing).
  function detectCurrency(signals) {
    signals = signals || {};
    var fromLocale = currencyFromLanguages(signals.languages);
    if (fromLocale) return { currency: fromLocale, source: 'locale' };
    var fromZone = currencyForTimezone(signals.timeZone);
    if (fromZone) return { currency: fromZone, source: 'timezone' };
    return null;
  }

  // Pure precedence: URL > stored choice > detected > page default.
  function resolveCurrency(opts) {
    opts = opts || {};
    if (isKnown(opts.urlCurrency)) {
      return { currency: opts.urlCurrency.toUpperCase(), source: 'url' };
    }
    if (isKnown(opts.stored)) {
      return { currency: opts.stored.toUpperCase(), source: 'stored' };
    }
    if (opts.detected && isKnown(opts.detected.currency)) {
      return { currency: opts.detected.currency, source: opts.detected.source };
    }
    return { currency: opts.fallback || 'USD', source: 'default' };
  }

  function localeForCurrency(code) {
    return CURRENCY_LOCALE[String(code || '').toUpperCase()] || 'en-US';
  }

  function storedCurrency() {
    try {
      var value = window.localStorage.getItem(STORAGE_KEY);
      return isKnown(value) ? value.toUpperCase() : null;
    } catch (_) {
      return null;
    }
  }

  function rememberCurrency(code) {
    if (!isKnown(code)) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, code.toUpperCase());
    } catch (_) { /* storage unavailable: choice lasts this page only */ }
  }

  function browserSignals() {
    var languages = [];
    try {
      languages = (navigator.languages && navigator.languages.length)
        ? navigator.languages
        : (navigator.language ? [navigator.language] : []);
    } catch (_) { languages = []; }
    var timeZone = null;
    try {
      timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || null;
    } catch (_) { timeZone = null; }
    return { languages: languages, timeZone: timeZone };
  }

  function urlCurrency() {
    try {
      var params = new URLSearchParams(window.location.search || '');
      var value = params.get('currency');
      return isKnown(value) ? value.toUpperCase() : null;
    } catch (_) {
      return null;
    }
  }

  var initialized = false;

  // Expand every currency select to the full list and pre-select the
  // resolved currency. Applying dispatches 'input' only (recalculate,
  // no persistence, no preset side effects); a genuine user change
  // fires 'change' with isTrusted and is remembered.
  function initCurrencySelectors() {
    if (initialized) return;
    initialized = true;
    var app = document.getElementById('calculatorApp');
    if (!app) return;
    var selects = Array.from(app.querySelectorAll('select')).filter(
      function (el) { return /Currency$/.test(el.id || ''); }
    );
    if (!selects.length) return;

    var resolved = resolveCurrency({
      urlCurrency: urlCurrency(),
      stored: storedCurrency(),
      detected: detectCurrency(browserSignals()),
      fallback: null
    });

    selects.forEach(function (sel) {
      var pageDefault = sel.value;
      sel.innerHTML = '';
      CURRENCIES.forEach(function (pair) {
        var opt = document.createElement('option');
        opt.value = pair[0];
        opt.textContent = pair[0] + ' (' + pair[1] + ')';
        sel.appendChild(opt);
        if (Array.isArray(sel.options)) sel.options.push({ value: pair[0] });
      });
      var target = resolved.source === 'default' ? pageDefault : resolved.currency;
      sel.value = isKnown(target) ? target : pageDefault;
      sel.addEventListener('change', function (event) {
        // Only a real user pick is remembered; shared-link params and
        // programmatic applies dispatch untrusted events.
        if (event && event.isTrusted) rememberCurrency(sel.value);
      });
      if (sel.value !== pageDefault) {
        sel.dispatchEvent(new Event('input', { bubbles: true }));
      }
    });
  }

  return {
    CURRENCIES: CURRENCIES,
    STORAGE_KEY: STORAGE_KEY,
    isKnown: isKnown,
    currencyForCountry: currencyForCountry,
    currencyForTimezone: currencyForTimezone,
    regionFromLanguage: regionFromLanguage,
    currencyFromLanguages: currencyFromLanguages,
    detectCurrency: detectCurrency,
    resolveCurrency: resolveCurrency,
    localeForCurrency: localeForCurrency,
    storedCurrency: storedCurrency,
    rememberCurrency: rememberCurrency,
    browserSignals: browserSignals,
    initCurrencySelectors: initCurrencySelectors
  };
})();

// Runs before calculator-core's initShare (utils.js loads first, so
// this DOMContentLoaded handler registers first): a shared-link
// currency field parameter applied afterwards still wins.
if (document.readyState === 'loading') {
  document.addEventListener(
    'DOMContentLoaded',
    window.SitPandaCurrency.initCurrencySelectors
  );
} else {
  window.SitPandaCurrency.initCurrencySelectors();
}
