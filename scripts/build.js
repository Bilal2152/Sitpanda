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
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) =>
    vars[key] !== undefined ? String(vars[key]) : ''
  );
}

function buildJsonLd(schemas) {
  if (!schemas || !schemas.length) return '';
  return schemas
    .map((s) => `<script type="application/ld+json">\n${JSON.stringify(s, null, 2)}\n</script>`)
    .join('\n');
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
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

function renderCard(calc, siloShortTitle) {
  const featuredClass = calc.featured ? ' featured' : '';
  const keywords = [calc.slug, ...(calc.keywords || [])].join(' ');
  return `<div class="calc-card-wrap"><a href="/${calc.silo}/${calc.slug}/" class="calc-card${featuredClass}" data-name="${keywords}">
  <div class="calc-icon">${calc.icon || '🧮'}</div>
  <h3>${calc.shortTitle}</h3>
  <p>${calc.metaDescription}</p>
  <span class="calc-tag">${siloShortTitle}</span>
</a></div>`;
}

function buildSite() {
  console.log('🐼 Building SitPanda...');

  // Clean and recreate dist/
  fs.rmSync(DIST, { recursive: true, force: true });
  ensureDir(DIST);

  // Copy public/ -> dist/ and src/data/ -> dist/data/
  copyDir(PUBLIC, DIST);
  // Write generated binary brand assets (og-image/favicon PNG+ICO) into dist
  const generatedAssets = require('./generated-assets');
  const imgDir = path.join(DIST, 'assets', 'img');
  fs.mkdirSync(imgDir, { recursive: true });
  for (const [name, b64] of Object.entries(generatedAssets)) {
    fs.writeFileSync(path.join(imgDir, name), Buffer.from(b64, 'base64'));
  }
  copyDir(path.join(SRC, 'data'), path.join(DIST, 'data'));

  const site = readJson('data/site.json');
  const calculatorsData = readJson('data/calculators.json');
  const blogData = readJson('data/blog.json');
  const baseUrl = site.url.replace(/\/$/, '');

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

  function getAdHtml(slotKey) {
    if (!site.adsense || !site.adsense.enabled || !site.adsense.publisherId) return '';
    const slotId = site.adsense.slots?.[slotKey];
    if (!slotId) return '';
    const raw = `<div class="ad-container">
  <ins class="adsbygoogle" style="display:block" data-ad-client="${site.adsense.publisherId}" data-ad-slot="${slotId}" data-ad-format="auto" data-full-width-responsive="true"></ins>
  <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
</div>`;
    return renderVars(adSlotTpl, { adSlotHtml: raw });
  }

  function buildHead({ title, metaDescription, canonical, robots = 'index, follow', ogType = 'website', extraCss = '', schemas = [] }) {
    return renderVars(headTpl, {
      title,
      metaDescription,
      robots,
      canonical,
      ogType,
      siteName: site.name,
      ogImage: site.ogImage || `${baseUrl}/assets/img/og-image.png`,
      extraCss,
      schemaBlock: buildJsonLd(schemas)
    });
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
      return `<section class="section" id="${siloKey}">
  <div class="container">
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

  const homePageRaw = readText('pages/index.html');
  const homeHtml = renderVars(homePageRaw, {
    head: buildHead({
      title: `${site.name} — ${site.tagline}`,
      metaDescription: site.description,
      canonical: `${baseUrl}/`,
      schemas: [
        {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          '@id': `${baseUrl}/#organization`,
          name: site.name,
          url: `${baseUrl}/`,
          logo: `${baseUrl}/assets/img/apple-touch-icon.png`,
          founder: { '@type': 'Person', name: site.author.name, url: site.author.url }
        },
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          '@id': `${baseUrl}/#website`,
          name: site.name,
          url: `${baseUrl}/`,
          description: site.description,
          inLanguage: 'en-PK',
          publisher: { '@id': `${baseUrl}/#organization` },
          potentialAction: {
            '@type': 'SearchAction',
            target: { '@type': 'EntryPoint', urlTemplate: `${baseUrl}/?q={search_term_string}` },
            'query-input': 'required name=search_term_string'
          }
        }
      ]
    }),
    header: headerHtml,
    footer: footerHtml,
    adTop: getAdHtml('topBanner'),
    siloSections: siloSectionsHtml
  });
  fs.writeFileSync(path.join(DIST, 'index.html'), homeHtml, 'utf8');

  // 2. BUILD 404 & OFFLINE PAGES
  ['404', 'offline'].forEach((pageName) => {
    const raw = readText(`pages/${pageName}.html`);
    const title = pageName === '404' ? `404 Page Not Found — ${site.name}` : `Offline — ${site.name}`;
    const outHtml = renderVars(raw, {
      head: buildHead({
        title,
        metaDescription: site.description,
        canonical: `${baseUrl}/${pageName}/`,
        robots: 'noindex, nofollow'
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

    const hubHtml = renderVars(hubTpl, {
      head: buildHead({
        title: `${siloInfo.title} — ${site.name}`,
        metaDescription: siloInfo.description,
        canonical: `${baseUrl}/${siloKey}/`,
        schemas: [
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
              { '@type': 'ListItem', position: 2, name: siloInfo.shortTitle, item: `${baseUrl}/${siloKey}/` }
            ]
          }
        ]
      }),
      header: headerHtml,
      footer: footerHtml,
      adTop: getAdHtml('topBanner'),
      siloShortTitle: siloInfo.shortTitle,
      siloTitle: siloInfo.title,
      siloBadgeHtml: siloInfo.badge ? `<span class="badge">${siloInfo.badge}</span>` : '',
      siloDescription: siloInfo.description,
      siloCards: tools.map((c) => renderCard(c, siloInfo.shortTitle)).join('\n')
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
        name: calc.title,
        url: `${baseUrl}/${calc.silo}/${calc.slug}/`,
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'Any',
        description: calc.metaDescription,
        inLanguage: 'en-PK',
        author: { '@type': 'Person', name: site.author.name, url: site.author.url },
        publisher: { '@id': `${baseUrl}/#organization` },
        dateModified: calc.lastReviewed,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'PKR' }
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
        title: `${calc.title} — ${site.name}`,
        metaDescription: calc.metaDescription,
        canonical: `${baseUrl}/${calc.silo}/${calc.slug}/`,
        extraCss: '<link rel="stylesheet" href="/assets/css/calculator.css?v=14">\n<link rel="stylesheet" href="/assets/css/blog.css?v=14">',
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
        lastReviewed: calc.lastReviewed,
        answerSummary: calc.answerSummary,
        sourceNote: calc.sourceNote
          ? `<p class="answer-source">${escapeHtml(calc.sourceNote)}</p>`
          : ''
      }),
      adTop: getAdHtml('topBanner'),
      adMiddle: getAdHtml('inContent'),
      calculatorUi: uiHtml,
      contentHtml: guideHtml + renderFaqs(faqs),
      relatedTools: relatedHtml
    });

    fs.writeFileSync(path.join(toolDir, 'index.html'), outHtml, 'utf8');
  });

  // 5. BUILD LEGAL & TRUST PAGES (dist/<slug>/index.html)
  const legalDir = path.join(SRC, 'content/legal');
  const legalSlugs = [];
  if (fs.existsSync(legalDir)) {
    for (const file of fs.readdirSync(legalDir)) {
      if (!file.endsWith('.md')) continue;
      const slug = file.replace(/\.md$/, '');
      legalSlugs.push(slug);
      const parsed = matter(fs.readFileSync(path.join(legalDir, file), 'utf8'));
      const title = parsed.data.title || slug;
      const shortTitle = parsed.data.shortTitle || title;
      const lastUpdated = formatDate(parsed.data.lastUpdated || parsed.data.lastReviewed || '2026-12-02');

      const outDir = path.join(DIST, slug);
      ensureDir(outDir);

      const outHtml = renderVars(legalTpl, {
        head: buildHead({
          title: `${title} — ${site.name}`,
          metaDescription: parsed.data.metaDescription || `${title} for ${site.name}`,
          canonical: `${baseUrl}/${slug}/`,
          extraCss: '<link rel="stylesheet" href="/assets/css/blog.css?v=14">'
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

  // 6. BUILD PUBLISHED BLOG POSTS + BLOG HUB
  const publishedPosts = (blogData.posts || []).filter((p) => p.published);
  if (publishedPosts.length > 0) {
    const blogOutDir = path.join(DIST, 'blog');
    ensureDir(blogOutDir);

    publishedPosts.forEach((post) => {
      const mdPath = path.join(SRC, 'content/blog', `${post.slug}.md`);
      if (!fs.existsSync(mdPath)) return;
      const parsed = matter(fs.readFileSync(mdPath, 'utf8'));
      const relatedItems = (post.relatedTools || []).map((s) => calcMap[s]).filter(Boolean);
      const relatedHtml = relatedItems.length
        ? renderVars(relatedTpl, {
            relatedCards: relatedItems
              .map((r) => renderCard(r, calculatorsData.silos[r.silo]?.shortTitle || r.silo))
              .join('\n')
          })
        : '';

      const postDir = path.join(blogOutDir, post.slug);
      ensureDir(postDir);

      const outHtml = renderVars(blogTpl, {
        head: buildHead({
          title: `${post.title} — ${site.name}`,
          metaDescription: post.metaDescription,
          canonical: `${baseUrl}/blog/${post.slug}/`,
          ogType: 'article',
          extraCss: '<link rel="stylesheet" href="/assets/css/blog.css?v=14">',
          schemas: [
            {
              '@context': 'https://schema.org',
              '@type': 'Article',
              headline: post.title,
              datePublished: post.date,
              dateModified: post.lastReviewed || post.date,
              author: { '@type': 'Person', name: site.author.name, url: site.author.url }
            }
          ]
        }),
        header: headerHtml,
        footer: footerHtml,
        shortTitle: post.title,
        category: post.category,
        date: post.date,
        lastReviewed: post.lastReviewed || post.date,
        readTime: post.readTime || '5 min read',
        h1: post.title,
        metaDescription: post.metaDescription,
        adTop: getAdHtml('topBanner'),
        contentHtml: marked.parse(parsed.content),
        relatedTools: relatedHtml
      });
      fs.writeFileSync(path.join(postDir, 'index.html'), outHtml, 'utf8');
    });

    // Blog Hub Index
    const blogHubHtml = renderVars(hubTpl, {
      head: buildHead({
        title: `Guides & Calculators Blog — ${site.name}`,
        metaDescription: 'Practical financial, tax, land measurement, and everyday calculation guides.',
        canonical: `${baseUrl}/blog/`
      }),
      header: headerHtml,
      footer: footerHtml,
      adTop: getAdHtml('topBanner'),
      siloShortTitle: 'Blog',
      siloTitle: '📝 Guides & Explainers',
      siloBadgeHtml: '',
      siloDescription: 'In-depth guides on Pakistan tax slabs, Zakat calculation, property units, and personal finance.',
      siloCards: publishedPosts
        .map(
          (p) => `<a href="/blog/${p.slug}/" class="calc-card">
  <div class="calc-icon">📖</div>
  <h3>${p.title}</h3>
  <p>${p.metaDescription}</p>
  <span class="calc-tag">${p.category} • ${p.readTime || '5 min'}</span>
</a>`
        )
        .join('\n')
    });
    fs.writeFileSync(path.join(blogOutDir, 'index.html'), blogHubHtml, 'utf8');
  }

  // 7. GENERATE SITEMAP, SEARCH INDEX & LLMS.TXT
  generateSitemap({ site, calculatorsData, blogData, legalSlugs, distDir: DIST });
  generateSearchIndex({ calculatorsData, distDir: DIST });
  generateLlmsTxt({ site, calculatorsData, blogData, distDir: DIST });

  console.log(`✅ Build complete! Published ${publishedCalcs.length} calculators & ${legalSlugs.length} legal pages.`);
}

buildSite();
