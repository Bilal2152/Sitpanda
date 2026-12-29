const fs = require('fs');
const path = require('path');

const DIST = path.resolve(__dirname, '../dist');
let errors = 0;

function walkHtml(dir) {
  let files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files = files.concat(walkHtml(full));
    else if (entry.name.endsWith('.html')) files.push(full);
  }
  return files;
}

const htmlFiles = walkHtml(DIST);
const titles = new Map();

htmlFiles.forEach((file) => {
  const rel = path.relative(DIST, file);
  const html = fs.readFileSync(file, 'utf8');

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const canonicalMatch = html.match(/<link rel="canonical" href="([^"]+)"/i);

  if (!titleMatch) {
    console.error(`❌ Missing <title> in ${rel}`);
    errors++;
  } else {
    const t = titleMatch[1].trim();
    if (titles.has(t)) {
      console.error(`❌ Duplicate <title> "${t}" in ${rel} and ${titles.get(t)}`);
      errors++;
    }
    titles.set(t, rel);
  }

  if (!h1Match) {
    console.error(`❌ Missing <h1> in ${rel}`);
    errors++;
  }

  // 404/offline are noindex and deliberately canonical-free (S-07).
  if (!canonicalMatch && rel !== '404.html' && rel !== 'offline.html') {
    console.error(`❌ Missing canonical tag in ${rel}`);
    errors++;
  }
});

// Redirect guard (GSC 2026-12-26): every bare legacy source must also
// cover its trailing-slash form, or /salary-calculator/ 404s while
// /salary-calculator 301s. No duplicate sources, no self-redirects.
{
  const redirectsFile = path.join(DIST, '_redirects');
  if (fs.existsSync(redirectsFile)) {
    const rules = fs.readFileSync(redirectsFile, 'utf8').split('\n')
      .map((l) => l.trim()).filter((l) => l && !l.startsWith('#'))
      .map((l) => l.split(/\s+/));
    const sources = new Set();
    for (const [source, target] of rules) {
      if (sources.has(source)) {
        console.error(`❌ Duplicate redirect source ${source}`);
        errors++;
      }
      sources.add(source);
      if (source === target) {
        console.error(`❌ Self-redirect ${source}`);
        errors++;
      }
    }
    for (const [source, target] of rules) {
      if (!source.endsWith('/') && !source.endsWith('.html') && !source.includes('*')
          && `${source}/` !== target && !sources.has(`${source}/`)) {
        console.error(`❌ Redirect ${source} lacks trailing-slash variant ${source}/`);
        errors++;
      }
    }
  }
}

// Design guard (2026-12-26, Bilal-approved micro-fix): no emoji icons in
// rendered pages and card descriptions stay at six words or fewer, so the
// catalogue cannot quietly regrow an icon-per-tool template look. The
// panda logo and functional text glyphs (check, pin star, menu, theme)
// are the only allowlisted symbols; meta descriptions keep the long text.
{
  const wordCount = (s) => s.trim().split(/\s+/).filter(Boolean).length;
  for (const [file, key] of [['calculators.json', 'calculators'], ['blog.json', 'posts']]) {
    const data = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../src/data', file), 'utf8'));
    for (const entry of data[key] || []) {
      if ('icon' in entry) {
        console.error(`❌ ${file}: ${entry.slug} still carries an emoji icon field`);
        errors++;
      }
      if (!entry.cardDescription || wordCount(entry.cardDescription) > 6) {
        console.error(`❌ ${file}: ${entry.slug} cardDescription must be 1-6 words`);
        errors++;
      }
    }
  }
  const emojiRe = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/u;
  htmlFiles.forEach((file) => {
    const rel = path.relative(DIST, file);
    const html = fs.readFileSync(file, 'utf8');
    if (html.includes('calc-icon') || html.includes('guide-cover')) {
      console.error(`❌ Emoji icon markup rendered in ${rel}`);
      errors++;
    }
    const stripped = html.replace(/[🐼✓★☆☰✕]/g, '');
    const hit = stripped.match(emojiRe);
    if (hit) {
      console.error(`❌ Emoji icon "${hit[0]}" rendered in ${rel}`);
      errors++;
    }
    for (const m of html.matchAll(/class="(?:calc-card|guide-card)(?:\s[^"]*)?"[\s\S]*?<p>([^<]*)<\/p>/g)) {
      if (wordCount(m[1]) > 6) {
        console.error(`❌ Card description over 6 words in ${rel}: "${m[1]}"`);
        errors++;
      }
    }
  });
}

