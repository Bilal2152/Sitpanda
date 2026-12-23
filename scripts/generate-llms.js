const fs = require('fs');
const path = require('path');

function generateLlmsTxt({ site, calculatorsData, blogData, distDir }) {
  const baseUrl = site.url.replace(/\/$/, '');
  const publishedCalcs = calculatorsData.calculators.filter((c) => c.published);
  const publishedPosts = (blogData.posts || []).filter((p) => p.published);

  // 1. Concise llms.txt
  const lines = [
    `# ${site.name}`,
    `> ${site.description}`,
    '',
    'Accuracy: every calculator is tested against 1,100+ known-answer checks before publishing; formulas and last-reviewed dates are shown on each page. Methodology: ' + baseUrl + '/editorial-policy/',
    '',
    '## Core Calculators',
    ...publishedCalcs.map(
      (c) => `- [${c.title}](${baseUrl}/${c.silo}/${c.slug}/): ${c.answerSummary}`
    ),
    ''
  ];

  if (publishedPosts.length > 0) {
    lines.push('## Guides & Articles');
    publishedPosts.forEach((p) => {
      lines.push(`- [${p.title}](${baseUrl}/guides/${p.slug}/): ${p.metaDescription}`);
    });
    lines.push('');
  }

  lines.push('## Policies & Editorial Standards');
  lines.push(`- [About SitPanda](${baseUrl}/about/)`);
  lines.push(`- [Editorial Policy](${baseUrl}/editorial-policy/)`);
  lines.push(`- [Disclaimer](${baseUrl}/disclaimer/)`);
  lines.push(`- [Privacy Policy](${baseUrl}/privacy/)`);

  fs.writeFileSync(path.join(distDir, 'llms.txt'), lines.join('\n'), 'utf8');

  // 2. Detailed llms-full.txt
  const fullLines = [
    `# ${site.name} — Complete Tool & Formula Reference`,
    `Canonical Domain: ${baseUrl}`,
    `Last Updated: ${calculatorsData.lastUpdated}`,
    '',
    ...publishedCalcs.map(
      (c) => `### ${c.title}
URL: ${baseUrl}/${c.silo}/${c.slug}/
Category: ${calculatorsData.silos[c.silo]?.title || c.silo}
Last Reviewed: ${c.lastReviewed}
Summary: ${c.answerSummary}
`
    )
  ];

  if (publishedPosts.length > 0) {
    fullLines.push('## Guides & Articles');
    publishedPosts.forEach((p) => {
      fullLines.push(`### ${p.title}\nURL: ${baseUrl}/guides/${p.slug}/\nCategory: ${p.category}\nLast Reviewed: ${p.lastReviewed || p.date}\nSummary: ${p.metaDescription}\n`);
    });
  }

  fs.writeFileSync(path.join(distDir, 'llms-full.txt'), fullLines.join('\n'), 'utf8');
  console.log(`✓ Generated llms.txt & llms-full.txt`);
}

module.exports = { generateLlmsTxt };
