const fs = require('fs');
const path = require('path');

const SITEMAP_PATH = path.resolve(__dirname, '../dist/sitemap.xml');

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error('❌ dist/sitemap.xml not found. Run `npm run build` first.');
  process.exit(1);
}

const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

console.log(`📡 Found ${urls.length} URLs in sitemap.xml ready for GSC / IndexNow:`);
urls.forEach((u) => console.log(`  - ${u}`));