// Trust/hub guard (2026-12-27): every calculator/guide trust block carries
// a prefilled report-error mailto, and hub prose links the newest tools.
{
  const calcPage = fs.readFileSync(path.join(DIST, 'finance/mortgage-calculator/index.html'), 'utf8');
  if (!calcPage.includes('mailto:corrections@sitpanda.com?subject=') || !calcPage.includes(encodeURIComponent('https://sitpanda.com/finance/mortgage-calculator/')) || !calcPage.includes('Report an error on this page')) {
    console.error('❌ Report-error mailto missing/prefill broken on mortgage calculator');
    errors++;
  }
  const financeHub = fs.readFileSync(path.join(DIST, 'finance/index.html'), 'utf8');
  for (const href of ['/finance/flat-vs-reducing-balance-calculator/', '/finance/start-now-vs-wait-5-years-calculator/', '/finance/salary-increment-calculator/', '/finance/overtime-pay-calculator/', '/guides/overtime-pay-explained/', '/finance/house-affordability-calculator/']) {
    if (!financeHub.includes(`href="${href}"`)) { console.error(`❌ Finance hub prose missing ${href}`); errors++; }
  }
  const everydayHub = fs.readFileSync(path.join(DIST, 'everyday/index.html'), 'utf8');
  for (const href of ['/everyday/youtube-watch-hours-calculator/', '/guides/how-to-get-4000-youtube-watch-hours/', '/everyday/engagement-rate-calculator/', '/guides/what-is-a-good-engagement-rate/', '/everyday/rpm-cpm-calculator/', '/guides/rpm-vs-cpm-explained/']) {
    if (!everydayHub.includes(`href="${href}"`)) { console.error(`❌ Everyday hub prose missing ${href}`); errors++; }
  }
  const healthHub = fs.readFileSync(path.join(DIST, 'health/index.html'), 'utf8');
  for (const href of ['/health/water-intake-calculator/', '/health/heart-rate-zones-calculator/']) {
    if (!healthHub.includes(`href="${href}"`)) { console.error(`❌ Health hub prose missing ${href}`); errors++; }
  }
}


// Search-collapse guard (2026-12-27): homepage filtering must suspend the
// category "See all" collapse, or a matching card past position 8 (YouTube
// Watch Hours, 11th in Everyday) matches search yet stays display:none.
{
  const dash = fs.readFileSync(path.join(DIST, 'assets/js/dashboard.js'), 'utf8');
  const css = fs.readFileSync(path.join(DIST, 'assets/css/responsive-fix.css'), 'utf8');
  if (!dash.includes("classList.toggle('is-filtering'")) {
    console.error('❌ dashboard.js does not toggle is-filtering during search/filter');
    errors++;
  }
  if (!css.includes('body:not(.is-filtering) .category-panel.collapsed')) {
    console.error('❌ responsive-fix.css collapse is not suspended while filtering');
    errors++;
  }
  const home = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
  if (!home.includes('href="/everyday/youtube-watch-hours-calculator/"')) {
    console.error('❌ Homepage missing YouTube Watch Hours card link');
    errors++;
  }
  const index = JSON.parse(fs.readFileSync(path.join(DIST, 'search-index.json'), 'utf8'));
  if (!home.includes('href="/finance/overtime-pay-calculator/"')) {
    console.error('❌ Homepage missing Overtime Pay card link');
    errors++;
  }
  if (!index.some((item) => item.slug === 'overtime-pay-calculator')) {
    console.error('❌ search-index.json missing overtime-pay-calculator');
    errors++;
  }
  if (!home.includes('href="/finance/house-affordability-calculator/"')) {
    console.error('❌ Homepage missing House Affordability card link');
    errors++;
  }
  if (!index.some((item) => item.slug === 'house-affordability-calculator')) {
    console.error('❌ search-index.json missing house-affordability-calculator');
    errors++;
  }
  if (!index.some((item) => item.slug === 'youtube-watch-hours-calculator')) {
    console.error('❌ search-index.json missing youtube-watch-hours-calculator');
    errors++;
  }
}

if (errors > 0) {
  console.error(`\n🚨 Validation failed with ${errors} error(s).`);
  process.exit(1);
} else {
  console.log(`✅ Validated ${htmlFiles.length} HTML pages — 0 errors!`);
}
