const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const { marked } = require('marked');
const { generateSitemap } = require('./generate-sitemap');
const { generateSearchIndex } = require('./generate-search-index');
const { generateLlmsTxt } = require('./generate-llms');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const PUBLIC = path.join(ROOT, 'public');
const DIST = path.join(ROOT, 'dist');
// Single source of truth for asset cache-busting (R-02): bump ONLY here.
// Templates use {{assetVersion}}; the service worker gets it injected at
// build time along with its generated precache list.
const ASSET_VERSION = '92';

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(SRC, relPath), 'utf8'));
}

function readText(relPath) {
  return fs.readFileSync(path.join(SRC, relPath), 'utf8');
}

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function copyDir(srcDir, destDir) {
  if (!fs.existsSync(srcDir)) return;
  ensureDir(destDir);
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// gray-matter parses unquoted YAML dates into JS Date objects; format them
// (and ISO date strings) as e.g. "2 December 2026" instead of the raw
// "Sat Dec 20 2026 ... GMT+0500" String(Date) output.
function formatDate(value) {
  if (!value) return '';
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
  });
}

function renderVars(template, vars) {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (key === 'assetVersion') return ASSET_VERSION;
    return vars[key] !== undefined ? String(vars[key]) : '';
  });
}

function buildJsonLd(schemas) {
  if (!schemas || !schemas.length) return '';
  return schemas
    // Escape '<' so author content containing '</script>' can never
    // break out of the JSON-LD block (audit SEC-02); JSON parsers
    // read \u003c back as '<', so schema values are unchanged.
    .map((s) => `<script type="application/ld+json">\n${JSON.stringify(s, null, 2).replace(/</g, '\\u003c')}\n</script>`)
    .join('\n');
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Embed widget (queue item 3, + rent-vs-buy 2026-12-25): top calculators get a minimal,
// ad-free /embed/<slug>/ page other sites can iframe, with attribution
// back to the canonical calculator page. Same uiHtml + same calculator
// JS as the main page, so embedded maths can never drift. Embed pages
// are noindex and stay out of the sitemap; _headers relaxes framing
// only under /embed/*.
const EMBED_CALCULATORS = {
  'mortgage-calculator': 820,
  'loan-calculator': 800,
  'emi-calculator': 740,
  'bmi-calculator': 720,
  'percentage-calculator': 660,
  'rent-vs-buy-calculator': 1500,
  'start-now-vs-wait-5-years-calculator': 1500,
  'flat-vs-reducing-balance-calculator': 1100,
  'youtube-watch-hours-calculator': 1100,
  'engagement-rate-calculator': 1100,
  'rpm-cpm-calculator': 1100,
  'salary-increment-calculator': 1300,
  'overtime-pay-calculator': 1400,
  'house-affordability-calculator': 1500
};
function embedSnippet(calc, baseUrl) {
  const height = EMBED_CALCULATORS[calc.slug];
  const name = calc.shortTitle || calc.title;
  return `<iframe src="${baseUrl}/embed/${calc.slug}/" width="100%" height="${height}" style="border:0;max-width:760px" loading="lazy" title="${name} by SitPanda"></iframe>\n<p><a href="${baseUrl}/${calc.silo}/${calc.slug}/">${name}</a> by <a href="${baseUrl}/">SitPanda</a> — free, no sign-up.</p>`;
}
function renderEmbedSection(calc, baseUrl) {
  if (!EMBED_CALCULATORS[calc.slug]) return '';
  const name = calc.shortTitle || calc.title;
  return `<section class="embed-widget" aria-labelledby="embedHeading-${calc.slug}">
        <h2 id="embedHeading-${calc.slug}">Embed this calculator on your site</h2>
        <p>Add the free ${escapeHtml(name)} to your own page or article. It runs the same tested SitPanda calculator, with no ads inside the embed — just keep the attribution link under it.</p>
        <label class="embed-code-label" for="embedCode-${calc.slug}">Copy this code</label>
        <textarea class="embed-code" id="embedCode-${calc.slug}" rows="4" readonly spellcheck="false">${escapeHtml(embedSnippet(calc, baseUrl))}</textarea>
        <button type="button" class="embed-copy-btn" data-embed-copy="embedCode-${calc.slug}">Copy embed code</button>
        <p class="embed-note" data-embed-note aria-live="polite"></p>
      </section>`;
}
function renderEmbedPage(calc, uiHtml, baseUrl) {
  const name = calc.shortTitle || calc.title;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escapeHtml(name)} — SitPanda</title>
<meta name="description" content="Free ${escapeHtml(name)} by SitPanda, tested against 1,400+ known-answer checks.">
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="${baseUrl}/${calc.silo}/${calc.slug}/">
<link rel="icon" type="image/svg+xml" href="/assets/img/favicon.svg">
<script>
/* Theme auto logic (Bilal, 2026-12-25), runs before CSS paint: no flash.
   1. Manual toggle choice (localStorage) always wins and persists.
   2. Device dark mode (prefers-color-scheme: dark) -> dark.
   3. Otherwise local time in the visitor's own timezone decides:
      19:00-05:59 (approx. sunset to sunrise) -> dark, else light.
      No geolocation permission is requested; timezone local time is
      enough for an approximate day/night window. Browsers cannot
      distinguish an explicit light setting from the default light,
      so rule 3 also covers device-light visitors at night on first
      visit; one tap on the toggle overrides it permanently. */
(function(){try{var s=localStorage.getItem('sitpanda-theme');var d;
if(s==='dark'||s==='light'){d=s==='dark';}
else if(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches){d=true;}
else{var h=new Date().getHours();d=h>=19||h<6;}
if(d)document.documentElement.classList.add('dark');
document.documentElement.style.colorScheme=d?'dark':'light';}catch(e){}})();
</script>
<link rel="stylesheet" href="/assets/css/main.css?v=${ASSET_VERSION}">
<link rel="stylesheet" href="/assets/css/calculator.css?v=${ASSET_VERSION}">
<link rel="stylesheet" href="/assets/css/responsive-fix.css?v=${ASSET_VERSION}">
</head>
<body class="embed-body">
  <main class="embed-main">
    <h1 class="embed-title">${escapeHtml(name)}</h1>
    <section class="calc-app-card" id="calculatorApp" data-slug="${calc.slug}" aria-label="${escapeHtml(name)} Interactive Tool">
      ${uiHtml}
    </section>
    <p class="embed-attribution"><a href="${baseUrl}/${calc.silo}/${calc.slug}/" target="_blank" rel="noopener">${escapeHtml(name)}</a> by <a href="${baseUrl}/" target="_blank" rel="noopener">SitPanda</a> — free calculators, tested against 1,400+ known answers.</p>
  </main>
  <script src="/assets/js/utils.js?v=${ASSET_VERSION}"></script>
  <script src="/assets/js/calculator-core.js?v=${ASSET_VERSION}"></script>
  <script src="/assets/js/calculators/${calc.slug}.js?v=${ASSET_VERSION}"></script>
</body>
</html>
`;
}

// Visible FAQ rendered from the same frontmatter faqs used for FAQPage
// schema, so the two always match exactly (single source of truth).
function renderFaqs(faqs) {
  if (!faqs || !faqs.length) return '';
  const items = faqs
    .map((f) => `<h3>${escapeHtml(f.q)}</h3>\n<p>${escapeHtml(f.a)}</p>`)
    .join('\n');
  return `<h2>Frequently Asked Questions</h2>\n${items}\n`;
}

function renderCard(calc, siloShortTitle, headingLevel = 3) {
  const featuredClass = calc.featured ? ' featured' : '';
  const keywords = [calc.slug, ...(calc.keywords || [])].join(' ');
  return `<div class="calc-card-wrap"><a href="/${calc.silo}/${calc.slug}/" class="calc-card cat-${calc.silo}${featuredClass}" data-category="${calc.silo}" data-name="${keywords}">
  <h${headingLevel}>${calc.shortTitle}</h${headingLevel}>
  <p>${escapeHtml(calc.cardDescription || '')}</p>
  <span class="calc-tag">${siloShortTitle}</span>
</a></div>`;
}

function slugifyHeading(text) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z]+;/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Add id anchors to article H2s and build a table of contents from them.
function addHeadingIdsAndToc(html) {
  const tocItems = [];
  const seen = {};
  const withIds = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (match, inner) => {
    const text = inner.replace(/<[^>]+>/g, '').trim();
    let id = slugifyHeading(text) || 'section';
    if (seen[id]) id = `${id}-${++seen[id]}`;
    else seen[id] = 1;
    tocItems.push({ id, text });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  const tocHtml = tocItems.length
    ? `<nav class="guide-toc" aria-label="Table of contents">
      <h2>On this page</h2>
      <ol>
        ${tocItems.map((t) => `<li><a href="#${t.id}">${escapeHtml(t.text)}</a></li>`).join('\n        ')}
      </ol>
    </nav>`
    : '';
  return { html: withIds, tocHtml };
}

function renderGuideCard(post) {
  return `<a href="/guides/${post.slug}/" class="guide-card" data-guide-category="${escapeHtml(post.category)}">
  <span class="guide-badge">${escapeHtml(post.category)}</span>
  <h3>${escapeHtml(post.title)}</h3>
  <p>${escapeHtml(post.cardDescription || '')}</p>
  <span class="guide-card-meta">${escapeHtml(post.readTime || '5 min read')} · Reviewed ${formatDate(post.lastReviewed || post.date)}</span>
</a>`;
}

// Optional guide video (post.video in src/data/blog.json): self-hosted MP4
// embed near the top of the guide + VideoObject schema. Reusable for future
// guides — add the media to scripts/generated-media.js (MP4/poster) and
// public/ (captions .vtt), then set the video field. No autoplay; metadata
// preload keeps the page light until the reader presses play.
function renderGuideVideo(post) {
  const v = post.video;
  if (!v || !v.src) return '';
  const track = v.captions
    ? `\n          <track kind="captions" src="${escapeHtml(v.captions)}" srclang="en" label="English" default>`
    : '';
  const poster = v.poster ? ` poster="${escapeHtml(v.poster)}"` : '';
  const dims = v.width && v.height ? ` width="${v.width}" height="${v.height}"` : '';
  return `<figure class="guide-video">
        <video controls preload="metadata" playsinline${poster}${dims} aria-label="${escapeHtml(v.name || post.title)}">
          <source src="${escapeHtml(v.src)}" type="video/mp4">${track}
          Your browser does not support embedded video. <a href="${escapeHtml(v.src)}">Download the video</a> instead.
        </video>
        <figcaption>${escapeHtml(v.name || post.title)}</figcaption>
      </figure>`;
}
function guideVideoSchema(post, baseUrl) {
  const v = post.video;
  if (!v || !v.src) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v.name || post.title,
    description: v.description || post.metaDescription,
    thumbnailUrl: v.poster ? `${baseUrl}${v.poster}` : `${baseUrl}/assets/img/og-image.png`,
    uploadDate: v.uploadDate || post.date,
    duration: v.duration,
    contentUrl: `${baseUrl}${v.src}`,
    embedUrl: `${baseUrl}/guides/${post.slug}/`
  };
}

// Trust block (benchmark adopt #2/#6/#12): identical named-author /
// review-date / verification / limitations / corrections / citation
// block on every calculator and guide, rendered from build data so it
// can never drift between pages. Honest wording only: SitPanda has no
// external reviewers, so none are claimed.
const LIMITATIONS_BY_CATEGORY = {
  finance: 'Results are planning estimates. Unless a page says otherwise, taxes, fees, insurance and lender-specific charges are excluded, and rates can change — this is not financial advice.',
  health: 'Results are screening estimates based on population formulas, not a diagnosis. They cannot capture individual medical history — this is not medical advice.',
  math: 'Results are exact for the values entered; displayed figures may be rounded, so re-entering a rounded result can differ slightly from the full-precision answer.',
  date: 'Results follow standard calendar conventions (including leap years and month-end clamping where a page explains it); legal or contractual deadlines may count days differently.',
  everyday: 'Results are estimates based on the values entered and the assumptions stated on the page; real-world figures can vary with local prices, materials and conditions.'
};
function renderTrustBlock({ title, url, category, reviewed, published }) {
  const limitation = LIMITATIONS_BY_CATEGORY[String(category || '').toLowerCase()] || LIMITATIONS_BY_CATEGORY.everyday;
  const dates = published
    ? `Published ${published} · Last reviewed ${reviewed}`
    : `Last reviewed ${reviewed}`;
  const reportSubject = encodeURIComponent(`Error report: ${title}`);
  const reportBody = encodeURIComponent(`Page: ${url}\n\nWhat looks wrong:\n`);
  return `<aside class="trust-block" aria-label="How this page is checked">
        <h2>How this page is checked</h2>
        <p>By <a href="/author/bilal-ahmad/">Bilal Ahmad</a>, founder of SitPanda · ${dates}. The formula and assumptions are shown on this page, and SitPanda calculators are tested against 1,400+ known-answer checks before publishing — <a href="/how-we-verify/">how we verify</a>.</p>
        <p><strong>Limitations:</strong> ${limitation}</p>
        <p>Found an error or an outdated figure? <a href="mailto:corrections@sitpanda.com?subject=${reportSubject}&amp;body=${reportBody}">Report an error on this page</a> or see our <a href="/corrections/">corrections policy</a> — accuracy reports are fixed and the review date above is updated.</p>
        <p class="trust-cite">Cite this page: SitPanda. &ldquo;${escapeHtml(title)}.&rdquo; Last reviewed ${reviewed}. ${escapeHtml(url)}</p>
      </aside>`;
}

function buildSite() {
  console.log('🐼 Building SitPanda...');

  // Clean and recreate dist/
  fs.rmSync(DIST, { recursive: true, force: true });
  ensureDir(DIST);

  // Copy public/ -> dist/ (src/data/ is build-time only, see below)
  copyDir(PUBLIC, DIST);
  // Write generated binary brand assets (og-image/favicon PNG+ICO) into dist
  const generatedAssets = require('./generated-assets');
  const imgDir = path.join(DIST, 'assets', 'img');
  fs.mkdirSync(imgDir, { recursive: true });
  for (const [name, b64] of Object.entries(generatedAssets)) {
    fs.writeFileSync(path.join(imgDir, name), Buffer.from(b64, 'base64'));
  }
  // Root favicon.ico (browsers/crawlers request it by default) + service
  // worker version/precache injection (R-02/P-01): precache list is
  // generated from the actual CSS/JS shipped, so it cannot go stale.
  // Guide videos/posters: binary media embedded as base64 text (snapshot-push
  // is UTF-8 only), written to their dist paths (e.g. media/guides/*.mp4).
  // Split per guide (generated-media-<guide>.js) because one combined file
  // exceeds the snapshot-push request size limit; add future guides there.
  const generatedMedia = Object.assign({},
    require('./generated-media'),
    require('./generated-media-house'),
    require('./generated-media-emi'),
    require('./generated-media-zakat'),
    require('./generated-media-bmi'));
  for (const [relPath, b64] of Object.entries(generatedMedia)) {
    const dest = path.join(DIST, relPath);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, Buffer.from(b64, 'base64'));
  }
  if (generatedAssets['favicon.ico']) {
    fs.writeFileSync(path.join(DIST, 'favicon.ico'), Buffer.from(generatedAssets['favicon.ico'], 'base64'));
  }
  const precache = ['/', '/offline'];
  for (const css of fs.readdirSync(path.join(DIST, 'assets', 'css')).filter((f) => f.endsWith('.css')).sort()) {
    precache.push(`/assets/css/${css}?v=${ASSET_VERSION}`);
  }
  for (const js of ['main.js', 'search.js', 'dashboard.js', 'utils.js', 'calculator-core.js']) {
    precache.push(`/assets/js/${js}?v=${ASSET_VERSION}`);
  }
  precache.push('/assets/img/favicon.svg', '/manifest.json');
  const swPath = path.join(DIST, 'sw.js');
  if (fs.existsSync(swPath)) {
    fs.writeFileSync(
      swPath,
      fs.readFileSync(swPath, 'utf8')
        .replaceAll('__ASSET_VERSION__', ASSET_VERSION)
        .replace('__PRECACHE_ASSETS__', JSON.stringify(precache, null, 2)),
      'utf8'
    );
  }
  const site = readJson('data/site.json');
  const calculatorsData = readJson('data/calculators.json');
  const blogData = readJson('data/blog.json');

  // Prune calculator JS for unpublished tools so removed/draft calculators
  // ship no code. src/data/ is NOT copied to dist: no published calculator
  // fetches /data/ at runtime (verified by grep), so reference datasets
  // stay build-time only.
  const publishedSlugs = new Set(
    calculatorsData.calculators.filter((c) => c.published).map((c) => c.slug)
  );
  const distCalcJsDir = path.join(DIST, 'assets', 'js', 'calculators');
  if (fs.existsSync(distCalcJsDir)) {
    for (const file of fs.readdirSync(distCalcJsDir)) {
      if (file.endsWith('.js') && !publishedSlugs.has(file.replace(/\.js$/, ''))) {
        fs.rmSync(path.join(distCalcJsDir, file), { force: true });
      }
    }
  }
  const baseUrl = site.url.replace(/\/$/, '');

  // Prune dead shipped assets (audit R-05): unreferenced duplicates
  // that copyDir would otherwise serve. Repo files stay (snapshot-push
  // cannot delete upstream); they simply stop being deployed.
  for (const dead of ['assets/favicon.svg', 'assets/img/gemini-svg.svg', 'assets/img/og-image.svg']) {
    fs.rmSync(path.join(DIST, dead), { force: true });
  }

  // Load Partials & Templates
  const headTpl = readText('partials/head.html');
  const headerTpl = readText('partials/header.html');
  const footerTpl = readText('partials/footer.html');
  const breadcrumbTpl = readText('partials/breadcrumb.html');
  const answerBoxTpl = readText('partials/answer-box.html');
  const relatedTpl = readText('partials/related-tools.html');
  const adSlotTpl = readText('partials/ad-slot.html');

  const calcTpl = readText('templates/calculator.html');
  const hubTpl = readText('templates/category-hub.html');
  const blogTpl = readText('templates/blog-post.html');
  const guidesHubTpl = readText('templates/guides-hub.html');
  const legalTpl = readText('templates/legal.html');

  const navLinksHtml = site.nav
    .map((item) => `<a href="${item.href}">${item.label}</a>`)
    .join('\n      ');

  const footerLegalHtml = site.footerLegal
    .map((item) => `<li><a href="${item.href}">${item.label}</a></li>`)
    .join('\n          ');

  const headerHtml = renderVars(headerTpl, { navLinks: navLinksHtml });
  const footerHtml = renderVars(footerTpl, {
    footerLegalLinks: footerLegalHtml,
    copyrightYear: site.copyrightYear
  });

  // ---- AdSense-ready slots (Phase 3) ----
  // Single switch: site.ads in src/data/site.json. While enabled=false (or
  // publisher/slot IDs are empty) every slot renders collapsed
  // (.ad-slot--off, display:none) and NO Google script is loaded, so the
  // current UX is unchanged. Going live is config-only: fill publisherId +
  // slot unit IDs, set enabled=true, uncomment public/ads.txt. See ADSENSE.md.
  // Placements are deliberately never above/beside calculator controls and
  // never between input and result.
  const adsConfig = site.ads || site.adsense || {};
  const AD_SLOT_FORMATS = {
    'home-top': 'leaderboard',
    'home-bottom': 'leaderboard',
    'calc-before-faq': 'rectangle',
    'calc-after-faq': 'leaderboard',
    'guide-before-faq': 'rectangle',
    'guides-hub': 'leaderboard',
    'category-bottom': 'leaderboard'
  };
  const adsLive = Boolean(adsConfig.enabled && adsConfig.publisherId);
  // Loader script is emitted only when ads are actually enabled with a real
  // publisher ID; with no ID (current state) nothing Google loads at all.
  // Ownership verification meta tag is emitted whenever a publisher ID is
  // configured, even while ads are off (no Google script loads, no cookies).
  // The loader script itself only appears when ads are enabled.
  const adsenseMetaHtml = adsConfig.publisherId
    ? `<meta name="google-adsense-account" content="${escapeHtml(adsConfig.publisherId)}">`
    : '';
  const adScriptHtml = adsenseMetaHtml + ((adsLive || adsConfig.verificationScript) && adsConfig.publisherId
    ? `\n  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${escapeHtml(adsConfig.publisherId)}" crossorigin="anonymous"></script>`
    : '');

  function getAdHtml(slotName) {
    const format = AD_SLOT_FORMATS[slotName] || 'leaderboard';
    const slotId = adsConfig.slots?.[slotName];
    const live = adsLive && Boolean(slotId);
    const adInner = live
      ? `<ins class="adsbygoogle" style="display:block" data-ad-client="${escapeHtml(adsConfig.publisherId)}" data-ad-slot="${escapeHtml(slotId)}" data-ad-format="auto" data-full-width-responsive="true"></ins>\n  <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>`
      : '<!-- AdSense unit goes here when enabled (see ADSENSE.md) -->';
    return renderVars(adSlotTpl, {
      slotName,
      formatClass: `ad-slot--${format}`,
      stateClass: live ? '' : ' ad-slot--off',
      adInner
    });
  }

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${baseUrl}/#organization`,
    name: site.name,
    url: `${baseUrl}/`,
    logo: `${baseUrl}/assets/img/apple-touch-icon.png`,
    sameAs: [
      'https://www.facebook.com/sitpandacom',
      'https://www.instagram.com/sitpandacom/',
      'https://www.pinterest.com/sitpandacom/',
      'https://www.youtube.com/@sitpandacom',
      'https://www.tiktok.com/@sitpandacom',
      'https://www.linkedin.com/company/sitpandacom/'
    ],
    founder: { '@type': 'Person', name: site.author.name, url: site.author.url, image: site.author.image }
  };
  function buildHead({ title, metaDescription, canonical, robots = 'index, follow', ogType = 'website', extraCss = '', schemas = [], ads = true }) {
    // Publisher @id must resolve on every page that references it (S-04):
    // emit the Organization node sitewide unless already present.
    const allSchemas = schemas.some((s) => s['@type'] === 'Organization')
      ? schemas
      : [organizationSchema, ...schemas];
    let head = renderVars(headTpl, {
      title,
      metaDescription,
      robots,
      canonical,
      ogType,
      siteName: site.name,
      ogImage: site.ogImage || `${baseUrl}/assets/img/og-image.png`,
      extraCss,
      adScript: ads ? adScriptHtml : '',
      schemaBlock: buildJsonLd(allSchemas)
    });
    if (!canonical) {
      // 404/offline: no canonical (the /404/ URL itself redirects).
      head = head
        .replace(/<link rel="canonical"[^>]*>\n/, '')
        .replace(/<meta property="og:url"[^>]*>\n/, '');
    }
    return head;
  }

  const publishedCalcs = calculatorsData.calculators.filter((c) => c.published);
  const calcMap = Object.fromEntries(publishedCalcs.map((c) => [c.slug, c]));

  // 1. BUILD HOMEPAGE (dist/index.html)
  const siloSectionsHtml = Object.entries(calculatorsData.silos)
    .map(([siloKey, siloInfo]) => {
      const tools = publishedCalcs.filter((c) => c.silo === siloKey);
      if (!tools.length) return '';
      const badgeHtml = siloInfo.badge ? `<span class="badge">${siloInfo.badge}</span>` : '';
      const cardsHtml = tools.map((c) => renderCard(c, siloInfo.shortTitle)).join('\n');
      return `<section class="section cat-${siloKey}" id="${siloKey}">
  <div class="container category-panel">
    <div class="section-header">
      <div>
        <h2 class="section-title"><a href="/${siloKey}/">${siloInfo.title}</a> ${badgeHtml}</h2>
        <p class="section-desc">${siloInfo.description}</p>
      </div>
    </div>
    <div class="calc-grid">
      ${cardsHtml}
    </div>
  </div>
</section>`;
    })
    .filter(Boolean)
    .join('\n\n');

  // Curated "Most used" row: global traffic drivers, same card component
  // as the main grid (duplicates are excluded from counts/filter totals in
  // dashboard.js and the row hides while searching/filtering).
  const mostUsedSlugs = ['emi-calculator', 'bmi-calculator', 'compound-interest-calculator', 'zakat-calculator'];
  const mostUsedCardsHtml = mostUsedSlugs
    .map((slug) => calcMap[slug])
    .filter(Boolean)
    .map((c) => renderCard(c, calculatorsData.silos[c.silo]?.shortTitle || c.silo))
    .join('\n');

  // Homepage guides strip (S-02): guides linked depth-1 from homepage.
  const homeGuidePosts = (blogData.posts || []).filter((p) => p.published);
  const homeGuidesHtml = homeGuidePosts.length
    ? `<section class="section" id="guides" aria-label="Guides">
  <div class="container">
    <div class="section-header"><div>
      <h2 class="section-title"><a href="/guides/">Guides</a></h2>
      <p class="section-desc">Clear explanations behind the calculators — worked examples, tables and sources.</p>
    </div></div>
    <div class="guide-grid">
      ${[...homeGuidePosts.filter((p) => p.featured), ...homeGuidePosts.filter((p) => !p.featured)].slice(0, 3).map((p) => renderGuideCard(p)).join('\n      ')}
    </div>
  </div>
</section>`
    : '';
  // Homepage summary + FAQ: visible text and FAQPage schema are rendered
  // from this single array so they always match exactly.
  const homeFaqs = [
    {
      q: 'Is SitPanda free to use?',
      a: `Yes. All ${publishedCalcs.length} calculators on SitPanda are completely free, with no paywalls, trials or hidden charges.`
    },
    {
      q: 'Do I need an account or sign-up?',
      a: 'No. Every calculator works instantly in your browser — just open a tool, enter your numbers and get the answer. No account, email or sign-up is required.'
    },
    {
      q: 'How accurate are the results?',
      a: 'Each calculator shows the formula it uses and a worked example, and every tool is checked against known-answer tests before publishing. Results are estimates for planning, not professional financial or medical advice.'
    },
    {
      q: 'What categories of calculators does SitPanda offer?',
      a: 'SitPanda covers five categories: Finance (EMI, loans, compound interest, Zakat, GST/VAT), Health (BMI, calories and more), Math, Date, and Everyday tools such as unit conversion and discounts.'
    },
    {
      q: 'Can I share a result with someone?',
      a: 'Yes. Most calculators put your inputs in the page URL, so you can copy the link and whoever opens it sees the same calculation with the same values.'
    },
    {
      q: 'Is my data stored or sent anywhere?',
      a: 'Calculations run entirely in your browser. SitPanda does not send your inputs to a server; only preferences like theme, pinned favorites and recently used tools are remembered on your own device.'
    }
  ];
  const homeFaqHtml = `<section class="section home-faq" id="faq" aria-label="About SitPanda and frequently asked questions">
  <div class="container">
    <div class="section-header"><div>
      <h2 class="section-title">About SitPanda</h2>
      <p class="section-desc home-summary">SitPanda is a free collection of ${publishedCalcs.length} online calculators for finance, health, math, date and everyday life — from EMI, loans, Zakat and compound interest to BMI, percentages and unit conversions. Every tool shows its formula and a worked example, runs instantly in your browser, and needs no sign-up.</p>
    </div></div>
    <h2 class="section-title home-faq-title">Frequently Asked Questions</h2>
    <div class="home-faq-grid">
${homeFaqs.map((f) => `      <div class="home-faq-item"><h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p></div>`).join('\n')}
    </div>
  </div>
</section>`;
  const homePageRaw = readText('pages/index.html');
  const homeHtml = renderVars(homePageRaw, {
    head: buildHead({
      title: site.homeTitle,
      metaDescription: site.homeDescription,
      canonical: `${baseUrl}/`,
      extraCss: `<link rel="stylesheet" href="/assets/css/blog.css?v=${ASSET_VERSION}">`,
      schemas: [
        {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          '@id': `${baseUrl}/#organization`,
          name: site.name,
          url: `${baseUrl}/`,
          logo: `${baseUrl}/assets/img/apple-touch-icon.png`,
          sameAs: [
            'https://www.facebook.com/sitpandacom',
            'https://www.instagram.com/sitpandacom/',
            'https://www.pinterest.com/sitpandacom/',
            'https://www.youtube.com/@sitpandacom',
            'https://www.tiktok.com/@sitpandacom',
            'https://www.linkedin.com/company/sitpandacom/'
          ],
          founder: { '@type': 'Person', name: site.author.name, url: site.author.url, image: site.author.image }
        },
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          '@id': `${baseUrl}/#website`,
          name: site.name,
          url: `${baseUrl}/`,
          description: site.description,
          inLanguage: 'en',
          publisher: { '@id': `${baseUrl}/#organization` },
          potentialAction: {
            '@type': 'SearchAction',
            target: { '@type': 'EntryPoint', urlTemplate: `${baseUrl}/?q={search_term_string}` },
            'query-input': 'required name=search_term_string'
          }
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          '@id': `${baseUrl}/#faq`,
          mainEntity: homeFaqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a }
          }))
        }
      ]
    }),
    header: headerHtml,
    footer: footerHtml,
    adHomeTop: getAdHtml('home-top'),
    adHomeBottom: getAdHtml('home-bottom'),
    countAll: publishedCalcs.length,
    countFinance: publishedCalcs.filter((c) => c.silo === 'finance').length,
    countEveryday: publishedCalcs.filter((c) => c.silo === 'everyday').length,
    countHealth: publishedCalcs.filter((c) => c.silo === 'health').length,
    countMath: publishedCalcs.filter((c) => c.silo === 'math').length,
    countDate: publishedCalcs.filter((c) => c.silo === 'date').length,
    mostUsedCards: mostUsedCardsHtml,
    siloSections: siloSectionsHtml,
    homeGuides: homeGuidesHtml,
    homeFaq: homeFaqHtml
  });
  fs.writeFileSync(path.join(DIST, 'index.html'), homeHtml, 'utf8');

  // 2. BUILD 404 & OFFLINE PAGES
  ['404', 'offline'].forEach((pageName) => {
    const raw = readText(`pages/${pageName}.html`);
    const title = pageName === '404' ? `404 Page Not Found — ${site.name}` : `Offline — ${site.name}`;
    const outHtml = renderVars(raw, {
      head: buildHead({
        title,
        metaDescription: 'SitPanda — free calculators for finance, health, math, date and everyday life. No sign-up, instant answers with formulas shown.',
        canonical: '',
        robots: 'noindex, nofollow',
        ads: false
      }),
      header: headerHtml,
      footer: footerHtml
    });
    fs.writeFileSync(path.join(DIST, `${pageName}.html`), outHtml, 'utf8');
  });

  // 3. BUILD CATEGORY HUB PAGES (dist/<silo>/index.html)
  Object.entries(calculatorsData.silos).forEach(([siloKey, siloInfo]) => {
    const tools = publishedCalcs.filter((c) => c.silo === siloKey);
    if (!tools.length) return;
    const siloDir = path.join(DIST, siloKey);
    ensureDir(siloDir);

    const fillCount = (t) => (t || '').replaceAll('{count}', String(tools.length));
    const hubFaqs = siloInfo.faqs || [];
    const hubSchemas = [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: fillCount(siloInfo.seoTitle) || siloInfo.title,
        description: fillCount(siloInfo.meta) || siloInfo.description,
        url: `${baseUrl}/${siloKey}/`,
        inLanguage: 'en',
        image: `${baseUrl}/assets/img/og-image.png`,
        publisher: { '@id': `${baseUrl}/#organization` },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: tools.length,
          itemListElement: tools.map((c, i) => ({
            '@type': 'ListItem', position: i + 1, name: c.shortTitle,
            url: `${baseUrl}/${c.silo}/${c.slug}/`
          }))
        }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: siloInfo.shortTitle, item: `${baseUrl}/${siloKey}/` }
        ]
      }
    ];
    if (hubFaqs.length) hubSchemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: hubFaqs.map((f) => ({
        '@type': 'Question', name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    });
    const hubHtml = renderVars(hubTpl, {
      head: buildHead({
        title: fillCount(siloInfo.seoTitle) || `${siloInfo.title} — ${site.name}`,
        metaDescription: fillCount(siloInfo.meta) || siloInfo.description,
        canonical: `${baseUrl}/${siloKey}/`,
        extraCss: `<link rel="stylesheet" href="/assets/css/blog.css?v=${ASSET_VERSION}">`,
        schemas: hubSchemas
      }),
      header: headerHtml,
      footer: footerHtml,
      adCategoryBottom: getAdHtml('category-bottom'),
      siloKey,
      siloShortTitle: siloInfo.shortTitle,
      siloTitle: siloInfo.title,
      siloBadgeHtml: siloInfo.badge ? `<span class="badge">${siloInfo.badge}</span>` : '',
      siloDescription: siloInfo.description,
      siloIntro: fillCount(siloInfo.intro),
      siloContent: siloInfo.content || '',
      siloFaqs: renderFaqs(hubFaqs),
      siloCards: tools.map((c) => renderCard(c, siloInfo.shortTitle, 2)).join('\n')
    });
    fs.writeFileSync(path.join(siloDir, 'index.html'), hubHtml, 'utf8');
  });

  // 4. BUILD PUBLISHED CALCULATORS (dist/<silo>/<slug>/index.html)
  publishedCalcs.forEach((calc) => {
    const siloInfo = calculatorsData.silos[calc.silo] || { title: calc.silo, shortTitle: calc.silo };
    const mdPath = path.join(SRC, 'content/calculators', `${calc.slug}.md`);

    let guideHtml = '<p>Calculator guide coming soon.</p>';
    let uiHtml = '<div id="toolMount">Loading calculator...</div>';
    let faqs = [];

    if (fs.existsSync(mdPath)) {
      const parsed = matter(fs.readFileSync(mdPath, 'utf8'));
      guideHtml = marked.parse(parsed.content);
      if (parsed.data.ui) uiHtml = parsed.data.ui;
      if (Array.isArray(parsed.data.faqs)) faqs = parsed.data.faqs;
    }

    const nextStepsHtml = (calc.nextSteps || []).length
      ? `<section class="next-steps" aria-labelledby="nextStepsHeading-${calc.slug}"><h2 id="nextStepsHeading-${calc.slug}">Now compare — your next question</h2><div class="next-steps-grid">${calc.nextSteps.map((ns) => {
          const t = calcMap[ns.target];
          if (!t || !t.published) return '';
          const carry = escapeHtml(JSON.stringify(ns.carry || {}));
          const fixed = escapeHtml(JSON.stringify(ns.fixed || {}));
          return `<a class="next-step-card" href="/${t.silo}/${t.slug}/" data-next-step data-carry="${carry}" data-fixed="${fixed}"><span class="next-step-q">${escapeHtml(ns.q)}</span><span class="next-step-tool">${escapeHtml(t.shortTitle || t.title)} →</span></a>`;
        }).join('')}</div><p class="next-steps-note">Your numbers travel with you where they fit the next calculator.</p></section>`
      : '';
    const relatedItems = (calc.related || []).map((slug) => calcMap[slug]).filter(Boolean);
    const relatedHtml = relatedItems.length
      ? renderVars(relatedTpl, {
          relatedCards: relatedItems
            .map((r) => renderCard(r, calculatorsData.silos[r.silo]?.shortTitle || r.silo))
            .join('\n')
        })
      : '';

    const schemas = [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        '@id': `${baseUrl}/${calc.silo}/${calc.slug}/#calculator`,
        name: calc.title,
        url: `${baseUrl}/${calc.silo}/${calc.slug}/`,
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'Any',
        description: calc.metaDescription,
        image: `${baseUrl}/assets/img/og-image.png`,
        inLanguage: 'en',
        author: { '@type': 'Person', name: site.author.name, url: site.author.url, image: site.author.image },
        publisher: { '@id': `${baseUrl}/#organization` },
        dateModified: calc.lastReviewed,
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: siloInfo.shortTitle, item: `${baseUrl}/${calc.silo}/` },
          { '@type': 'ListItem', position: 3, name: calc.shortTitle, item: `${baseUrl}/${calc.silo}/${calc.slug}/` }
        ]
      }
    ];

    if (faqs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      });
    }

    const toolDir = path.join(DIST, calc.silo, calc.slug);
    ensureDir(toolDir);

    const outHtml = renderVars(calcTpl, {
      head: buildHead({
        title: `${calc.seoTitle || calc.title} — ${site.name}`,
        metaDescription: calc.metaDescription,
        canonical: `${baseUrl}/${calc.silo}/${calc.slug}/`,
        extraCss: `<link rel="stylesheet" href="/assets/css/calculator.css?v=${ASSET_VERSION}">\n<link rel="stylesheet" href="/assets/css/blog.css?v=${ASSET_VERSION}">`,
        schemas
      }),
      header: headerHtml,
      footer: footerHtml,
      breadcrumb: renderVars(breadcrumbTpl, {
        silo: calc.silo,
        siloTitle: siloInfo.shortTitle,
        shortTitle: calc.shortTitle
      }),
      h1: calc.title,
      shortTitle: calc.shortTitle,
      slug: calc.slug,
      answerBox: renderVars(answerBoxTpl, {
        authorName: site.author.name,
        lastReviewed: formatDate(calc.lastReviewed),
        answerSummary: calc.answerSummary,
        sourceNote: calc.sourceNote
          ? `<p class="answer-source">${escapeHtml(calc.sourceNote)}</p>`
          : ''
      }),
      guideLink: (() => {
        const guide = (blogData.posts || []).find(
          (p) => p.published && p.ctaTool === calc.slug
        );
        return guide
          ? `<div class="guide-link-card"><p><strong>Want the full explanation?</strong> Read our guide: ${escapeHtml(guide.title)}</p><a href="/guides/${guide.slug}/">Read the full guide →</a></div>`
          : '';
      })(),
      trustBlock: renderTrustBlock({
        title: calc.title,
        url: `${baseUrl}/${calc.silo}/${calc.slug}/`,
        category: calc.silo,
        reviewed: formatDate(calc.lastReviewed)
      }),
      adCalcAfterFaq: getAdHtml('calc-after-faq'),
      calculatorUi: uiHtml,
      nextSteps: nextStepsHtml,
      embedSection: renderEmbedSection(calc, baseUrl),
      contentHtml: guideHtml + getAdHtml('calc-before-faq') + renderFaqs(faqs),
      relatedTools: relatedHtml
    });

    fs.writeFileSync(path.join(toolDir, 'index.html'), outHtml, 'utf8');

    if (EMBED_CALCULATORS[calc.slug]) {
      const embedDir = path.join(DIST, 'embed', calc.slug);
      ensureDir(embedDir);
      fs.writeFileSync(path.join(embedDir, 'index.html'), renderEmbedPage(calc, uiHtml, baseUrl), 'utf8');
    }
  });

  // 5. BUILD LEGAL & TRUST PAGES (dist/<slug>/index.html)
  const legalDir = path.join(SRC, 'content/legal');
  const legalSlugs = [];
  const legalPages = [];
  if (fs.existsSync(legalDir)) {
    for (const file of fs.readdirSync(legalDir)) {
      if (!file.endsWith('.md')) continue;
      const slug = file.replace(/\.md$/, '');
      legalSlugs.push(slug);
      const parsed = matter(fs.readFileSync(path.join(legalDir, file), 'utf8'));
      const title = parsed.data.title || slug;
      const shortTitle = parsed.data.shortTitle || title;
      const lastUpdated = formatDate(parsed.data.lastUpdated || parsed.data.lastReviewed || '2026-12-02');
      const legalDate = parsed.data.lastReviewed || parsed.data.lastUpdated || null;
      legalPages.push({
        slug,
        // YAML parses unquoted dates into Date objects; normalise to
        // YYYY-MM-DD so sitemap lastmod stays valid.
        lastReviewed: legalDate instanceof Date ? legalDate.toISOString().slice(0, 10) : legalDate
      });

      const outDir = path.join(DIST, slug);
      ensureDir(outDir);

      const outHtml = renderVars(legalTpl, {
        head: buildHead({
          title: `${title} — ${site.name}`,
          metaDescription: parsed.data.metaDescription || `${title} for ${site.name}`,
          canonical: `${baseUrl}/${slug}/`,
          extraCss: `<link rel="stylesheet" href="/assets/css/blog.css?v=${ASSET_VERSION}">`,
          ads: false
        }),
        header: headerHtml,
        footer: footerHtml,
        shortTitle,
        h1: title,
        lastUpdated,
        contentHtml: marked.parse(parsed.content)
      });
      fs.writeFileSync(path.join(outDir, 'index.html'), outHtml, 'utf8');
    }
  }

  // 6. BUILD PUBLISHED GUIDES + GUIDES HUB (dist/guides/...)
  const publishedPosts = (blogData.posts || []).filter((p) => p.published);
  if (publishedPosts.length > 0) {
    const guidesOutDir = path.join(DIST, 'guides');
    ensureDir(guidesOutDir);

    publishedPosts.forEach((post) => {
      const mdPath = path.join(SRC, 'content/blog', `${post.slug}.md`);
      if (!fs.existsSync(mdPath)) return;
      const parsed = matter(fs.readFileSync(mdPath, 'utf8'));
      const faqs = Array.isArray(parsed.data.faqs) ? parsed.data.faqs : [];
      const { html: rawBodyHtml, tocHtml } = addHeadingIdsAndToc(marked.parse(parsed.content));
      const bodyHtml = rawBodyHtml.replace(/<table>[\s\S]*?<\/table>/g,
        (t) => `<div class="table-scroll" tabindex="0" role="region" aria-label="Scrollable table">${t}</div>`);

      const relatedItems = (post.relatedTools || []).map((s) => calcMap[s]).filter(Boolean);
      const relatedHtml = relatedItems.length
        ? renderVars(relatedTpl, {
            relatedCards: relatedItems
              .map((r) => renderCard(r, calculatorsData.silos[r.silo]?.shortTitle || r.silo))
              .join('\n')
          })
        : '';

      const ctaCalc = post.ctaTool ? calcMap[post.ctaTool] : null;
      const guideCtaHtml = ctaCalc
        ? `<section class="guide-cta" aria-label="Related calculator">
        <div>
          <h2>${escapeHtml(post.ctaTitle || ctaCalc.title)}</h2>
          <p>${escapeHtml(post.ctaText || ctaCalc.metaDescription)}</p>
        </div>
        <a class="btn-primary" href="/${ctaCalc.silo}/${ctaCalc.slug}/">Open Calculator →</a>
      </section>`
        : '';

      const siblingGuides = publishedPosts.filter((p) => p.slug !== post.slug);
      const relatedGuidesHtml = siblingGuides.length
        ? `<section class="related-guides" aria-labelledby="relatedGuidesHeading">
        <h2 id="relatedGuidesHeading">Related Guides</h2>
        <div class="guide-grid">
          ${siblingGuides.map((p) => renderGuideCard(p)).join('\n          ')}
        </div>
      </section>`
        : '';

      const quickAnswerHtml = parsed.data.quickAnswer
        ? `<div class="guide-qa" role="region" aria-label="Quick Answer">
          <span class="answer-badge">Quick Answer</span>
          <p>${escapeHtml(parsed.data.quickAnswer)}</p>
        </div>`
        : '';

      const schemas = [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          '@id': `${baseUrl}/guides/${post.slug}/#article`,
          headline: post.title,
          description: post.metaDescription,
          image: `${baseUrl}/assets/img/og-image.png`,
          url: `${baseUrl}/guides/${post.slug}/`,
          mainEntityOfPage: `${baseUrl}/guides/${post.slug}/`,
          inLanguage: 'en',
          datePublished: post.date,
          dateModified: post.lastReviewed || post.date,
          author: { '@type': 'Person', name: site.author.name, url: site.author.url, image: site.author.image },
          publisher: { '@id': `${baseUrl}/#organization` }
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Guides', item: `${baseUrl}/guides/` },
            { '@type': 'ListItem', position: 3, name: post.title, item: `${baseUrl}/guides/${post.slug}/` }
          ]
        }
      ];
      const videoSchema = guideVideoSchema(post, baseUrl);
      if (videoSchema) schemas.push(videoSchema);
      if (faqs.length > 0) {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a }
          }))
        });
      }

      const postDir = path.join(guidesOutDir, post.slug);
      ensureDir(postDir);

      const outHtml = renderVars(blogTpl, {
        head: buildHead({
          title: `${post.seoTitle || post.title} — ${site.name}`,
          metaDescription: post.metaDescription,
          canonical: `${baseUrl}/guides/${post.slug}/`,
          ogType: 'article',
          extraCss: `<link rel="stylesheet" href="/assets/css/blog.css?v=${ASSET_VERSION}">`,
          schemas
        }),
        header: headerHtml,
        footer: footerHtml,
        shortTitle: post.title,
        category: post.category,
        date: formatDate(post.date),
        lastReviewed: formatDate(post.lastReviewed || post.date),
        readTime: post.readTime || '5 min read',
        h1: post.title,
        metaDescription: post.metaDescription,
        quickAnswer: quickAnswerHtml,
        guideVideo: renderGuideVideo(post),
        toc: tocHtml,
        contentHtml: bodyHtml + getAdHtml('guide-before-faq') + renderFaqs(faqs),
        trustBlock: renderTrustBlock({
          title: post.title,
          url: `${baseUrl}/guides/${post.slug}/`,
          category: post.category,
          reviewed: formatDate(post.lastReviewed || post.date),
          published: formatDate(post.date)
        }),
        guideCta: guideCtaHtml,
        relatedGuides: relatedGuidesHtml,
        relatedTools: relatedHtml
      });
      fs.writeFileSync(path.join(postDir, 'index.html'), outHtml, 'utf8');
    });

    // Guides Hub Index
    const guideCategories = ['All', 'Finance', 'Health', 'Math', 'Everyday'];
    const featuredPost = publishedPosts.find((p) => p.featured) || publishedPosts[0];
    const gridPosts = publishedPosts.filter((p) => p !== featuredPost);
    const guidesHubHtml = renderVars(guidesHubTpl, {
      head: buildHead({
        title: `Guides — Mortgages, Zakat, BMI & Interest — ${site.name}`,
        metaDescription: 'Clear guides behind SitPanda calculators: compound interest, mortgage payments, password entropy, Zakat, EMI versus flat rates, and BMI charts.',
        canonical: `${baseUrl}/guides/`,
        extraCss: `<link rel="stylesheet" href="/assets/css/blog.css?v=${ASSET_VERSION}">`,
        schemas: [
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'SitPanda Guides',
            url: `${baseUrl}/guides/`,
            inLanguage: 'en',
            image: `${baseUrl}/assets/img/og-image.png`,
            publisher: { '@id': `${baseUrl}/#organization` },
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: publishedPosts.map((p, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: p.title,
                url: `${baseUrl}/guides/${p.slug}/`
              }))
            }
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
              { '@type': 'ListItem', position: 2, name: 'Guides', item: `${baseUrl}/guides/` }
            ]
          }
        ]
      }),
      header: headerHtml,
      footer: footerHtml,
      adGuidesHub: getAdHtml('guides-hub'),
      guideChips: guideCategories
        .map(
          (c, i) =>
            `<button type="button" class="guide-chip${i === 0 ? ' active' : ''}" data-guide-filter="${c}" aria-pressed="${i === 0}">${c}</button>`
        )
        .join('\n      '),
      featuredGuide: `<a href="/guides/${featuredPost.slug}/" class="guide-featured" data-guide-category="${escapeHtml(featuredPost.category)}">
      <span class="guide-badge guide-badge-amber">Featured · ${escapeHtml(featuredPost.category)}</span>
      <h2>${escapeHtml(featuredPost.title)}</h2>
      <p>${escapeHtml(featuredPost.cardDescription || '')}</p>
      <div class="guide-card-meta">${escapeHtml(featuredPost.readTime || '5 min read')} · Reviewed ${formatDate(featuredPost.lastReviewed || featuredPost.date)} · by Bilal Ahmad</div>
    </a>`,
      guideCards: gridPosts.map((p) => renderGuideCard(p)).join('\n        ')
    });
    fs.writeFileSync(path.join(guidesOutDir, 'index.html'), guidesHubHtml, 'utf8');
  }

  // 6b. AUTHOR PAGE (/author/bilal-ahmad/) — named-author trust page.
  // Honest copy only: no invented credentials or external reviewers.
  {
    const authorDir = path.join(DIST, 'author', 'bilal-ahmad');
    ensureDir(authorDir);
    const authorGuides = (blogData.posts || []).filter((post) => post.published);
    const guideList = authorGuides.map((post) =>
      `        <li><a href="/guides/${post.slug}/">${escapeHtml(post.title)}</a> — reviewed ${formatDate(post.lastReviewed || post.date)}</li>`
    ).join('\n');
    const authorContent = `
      <p><img class="author-photo" src="/assets/img/bilal-ahmad.webp" alt="Bilal Ahmad, founder of SitPanda" width="800" height="1070" loading="eager" fetchpriority="high"></p>
      <p>I'm <strong>Bilal Ahmad</strong>, the founder of SitPanda. I build and maintain every calculator and guide on this site myself, and I'm personally responsible for the formulas, reference figures and corrections published here — there is no team behind me to pass a mistake to.</p>
      <h2>Why SitPanda exists</h2>
      <p>I started SitPanda in December 2026 because everyday money, health and measurement questions deserve a fast answer you can check — not a bloated page, a signup wall, or a number with no formula behind it. The site's ${publishedCalcs.length} free calculators run entirely in your browser, show their formula and assumptions on the page, and are built for a global audience: finance, health, math, date and everyday tools, including Zakat and Nisab, GST/VAT at any local rate, and solar panel sizing.</p>
      <h2>How the numbers are checked</h2>
      <p>Accuracy is the site's first rule: a calculator that gives a wrong value is worse than no calculator. Before publishing, SitPanda calculators are tested against <strong>1,400+ known-answer checks</strong> covering ordinary inputs and edge cases, inputs are validated visibly instead of silently clamped, and each page states its limitations and last-reviewed date. The proof is on the <a href="/how-we-verify/">how-we-verify page</a> and the full method is in the <a href="/editorial-policy/">editorial policy</a>, and if you ever find an error, the <a href="/corrections/">corrections policy</a> explains how it gets reproduced, fixed, re-tested and re-dated.</p>
      <h2>Guides by Bilal Ahmad</h2>
      <ul>
${guideList}
      </ul>
      <p>Browse all <a href="/guides/">SitPanda guides</a> or start from the <a href="/">calculator homepage</a>.</p>
      <h2>Contact</h2>
      <p>Email <a href="mailto:bilal@sitpanda.com">bilal@sitpanda.com</a> for corrections, suggestions or questions about a formula. For general support, <a href="mailto:support@sitpanda.com">support@sitpanda.com</a> works too. Follow SitPanda as <strong>@sitpandacom</strong> on Facebook, Instagram, Pinterest, YouTube and TikTok.</p>`;
    const authorHtml = renderVars(legalTpl, {
      head: buildHead({
        title: `Bilal Ahmad — Founder of SitPanda`,
        metaDescription: `Bilal Ahmad is the founder of SitPanda, builder of its ${publishedCalcs.length} free calculators and guides, tested against 1,400+ known-answer checks. Contact: bilal@sitpanda.com.`,
        canonical: `${baseUrl}/author/bilal-ahmad/`,
        ogType: 'profile',
        extraCss: `<link rel="stylesheet" href="/assets/css/blog.css?v=${ASSET_VERSION}">`,
        ads: false,
        schemas: [
          {
            '@context': 'https://schema.org',
            '@type': 'ProfilePage',
            url: `${baseUrl}/author/bilal-ahmad/`,
            mainEntity: {
              '@type': 'Person',
              '@id': `${baseUrl}/author/bilal-ahmad/#person`,
              name: 'Bilal Ahmad',
              url: `${baseUrl}/author/bilal-ahmad/`,
              image: `${baseUrl}/assets/img/bilal-ahmad.webp`,
              email: 'bilal@sitpanda.com',
              jobTitle: 'Founder of SitPanda',
              worksFor: { '@id': `${baseUrl}/#organization` },
              sameAs: [
                'https://www.facebook.com/sitpandacom',
                'https://www.instagram.com/sitpandacom/',
                'https://www.pinterest.com/sitpandacom/',
                'https://www.youtube.com/@sitpandacom',
                'https://www.tiktok.com/@sitpandacom',
                'https://www.linkedin.com/company/sitpandacom/'
              ]
            }
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
              { '@type': 'ListItem', position: 2, name: 'Bilal Ahmad', item: `${baseUrl}/author/bilal-ahmad/` }
            ]
          }
        ]
      }),
      header: headerHtml,
      footer: footerHtml,
      shortTitle: 'Bilal Ahmad',
      h1: 'Bilal Ahmad',
      lastUpdated: formatDate('2027-01-02'),
      contentHtml: authorContent
    });
    fs.writeFileSync(path.join(authorDir, 'index.html'), authorHtml, 'utf8');
  }

  // 7. GENERATE SITEMAP, SEARCH INDEX & LLMS.TXT
  generateSitemap({ site, calculatorsData, blogData, legalSlugs, legalPages, extraUrls: [{ loc: `${baseUrl}/author/bilal-ahmad/`, lastmod: '2027-01-02', priority: '0.5' }], homepageLastmod: '2027-01-02', distDir: DIST });

  // Canonical 301s (audit S-03): Cloudflare Workers assets redirects
  // extensionless/.html variants with 307; explicit _redirects rules
  // make them permanent 301s to the canonical trailing-slash URL.
  // Generated from the same published lists as the sitemap, skipping
  // sources already covered by hand-written rules in public/_redirects.
  {
    const redirectsPath = path.join(DIST, '_redirects');
    const existing = fs.existsSync(redirectsPath) ? fs.readFileSync(redirectsPath, 'utf8') : '';
    const covered = new Set(
      existing.split('\n').map((l) => l.trim().split(/\s+/)[0]).filter((s) => s && !s.startsWith('#'))
    );
    const canonicalPaths = [
      ...[...new Set(publishedCalcs.map((c) => c.silo))].map((s) => `/${s}/`),
      ...publishedCalcs.map((c) => `/${c.silo}/${c.slug}/`),
      '/guides/',
      ...(blogData.posts || []).filter((post) => post.published).map((post) => `/guides/${post.slug}/`),
      ...legalSlugs.map((slug) => `/${slug}/`),
      '/author/bilal-ahmad/'
    ];
    const rules = [];
    for (const canonical of canonicalPaths) {
      const bare = canonical.replace(/\/$/, '');
      for (const source of [bare, `${bare}.html`]) {
        if (!covered.has(source)) rules.push(`${source} ${canonical} 301`);
      }
    }
    if (rules.length) {
      // Cloudflare counts the first splat/placeholder rule AND every rule
      // after it as "dynamic" (limit 100), however static the later rules
      // look. Appending these 170 rules after the hand-written /blog/*
      // splat made 178 dynamic rules and the deploy failed with
      // "Maximum number of dynamic _redirects rules limit of 100
      // exceeded" (PR #56). Insert generated static rules BEFORE the
      // first dynamic rule instead; exact-match rules ahead of a splat
      // change no matching result.
      const lines = existing.split('\n');
      const isDynamic = (line) => {
        const source = line.trim().split(/\s+/)[0] || '';
        return !source.startsWith('#') && /[:*]/.test(source);
      };
      const firstDynamic = lines.findIndex(isDynamic);
      const block = ['# Generated canonical redirects (build.js, audit S-03)', ...rules, ''];
      if (firstDynamic === -1) lines.push(...block);
      else lines.splice(firstDynamic, 0, ...block);
      const output = lines.join('\n').replace(/\n*$/, '\n');
      // Guard the Cloudflare limits so this can never silently recur:
      // dynamic = first splat/placeholder rule and everything after it.
      const finalRules = output.split('\n')
        .filter((l) => l.trim() && !l.trim().startsWith('#'));
      const dynamicStart = finalRules.findIndex(isDynamic);
      const dynamicCount = dynamicStart === -1 ? 0 : finalRules.length - dynamicStart;
      if (dynamicCount > 100 || finalRules.length - dynamicCount > 2000) {
        throw new Error(
          `_redirects exceeds Cloudflare limits: ${finalRules.length - dynamicCount} static (max 2000), ` +
          `${dynamicCount} dynamic (max 100). Keep static rules before the first splat/placeholder rule.`
        );
      }
      fs.writeFileSync(redirectsPath, output, 'utf8');
      console.log(`✓ Generated ${rules.length} canonical 301 redirects ` +
        `(${finalRules.length - dynamicCount} static, ${dynamicCount} dynamic)`);
    }
  }
  generateSearchIndex({ calculatorsData, blogData, distDir: DIST });
  generateLlmsTxt({ site, calculatorsData, blogData, distDir: DIST });

  console.log(`✅ Build complete! Published ${publishedCalcs.length} calculators & ${legalSlugs.length} legal pages.`);
}

buildSite();
