/* ============================================
   SitPanda — Main JS
   Theme + search + keyboard shortcuts
   ============================================ */
(function () {
  'use strict';

  var THEME_KEY = 'sp-theme';
  var root = document.documentElement;
  var media = window.matchMedia('(prefers-color-scheme: dark)');

  /* ---------- Theme ---------- */
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    var btn = document.getElementById('themeBtn');
    if (btn) {
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    if (saved === 'light' || saved === 'dark') {
      root.setAttribute('data-theme', saved);
    } else if (media.matches) {
      root.setAttribute('data-theme', 'dark');
    }
    // Listen for system changes only if user hasn't chosen manually
    media.addEventListener('change', function (e) {
      if (!localStorage.getItem(THEME_KEY)) {
        root.setAttribute('data-theme', e.matches ? 'dark' : 'light');
      }
    });
  }

  function bindThemeToggle() {
    var btn = document.getElementById('themeBtn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  /* ---------- Search Filter ---------- */
  function bindSearch() {
    var input = document.getElementById('searchInput');
    if (!input) return;

    var items = Array.prototype.slice.call(document.querySelectorAll('[data-name]'));
    var empty = document.getElementById('emptyState');
    var count = document.getElementById('resultCount');
    var total = items.length;

    function normalize(s) { return (s || '').toLowerCase().trim(); }

    function applyFilter() {
      var q = normalize(input.value);
      var visible = 0;
      items.forEach(function (el) {
        var hay = normalize(el.getAttribute('data-name') + ' ' + el.textContent);
        var show = !q || hay.indexOf(q) !== -1;
        el.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      if (empty) empty.classList.toggle('show', visible === 0);
      if (count) count.textContent = visible + ' tool' + (visible === 1 ? '' : 's');
    }

    input.addEventListener('input', applyFilter);

    /* Keyboard: "/" focuses search */
    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && document.activeElement !== input &&
          document.activeElement.tagName !== 'INPUT' &&
          document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        input.focus();
        input.select();
      }
      if (e.key === 'Escape' && document.activeElement === input) {
        input.value = '';
        input.blur();
        applyFilter();
      }
    });

    /* Quick chips */
    document.querySelectorAll('.chip[data-target]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        input.value = chip.textContent.trim();
        input.dispatchEvent(new Event('input'));
        input.focus();
      });
    });
  }

  /* ---------- Init ---------- */
  initTheme();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      bindThemeToggle();
      bindSearch();
    });
  } else {
    bindThemeToggle();
    bindSearch();
  }
})();