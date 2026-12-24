#!/usr/bin/env node
/*
 * IndexNow submitter for sitpanda.com (Bing / Yandex / Seznam / Naver,
 * and the search indexes behind ChatGPT/Copilot).
 *
 * Usage:
 *   npm run ping                  Submit every URL in the live sitemap.
 *   node scripts/ping-indexnow.js <url> [<url> ...]
 *                                 Submit only the given URLs (e.g. pages
 *                                 changed in the latest deploy).
 *   node scripts/ping-indexnow.js --dry-run
 *                                 Print the payload without sending.
 *
 * The key is public by design: it is served at
 * https://sitpanda.com/<key>.txt (source: public/<key>.txt, copied to
 * dist/ root by scripts/build.js like ads.txt/robots.txt) so search
 * engines can verify ownership. No dependencies; Node >= 18 (fetch).
 */
const HOST = 'sitpanda.com';
const KEY = 'cd2c66c62f086fc886180c51df63be5f';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

async function sitemapUrls() {
  const res = await fetch(`https://${HOST}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap fetch failed: HTTP ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const given = args.filter((a) => a !== '--dry-run');
  const urlList = given.length ? given : await sitemapUrls();

  const bad = urlList.filter((u) => !u.startsWith(`https://${HOST}/`) && u !== `https://${HOST}`);
  if (bad.length) throw new Error(`URLs outside ${HOST}: ${bad.join(', ')}`);
  if (!urlList.length) throw new Error('no URLs to submit');

  const payload = { host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList };
  if (dryRun) {
    console.log(JSON.stringify(payload, null, 2));
    console.log(`Dry run: ${urlList.length} URLs, nothing sent.`);
    return;
  }

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });
  // IndexNow: 200 = accepted, 202 = accepted, key validation pending.
  console.log(`IndexNow: HTTP ${res.status} for ${urlList.length} URLs`);
  if (res.status !== 200 && res.status !== 202) {
    console.error(await res.text());
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(`IndexNow failed: ${err.message}`);
  process.exit(1);
});
