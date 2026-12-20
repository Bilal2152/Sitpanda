(function initPasswordGenerator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const IDS = ['resPwPassword', 'resPwEntropy', 'resPwStrength', 'resPwCharset'];
  const SETS = {
    pwUpper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    pwLower: 'abcdefghijklmnopqrstuvwxyz',
    pwDigits: '0123456789',
    pwSymbols: '!@#$%^&*()-_=+[]{};:,.<>?/'
  };
  const AMBIGUOUS = 'Il1O0';

  // Selected character sets (ambiguous characters removed per set, so
  // the per-type guarantee below still holds after exclusion).
  function selectedSets() {
    const exclude = document.getElementById('pwExcludeAmbiguous').checked;
    return Object.keys(SETS)
      .filter((id) => document.getElementById(id).checked)
      .map((id) => exclude
        ? SETS[id].split('').filter((ch) => !AMBIGUOUS.includes(ch)).join('')
        : SETS[id])
      .filter((s) => s.length > 0);
  }

  // Uniform index in [0, max) from crypto.getRandomValues with rejection
  // sampling, so no character is favoured by modulo bias. Math.random is
  // never used: it is not cryptographically secure.
  function secureIndex(max) {
    const limit = Math.floor(256 / max) * max;
    const buf = new Uint8Array(1);
    let value;
    do {
      window.crypto.getRandomValues(buf);
      value = buf[0];
    } while (value >= limit);
    return value % max;
  }

  function strength(bits) {
    if (bits < 50) return 'Weak';
    if (bits < 75) return 'Fair';
    if (bits < 100) return 'Strong';
    return 'Excellent';
  }

  function generate() {
    const v = U.validateFields({
      length: ['pwLength', { label: 'the password length', min: 8, max: 64, integer: true }]
    });
    if (!v.ok) return C.showError(v.error, IDS);
    if (!Number.isInteger(v.values.length)) {
      return C.showError('The password length must be a whole number.', IDS);
    }
    const sets = selectedSets();
    const chars = sets.join('');
    if (!chars) {
      return C.showError('Select at least one character type (uppercase, lowercase, numbers or symbols).', IDS);
    }
    C.clearError();
    const { length } = v.values;
    // Guarantee at least one character of every selected type (sites
    // that demand a digit/symbol rejected ~1 in 7 unconstrained
    // 16-char passwords): draw one from each set, fill the rest from
    // the combined set, then Fisher-Yates shuffle so the guaranteed
    // characters are not in predictable positions.
    const out = sets.map((s) => s[secureIndex(s.length)]);
    while (out.length < length) out.push(chars[secureIndex(chars.length)]);
    for (let i = out.length - 1; i > 0; i--) {
      const j = secureIndex(i + 1);
      [out[i], out[j]] = [out[j], out[i]];
    }
    const password = out.join('');
    // Honest entropy for the constrained space: log2 of the exact
    // count of length-L strings over the combined set containing at
    // least one of each selected type (inclusion-exclusion over the
    // sets, BigInt-exact). Slightly below length x log2(charset):
    // 103.1 bits at the 16/88 default, not 103.4.
    let count = 0n;
    for (let mask = 0; mask < (1 << sets.length); mask++) {
      let excluded = 0, bits = 0;
      sets.forEach((s, i) => { if (mask & (1 << i)) { excluded += s.length; bits++; } });
      const term = BigInt(chars.length - excluded) ** BigInt(length);
      count += bits % 2 === 0 ? term : -term;
    }
    const countBits = count.toString(2).length;
    const entropy = countBits <= 53
      ? Math.log2(Number(count))
      : countBits - 53 + Math.log2(Number(count >> BigInt(countBits - 53)));
    // The password lives only in this result element — never in an input,
    // so the generic share-URL code can never put it in the address bar.
    document.getElementById('resPwPassword').textContent = password;
    document.getElementById('resPwEntropy').textContent = `${U.formatNumber(entropy, 1)} bits`;
    document.getElementById('resPwStrength').textContent = strength(entropy);
    document.getElementById('resPwCharset').textContent = `${chars.length} characters`;
  }

  C.onAnyChange(generate);
  const regen = document.getElementById('regenPw');
  if (regen) regen.addEventListener('click', generate);
  C.bindCopy('copyPwResult', () => document.getElementById('resPwPassword').textContent);
  const reset = document.getElementById('resetPwForm');
  if (reset) {
    reset.addEventListener('click', () => {
      document.getElementById('pwLength').value = 16;
      ['pwUpper', 'pwLower', 'pwDigits', 'pwSymbols'].forEach((id) => {
        document.getElementById(id).checked = true;
      });
      document.getElementById('pwExcludeAmbiguous').checked = false;
      generate();
    });
  }
  generate();
})();
