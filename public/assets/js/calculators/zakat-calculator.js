(function initZakatCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const SILVER_NISAB_GRAMS = 612.36;
  const GOLD_NISAB_GRAMS = 87.48;

  /* Live spot rates: Gold-API.com free real-time endpoint (no key,
   * CORS enabled, commercial use permitted, prices per troy ounce,
   * updated ~30s). Quote currencies are limited to the 19 below —
   * PKR/AED/SAR etc. are NOT supported, so for those the live USD
   * spot is shown labelled as USD and the per-gram fields stay
   * manual/example; no exchange rate is ever fabricated.
   * Responses are cached in sessionStorage for 10 minutes (their
   * fair-use guidance is to cache at least 30 seconds). */
  const TROY_OUNCE_GRAMS = 31.1034768;
  const LIVE_QUOTE_CURRENCIES = [
    'USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'CHF', 'CNY', 'HKD',
    'SGD', 'SEK', 'NOK', 'DKK', 'NZD', 'MXN', 'INR', 'BRL', 'ZAR', 'KRW'
  ];
  const EXAMPLE_RATES = { silver: 409, gold: 33285, date: '2026-12-19' };
  const CACHE_TTL_MS = 10 * 60 * 1000;

  function perGramFromTroyOunce(pricePerTroyOunce) {
    return pricePerTroyOunce / TROY_OUNCE_GRAMS;
  }
  function nisabFor(standard, ratePerGram) {
    return (standard === 'gold' ? GOLD_NISAB_GRAMS : SILVER_NISAB_GRAMS) * ratePerGram;
  }
  // Exposed for known-answer tests.
  window.SitPandaZakatRates = {
    TROY_OUNCE_GRAMS,
    LIVE_QUOTE_CURRENCIES,
    perGramFromTroyOunce,
    nisabFor
  };

  // Rate-field provenance. A field the user typed in (or that arrived
  // via a shared link) is never overwritten by a live fetch.
  const typed = { silver: false, gold: false };
  const rateKind = { silver: 'example', gold: 'example' }; // example|live|manual|empty
  let liveQuoteCurrency = null;
  let handledCurrency = null;
  let fetchingQuote = null;

  function todayIso() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function hasNumber(id) {
    const el = document.getElementById(id);
    if (!el) return false;
    const raw = String(el.value || '').trim();
    return raw !== '' && Number.isFinite(parseFloat(raw)) && parseFloat(raw) > 0;
  }

  function hasAnyAssetOrDebt() {
    return ['zakatCash', 'zakatGold', 'zakatSilver', 'zakatInvestments', 'zakatLiabilities'].some((id) => {
      const el = document.getElementById(id);
      return el && String(el.value || '').trim() !== '';
    });
  }

  function setRateNote(text) {
    const el = document.getElementById('zakatRateNote');
    if (el) el.textContent = text;
  }

  function rateField(metal) {
    return document.getElementById(metal === 'gold' ? 'zakatGoldPerGram' : 'zakatSilverPerGram');
  }

  function fillRate(metal, perGram, kind) {
    const el = rateField(metal);
    if (!el || typed[metal]) return false;
    // Round to 4 decimals: the value shown is the value the Nisab
    // maths uses, so the threshold always reconciles with the field.
    el.value = String(Math.round(perGram * 10000) / 10000);
    rateKind[metal] = kind;
    return true;
  }

  function clearRate(metal) {
    const el = rateField(metal);
    if (!el || typed[metal]) return;
    el.value = '';
    rateKind[metal] = 'empty';
  }

  function restoreExampleRates() {
    fillRate('silver', EXAMPLE_RATES.silver, 'example');
    fillRate('gold', EXAMPLE_RATES.gold, 'example');
    const dateEl = document.getElementById('zakatRateDate');
    if (dateEl && rateKind.silver === 'example' && rateKind.gold === 'example') {
      dateEl.value = EXAMPLE_RATES.date;
    }
  }

  function cacheGet(quote) {
    try {
      const raw = window.sessionStorage.getItem(`sitpanda-metals-${quote}`);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (!data || Date.now() - data.at > CACHE_TTL_MS) return null;
      return data;
    } catch (_) {
      return null;
    }
  }

  function cacheSet(quote, data) {
    try {
      window.sessionStorage.setItem(`sitpanda-metals-${quote}`, JSON.stringify(data));
    } catch (_) { /* session storage unavailable: fetch each time */ }
  }

  async function fetchSpot(quote) {
    const fetchOne = async (symbol) => {
      let signal;
      let timer = null;
      if (typeof AbortController !== 'undefined') {
        const controller = new AbortController();
        signal = controller.signal;
        timer = setTimeout(() => controller.abort(), 8000);
      }
      try {
        const res = await fetch(`https://api.gold-api.com/price/${symbol}/${quote}`, { signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const price = Number(data && data.price);
        if (!Number.isFinite(price) || price <= 0) throw new Error('Bad price');
        if (data.currency && data.currency !== quote) throw new Error('Currency mismatch');
        return { perGram: perGramFromTroyOunce(price), updatedAt: data.updatedAt || null };
      } finally {
        if (timer) clearTimeout(timer);
      }
    };
    const [gold, silver] = await Promise.all([fetchOne('XAU'), fetchOne('XAG')]);
    return {
      at: Date.now(),
      quote,
      goldPerGram: gold.perGram,
      silverPerGram: silver.perGram,
      updatedAt: gold.updatedAt || silver.updatedAt
    };
  }

  function updatedTimeLabel(iso) {
    const d = iso ? new Date(iso) : new Date();
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  function applySpot(currency, spot) {
    const when = updatedTimeLabel(spot.updatedAt);
    const goldText = U.formatCurrency(spot.goldPerGram, spot.quote, 2);
    const silverText = U.formatCurrency(spot.silverPerGram, spot.quote, 4);
    if (spot.quote === currency) {
      const filledGold = fillRate('gold', spot.goldPerGram, 'live');
      const filledSilver = fillRate('silver', spot.silverPerGram, 'live');
      liveQuoteCurrency = currency;
      if (filledGold || filledSilver) {
        const dateEl = document.getElementById('zakatRateDate');
        if (dateEl) dateEl.value = todayIso();
      }
      const kept = (typed.gold || typed.silver)
        ? ' Your entered rate was kept — live rates never overwrite it.'
        : '';
      setRateNote(
        `Live spot rate via Gold-API.com, updated ${when} — gold ${goldText}/g (24K), silver ${silverText}/g. ` +
        `Spot price before dealer premiums; edit either rate to use your local market rate instead.${kept}`
      );
    } else {
      const exampleNote = currency === 'PKR' && rateKind.silver === 'example'
        ? ` The prefilled PKR rates are examples dated ${EXAMPLE_RATES.date} — replace them with your local per-gram rate before paying.`
        : ' Enter your local per-gram gold and silver rates above.';
      setRateNote(
        `Live spot rate via Gold-API.com, updated ${when} — gold ${goldText}/g (24K), silver ${silverText}/g. ` +
        `${currency} spot rates are not available from this source, so nothing was converted or prefilled.${exampleNote}`
      );
    }
    calculate();
  }

  function applyFailure(currency) {
    if (currency === 'PKR') {
      // Keep/restore the labelled PKR examples so the page still
      // demonstrates the maths offline; never present them as live.
      if (!typed.silver && rateKind.silver === 'empty') restoreExampleRates();
      if (!typed.gold && rateKind.gold === 'empty') restoreExampleRates();
      setRateNote(
        `Live rates could not be loaded (offline or source unavailable). ` +
        `The prefilled PKR rates are examples dated ${EXAMPLE_RATES.date} — replace them with your local per-gram rate before paying.`
      );
    } else {
      setRateNote(
        'Live rates could not be loaded (offline or source unavailable). ' +
        'Enter your local per-gram gold and silver rates above.'
      );
    }
    calculate();
  }

  async function loadLiveRates(currency, force) {
    const quote = LIVE_QUOTE_CURRENCIES.includes(currency) ? currency : 'USD';
    if (!force) {
      const cached = cacheGet(quote);
      if (cached) {
        applySpot(currency, cached);
        return;
      }
    }
    if (fetchingQuote === quote && !force) return;
    fetchingQuote = quote;
    try {
      const spot = await fetchSpot(quote);
      cacheSet(quote, spot);
      // The visitor may have switched currency while fetching; only
      // apply to the currency still selected.
      const current = document.getElementById('zakatCurrency').value || 'PKR';
      if (current === currency) applySpot(currency, spot);
    } catch (_) {
      const current = document.getElementById('zakatCurrency').value || 'PKR';
      if (current === currency) applyFailure(currency);
    } finally {
      if (fetchingQuote === quote) fetchingQuote = null;
    }
  }

  // Runs on first load and whenever the currency select changes
  // (detected/stored auto-apply, shared link, or user pick). Rates
  // that belong to another currency are cleared — never relabelled —
  // unless the user typed them.
  function handleCurrency(currency, force) {
    if (!force && currency === handledCurrency) return;
    const previous = handledCurrency;
    handledCurrency = currency;
    if (previous !== currency) {
      ['silver', 'gold'].forEach((metal) => {
        if (typed[metal]) return;
        if (rateKind[metal] === 'example' && currency !== 'PKR') clearRate(metal);
        if (rateKind[metal] === 'live' && liveQuoteCurrency !== currency) clearRate(metal);
      });
      if (currency === 'PKR' && rateKind.silver === 'empty' && !typed.silver) {
        restoreExampleRates();
      }
      calculate();
    }
    loadLiveRates(currency, force);
  }

  function calculate() {
    const standard = document.getElementById('zakatNisabStandard').value || 'silver';
    const curr = document.getElementById('zakatCurrency').value || 'PKR';

    ['zakatCurr1', 'zakatCurr2', 'zakatCurr3', 'zakatCurr4', 'zakatCurr5', 'zakatCurrRate1', 'zakatCurrRate2'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = curr;
    });

    const rateDateEl = document.getElementById('zakatRateDate');
    const rateDate = rateDateEl && rateDateEl.value ? rateDateEl.value : 'Not specified';
    document.getElementById('resZakatDate').textContent = rateDate;

    const RESULT_IDS = [
      'resZakatAssets', 'resZakatDebt', 'resZakatNet',
      'resZakatNisab', 'resZakatDue', 'resZakatStatus'
    ];

    // Optional amount: empty counts as 0, but an entered value must be >= 0.
    function optionalAmount(id, label) {
      const el = document.getElementById(id);
      if (!el || String(el.value).trim() === '') return { value: 0, error: null };
      return U.field(id, { label, min: 0 });
    }

    // Any entered metal rate must be > 0 (empty keeps the prompt flow below).
    for (const [id, label] of [
      ['zakatSilverPerGram', 'the silver price per gram'],
      ['zakatGoldPerGram', 'the gold price per gram']
    ]) {
      const el = document.getElementById(id);
      if (el && String(el.value).trim() !== '') {
        const r = U.field(id, { label, min: 0, minExclusive: true });
        if (r.error) return C.showError(r.error, RESULT_IDS);
      }
    }

    const amounts = {};
    for (const [key, id, label] of [
      ['cash', 'zakatCash', 'cash and bank balance'],
      ['gold', 'zakatGold', 'gold value'],
      ['silver', 'zakatSilver', 'silver value'],
      ['investments', 'zakatInvestments', 'investments and business assets'],
      ['liabilities', 'zakatLiabilities', 'debts and liabilities']
    ]) {
      const r = optionalAmount(id, label);
      if (r.error) return C.showError(r.error, RESULT_IDS);
      amounts[key] = r.value;
    }
    C.clearError();

    const rateInputId = standard === 'gold' ? 'zakatGoldPerGram' : 'zakatSilverPerGram';
    const rateEntered = hasNumber(rateInputId);
    const ratePerGram = rateEntered ? U.num(rateInputId, 0) : 0;
    const nisabGrams = standard === 'gold' ? GOLD_NISAB_GRAMS : SILVER_NISAB_GRAMS;

    const { cash, gold, silver, investments, liabilities } = amounts;

    const totalAssets = cash + gold + silver + investments;
    const netWealth = Math.max(0, totalAssets - liabilities);
    const anyAssetInput = hasAnyAssetOrDebt();
    if (!U.isFiniteResult(totalAssets, netWealth)) {
      return C.showError(U.OVERFLOW_ERROR, RESULT_IDS);
    }

    // Update breakdown fields only when assets are entered
    document.getElementById('resZakatAssets').textContent = anyAssetInput
      ? U.formatCurrency(totalAssets, curr, 0)
      : '—';
    document.getElementById('resZakatDebt').textContent = anyAssetInput
      ? U.formatCurrency(liabilities, curr, 0)
      : '—';
    document.getElementById('resZakatNet').textContent = anyAssetInput
      ? U.formatCurrency(netWealth, curr, 0)
      : '—';

    // Require per-gram metal price before showing any Nisab or Zakat verdict
    if (!rateEntered) {
      document.getElementById('resZakatNisab').textContent =
        standard === 'gold' ? 'Enter 24K Gold rate/g' : 'Enter Silver rate/g';
      document.getElementById('resZakatDue').textContent = '—';
      document.getElementById('resZakatStatus').textContent =
        standard === 'gold'
          ? 'Enter today’s 24K Gold price per gram to compute Nisab (87.48g)'
          : 'Enter today’s Silver price per gram to compute Nisab (612.36g)';
      C.showWorking([]);
      return;
    }

    const nisab = nisabFor(standard, ratePerGram);
    if (!Number.isFinite(nisab)) {
      return C.showError(U.OVERFLOW_ERROR, RESULT_IDS);
    }
    // Show nisab to the cent: at the example silver rate it is
    // 250,455.24, and rounding to 250,455 hid that 250,455 of wealth
    // is still below nisab while 250,455.24 is exactly at it (due).
    document.getElementById('resZakatNisab').textContent = U.formatCurrency(nisab, curr, 2);

    if (!anyAssetInput) {
      document.getElementById('resZakatDue').textContent = '—';
      document.getElementById('resZakatStatus').textContent = 'Enter your cash, gold, silver, or investment balances';
      C.showWorking([]);
      return;
    }

    // Compare rounded to the cent: 612.36 × 409 = 250455.24000000002 in
    // float, which wrongly put exact-nisab wealth "below" nisab.
    const netCents = Math.round(netWealth * 100);
    const nisabCents = Math.round(nisab * 100);
    const eligible = netCents >= nisabCents;
    const zakatDue = eligible ? netWealth * 0.025 : 0;
    if (!Number.isFinite(zakatDue)) {
      return C.showError(U.OVERFLOW_ERROR, RESULT_IDS);
    }

    document.getElementById('resZakatDue').textContent = U.formatCurrency(zakatDue, curr, 2);
    document.getElementById('resZakatStatus').textContent = eligible
      ? netCents === nisabCents
        ? 'At Nisab — Zakat Obligatory (2.5%)'
        : 'Above Nisab — Zakat Obligatory (2.5%)'
      : `Below Nisab — Not Due (${curr} 0)`;
    C.showWorking([
      `Total assets = ${U.formatCurrency(cash, curr, 0)} cash + ${U.formatCurrency(gold, curr, 0)} gold + ${U.formatCurrency(silver, curr, 0)} silver + ${U.formatCurrency(investments, curr, 0)} investments = ${U.formatCurrency(totalAssets, curr, 0)}`,
      `Net wealth = ${U.formatCurrency(totalAssets, curr, 0)} − ${U.formatCurrency(liabilities, curr, 0)} debts = ${U.formatCurrency(netWealth, curr, 0)}`,
      `Nisab = ${nisabGrams}g × ${U.formatCurrency(ratePerGram, curr, 2)}/g = ${U.formatCurrency(nisab, curr, 2)}`,
      eligible
        ? `Net wealth is at or above Nisab, so Zakat = 2.5% × ${U.formatCurrency(netWealth, curr, 0)} = ${U.formatCurrency(zakatDue, curr, 2)}`
        : `Net wealth is below Nisab, so no Zakat is due (${curr} 0)`
    ]);
  }

  const dateInput = document.getElementById('zakatRateDate');
  if (dateInput && !dateInput.value) {
    dateInput.value = todayIso();
  }

  // A rate the user typed (or a shared link supplied) is theirs:
  // live fetches must never overwrite it.
  [['silver', 'zakatSilverPerGram'], ['gold', 'zakatGoldPerGram']].forEach(([metal, id]) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
      if (!typed[metal] && rateKind[metal] !== 'manual') {
        setRateNote('Using the rate you entered — live spot rates will not overwrite it. Use Refresh live rates to see the current spot price.');
      }
      typed[metal] = true;
      rateKind[metal] = 'manual';
    });
  });

  const currencySelect = document.getElementById('zakatCurrency');
  if (currencySelect) {
    const onCurrency = () => handleCurrency(currencySelect.value || 'PKR', false);
    currencySelect.addEventListener('input', onCurrency);
    currencySelect.addEventListener('change', onCurrency);
  }

  const refreshBtn = document.getElementById('zakatRefreshRates');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      const curr = document.getElementById('zakatCurrency').value || 'PKR';
      handledCurrency = curr;
      loadLiveRates(curr, true);
    });
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyZakatResult', () => {
    const due = document.getElementById('resZakatDue').textContent;
    const net = document.getElementById('resZakatNet').textContent;
    const nisab = document.getElementById('resZakatNisab').textContent;
    const status = document.getElementById('resZakatStatus').textContent;
    return `SitPanda Zakat Summary\nNet Zakatable Wealth: ${net}\nApplicable Nisab: ${nisab}\nStatus: ${status}\nZakat Payable (2.5%): ${due}\nhttps://sitpanda.com/finance/zakat-calculator/`;
  });

  const resetBtn = document.getElementById('resetZakatForm');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      // Keep the selected currency; clear assets and rate provenance,
      // then reload live rates (labelled PKR examples return only if
      // the live load fails in PKR).
      document.getElementById('zakatNisabStandard').value = 'silver';
      typed.silver = false;
      typed.gold = false;
      clearRate('silver');
      clearRate('gold');
      document.getElementById('zakatCash').value = '';
      document.getElementById('zakatGold').value = '';
      document.getElementById('zakatSilver').value = '';
      document.getElementById('zakatInvestments').value = '';
      document.getElementById('zakatLiabilities').value = '';
      const curr = document.getElementById('zakatCurrency').value || 'PKR';
      if (curr === 'PKR') restoreExampleRates();
      calculate();
      loadLiveRates(curr, false);
    });
  }

  calculate();

  // Start the live load after currency detection has applied
  // (utils.js registers its DOMContentLoaded handler first).
  const startLive = () => {
    const curr = document.getElementById('zakatCurrency').value || 'PKR';
    handleCurrency(curr, false);
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startLive);
  } else {
    startLive();
  }
})();
