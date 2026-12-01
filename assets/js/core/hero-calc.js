/* SitPanda — Hero calculator with safe math engine (no eval) */
(function () {
  'use strict';

  var displayExpr = document.getElementById('calcExpression');
  var displayResult = document.getElementById('calcResult');
  var card = document.getElementById('calcCard');
  var stdPad = document.getElementById('keypadStandard');
  var sciPad = document.getElementById('keypadScientific');
  var angleSwitch = document.getElementById('angleSwitch');
  var copyBtn = document.getElementById('copyBtn');
  var modeTabs = document.querySelectorAll('.mode-tab');
  var angleBtns = document.querySelectorAll('.angle-btn');

  if (!displayExpr || !displayResult || !card) return;

  var mode = 'standard';
  var angleMode = 'deg';
  var tokens = [];          /* array of strings (numbers, operators, funcs) */
  var currentValue = '0';
  var lastResult = null;
  var justEvaluated = false;
  var errorState = false;

  /* ===== Safe math engine ===== */
  function factorial(n) {
    if (n < 0 || n !== Math.floor(n) || n > 170) return NaN;
    if (n === 0 || n === 1) return 1;
    var r = 1;
    for (var i = 2; i <= n; i++) r *= i;
    return r;
  }

  function toRad(x) {
    return angleMode === 'deg' ? x * Math.PI / 180 : x;
  }

  /* Lexer: converts expression string into tokens */
  function lex(str) {
    var out = [];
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
        if ((num.match(/\./g) || []).length > 1) return null;
        out.push({ t: 'num', v: parseFloat(num) });
        continue;
      }
      /* Multi-char function names */
      var three = str.slice(i, i + 3);
      var two = str.slice(i, i + 2);
      if (three === 'sin' || three === 'cos' || three === 'tan' || three === 'log') {
        out.push({ t: 'func', v: three }); i += 3; continue;
      }
      if (two === 'ln') {
        out.push({ t: 'func', v: 'ln' }); i += 2; continue;
      }
      if (ch === '√') {
        out.push({ t: 'func', v: 'sqrt' }); i++; continue;
      }
      if (ch === 'π') {
        out.push({ t: 'num', v: Math.PI }); i++; continue;
      }
      if (ch === 'e') {
        out.push({ t: 'num', v: Math.E }); i++; continue;
      }
      if ('+-*/%^()!'.indexOf(ch) !== -1) {
        out.push({ t: 'op', v: ch }); i++; continue;
      }
      return null;
    }
    return out;
  }

  /* Parser (recursive descent) */
  function evaluate(expr) {
    var toks = lex(expr);
    if (!toks || toks.length === 0) return null;
    var pos = 0;

    function peek() { return toks[pos]; }
    function next() { return toks[pos++]; }

    function parseExpr() {
      var left = parseTerm();
      if (left === null) return null;
      while (peek() && peek().t === 'op' && (peek().v === '+' || peek().v === '-')) {
        var op = next().v;
        var right = parseTerm();
        if (right === null) return null;
        left = op === '+' ? left + right : left - right;
      }
      return left;
    }

    function parseTerm() {
      var left = parsePow();
      if (left === null) return null;
      while (peek() && peek().t === 'op' && (peek().v === '*' || peek().v === '/' || peek().v === '%')) {
        var op = next().v;
        var right = parsePow();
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

    function parsePow() {
      var base = parseUnary();
      if (base === null) return null;
      if (peek() && peek().t === 'op' && peek().v === '^') {
        next();
        var exp = parsePow(); /* right-associative */
        if (exp === null) return null;
        return Math.pow(base, exp);
      }
      return base;
    }

    function parseUnary() {
      var tok = peek();
      if (!tok) return null;
      if (tok.t === 'op' && tok.v === '-') {
        next();
        var val = parseUnary();
        return val === null ? null : -val;
      }
      if (tok.t === 'op' && tok.v === '+') {
        next();
        return parseUnary();
      }
      return parsePostfix();
    }

    function parsePostfix() {
      var val = parsePrimary();
      if (val === null) return null;
      while (peek() && peek().t === 'op' && peek().v === '!') {
        next();
        if (val < 0 || val !== Math.floor(val)) return null;
        val = factorial(val);
        if (!isFinite(val)) return null;
      }
      return val;
    }

    function parsePrimary() {
      var tok = peek();
      if (!tok) return null;
      if (tok.t === 'num') {
        next();
        return tok.v;
      }
      if (tok.t === 'func') {
        var fn = next().v;
        var arg;
        if (peek() && peek().t === 'op' && peek().v === '(') {
          next();
          arg = parseExpr();
          if (arg === null) return null;
          var close = peek();
          if (!close || close.t !== 'op' || close.v !== ')') return null;
          next();
        } else {
          arg = parseUnary();
          if (arg === null) return null;
        }
        if (fn === 'sin') return Math.sin(toRad(arg));
        if (fn === 'cos') return Math.cos(toRad(arg));
        if (fn === 'tan') return Math.tan(toRad(arg));
        if (fn === 'ln') return arg > 0 ? Math.log(arg) : NaN;
        if (fn === 'log') return arg > 0 ? Math.log10(arg) : NaN;
        if (fn === 'sqrt') return arg >= 0 ? Math.sqrt(arg) : NaN;
        return null;
      }
      if (tok.t === 'op' && tok.v === '(') {
        next();
        var inner = parseExpr();
        if (inner === null) return null;
        var close2 = peek();
        if (!close2 || close2.t !== 'op' || close2.v !== ')') return null;
        next();
        return inner;
      }
      return null;
    }

    var result = parseExpr();
    if (pos !== toks.length) return null;
    if (typeof result !== 'number' || !isFinite(result)) return null;
    return result;
  }

  /* ===== Token state management ===== */
  function tokensToExpr() {
    return tokens.join('');
  }

  function formatNumber(n) {
    if (!isFinite(n)) return 'Error';
    if (Math.abs(n) >= 1e15 || (Math.abs(n) < 1e-6 && n !== 0)) {
      return n.toExponential(6);
    }
    var rounded = Math.round(n * 1e10) / 1e10;
    return String(rounded);
  }

  function updateDisplay() {
    var exprStr = tokensToExpr();
    displayExpr.textContent = exprStr || '\u00A0';
    if (errorState) {
      displayResult.textContent = 'Error';
      return;
    }
    displayResult.textContent = currentValue;
  }

  function setError(msg) {
    errorState = true;
    displayResult.textContent = 'Error';
    displayExpr.textContent = msg || '';
  }

  function reset() {
    tokens = [];
    currentValue = '0';
    lastResult = null;
    justEvaluated = false;
    errorState = false;
    updateDisplay();
  }

  function inputNumber(ch) {
    if (errorState) reset();
    if (justEvaluated) {
      tokens = [];
      currentValue = '0';
      justEvaluated = false;
    }
    if (currentValue === '0' && ch !== '.') {
      currentValue = ch;
    } else {
      if (ch === '.' && currentValue.indexOf('.') !== -1) return;
      currentValue += ch;
    }
    updateDisplay();
  }

  function inputOperator(op) {
    if (errorState) reset();
    commitNumber();
    justEvaluated = false;
    /* Replace trailing operator */
    if (tokens.length > 0) {
      var last = tokens[tokens.length - 1];
      if (last === '+' || last === '-' || last === '*' || last === '/' || last === '^' || last === '%') {
        tokens[tokens.length - 1] = op;
        updateDisplay();
        return;
      }
    }
    tokens.push(op);
    updateDisplay();
  }

  function commitNumber() {
    if (currentValue !== '0' || tokens.length === 0) {
      if (currentValue !== '0' || tokens.length === 0) {
        tokens.push(currentValue);
        currentValue = '0';
      }
    }
    /* Normalize: avoid pushing "0" after an operator when it's the first char of a new number */
  }

  function inputFunc(fn) {
    if (errorState) reset();
    if (justEvaluated) {
      tokens = [currentValue];
      currentValue = '0';
      justEvaluated = false;
    } else {
      commitNumber();
    }
    if (fn === '1/x') {
      var v = evaluate(tokensToExpr());
      if (v === null || v === 0) { setError('Cannot divide by zero'); return; }
      tokens = [String(1 / v)];
      currentValue = '0';
      updateDisplay();
      return;
    }
    if (fn === 'x²') {
      tokens.push('^2');
      updateDisplay();
      return;
    }
    if (fn === '√') {
      tokens.push('√(');
      updateDisplay();
      return;
    }
    if (fn === 'n!') {
      tokens.push('!');
      updateDisplay();
      return;
    }
    if (fn === 'π') {
      tokens.push('π');
      updateDisplay();
      return;
    }
    if (fn === 'e') {
      tokens.push('e');
      updateDisplay();
      return;
    }
    if (fn === 'xʸ') {
      tokens.push('^');
      updateDisplay();
      return;
    }
    /* sin, cos, tan, ln, log */
    tokens.push(fn + '(');
    updateDisplay();
  }

  function evaluateExpression() {
    if (errorState) return;
    if (tokens.length === 0 && currentValue === '0') return;
    commitNumber();
    var expr = tokensToExpr();
    if (!expr) return;
    var result = evaluate(expr);
    if (result === null) {
      setError(expr);
      return;
    }
    lastResult = result;
    currentValue = formatNumber(result);
    tokens = [currentValue];
    justEvaluated = true;
    errorState = false;
    displayExpr.textContent = expr + ' =';
    displayResult.textContent = currentValue;
    lastResult = result;
  }

  function handleKey(key) {
    if (key === 'AC') { reset(); return; }
    if (key === '±') {
      if (currentValue.charAt(0) === '-') {
        currentValue = currentValue.slice(1);
      } else if (currentValue !== '0') {
        currentValue = '-' + currentValue;
      }
      updateDisplay();
      return;
    }
    if (key === '⌫') {
      if (errorState) { reset(); return; }
      if (justEvaluated) { reset(); return; }
      if (currentValue.length > 1) {
        currentValue = currentValue.slice(0, -1);
      } else {
        currentValue = '0';
        if (tokens.length > 0 && currentValue === '0') {
          /* pop last token */
          tokens.pop();
        }
      }
      updateDisplay();
      return;
    }
    if (key === '=') { evaluateExpression(); return; }
    if (key === '%') {
      /* Treat as percent: if currentValue present, divide by 100 */
      if (currentValue !== '0' && !justEvaluated) {
        var val = parseFloat(currentValue) / 100;
        currentValue = formatNumber(val);
        updateDisplay();
      } else if (lastResult !== null) {
        currentValue = formatNumber(lastResult / 100);
        tokens = [];
        justEvaluated = false;
        updateDisplay();
      }
      return;
    }
    if (key === '÷') { inputOperator('/'); return; }
    if (key === '×') { inputOperator('*'); return; }
    if (key === '−') { inputOperator('-'); return; }
    if (key === '+') { inputOperator('+'); return; }
    if (key === '^') { inputOperator('^'); return; }
    if (key === '(') { tokens.push('('); updateDisplay(); return; }
    if (key === ')') { tokens.push(')'); updateDisplay(); return; }
    if (/^[0-9.]$/.test(key)) { inputNumber(key); return; }
    if (key === 'sin' || key === 'cos' || key === 'tan' || key === 'ln' || key === 'log' ||
        key === '1/x' || key === '√' || key === 'x²' || key === 'xʸ' || key === 'π' || key === 'e' || key === 'n!') {
      inputFunc(key);
      return;
    }
  }

  /* ===== Event wiring ===== */
  card.addEventListener('click', function (e) {
    var btn = e.target.closest('.key');
    if (!btn) return;
    var key = btn.getAttribute('data-key');
    if (key) handleKey(key);
  });

  /* Mode switching */
  modeTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var m = tab.getAttribute('data-mode');
      if (m === mode) return;
      mode = m;
      modeTabs.forEach(function (t) {
        var active = t.getAttribute('data-mode') === mode;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      if (mode === 'scientific') {
        stdPad.hidden = true;
        sciPad.hidden = false;
        if (angleSwitch) angleSwitch.hidden = false;
      } else {
        sciPad.hidden = true;
        stdPad.hidden = false;
        if (angleSwitch) angleSwitch.hidden = true;
      }
      reset();
    });
  });

  /* Angle mode */
  angleBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      angleMode = btn.getAttribute('data-angle');
      angleBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    });
  });

  /* Copy */
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = errorState ? displayExpr.textContent : currentValue;
      if (!text) return;
      var done = function () {
        copyBtn.classList.add('is-copied');
        var label = copyBtn.querySelector('.copy-label');
        if (label) label.textContent = 'Copied';
        setTimeout(function () {
          copyBtn.classList.remove('is-copied');
          if (label) label.textContent = 'Copy';
        }, 1200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {});
      } else {
        var ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  }

  /* Keyboard support */
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;

    var k = e.key;
    if (k >= '0' && k <= '9') { handleKey(k); e.preventDefault(); return; }
    if (k === '.') { handleKey('.'); e.preventDefault(); return; }
    if (k === '+') { handleKey('+'); e.preventDefault(); return; }
    if (k === '-') { handleKey('−'); e.preventDefault(); return; }
    if (k === '*') { handleKey('×'); e.preventDefault(); return; }
    if (k === '/') { handleKey('÷'); e.preventDefault(); return; }
    if (k === '%') { handleKey('%'); e.preventDefault(); return; }
    if (k === '(') { handleKey('('); e.preventDefault(); return; }
    if (k === ')') { handleKey(')'); e.preventDefault(); return; }
    if (k === '^') { handleKey('^'); e.preventDefault(); return; }
    if (k === 'Enter' || k === '=') { handleKey('='); e.preventDefault(); return; }
    if (k === 'Backspace') { handleKey('⌫'); e.preventDefault(); return; }
    if (k === 'Escape' || k === 'Delete' || (k === 'c' && !e.ctrlKey && !e.metaKey)) {
      handleKey('AC'); e.preventDefault(); return;
    }
  });

  /* Use-result from search */
  document.addEventListener('sitpanda:use-result', function (e) {
    if (!e.detail) return;
    var val = e.detail.value;
    if (typeof val !== 'number' || !isFinite(val)) return;
    tokens = [formatNumber(val)];
    currentValue = formatNumber(val);
    lastResult = val;
    justEvaluated = true;
    errorState = false;
    displayExpr.textContent = e.detail.expr + ' =';
    displayResult.textContent = currentValue;
  });

  reset();
})();
