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

  function charset() {
    let chars = Object.keys(SETS)
      .filter((id) => document.getElementById(id).checked)
      .map((id) => SETS[id])
      .join('');
    if (document.getElementById('pwExcludeAmbiguous').checked) {
      chars = chars.split('').filter((ch) => !AMBIGUOUS.includes(ch)).join('');
    }
    return chars;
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
    const chars = charset();
    if (!chars) {
      return C.showError('Select at least one character type (uppercase, lowercase, numbers or symbols).', IDS);
    }
    C.clearError();
    const { length } = v.values;
    let password = '';
    for (let i = 0; i < length; i++) password += chars[secureIndex(chars.length)];
    const entropy = length * Math.log2(chars.length);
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
