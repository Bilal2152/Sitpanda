// 1. Day/Night Theme Toggle with LocalStorage & System Preference
(function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('sitpanda-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.body.classList.add('dark');
    if (themeToggle) themeToggle.textContent = '☀️';
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      const isDark = document.body.classList.contains('dark');
      themeToggle.textContent = isDark ? '☀️' : '🌙';
      localStorage.setItem('sitpanda-theme', isDark ? 'dark' : 'light');
    });
  }
})();

// 2. Mobile Navigation Drawer
(function initMobileMenu() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      menuBtn.textContent = isOpen ? '✕' : '☰';
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = '☰';
      });
    });
  }
})();

// 3. Register PWA Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
/* Lightweight AdSense & Analytics Cookie Consent Banner */
(function initCookieConsent() {
  const STORAGE_KEY = 'sitpanda_cookie_consent';
  if (localStorage.getItem(STORAGE_KEY)) return;

  const banner = document.createElement('div');
  banner.id = 'spCookieBanner';
  banner.setAttribute('role', 'region');
  banner.setAttribute('aria-label', 'Cookie Consent');
  banner.style.cssText =
    'position:fixed;bottom:16px;left:16px;right:16px;max-width:680px;margin:0 auto;' +
    'background:#0F172A;color:#F8FAFC;padding:14px 18px;border-radius:12px;' +
    'box-shadow:0 10px 25px rgba(0,0,0,0.28);display:flex;flex-wrap:wrap;' +
    'align-items:center;justify-content:space-between;gap:12px;z-index:9999;' +
    'font-size:0.9rem;line-height:1.45;border:1px solid rgba(255,255,255,0.12);';

  banner.innerHTML =
    '<div style="flex:1 1 320px;">' +
      'We use essential storage and cookies to improve performance and serve relevant ads. ' +
      'Read our <a href="/privacy/" style="color:#5EEAD4;text-decoration:underline;">Privacy Policy</a> ' +
      '&amp; <a href="/terms/" style="color:#5EEAD4;text-decoration:underline;">Terms</a>.' +
    '</div>' +
    '<div style="display:flex;gap:8px;flex-shrink:0;">' +
      '<button type="button" id="spCookieDecline" style="background:transparent;color:#CBD5E1;border:1px solid #475569;padding:7px 13px;border-radius:8px;cursor:pointer;font-weight:600;">Essential Only</button>' +
      '<button type="button" id="spCookieAccept" style="background:#0F766E;color:#FFFFFF;border:none;padding:7px 15px;border-radius:8px;cursor:pointer;font-weight:600;">Accept All</button>' +
    '</div>';

  document.body.appendChild(banner);

  function closeBanner(choice) {
    localStorage.setItem(STORAGE_KEY, choice);
    banner.remove();
  }

  document.getElementById('spCookieAccept').addEventListener('click', () => closeBanner('accepted'));
  document.getElementById('spCookieDecline').addEventListener('click', () => closeBanner('essential'));
})();
// 4. Track Recently Opened Calculator in Browser LocalStorage
(function trackRecentCalculator() {
  const app = document.getElementById('calculatorApp');
  if (!app) return;
  const path = window.location.pathname.endsWith('/')
    ? window.location.pathname
    : `${window.location.pathname}/`;
  const RECENT_KEY = 'sitpanda_recent_v1';
  try {
    const existing = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
    const updated = [path, ...existing.filter((u) => u !== path)].slice(0, 10);
    localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
  } catch (_) {}
})();
(function initSitPandaCobaltDashboard() {
  const FAV_KEY = 'sitpanda_favorites_v1';
  const RECENT_KEY = 'sitpanda_recent_v1';

  const FORMULA_TAGS = {
    '/finance/salary-tax-pakistan/': 'PKR 150k → PKR 144k Net',
    '/everyday/solar-savings-pakistan/': '6.5 kW → Net Billing',
    '/everyday/electricity-bill-pakistan/': '350 kWh → Slab + Tax',
    '/finance/zakat-calculator/': 'Wealth ≥ Nisab → 2.5%',
    '/everyday/marla-kanal-converter/': '5 Marla → 1,361 sq ft',
    '/everyday/tola-gold-converter/': '1 Tola → 11.6638 g',
    '/finance/emi-calculator/': 'PKR 500k @ 16% → EMI',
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

  const cards = [...document.querySelectorAll('.calc-card')];
  if (!cards.length) return;

  const catalog = {};
  const counts = { all: 0, finance: 0, everyday: 0, health: 0, math: 0, date: 0 };

  cards.forEach((card) => {
    const href = card.getAttribute('href') || '';
    const silo = href.split('/').filter(Boolean)[0] || 'everyday';
    const iconEl = card.querySelector('.calc-icon');
    const titleEl = card.querySelector('h3');
    const title = titleEl ? titleEl.textContent.trim() : href;
    const icon = iconEl ? iconEl.textContent.trim() : '🧮';

    card.dataset.silo = silo;
    catalog[href] = { url: href, title, icon, silo };

    counts.all++;
    if (counts[silo] !== undefined) counts[silo]++;

    // Compact horizontal header inside each card: [Icon + Title]
    if (iconEl && titleEl && !card.querySelector('.dash-card-top')) {
      const topRow = document.createElement('div');
      topRow.className = 'dash-card-top';
      card.insertBefore(topRow, iconEl);
      topRow.appendChild(iconEl);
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

    // Star pin button
    if (!card.querySelector('.fav-pin-btn')) {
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
      card.appendChild(starBtn);
    }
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
      const btn = card.querySelector('.fav-pin-btn');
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

  // Category Filter Pills + Live Search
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
