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
    const noteEl = document.getElementById('tzDstNote');
    if (noteEl) { noteEl.textContent = ''; noteEl.hidden = true; }
    if (!m) return C.showError('Please enter a valid date and time.', IDS);
    // Reject rollover dates (2026-02-30, 24:00) instead of silently
    // converting a different day than the one entered.
    const daysInMonth = new Date(Date.UTC(+m[1], +m[2], 0)).getUTCDate();
    if (+m[2] < 1 || +m[2] > 12 || +m[3] < 1 || +m[3] > daysInMonth || +m[4] > 23 || +m[5] > 59) {
      return C.showError('Please enter a valid date and time.', IDS);
    }
    const from = document.getElementById('tzFrom').value;
    const to = document.getElementById('tzTo').value;
    // Wall time in `from` -> instant: guess UTC, correct by the offset,
    // then correct once more (offset may differ at the true instant).
    let guess = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
    let instant = new Date(guess - zoneOffsetMs(from, new Date(guess)));
    instant = new Date(guess - zoneOffsetMs(from, instant));
    // Detect spring-forward gaps and fall-back overlaps: a candidate
    // instant is a real occurrence of the entered wall time only if
    // formatting it back in `from` reproduces that wall time. Zero
    // occurrences = the wall time never happened; two = it happened
    // twice. Say so in the UI instead of silently picking one.
    if (noteEl) {
      const offsets = new Set([-172800000, 0, 172800000].map((d) => zoneOffsetMs(from, new Date(guess + d))));
      const occurrences = [...offsets]
        .map((off) => guess - off)
        .filter((t, i, arr) => arr.indexOf(t) === i)
        .filter((t) => t + zoneOffsetMs(from, new Date(t)) === guess);
      if (occurrences.length === 0) {
        noteEl.textContent = `Note: that wall time does not exist in ${from} — clocks jump forward over it (daylight-saving gap). Check the UTC instant shown below is the moment you meant.`;
        noteEl.hidden = false;
      } else if (occurrences.length > 1) {
        noteEl.textContent = `Note: that wall time occurs twice in ${from} (daylight-saving fall-back). The first occurrence is shown; quote the UTC instant to be unambiguous.`;
        noteEl.hidden = false;
      }
    }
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
