const fs = require('fs');
const path = require('path');

function generateSearchIndex({ calculatorsData, blogData, distDir }) {
  const publishedCalcs = calculatorsData.calculators.filter((c) => c.published);

  const index = publishedCalcs.map((calc) => {
    const siloObj = calculatorsData.silos[calc.silo] || {};
    return {
      slug: calc.slug,
      silo: calc.silo,
      siloTitle: siloObj.shortTitle || calc.silo,
      cardDescription: calc.cardDescription || '',
      title: calc.title,
      shortTitle: calc.shortTitle,
      description: calc.metaDescription,
      keywords: calc.keywords || [],
      url: `/${calc.silo}/${calc.slug}/`
    };
  });

  const publishedPosts = ((blogData && blogData.posts) || []).filter((p) => p.published);
  publishedPosts.forEach((post) => {
    index.push({
      slug: post.slug,
      silo: 'guides',
      siloTitle: 'Guides',
      cardDescription: post.cardDescription || '',
      title: post.title,
      shortTitle: post.title,
      description: post.metaDescription,
      keywords: ['guide', post.category.toLowerCase()],
      url: `/guides/${post.slug}/`
    });
  });

  fs.writeFileSync(
    path.join(distDir, 'search-index.json'),
    JSON.stringify(index, null, 2),
    'utf8'
  );
  console.log(`✓ Generated search-index.json (${index.length} entries)`);
}

module.exports = { generateSearchIndex };
