/* SitPanda — Language dropdown (UI only; translation hooks ready) */
(function () {
  'use strict';

  var STORAGE_KEY = 'sitpanda-lang';
  var RTL_LANGS = ['ur', 'ar'];
  var LANG_NAMES = {
    en: 'English',
    ur: 'اردو',
    hi: 'हिन्दी',
    es: 'Español',
    fr: 'Français',
    de: 'Deutsch',
    pt: 'Português',
    ar: 'العربية',
    tr: 'Türkçe',
    zh: '中文'
  };

  var wrap = document.getElementById('langWrap');
  var btn = document.getElementById('langBtn');
  var menu = document.getElementById('langMenu');
  var current = document.getElementById('langCurrent');

  function setExpanded(open) {
    if (!btn || !menu) return;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menu.hidden = !open;
  }

  function applyLang(code) {
    if (!LANG_NAMES[code]) code = 'en';
    document.documentElement.setAttribute('lang', code);
    document.documentElement.setAttribute('dir', RTL_LANGS.indexOf(code) !== -1 ? 'rtl' : 'ltr');
    if (current) current.textContent = LANG_NAMES[code];
    if (menu) {
      var items = menu.querySelectorAll('li[data-lang]');
      for (var i = 0; i < items.length; i++) {
        var li = items[i];
        if (li.getAttribute('data-lang') === code) {
          li.classList.add('is-active');
          li.setAttribute('aria-selected', 'true');
        } else {
          li.classList.remove('is-active');
          li.setAttribute('aria-selected', 'false');
        }
      }
    }
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch (e) {}
  }

  function init() {
    if (!wrap || !btn || !menu) return;

    var stored = null;
    try { stored = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    if (stored && LANG_NAMES[stored]) {
      applyLang(stored);
    } else {
      applyLang('en');
    }

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = menu.hidden;
      setExpanded(open);
    });

    menu.addEventListener('click', function (e) {
      var li = e.target.closest('li[data-lang]');
      if (!li) return;
      applyLang(li.getAttribute('data-lang'));
      setExpanded(false);
      btn.focus();
    });

    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) {
        setExpanded(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) {
        setExpanded(false);
        btn.focus();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
