(function initSitPandaDashboard() {
  const FAV_KEY = 'sitpanda_favorites_v1';
  const RECENT_KEY = 'sitpanda_recent_v1';

  const VISUAL_PREVIEWS = {
    '/finance/salary-tax-pakistan/': 'PKR 150k → PKR 144k Net',
    '/everyday/solar-savings-pakistan/': '6.5 kW → Net Billing 2026',
    '/everyday/electricity-bill-pakistan/': '350 kWh → Slab + Tax',
    '/finance/zakat-calculator/': 'Wealth ≥ Nisab → 2.5%',
    '/everyday/marla-kanal-converter/': '5 Marla → 1,361 sq ft',
    '/everyday/tola-gold-converter/': '1 Tola → 11.6638 g',
    '/finance/emi-calculator/': 'PKR 500k @ 16% → EMI',
    '/finance/loan-calculator/': 'Extra Pay → Save Interest',
    '/finance/mortgage-calculator/': 'P&I + Escrow Breakdown',
    '/finance/compound-interest-calculator/': 'Principal + APY Growth',
    '/finance/salary-calculator/': 'Hourly ↔ Monthly ↔ Annual',
    '/finance/inflation-calculator/': 'Future Cost & Buying Power',
    '/health/bmi-calculator/': 'kg / cm → WHO BMI Score',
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

  const cards = [...document.querySelectorAll('.calc-card')];
  if (!cards.length) return;

  // Build catalog map from rendered DOM cards
  const catalog = {};
  const counts = { all: 0, finance: 0, everyday: 0, health: 0, math: 0, date: 0 };

  cards.forEach((card) => {
    const href = card.getAttribute('href') || '';
    const silo = href.split('/').filter(Boolean)[0] || 'everyday';
    const titleEl = card.querySelector('h3');
    const iconEl = card.querySelector('.calc-icon');
    const title = titleEl ? titleEl.textContent.trim() : href;
    const icon = iconEl ? iconEl.textContent.trim() : '🧮';

    card.dataset.silo = silo;
    catalog[href] = { url: href, title, icon, silo };

    counts.all++;
    if (counts[silo] !== undefined) counts[silo]++;

    // 1. Inject Jellykit-style Visual Preview Strip if available
    if (VISUAL_PREVIEWS[href] && !card.querySelector('.card-mini-preview')) {
      const preview = document.createElement('div');
      preview.className = 'card-mini-preview';
      preview.innerHTML = `<span>${VISUAL_PREVIEWS[href]}</span><span class="card-open-badge">Open →</span>`;
      const tag = card.querySelector('.calc-tag');
      if (tag) {
        card.insertBefore(preview, tag);
      } else {
        card.appendChild(preview);
      }
    }

    // 2. Inject Star Pin Button
    if (!card.querySelector('.fav-pin-btn')) {
      const starBtn = document.createElement('button');
      starBtn.type = 'button';
      starBtn.className = 'fav-pin-btn';
      starBtn.setAttribute('aria-label', `Pin ${title} to favorites`);
      starBtn.title = 'Pin to Favorites';
      starBtn.textContent = '★';
      starBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(href);
      });
      card.appendChild(starBtn);
    }
  });

  // Update Category Counts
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

  // Render Pinned Favorites Shelf & Star States
  function renderFavorites() {
    const favUrls = readList(FAV_KEY).filter((u) => catalog[u]);
    const listBox = document.getElementById('favoriteToolsList');

    cards.forEach((card) => {
      const btn = card.querySelector('.fav-pin-btn');
      if (btn) {
        btn.classList.toggle('pinned', favUrls.includes(card.getAttribute('href')));
      }
    });

    if (!listBox) return;
    if (!favUrls.length) {
      listBox.innerHTML =
        '<p class="shelf-empty">Tap the <strong>★</strong> star on any tool card below to pin your daily calculators here.</p>';
      return;
    }

    listBox.innerHTML = `<div class="shelf-pills">${favUrls
      .map((u) => {
        const item = catalog[u];
        return `<a href="${item.url}" class="shelf-tool-pill"><span>${item.icon}</span><span>${item.title}</span></a>`;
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

  // Render Recently Used Shelf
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
        '<p class="shelf-empty">Tools you open appear here automatically so you can jump back in one tap. Stored only in this browser.</p>';
      return;
    }

    listBox.innerHTML = `<div class="shelf-pills">${recentUrls
      .slice(0, 8)
      .map((u) => {
        const item = catalog[u];
        return `<a href="${item.url}" class="shelf-tool-pill"><span>${item.icon}</span><span>${item.title}</span></a>`;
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

  // Category Filter Pills
  let activeCategory = 'all';
  const catChips = [...document.querySelectorAll('.cat-chip')];
  const sections = [...document.querySelectorAll('main .section')];
  const homeSearchInput = document.getElementById('homeSearchInput');
  const noResults = document.getElementById('homeNoResults');

  function applyFilters() {
    const q = homeSearchInput ? homeSearchInput.value.toLowerCase().trim() : '';
    let visibleCount = 0;

    cards.forEach((card) => {
      const catMatch = activeCategory === 'all' || card.dataset.silo === activeCategory;
      const hay = (card.innerText + ' ' + (card.dataset.name || '')).toLowerCase();
      const textMatch = !q || hay.includes(q);
      const show = catMatch && textMatch;
      card.classList.toggle('hidden', !show);
      if (show) visibleCount++;
    });

    sections.forEach((sec) => {
      const hasVisible = [...sec.querySelectorAll('.calc-card')].some(
        (c) => !c.classList.contains('hidden')
      );
      sec.classList.toggle('hidden', !hasVisible);
    });

    if (noResults) {
      noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  }

  catChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      activeCategory = chip.dataset.filter || 'all';
      catChips.forEach((c) => c.classList.toggle('active', c === chip));
      applyFilters();
    });
  });

  if (homeSearchInput) {
    homeSearchInput.addEventListener('input', applyFilters);
  }

  renderFavorites();
  renderRecent();
})();
