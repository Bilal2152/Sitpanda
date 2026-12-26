// 1. Day/Night Theme: manual choice > device dark > local-time window.
// The early inline script in <head> (src/partials/head.html) already set
// html.dark before first paint; this only syncs the toggle and handles
// clicks + live device-theme changes for visitors with no manual choice.
(function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  function apply(isDark) {
    root.classList.toggle('dark', isDark);
    root.style.colorScheme = isDark ? 'dark' : 'light';
    if (themeToggle) {
      themeToggle.textContent = isDark ? '◑' : '◐';
      themeToggle.setAttribute('aria-pressed', String(isDark));
    }
  }
  apply(root.classList.contains('dark'));
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = !root.classList.contains('dark');
      apply(isDark);
      try { localStorage.setItem('sitpanda-theme', isDark ? 'dark' : 'light'); } catch (e) {}
    });
  }
  // No manual choice yet: follow the device if it switches live.
  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => {
      let saved = null;
      try { saved = localStorage.getItem('sitpanda-theme'); } catch (err) {}
      if (!saved) apply(e.matches || (new Date().getHours() >= 19 || new Date().getHours() < 6));
    };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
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
/* Storage notice (truthful): no ads/tracking cookies run today, so there
   is no consent to collect — this only records that the notice was seen.
   A certified CMP must replace this before ads are enabled (ADSENSE.md). */
(function initCookieConsent() {
  const STORAGE_KEY = 'sitpanda_cookie_consent';
  if (localStorage.getItem(STORAGE_KEY)) return;

  const banner = document.createElement('div');
  banner.id = 'spCookieBanner';
  banner.setAttribute('role', 'region');
  banner.setAttribute('aria-label', 'Storage notice');
  banner.style.cssText =
    'position:fixed;bottom:16px;left:16px;right:16px;max-width:680px;margin:0 auto;' +
    'background:#0F172A;color:#F8FAFC;padding:14px 18px;border-radius:12px;' +
    'box-shadow:0 10px 25px rgba(0,0,0,0.28);display:flex;flex-wrap:wrap;' +
    'align-items:center;justify-content:space-between;gap:12px;z-index:9999;' +
    'font-size:0.9rem;line-height:1.45;border:1px solid rgba(255,255,255,0.12);';

  banner.innerHTML =
    '<div style="flex:1 1 320px;">' +
      'We use essential browser storage for your theme, favorites and recent tools. ' +
      'No ads or tracking cookies run today; if advertising is enabled in future, we will update our policy first. ' +
      'Read our <a href="/privacy/" style="color:#93C5FD;text-decoration:underline;">Privacy Policy</a> ' +
      '&amp; <a href="/terms/" style="color:#93C5FD;text-decoration:underline;">Terms</a>.' +
    '</div>' +
    '<div style="display:flex;gap:8px;flex-shrink:0;">' +
      '<button type="button" id="spCookieAccept" style="background:#1D4ED8;color:#FFFFFF;border:none;padding:7px 15px;border-radius:8px;cursor:pointer;font-weight:600;">Got it</button>' +
    '</div>';

  document.body.appendChild(banner);

  function closeBanner(choice) {
    localStorage.setItem(STORAGE_KEY, choice);
    banner.remove();
  }

  document.getElementById('spCookieAccept').addEventListener('click', () => closeBanner('acknowledged'));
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

// 5. Guides Hub Category Filter
(function initGuideFilter() {
  const chips = document.querySelectorAll('.guide-chip[data-guide-filter]');
  if (!chips.length) return;
  const cards = document.querySelectorAll('[data-guide-category]');
  const empty = document.getElementById('guideEmpty');
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => {
        c.classList.remove('active');
        c.setAttribute('aria-pressed', 'false');
      });
      chip.classList.add('active');
      chip.setAttribute('aria-pressed', 'true');
      const filter = chip.getAttribute('data-guide-filter');
      let visible = 0;
      cards.forEach((card) => {
        const show = filter === 'All' || card.getAttribute('data-guide-category') === filter;
        card.classList.toggle('hidden', !show);
        if (show) visible++;
      });
      if (empty) empty.classList.toggle('hidden', visible > 0);
    });
  });
})();

// 6. Guide article polish: reading progress, TOC highlight, share row
(function initGuideArticle() {
  var bar = document.getElementById('readingProgressBar');
  var article = document.querySelector('.guide-body');
  if (bar && article) {
    var ticking = false;
    var update = function () {
      ticking = false;
      var rect = article.getBoundingClientRect();
      var total = rect.height - window.innerHeight;
      var done = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
      bar.style.transform = 'scaleX(' + (total > 0 ? done / total : 0) + ')';
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }
  var tocLinks = document.querySelectorAll('.guide-toc a[href^="#"]');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var byId = {};
    tocLinks.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && byId[entry.target.id]) {
          tocLinks.forEach(function (a) { a.classList.remove('toc-active'); });
          byId[entry.target.id].classList.add('toc-active');
        }
      });
    }, { rootMargin: '-80px 0px -70% 0px' });
    Object.keys(byId).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }
  var copyBtn = document.getElementById('guideCopyLink');
  var shareBtn = document.getElementById('guideNativeShare');
  var status = document.getElementById('guideShareStatus');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var url = window.location.href;
      var done = function () { if (status) status.textContent = 'Link copied.'; };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, function () {
          if (status) status.textContent = url;
        });
      } else if (status) { status.textContent = url; }
    });
  }
  if (shareBtn && navigator.share) {
    shareBtn.hidden = false;
    shareBtn.addEventListener('click', function () {
      navigator.share({ title: document.title, url: window.location.href }).catch(function () {});
    });
  }
})();

// Category panels: show first 8, See more expands. All links stay in HTML (SEO-safe, JS visual only).
document.querySelectorAll('.category-panel').forEach(function(panel){
  var grid=panel.querySelector('.calc-grid'); if(!grid) return;
  var cards=grid.querySelectorAll(':scope > .calc-card-wrap');
  if(cards.length<=8) return;
  panel.classList.add('collapsed');
  var btn=document.createElement('button'); btn.type='button'; btn.className='see-more-btn';
  btn.setAttribute('aria-expanded','false');
  btn.textContent='See all '+cards.length+' calculators';
  btn.addEventListener('click',function(){
    var open=panel.classList.toggle('collapsed')===false;
    btn.setAttribute('aria-expanded',String(open));
    btn.textContent=open?'Show less':'See all '+cards.length+' calculators';
  });
  panel.appendChild(btn);
});
