const fs = require('fs');
const path = require('path');

function generateSitemap({ site, calculatorsData, blogData, legalSlugs, legalPages, extraUrls, homepageLastmod, distDir }) {
  const baseUrl = site.url.replace(/\/$/, '');
  const urls = [];

  // 1. Homepage
  urls.push({
    loc: `${baseUrl}/`,
    lastmod: homepageLastmod || calculatorsData.lastUpdated || '2026-12-02',
    priority: '1.0'
  });

  // 2. Active Silo Hubs (only silos with at least 1 published calculator)
  const publishedCalcs = calculatorsData.calculators.filter((c) => c.published);
  const activeSilos = [...new Set(publishedCalcs.map((c) => c.silo))];

  activeSilos.forEach((silo) => {
    urls.push({
      loc: `${baseUrl}/${silo}/`,
      lastmod: calculatorsData.lastUpdated || '2026-12-02',
      priority: '0.8'
    });
  });

  // 3. Published Calculators
  publishedCalcs.forEach((calc) => {
    urls.push({
      loc: `${baseUrl}/${calc.silo}/${calc.slug}/`,
      lastmod: calc.lastReviewed || calculatorsData.lastUpdated || '2026-12-02',
      priority: calc.featured ? '0.9' : '0.8'
    });
  });

  // 4. Published Guides + Guides Hub
  const publishedPosts = (blogData.posts || []).filter((p) => p.published);
  if (publishedPosts.length > 0) {
    urls.push({
      loc: `${baseUrl}/guides/`,
      lastmod: blogData.lastUpdated || '2026-12-02',
      priority: '0.7'
    });
    publishedPosts.forEach((post) => {
      urls.push({
        loc: `${baseUrl}/guides/${post.slug}/`,
        lastmod: post.lastReviewed || post.date || '2026-12-02',
        priority: '0.7'
      });
    });
  }

  // 5. Legal & E-E-A-T Pages
  legalSlugs.forEach((slug) => {
    const page = (legalPages || []).find((p) => p.slug === slug);
    urls.push({
      loc: `${baseUrl}/${slug}/`,
      // Truthful per-page date from frontmatter where present (S-05);
      // never stagger dates artificially.
      lastmod: (page && page.lastReviewed) || site.lastUpdated || '2026-12-02',
      priority: '0.4'
    });
  });

  // 6. Extra standalone pages (e.g. author profile)
  (extraUrls || []).forEach((u) => urls.push(u));

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
    ),
    '</urlset>'
  ].join('\n');

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml, 'utf8');
  console.log(`✓ Generated sitemap.xml (${urls.length} URLs)`);
}

module.exports = { generateSitemap };
