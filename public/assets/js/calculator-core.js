window.SitPandaCalc = {
  // Sync range slider and number input bidirectionally
  bindSlider(inputId, sliderId, onUpdate) {
    const input = document.getElementById(inputId);
    const slider = document.getElementById(sliderId);
    if (!input || !slider) return;

    input.addEventListener('input', () => {
      // Keep the slider thumb within its own range even when the typed
      // value is empty or beyond the slider's min/max; the typed value
      // itself is preserved for calculation.
      const typed = parseFloat(input.value);
      if (Number.isFinite(typed)) {
        const min = parseFloat(slider.min);
        const max = parseFloat(slider.max);
        let pos = typed;
        if (Number.isFinite(min)) pos = Math.max(min, pos);
        if (Number.isFinite(max)) pos = Math.min(max, pos);
        slider.value = pos;
      }
      if (onUpdate) onUpdate();
    });

    slider.addEventListener('input', () => {
      input.value = slider.value;
      if (onUpdate) onUpdate();
    });
  },

  // Show an inline validation error and blank the result fields so a
  // confident-looking wrong answer is never presented for invalid input.
  showError(message, resultIds = []) {
    const app = document.getElementById('calculatorApp');
    if (app) {
      let box = app.querySelector('.calc-error');
      if (!box) {
        box = document.createElement('p');
        box.className = 'calc-error';
        box.setAttribute('role', 'alert');
        box.setAttribute('aria-live', 'polite');
        const panel = app.querySelector('.result-panel');
        if (panel) panel.prepend(box);
        else app.prepend(box);
      }
      box.textContent = message.charAt(0).toUpperCase() + message.slice(1);
      box.style.display = 'block';
    }
    resultIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = '—';
    });
    return false;
  },

  clearError() {
    const box = document.querySelector('#calculatorApp .calc-error');
    if (box) {
      box.textContent = '';
      box.style.display = 'none';
    }
  },

  // Attach live calculation listener to all inputs/selects inside #calculatorApp
  onAnyChange(callback) {
    const app = document.getElementById('calculatorApp');
    if (!app) return;
    app.querySelectorAll('input, select').forEach((el) => {
      el.addEventListener('input', callback);
      el.addEventListener('change', callback);
    });
  },

  // Copy result summary to clipboard with button feedback
  bindCopy(buttonId, getSummaryText) {
    const btn = document.getElementById(buttonId);
    if (!btn) return;
    btn.addEventListener('click', async () => {
      const text = getSummaryText();
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = '✓ Copied!';
        setTimeout(() => (btn.textContent = orig), 1800);
      } catch (_) {
        alert('Could not copy automatically. Please select and copy the result.');
      }
    });
  },

  // Reset form inputs to default values
  bindReset(buttonId, defaults, onReset) {
    const btn = document.getElementById(buttonId);
    if (!btn) return;
    btn.addEventListener('click', () => {
      Object.entries(defaults).forEach(([id, val]) => {
        const el = document.getElementById(id);
        if (el) el.value = val;
      });
      if (onReset) onReset();
    });
  }
};
