(function initTimeZone() {
  const U = window.SitPandaUtils, C = window.SitPandaCalc;
  const IDS = ['resTzTime','resTzDate','resTzFrom','resTzTo','resTzUtc'];
  // Offset (ms) of a zone at an instant: wall-clock-as-UTC minus instant.
  function zoneOffsetMs(zone, instant) {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: zone, hourCycle: 'h23',
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    }).formatToParts(instant);
    const p = {};
    parts.forEach(x => { p[x.type] = x.value; });
    const asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second);
    return asUtc - Math.floor(instant.getTime() / 1000) * 1000;
  }
  function calculate() {
    const raw = document.getElementById('tzDateTime').value;
    const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(raw || '');
    if (!m) return C.showError('Please enter a valid date and time.', IDS);
    const from = document.getElementById('tzFrom').value;
    const to = document.getElementById('tzTo').value;
    // Wall time in `from` -> instant: guess UTC, correct by the offset,
    // then correct once more (offset may differ at the true instant).
    let guess = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
    let instant = new Date(guess - zoneOffsetMs(from, new Date(guess)));
    instant = new Date(guess - zoneOffsetMs(from, instant));
    C.clearError();
    document.getElementById('resTzTime').textContent =
      new Intl.DateTimeFormat('en-GB', { timeZone: to, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(instant);
    document.getElementById('resTzDate').textContent =
      new Intl.DateTimeFormat('en-GB', { timeZone: to, day: 'numeric', month: 'long', year: 'numeric' }).format(instant);
    document.getElementById('resTzFrom').textContent = from;
    document.getElementById('resTzTo').textContent = to;
    const iso = instant.toISOString();
    document.getElementById('resTzUtc').textContent = iso.slice(0, 10) + ' ' + iso.slice(11, 16) + ' UTC';
  }
  C.onAnyChange(calculate);
  C.bindCopy('copyTzResult', () => `SitPanda Time Zone Converter\n${document.getElementById('resTzFrom').textContent} -> ${document.getElementById('resTzTo').textContent}: ${document.getElementById('resTzTime').textContent}, ${document.getElementById('resTzDate').textContent}\nhttps://sitpanda.com/date/time-zone-converter/`);
  C.bindReset('resetTzForm', { tzDateTime: '2026-12-20T12:00', tzFrom: 'Asia/Karachi', tzTo: 'UTC' }, calculate);
  calculate();
})();
