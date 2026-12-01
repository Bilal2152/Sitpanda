window.SitPandaCalc = {
  // Sync range slider and number input bidirectionally
  bindSlider(inputId, sliderId, onUpdate) {
    const input = document.getElementById(inputId);
    const slider = document.getElementById(sliderId);
    if (!input || !slider) return;

    input.addEventListener('input', () => {
      slider.value = input.value;
      if (onUpdate) onUpdate();
    });

    slider.addEventListener('input', () => {
      input.value = slider.value;
      if (onUpdate) onUpdate();
    });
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
