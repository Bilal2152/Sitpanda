(function initSitPandaCobaltDashboard() {
  const FAV_KEY = 'sitpanda_favorites_v1';
  const RECENT_KEY = 'sitpanda_recent_v1';

  const FORMULA_TAGS = {
    '/everyday/solar-savings-calculator/': 'kW → Generation + Payback',
    '/finance/zakat-calculator/': 'Wealth ≥ Nisab → 2.5%',
    '/finance/gst-vat-calculator/': 'Price + Tax % → Total',
    '/everyday/unit-converter/': 'km ↔ miles · kg ↔ lb',
    '/everyday/discount-calculator/': '% Off → Sale Price',
    '/finance/emi-calculator/': '$10k @ 8% → EMI',
    '/finance/auto-loan-calculator/': 'Down Payment → Car Payment',
    '/finance/savings-goal-calculator/': 'Goal ÷ Months → Saving',
    '/finance/simple-interest-calculator/': 'I = P × R × T',
    '/finance/profit-margin-calculator/': 'Margin ≠ Markup',
    '/finance/loan-calculator/': 'Extra Pay → Save Interest',
    '/finance/mortgage-calculator/': 'P&I + Escrow Split',
    '/finance/compound-interest-calculator/': 'Principal + APY Growth',
    '/finance/salary-calculator/': 'Hourly ↔ Monthly ↔ Annual',
    '/finance/inflation-calculator/': 'Future Cost · Buying Power',
    '/health/bmi-calculator/': 'kg/cm → WHO BMI',
    '/health/calorie-calculator/': 'BMR + TDEE Daily kcal',
    '/math/percentage-calculator/': 'X% of Y · % Change',
    '/date/age-calculator/': 'Years · Months · Days'
  };

  function readList(key) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function writeList(key, items) {
    try {
      localStorage.setItem(key, JSON.stringify(items));
    } catch (_) {}
  }

  // Catalog values come from our own DOM, but escape before innerHTML
  // interpolation anyway so a future content source cannot inject
  // markup through a title/icon (audit SEC-02).
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const cards = [...document.querySelectorAll('.calc-card')];
  if (!cards.length) return;

  const catalog = {};
  const counts = { all: 0, finance: 0, everyday: 0, health: 0, math: 0, date: 0 };

  cards.forEach((card) => {
    const href = card.getAttribute('href') || '';
    const silo = href.split('/').filter(Boolean)[0] || 'everyday';
    const titleEl = card.querySelector('h3');
    const title = titleEl ? titleEl.textContent.trim() : href;

    card.dataset.silo = silo;
    catalog[href] = { url: href, title, silo };

    // "Most used" cards duplicate main-grid cards: pin/formula behavior is
    // shared, but they must not inflate the category counts.
    if (!card.closest('#mostUsedSection')) {
      counts.all++;
      if (counts[silo] !== undefined) counts[silo]++;
    }

    // Compact horizontal header inside each card: title row (keeps the
    // pin-button clearance the icon row used to provide).
    if (titleEl && !card.querySelector('.dash-card-top')) {
      const topRow = document.createElement('div');
      topRow.className = 'dash-card-top';
      card.insertBefore(topRow, titleEl);
      topRow.appendChild(titleEl);
    }

    // Crisp slate-blue monospace formula tag
    if (!card.querySelector('.card-formula-pill')) {
      const tagText = FORMULA_TAGS[href] || `Open ${silo} tool`;
      const pill = document.createElement('span');
      pill.className = 'card-formula-pill';
      pill.textContent = tagText;
      card.appendChild(pill);
    }

    // Star pin button (sibling of the card link, never nested inside it)
    const wrap = card.closest('.calc-card-wrap') || card;
    if (!wrap.querySelector('.fav-pin-btn')) {
      const starBtn = document.createElement('button');
      starBtn.type = 'button';
      starBtn.className = 'fav-pin-btn';
      starBtn.setAttribute('aria-label', `Pin ${title} to favorites`);
      starBtn.setAttribute('aria-pressed', 'false');
      starBtn.title = 'Pin to Favorites';
      starBtn.textContent = '☆';
      starBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(href);
      });
      wrap.appendChild(starBtn);
    }
  });

  // Same haystack fields as the header overlay (shared matcher in
  // search.js, loaded before this file): title, category, description
  // and keywords (data-name) — one query, same calculator set.
  const sharedSearch = window.SitPandaSearch || null;
  cards.forEach((card) => {
    const item = {
      title: (card.querySelector('h3') || {}).textContent || '',
      silo: card.dataset.silo || '',
      description: (card.querySelector('p') || {}).textContent || '',
      keywords: (card.dataset.name || '').split(' ')
    };
    card._searchItem = item;
    card._searchHay = sharedSearch
      ? sharedSearch.haystack(item)
      : ((card.textContent || '') + ' ' + (card.dataset.name || '')).toLowerCase();
  });

  // Populate Category Counts
  const countMap = {
    countAll: counts.all,
    countFinance: counts.finance,
    countEveryday: counts.everyday,
    countHealth: counts.health,
    countMath: counts.math,
    countDate: counts.date
  };
  Object.entries(countMap).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val);
  });

  // Render Pinned Favorites
  function renderFavorites() {
    const favUrls = readList(FAV_KEY).filter((u) => catalog[u]);
    const listBox = document.getElementById('favoriteToolsList');

    cards.forEach((card) => {
      const wrap = card.closest('.calc-card-wrap') || card;
      const btn = wrap.querySelector('.fav-pin-btn');
      if (btn) {
        const isPinned = favUrls.includes(card.getAttribute('href'));
        btn.classList.toggle('pinned', isPinned);
        btn.setAttribute('aria-pressed', String(isPinned));
        btn.textContent = isPinned ? '★' : '☆';
      }
    });

    if (!listBox) return;
    if (!favUrls.length) {
      listBox.innerHTML =
        '<p class="shelf-empty">Click the <strong>☆</strong> icon on any card below to pin your daily tools here.</p>';
      return;
    }

    listBox.innerHTML = `<div class="shelf-pills">${favUrls
      .map((u) => {
        const item = catalog[u];
        return `<a href="${escapeHtml(item.url)}" class="shelf-tool-pill"><span>${escapeHtml(item.title)}</span></a>`;
      })
      .join('')}</div>`;
  }

  function toggleFavorite(url) {
    let favs = readList(FAV_KEY);
    if (favs.includes(url)) {
      favs = favs.filter((u) => u !== url);
    } else {
      favs = [url, ...favs].slice(0, 12);
    }
    writeList(FAV_KEY, favs);
    renderFavorites();
  }

  // Render Recently Used
  function renderRecent() {
    const recentUrls = readList(RECENT_KEY).filter((u) => catalog[u]);
    const listBox = document.getElementById('recentToolsList');
    const clearBtn = document.getElementById('clearRecentBtn');

    if (clearBtn) {
      clearBtn.style.display = recentUrls.length ? 'inline-block' : 'none';
    }

    if (!listBox) return;
    if (!recentUrls.length) {
      listBox.innerHTML =
        '<p class="shelf-empty">Opened calculators appear here automatically for 1-tap access.</p>';
      return;
    }

    listBox.innerHTML = `<div class="shelf-pills">${recentUrls
      .slice(0, 8)
      .map((u) => {
        const item = catalog[u];
        return `<a href="${escapeHtml(item.url)}" class="shelf-tool-pill"><span>${escapeHtml(item.title)}</span></a>`;
      })
      .join('')}</div>`;
  }

  const clearRecentBtn = document.getElementById('clearRecentBtn');
  if (clearRecentBtn) {
    clearRecentBtn.addEventListener('click', () => {
      writeList(RECENT_KEY, []);
      renderRecent();
    });
  }

  // Category Filter Pills + Live Search
  let activeCategory = 'all';
  const catChips = [...document.querySelectorAll('.cat-chip')];
  const sections = [...document.querySelectorAll('main .section')];
  const homeSearchInput = document.getElementById('homeSearchInput');
  const noResults = document.getElementById('homeNoResults');

  const mostUsedSection = document.getElementById('mostUsedSection');
  const commonTasks = document.getElementById('commonTasks');

  function applyFilters() {
    const q = homeSearchInput ? homeSearchInput.value.toLowerCase().trim() : '';
    let visibleCount = 0;

    // Curated row + task pills only make sense in the unfiltered view.
    const filtering = Boolean(q) || activeCategory !== 'all';
    // While searching/filtering, category panels must not stay collapsed:
    // a matching card past position 8 (e.g. YouTube Watch Hours, 11th in
    // Everyday) would match the filter yet stay display:none behind
    // "See all". CSS keys off this class; see responsive-fix.css.
    document.body.classList.toggle('is-filtering', filtering);
    if (mostUsedSection) mostUsedSection.classList.toggle('hidden', filtering);
    if (commonTasks) commonTasks.classList.toggle('hidden', filtering);

    cards.forEach((card) => {
      const catMatch = activeCategory === 'all' || card.dataset.silo === activeCategory;
      // Haystack precomputed once after card decoration (below);
      // reading innerText per card per keystroke forces layout.
      const textMatch = sharedSearch && card._searchItem
        ? sharedSearch.matches(card._searchItem, q)
        : !q || (card._searchHay || '').includes(q);
      const show = catMatch && textMatch;
      const wrap = card.closest('.calc-card-wrap') || card;
      wrap.classList.toggle('hidden', !show);
      if (show && !card.closest('#mostUsedSection')) visibleCount++;
    });

    sections.forEach((sec) => {
      const hasVisible = [...sec.querySelectorAll('.calc-card-wrap')].some(
        (c) => !c.classList.contains('hidden')
      );
      sec.classList.toggle('hidden', !hasVisible);
    });

    if (noResults) {
      const showEmpty = visibleCount === 0;
      noResults.hidden = !showEmpty;
      noResults.style.display = showEmpty ? 'block' : 'none';
      noResults.textContent = showEmpty
        ? 'No calculators found matching your search. Try another keyword or switch category filter!'
        : '';
    }
  }

  catChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      activeCategory = chip.dataset.filter || 'all';
      catChips.forEach((c) => {
        c.classList.toggle('active', c === chip);
        c.setAttribute('aria-pressed', String(c === chip));
      });
      applyFilters();
    });
  });

  if (homeSearchInput) {
    homeSearchInput.addEventListener('input', applyFilters);
    // Support sitelinks SearchAction / shared links: /?q=zakat prefills search.
    const initialQuery = new URLSearchParams(window.location.search).get('q');
    if (initialQuery) {
      homeSearchInput.value = initialQuery;
      applyFilters();
    }
  }

  renderFavorites();
  renderRecent();
})();
