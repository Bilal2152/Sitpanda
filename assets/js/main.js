/* =========================================
   SITPANDA — main.js (global)
   Theme toggle, language selector (preference only),
   homepage calculator (standard + scientific, safe parser:
   no eval), category search, "/" shortcut, footer year.

   Every element lookup is null-guarded, so this file is safe
   to load on any page (homepage, calculator pages, blog, 404,
   terms) — pages that don't contain a given block simply skip
   it instead of throwing.
   ========================================= */
(function () {
  'use strict';

  function init() {
    var root = document.documentElement;

    /* ---------- Theme ---------- */
    var themeBtn = document.getElementById('theme');
    function isDark() {
      return root.getAttribute('data-theme') === 'dark' ||
        (!root.getAttribute('data-theme') &&
          window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    if (themeBtn) {
      // Seed aria-pressed from actual current state so screen readers
      // get the truth on first visit (previously hard-coded "false").
      themeBtn.setAttribute('aria-pressed', isDark() ? 'true' : 'false');
      themeBtn.addEventListener('click', function () {
        var next = isDark() ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        themeBtn.setAttribute('aria-pressed', next === 'dark' ? 'true' : 'false');
        try { localStorage.setItem('sp_theme', next); } catch (e) {}
      });
    }

    /* ---------- Language selector ----------
       Multilingual content is NOT shipped yet. Do not set root.lang
       or root.dir from the selector — that would tell crawlers and
       screen readers the page is in a language it is not written in.
       We persist the preference only; a future translation loader
       will read sp_lang_pref and redirect to real locale URLs. */
    var langSel = document.getElementById('lang');
    if (langSel) {
      langSel.addEventListener('change', function () {
        try { localStorage.setItem('sp_lang_pref', langSel.value); } catch (e) {}
      });
    }

    /* ---------- Calculator (homepage only) ---------- */
    var calc = document.getElementById('calc');
    if (calc) {
      var exprEl = document.getElementById('expr');
      var resEl = document.getElementById('result');
      var modeStd = document.getElementById('modeStd');
      var modeSci = document.getElementById('modeSci');
      var angleBtn = document.getElementById('angle');
      var buffer = '';
      var lastResult = null;
      var deg = true;

      function show() {
        exprEl.textContent = '\u00a0';
        resEl.textContent = buffer || '0';
      }
      function fmt(v) {
        if (!isFinite(v)) return 'Error';
        return Number(v.toPrecision(12)).toString();
      }
      function factorial(n) {
        if (n < 0 || Math.floor(n) !== n || n > 170) throw new Error('fact');
        var r = 1;
        for (var i = 2; i <= n; i++) r *= i;
        return r;
      }
      function evaluate(src) {
        var s = src.replace(/\s+/g, '');
        var i = 0;
        function eat(t) {
          if (s.substr(i, t.length) === t) { i += t.length; return true; }
          return false;
        }
        function expr() {
          var v = term();
          for (;;) {
            if (eat('+')) v += term();
            else if (eat('-')) v -= term();
            else return v;
          }
        }
        function term() {
          var v = unary();
          for (;;) {
            if (eat('*')) v *= unary();
            else if (eat('/')) {
              var d = unary();
              if (d === 0) throw new Error('div0');
              v /= d;
            } else return v;
          }
        }
        function unary() {
          if (eat('-')) return -unary();
          if (eat('+')) return unary();
          return power();
        }
        function power() {
          var b = postfix();
          if (eat('^')) return Math.pow(b, unary());
          return b;
        }
        function postfix() {
          var v = primary();
          for (;;) {
            if (eat('!')) v = factorial(v);
            else if (eat('%')) v = v / 100;
            else return v;
          }
        }
        function apply(name, x) {
          var toRad = deg ? Math.PI / 180 : 1;
          var toOut = deg ? 180 / Math.PI : 1;
          switch (name) {
            case 'sin': return Math.sin(x * toRad);
            case 'cos': return Math.cos(x * toRad);
            case 'tan': return Math.tan(x * toRad);
            case 'asin': return Math.asin(x) * toOut;
            case 'acos': return Math.acos(x) * toOut;
            case 'atan': return Math.atan(x) * toOut;
            case 'ln': return Math.log(x);
            case 'log': return Math.log(x) / Math.LN10;
            case 'sqrt': return Math.sqrt(x);
          }
          throw new Error('fn');
        }
        var FNS = ['asin', 'acos', 'atan', 'sin', 'cos', 'tan', 'log', 'ln', 'sqrt'];
        function primary() {
          if (eat('(')) {
            var v = expr();
            if (!eat(')')) throw new Error('paren');
            return v;
          }
          for (var k = 0; k < FNS.length; k++) {
            if (eat(FNS[k])) {
              if (!eat('(')) throw new Error('fn');
              var a = expr();
              if (!eat(')')) throw new Error('paren');
              return apply(FNS[k], a);
            }
          }
          if (eat('pi')) return Math.PI;
          if (eat('e')) return Math.E;
          var m = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));
          if (!m) throw new Error('num');
          i += m[0].length;
          return parseFloat(m[0]);
        }
        var result = expr();
        if (i !== s.length) throw new Error('trailing');
        if (!isFinite(result)) throw new Error('nan');
        return result;
      }
      function equals() {
        if (!buffer) return;
        // Auto-close unbalanced brackets, e.g. "sqrt(9" → "sqrt(9)"
        var open = (buffer.match(/\(/g) || []).length - (buffer.match(/\)/g) || []).length;
        var full = buffer + new Array(Math.max(open, 0) + 1).join(')');
        try {
          var v = evaluate(full);
          resEl.textContent = fmt(v);
          exprEl.textContent = buffer + ' =';
          buffer = fmt(v);
          lastResult = v;
        } catch (e) {
          resEl.textContent = 'Error';
          lastResult = null;
        }
      }
      function append(text) {
        if (lastResult !== null && /^[0-9.(]|^sin|^cos|^tan|^ln|^log|^sqrt|^pi|^e$/.test(text)) {
          buffer = '';
        }
        lastResult = null;
        buffer += text;
        show();
      }
      function clearAll() {
        buffer = '';
        lastResult = null;
        resEl.textContent = '0';
        exprEl.textContent = ' ';
      }
      function backspace() {
        if (lastResult !== null) { clearAll(); return; }
        var m = /(asin|acos|atan|sin|cos|tan|ln|log|sqrt)\($/.exec(buffer) || /(pi)$/.exec(buffer);
        buffer = m ? buffer.slice(0, -m[0].length) : buffer.slice(0, -1);
        show();
      }
      function toggleSign() {
        if (lastResult !== null) {
          buffer = fmt(-lastResult);
          lastResult = null;
          resEl.textContent = buffer;
          exprEl.textContent = ' ';
          return;
        }
        buffer = buffer.charAt(0) === '-' ? buffer.slice(1) : '-' + buffer;
        show();
      }

      calc.addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (!b || !calc.contains(b)) return;
        if (b.id === 'modeStd' || b.id === 'modeSci' || b.id === 'angle') return;
        var act = b.getAttribute('data-act');
        var fn = b.getAttribute('data-fn');
        if (act === 'clear') clearAll();
        else if (act === 'equals') equals();
        else if (act === 'back') backspace();
        else if (act === 'sign') toggleSign();
        else if (fn !== null) append(fn);
      });

      calc.addEventListener('keydown', function (e) {
        var k = e.key;
        if (/^[0-9.+\-*/()^%!]$/.test(k)) { e.preventDefault(); append(k); }
        else if (k === 'Enter' || k === '=') { e.preventDefault(); equals(); }
        else if (k === 'Backspace') { e.preventDefault(); backspace(); }
        else if (k === 'Escape') { e.preventDefault(); clearAll(); }
      });

      function setMode(sci) {
        calc.classList.toggle('sci', sci);
        modeStd.setAttribute('aria-pressed', sci ? 'false' : 'true');
        modeSci.setAttribute('aria-pressed', sci ? 'true' : 'false');
      }
      modeStd.addEventListener('click', function () { setMode(false); });
      modeSci.addEventListener('click', function () { setMode(true); });
      angleBtn.addEventListener('click', function () {
        deg = !deg;
        angleBtn.textContent = deg ? 'DEG' : 'RAD';
      });
    }

    /* ---------- Category search (homepage only) ---------- */
    var q = document.getElementById('q');
    var none = document.getElementById('none');
    if (q && none) {
      q.addEventListener('input', function () {
        var term = q.value.trim().toLowerCase();
        var shown = 0;
        document.querySelectorAll('[data-list] > li').forEach(function (li) {
          var match = !term || li.textContent.toLowerCase().indexOf(term) !== -1;
          li.hidden = !match;
          if (match) shown++;
        });
        document.querySelectorAll('.cat').forEach(function (cat) {
          var any = cat.querySelector('li:not([hidden])');
          cat.hidden = !any;
        });
        none.classList.toggle('show', shown === 0);
      });
    }

    /* ---------- "/" shortcut to focus search ---------- */
    if (q) {
      document.addEventListener('keydown', function (e) {
        if (e.key !== '/') return;
        var t = document.activeElement;
        var typing = t && (/INPUT|TEXTAREA|SELECT/.test(t.tagName) || calc && calc.contains(t));
        if (typing) return;
        e.preventDefault();
        q.focus();
      });
    }

    /* ---------- Footer year ---------- */
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();