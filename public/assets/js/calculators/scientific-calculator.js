(function initScientific() {
  const U = window.SitPandaUtils, C = window.SitPandaCalc;
  const IDS = ['resSciValue','resSciExpr','resSciAngle'];
  // Safe recursive-descent parser. Grammar:
  // expr := term (('+'|'-') term)* ; term := factor (('*'|'/'|implicit) factor)*
  // factor := ('-'|'+') factor | power ; power := postfix ('^' factor)?
  // postfix := primary ('!'|'%')* ; primary := number | const | func '(' expr ')' | '(' expr ')'
  // A leading minus applies after powers (-2^2 = -4, (-2)^2 = 4), powers
  // associate to the right (2^3^2 = 512), and an exponent may itself be
  // signed (2^-2 = 0.25, 2^-2^2 = 2^-4).
  function evaluate(src, degrees) {
    let pos = 0;
    const s = String(src).replace(/\s+/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/π/g, 'pi');
    if (!s) throw new Error('Please enter an expression.');
    if (s.length > 200) throw new Error('Expression is too long (200 characters maximum).');
    const peek = () => s[pos];
    function expect(ch) {
      if (s[pos] !== ch) throw new Error('Expected "' + ch + '" at position ' + (pos + 1) + '.');
      pos++;
    }
    function parseExpr() {
      let v = parseTerm();
      while (peek() === '+' || peek() === '-') { const op = s[pos++]; const r = parseTerm(); v = op === '+' ? v + r : v - r; }
      return v;
    }
    function parseTerm() {
      let v = parseFactor();
      for (;;) {
        if (peek() === '*' || peek() === '/') {
          const op = s[pos++]; const r = parseFactor();
          if (op === '/') { if (r === 0) throw new Error('Division by zero is undefined.'); v = v / r; }
          else v = v * r;
        } else if (peek() === '(' || /[a-zA-Z]/.test(peek() || '')) {
          v = v * parseFactor(); // implicit multiplication: 2pi, 3(4+1)
        } else return v;
      }
    }
    function parseFactor() {
      if (peek() === '-') { pos++; return -parseFactor(); }
      if (peek() === '+') { pos++; return parseFactor(); }
      return parsePower();
    }
    function parsePower() {
      const base = parsePostfix();
      if (peek() === '^') { pos++; return Math.pow(base, parseFactor()); }
      return base;
    }
    function parsePostfix() {
      let v = parsePrimary();
      for (;;) {
        if (peek() === '!') {
          pos++;
          if (!Number.isInteger(v) || v < 0 || v > 170) throw new Error('Factorial needs a whole number from 0 to 170.');
          let f = 1; for (let i = 2; i <= v; i++) f *= i; v = f;
        } else if (peek() === '%') { pos++; v = v / 100; }
        else return v;
      }
    }
    function parsePrimary() {
      const ch = peek();
      if (ch === '(') { pos++; const v = parseExpr(); expect(')'); return v; }
      if (/[0-9.]/.test(ch || '')) {
        const m = /^\d*\.?\d+(?:[eE][+-]?\d+)?/.exec(s.slice(pos));
        if (!m) throw new Error('Invalid number at position ' + (pos + 1) + '.');
        pos += m[0].length; return parseFloat(m[0]);
      }
      if (/[a-zA-Z]/.test(ch || '')) {
        const m = /^[a-zA-Z]+/.exec(s.slice(pos)); const name = m[0].toLowerCase(); pos += m[0].length;
        if (name === 'pi') return Math.PI;
        if (name === 'e') return Math.E;
        const fns = {
          sin: x => Math.sin(degrees ? x * Math.PI / 180 : x),
          cos: x => Math.cos(degrees ? x * Math.PI / 180 : x),
          tan: x => Math.tan(degrees ? x * Math.PI / 180 : x),
          log: x => { if (x <= 0) throw new Error('log needs a positive number.'); return Math.log10(x); },
          ln: x => { if (x <= 0) throw new Error('ln needs a positive number.'); return Math.log(x); },
          sqrt: x => { if (x < 0) throw new Error('sqrt of a negative number is not a real number.'); return Math.sqrt(x); }
        };
        if (!fns[name]) throw new Error('Unknown function or constant "' + name + '".');
        expect('('); const arg = parseExpr(); expect(')');
        return fns[name](arg);
      }
      throw new Error(ch ? 'Unexpected "' + ch + '" at position ' + (pos + 1) + '.' : 'Expression ended unexpectedly.');
    }
    const value = parseExpr();
    if (pos < s.length) throw new Error('Unexpected "' + s[pos] + '" at position ' + (pos + 1) + '.');
    if (!Number.isFinite(value)) throw new Error('Result is too large to represent.');
    return value;
  }
  function fmt(v) {
    if (Object.is(v, -0)) v = 0;
    if (Number.isInteger(v) && Math.abs(v) < 1e15) return String(v);
    let out = v.toPrecision(12);
    if (out.includes('e')) return String(Number(out));
    return out.replace(/\.?0+$/, '');
  }
  function calculate() {
    const expr = document.getElementById('sciExpr').value;
    const degrees = document.getElementById('sciAngle').value !== 'rad';
    let value;
    try { value = evaluate(expr, degrees); }
    catch (e) { return C.showError(e.message, IDS); }
    C.clearError();
    document.getElementById('resSciValue').textContent = fmt(value);
    document.getElementById('resSciExpr').textContent = expr;
    document.getElementById('resSciAngle').textContent = degrees ? 'Degrees' : 'Radians';
  }
  C.onAnyChange(calculate);
  const app = document.getElementById('calculatorApp');
  if (app) app.querySelectorAll('.sci-key').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = document.getElementById('sciExpr');
      const ins = btn.dataset ? btn.dataset.insert : btn.getAttribute('data-insert');
      if (ins === 'C') input.value = '';
      else if (ins === '⌫') input.value = input.value.slice(0, -1);
      else input.value += ins;
      input.dispatchEvent(new Event('input'));
      if (input.focus) input.focus();
    });
  });
  C.bindCopy('copySciResult', () => `SitPanda Scientific Calculator\n${document.getElementById('resSciExpr').textContent} = ${document.getElementById('resSciValue').textContent}\nhttps://sitpanda.com/math/scientific-calculator/`);
  C.bindReset('resetSciForm', { sciExpr: '2+3*4', sciAngle: 'deg' }, calculate);
  calculate();
})();
