/* SitPanda — Smart search (filters calculators + inline math) */
(function () {
  'use strict';

  var input = document.getElementById('searchInput');
  var dropdown = document.getElementById('searchDropdown');
  var resultsEl = document.getElementById('searchResults');
  var emptyEl = document.getElementById('searchEmpty');
  var mathEl = document.getElementById('searchMath');
  var clearBtn = document.getElementById('searchClear');

  if (!input || !dropdown || !resultsEl || !emptyEl || !mathEl) return;

  /* Calculator index: [name, category, url] */
  var CALCULATORS = [
    ['EMI Calculator', 'Finance', 'finance/emi-calculator.html'],
    ['Zakat Calculator', 'Finance', 'finance/zakat-calculator.html'],
    ['Mortgage Calculator', 'Finance', 'finance/mortgage-calculator.html'],
    ['Loan Payment Calculator', 'Finance', 'finance/loan-payment-calculator.html'],
    ['SIP & Mutual Fund Calculator', 'Finance', 'finance/sip-calculator.html'],
    ['Compound Interest Calculator', 'Finance', 'finance/compound-interest.html'],
    ['GST / Sales Tax / VAT Calculator', 'Finance', 'finance/gst-vat-calculator.html'],
    ['Salary & Hourly Calculator', 'Finance', 'finance/salary-hourly.html'],
    ['Take-Home Pay Calculator', 'Finance', 'finance/take-home-pay.html'],
    ['Discount Calculator', 'Finance', 'finance/discount-calculator.html'],
    ['Profit Margin & Markup', 'Finance', 'finance/profit-margin.html'],
    ['Fixed Deposit (FD) Calculator', 'Finance', 'finance/fd-calculator.html'],
    ['Savings Goal Calculator', 'Finance', 'finance/savings-goal.html'],
    ['Tip Calculator', 'Finance', 'finance/tip-calculator.html'],
    ['Currency Converter', 'Finance', 'finance/currency-converter.html'],
    ['ROI Calculator', 'Finance', 'finance/roi-calculator.html'],
    ['Inflation Calculator', 'Finance', 'finance/inflation-calculator.html'],
    ['Break-Even Calculator', 'Finance', 'finance/break-even-calculator.html'],

    ['BMI Calculator', 'Health', 'health/bmi-calculator.html'],
    ['Calorie (TDEE) Calculator', 'Health', 'health/calorie-tdee-calculator.html'],
    ['BMR Calculator', 'Health', 'health/bmr-calculator.html'],
    ['Body Fat Percentage', 'Health', 'health/body-fat-percentage.html'],
    ['Ideal Weight Calculator', 'Health', 'health/ideal-weight.html'],
    ['Daily Protein & Macro', 'Health', 'health/protein-macro-calculator.html'],
    ['Water Intake Calculator', 'Health', 'health/water-intake.html'],
    ['Sleep Cycle Calculator', 'Health', 'health/sleep-cycle.html'],
    ['Heart Rate Zone Calculator', 'Health', 'health/heart-rate-zone.html'],
    ['Pregnancy Due Date', 'Health', 'health/pregnancy-due-date.html'],
    ['Ovulation Calculator', 'Health', 'health/ovulation-calculator.html'],
    ['Smoking Cost Calculator', 'Health', 'health/smoking-cost-calculator.html'],

    ['Percentage Calculator', 'Math', 'math/percentage-calculator.html'],
    ['Percentage Increase / Decrease', 'Math', 'math/percentage-change.html'],
    ['Fraction Calculator', 'Math', 'math/fraction-calculator.html'],
    ['Scientific Calculator', 'Math', 'math/scientific-calculator.html'],
    ['Mean, Median, Mode & Range', 'Math', 'math/mean-median-mode.html'],
    ['Standard Deviation', 'Math', 'math/standard-deviation.html'],
    ['Ratio & Proportion', 'Math', 'math/ratio-proportion.html'],
    ['GPA Calculator', 'Math', 'math/gpa-calculator.html'],
    ['CGPA to Percentage', 'Math', 'math/cgpa-to-percentage.html'],
    ['LCM & HCF Calculator', 'Math', 'math/lcm-hcf-calculator.html'],
    ['Area & Volume Calculator', 'Math', 'math/area-volume.html'],
    ['Random Number Generator', 'Math', 'math/random-number-generator.html'],

    ['Age Calculator', 'Everyday', 'everyday/age-calculator.html'],
    ['Age in Days & Countdown', 'Everyday', 'everyday/age-in-days.html'],
    ['Date Difference Calculator', 'Everyday', 'everyday/date-difference.html'],
    ['Working Days Calculator', 'Everyday', 'everyday/working-days.html'],
    ['Hijri to Gregorian Converter', 'Everyday', 'everyday/hijri-gregorian-converter.html'],
    ['Islamic Inheritance (Wirasat)', 'Everyday', 'everyday/islamic-inheritance.html'],
    ['Electricity Bill & Solar Load', 'Everyday', 'everyday/electricity-solar-load.html'],
    ['Fuel Cost Calculator', 'Everyday', 'everyday/fuel-cost-calculator.html'],
    ['Time Duration Calculator', 'Everyday', 'everyday/time-duration.html'],
    ['Grade Calculator', 'Everyday', 'everyday/grade-calculator.html'],
    ['Unit Converter', 'Everyday', 'everyday/unit-converter.html'],
    ['Length Converter', 'Everyday', 'everyday/length-converter.html'],
    ['Weight Converter', 'Everyday', 'everyday/weight-converter.html'],
    ['Temperature Converter', 'Everyday', 'everyday/temperature-converter.html'],
    ['Data & Download Time', 'Everyday', 'everyday/download-time-calculator.html'],
    ['Password Generator', 'Everyday', 'everyday/password-generator.html']
  ];

  var activeIndex = -1;
  var currentItems = [];

  /* Safe arithmetic evaluator (no eval) */
  function tokenize(str) {
    var tokens = [];
    var i = 0;
    var n = str.length;
    while (i < n) {
      var ch = str[i];
      if (ch === ' ') { i++; continue; }
      if (ch >= '0' && ch <= '9' || ch === '.') {
        var num = '';
        while (i < n && ((str[i] >= '0' && str[i] <= '9') || str[i] === '.')) {
          num += str[i]; i++;
        }
        if (num.split('.').length > 2) return null;
        tokens.push({ type: 'num', value: parseFloat(num) });
        continue;
      }
      if ('+-*/%()'.indexOf(ch) !== -1) {
        tokens.push({ type: 'op', value: ch });
        i++;
        continue;
      }
      return null;
    }
    return tokens;
  }

  function parse(tokens) {
    var pos = 0;

    function peek() { return tokens[pos]; }
    function next() { return tokens[pos++]; }

    function parseExpression() {
      var left = parseTerm();
      if (left === null) return null;
      while (peek() && peek().type === 'op' && (peek().value === '+' || peek().value === '-')) {
        var op = next().value;
        var right = parseTerm();
        if (right === null) return null;
        left = op === '+' ? left + right : left - right;
      }
      return left;
    }

    function parseTerm() {
      var left = parseFactor();
      if (left === null) return null;
      while (peek() && peek().type === 'op' && (peek().value === '*' || peek().value === '/' || peek().value === '%')) {
        var op = next().value;
        var right = parseFactor();
        if (right === null) return null;
        if (op === '*') left = left * right;
        else if (op === '/') {
          if (right === 0) return null;
          left = left / right;
        } else {
          left = left % right;
        }
      }
      return left;
    }

    function parseFactor() {
      var tok = peek();
      if (!tok) return null;
      if (tok.type === 'num') {
        next();
        return tok.value;
      }
      if (tok.type === 'op' && tok.value === '-') {
        next();
        var val = parseFactor();
        return val === null ? null : -val;
      }
      if (tok.type === 'op' && tok.value === '+') {
        next();
        return parseFactor();
      }
      if (tok.type === 'op' && tok.value === '(') {
        next();
        var inner = parseExpression();
        if (inner === null) return null;
        var close = peek();
        if (!close || close.type !== 'op' || close.value !== ')') return null;
        next();
        return inner;
      }
      return null;
    }

    var result = parseExpression();
    if (pos !== tokens.length) return null;
    if (typeof result !== 'number' || !isFinite(result)) return null;
    return result;
  }

  function tryMath(raw) {
    var trimmed = raw.trim();
    if (!trimmed) return null;

    /* Handle "X% of Y" */
    var ofMatch = trimmed.match(/^([\d.]+)\s*%\s*of\s*([\d.]+)$/i);
    if (ofMatch) {
      var p = parseFloat(ofMatch[1]);
      var w = parseFloat(ofMatch[2]);
      if (isFinite(p) && isFinite(w)) {
        return { expr: trimmed, value: (p / 100) * w };
      }
    }

    /* Only attempt if it contains a digit and an operator */
    if (!/\d/.test(trimmed)) return null;
    if (!/[+\-*/%()]/.test(trimmed)) return null;

    var tokens = tokenize(trimmed);
    if (!tokens || tokens.length === 0) return null;
    var value = parse(tokens);
    if (value === null) return null;
    return { expr: trimmed, value: value };
  }

  function formatNumber(n) {
    if (Math.abs(n) >= 1e15 || (Math.abs(n) < 1e-6 && n !== 0)) {
      return n.toExponential(6);
    }
    var rounded = Math.round(n * 1e10) / 1e10;
    return String(rounded);
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function highlight(text, query) {
    if (!query) return escapeHtml(text);
    var lower = text.toLowerCase();
    var q = query.toLowerCase();
    var idx = lower.indexOf(q);
    if (idx === -1) return escapeHtml(text);
    return escapeHtml(text.slice(0, idx)) +
      '<strong>' + escapeHtml(text.slice(idx, idx + q.length)) + '</strong>' +
      escapeHtml(text.slice(idx + q.length));
  }

  function renderMath(math, query) {
    if (!math) {
      mathEl.hidden = true;
      mathEl.innerHTML = '';
      return;
    }
    mathEl.hidden = false;
    mathEl.innerHTML =
      '<span class="math-expr">' + escapeHtml(math.expr) + ' =</span>' +
      '<span class="math-result">' + escapeHtml(formatNumber(math.value)) + '</span>';
  }

  function renderResults(items, query, math) {
    resultsEl.innerHTML = '';
    currentItems = items;
    activeIndex = -1;

    if (!query && !math) {
      dropdown.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      return;
    }

    dropdown.hidden = false;
    input.setAttribute('aria-expanded', 'true');

    renderMath(math, query);

    if (items.length === 0) {
      emptyEl.hidden = false;
    } else {
      emptyEl.hidden = true;
      for (var i = 0; i < items.length; i++) {
        var item = items[i];
        var li = document.createElement('li');
        li.setAttribute('role', 'option');
        li.setAttribute('data-index', String(i));
        li.setAttribute('data-href', item[2]);
        li.innerHTML =
          '<span class="result-name">' + highlight(item[0], query) + '</span>' +
          '<span class="result-cat">' + escapeHtml(item[1]) + '</span>';
        resultsEl.appendChild(li);
      }
    }
  }

  function filter(query) {
    var q = query.trim().toLowerCase();
    if (!q) return [];
    var out = [];
    for (var i = 0; i < CALCULATORS.length; i++) {
      var c = CALCULATORS[i];
      if (c[0].toLowerCase().indexOf(q) !== -1) {
        out.push(c);
      }
    }
    return out;
  }

  function update() {
    var raw = input.value;
    var math = tryMath(raw);
    var items = filter(raw);
    if (clearBtn) clearBtn.hidden = raw.length === 0;
    renderResults(items, raw.trim(), math);
  }

  function setActive(idx) {
    var lis = resultsEl.querySelectorAll('li');
    for (var i = 0; i < lis.length; i++) {
      lis[i].classList.toggle('is-active', i === idx);
    }
    activeIndex = idx;
    if (idx >= 0 && lis[idx]) {
      lis[idx].scrollIntoView({ block: 'nearest' });
    }
  }

  function navigate(href) {
    window.location.href = href;
  }

  input.addEventListener('input', update);

  input.addEventListener('focus', function () {
    if (input.value.trim().length > 0) update();
  });

  input.addEventListener('keydown', function (e) {
    var lis = resultsEl.querySelectorAll('li');
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (lis.length === 0) return;
      setActive(activeIndex < lis.length - 1 ? activeIndex + 1 : 0);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (lis.length === 0) return;
      setActive(activeIndex > 0 ? activeIndex - 1 : lis.length - 1);
    } else if (e.key === 'Enter') {
      if (activeIndex >= 0 && lis[activeIndex]) {
        e.preventDefault();
        navigate(lis[activeIndex].getAttribute('data-href'));
      } else {
        var math = tryMath(input.value);
        if (math) {
          e.preventDefault();
          /* Copy answer to calculator display via custom event */
          document.dispatchEvent(new CustomEvent('sitpanda:use-result', {
            detail: { value: math.value, expr: math.expr }
          }));
          input.blur();
          dropdown.hidden = true;
        }
      }
    } else if (e.key === 'Escape') {
      dropdown.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      input.blur();
    }
  });

  resultsEl.addEventListener('click', function (e) {
    var li = e.target.closest('li[data-href]');
    if (li) navigate(li.getAttribute('data-href'));
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      input.value = '';
      input.focus();
      update();
    });
  }

  document.addEventListener('click', function (e) {
    var wrap = document.getElementById('searchWrap');
    if (wrap && !wrap.contains(e.target)) {
      dropdown.hidden = true;
      input.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== input && !isTypingTarget(e.target)) {
      e.preventDefault();
      input.focus();
    }
  });

  function isTypingTarget(el) {
    if (!el) return false;
    var tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || el.isContentEditable;
  }
})();
