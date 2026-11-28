/* =========================================
   SITPANDA — theme-init.js
   Load in <head> BEFORE the stylesheet so a saved
   light/dark choice applies before first paint (no flash).
   If nothing is saved, the CSS follows the device setting.
   ========================================= */
(function () {
  try {
    var t = localStorage.getItem('sp_theme');
    if (t === 'light' || t === 'dark') {
      document.documentElement.setAttribute('data-theme', t);
    }
  } catch (e) {}
})();
