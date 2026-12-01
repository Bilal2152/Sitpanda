/* SitPanda — Theme toggle */
(function () {
  'use strict';

  var STORAGE_KEY = 'sitpanda-theme';
  var root = document.documentElement;
  var btn = document.getElementById('themeBtn');

  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {}
    if (btn) {
      btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    }
  }

  function init() {
    if (!btn) return;

    if (root.getAttribute('data-theme') === 'dark') {
      btn.setAttribute('aria-pressed', 'true');
    }

    btn.addEventListener('click', function () {
      applyTheme(currentTheme() === 'dark' ? 'light' : 'dark');
    });

    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var onChange = function (e) {
        var stored = null;
        try { stored = localStorage.getItem(STORAGE_KEY); } catch (err) {}
        if (stored !== 'dark' && stored !== 'light') {
          applyTheme(e.matches ? 'dark' : 'light');
        }
      };
      if (mq.addEventListener) {
        mq.addEventListener('change', onChange);
      } else if (mq.addListener) {
        mq.addListener(onChange);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
