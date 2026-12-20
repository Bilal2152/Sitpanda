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

if (errors > 0) {
  console.error(`\n🚨 Validation failed with ${errors} error(s).`);
  process.exit(1);
} else {
  console.log(`✅ Validated ${htmlFiles.length} HTML pages — 0 errors!`);
}
