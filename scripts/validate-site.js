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

if (errors > 0) {
  console.error(`\n🚨 Validation failed with ${errors} error(s).`);
  process.exit(1);
} else {
  console.log(`✅ Validated ${htmlFiles.length} HTML pages — 0 errors!`);
}
