const fs = require('fs');
const path = require('path');

function generateSearchIndex({ calculatorsData, distDir }) {
  const publishedCalcs = calculatorsData.calculators.filter((c) => c.published);

  const index = publishedCalcs.map((calc) => {
    const siloObj = calculatorsData.silos[calc.silo] || {};
    return {
      slug: calc.slug,
      silo: calc.silo,
      siloTitle: siloObj.shortTitle || calc.silo,
      icon: calc.icon || '🧮',
      title: calc.title,
      shortTitle: calc.shortTitle,
      description: calc.metaDescription,
      keywords: calc.keywords || [],
      url: `/${calc.silo}/${calc.slug}/`
    };
  });

  fs.writeFileSync(
    path.join(distDir, 'search-index.json'),
    JSON.stringify(index, null, 2),
    'utf8'
  );
  console.log(`✓ Generated search-index.json (${index.length} tools)`);
}

module.exports = { generateSearchIndex };
