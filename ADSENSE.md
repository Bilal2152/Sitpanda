# SitPanda — Google AdSense go-live checklist

Status today: **ads are OFF, application submitted 2026-12-20.** Publisher ID
`ca-pub-3883301552007179` is configured for ownership verification only
(meta tag + exact verification script in head + live ads.txt + CSP extension applied); no ad units are placed anywhere, and every reserved slot renders collapsed
(`.ad-slot--off`, `display:none`) — the site looks and behaves exactly as
before. Going live is mostly a config change, not a redesign — but two audit
blockers must be cleared first: a certified CMP for EEA/UK (M-01) and
the CSP extension below (M-02). Neither is done yet; ads stay OFF.

## Slot inventory (already placed, reserved heights, zero CLS by design)

| Slot name (`data-ad-slot`) | Placement | Format | Reserved size |
|---|---|---|---|
| `home-top` | Homepage, below common-task pills, above calculator grid | Leaderboard | max-width 728px, min-height 90px (100px mobile) |
| `home-bottom` | Homepage, below calculator grid, above footer | Leaderboard | max-width 728px, min-height 90px (100px mobile) |
| `calc-before-faq` | Calculator pages, after guide content, before FAQ | In-article rectangle | max-width 336px, min-height 250px |
| `calc-after-faq` | Calculator pages, after FAQ, before related tools | Leaderboard | max-width 728px, min-height 90px (100px mobile) |
| `guide-before-faq` | Guide articles, after body content, before FAQ | In-article rectangle | max-width 336px, min-height 250px |
| `guides-hub` | Guides hub, below featured guide, above guide grid | Leaderboard | max-width 728px, min-height 90px (100px mobile) |
| `category-bottom` | Category hubs, below calculator grid | Leaderboard | max-width 728px, min-height 90px (100px mobile) |

Placement rules baked in — keep them:

- **Never** above or beside calculator inputs/buttons, and never between
  input and result (accidental clicks = policy risk + terrible UX).
- Max 2 slots per calculator page, 1 per guide article.
- No slots on legal, contact, 404, or offline pages.
- The small "Advertisement" label above every unit stays — it is part of
  the slot markup (`.ad-slot-label`), do not remove it.

## Go-live steps (in order)

1. **Apply** for Google AdSense with sitpanda.com and wait for approval.
   Do not enable anything before approval.
2. **Get the publisher ID** (`ca-pub-...` / `pub-...`) from the AdSense
   account.
3. **Create ad units** in AdSense — one responsive display unit per slot
   name in the table above (7 units). Name each unit after its slot
   (e.g. `home-top`) so reports map 1:1 to placements.
4. **Fill the config** in `src/data/site.json`:
   ```json
   "ads": {
     "enabled": true,
     "publisherId": "ca-pub-XXXXXXXXXXXXXXXX",
     "slots": {
       "home-top": "<unit id>",
       "home-bottom": "<unit id>",
       "calc-before-faq": "<unit id>",
       "calc-after-faq": "<unit id>",
       "guide-before-faq": "<unit id>",
       "guides-hub": "<unit id>",
       "category-bottom": "<unit id>"
     }
   }
   ```
   The build then emits the AdSense loader script and the `<ins>` units
   automatically. A slot with an empty unit ID stays collapsed, so units
   can be rolled out one at a time.
5. **Activate ads.txt**: in `public/ads.txt`, uncomment the seller line
   and replace `pub-XXXXXXXXXXXXXXXX` with the real publisher ID:
   `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`
   Verify `https://sitpanda.com/ads.txt` serves it after deploy.
6. **Enable a Google-certified CMP for EEA/UK (required, M-01).**
   In AdSense → Privacy & messaging, create a GDPR message (Google's
   certified CMP, IAB TCF) for EEA/UK visitors and publish it BEFORE
   enabling ads. The site's current bottom banner is only a storage
   notice ("Got it") — it collects no consent and must not be treated
   as a CMP. Checklist: CMP message live on a test visit from an
   EEA/UK IP/VPN, consent choices respected (no ad cookies before
   consent), "Manage options" re-open link reachable, privacy policy
   names the CMP and purposes.
7. **Apply the CSP extension (required, M-02)** — see section below —
   deploy it, and confirm in the browser console that no CSP
   violations block the loader, ad iframes, or beacons.
8. **Update the Privacy Policy first** (`src/content/legal/privacy.md`):
   the Advertising section currently states no ads run. Before flipping
   `enabled`, rewrite it to describe live AdSense cookies + opt-out links
   (Google Ads Settings / aboutads.info) and bump `lastUpdated`. Also
   revisit the cookie-banner wording in `public/assets/js/main.js`.
9. **Bump the asset version** — one place only: `ASSET_VERSION` in
   `scripts/build.js` (templates and the service worker are injected
   from it at build time).
10. **Build, validate, test, deploy**, then verify live:
   - Ads appear only in the reserved slots, label visible above each.
   - No layout shift when ads load (reserved heights hold; check CLS in
     PageSpeed Insights / Lighthouse on home + one calculator + one guide).
   - Calculator controls remain far from any ad; test on a real phone.
   - Dark mode still looks right around filled/unfilled units.

## AdSense settings guidance

- **Auto Ads: OFF.** Use manual units in the reserved slots only. Auto Ads
  can inject units beside calculator buttons or between input and result,
  which risks accidental clicks and invalid-traffic flags.
- **Never enable vignette (full-screen) or anchor (sticky) ads** — they
  collide with calculator controls, the cookie banner, and mobile UX.
- Keep ad density as-is (max 2 per calculator page). More units rarely
  means more revenue on tool pages; it mainly hurts trust and rankings.
- If a slot consistently goes unfilled, leave it — the dashed placeholder
  only shows while unfilled; do not backfill with house ads that mimic
  content or buttons.

## Rollback

Set `"enabled": false` in `src/data/site.json` and redeploy. All slots
collapse, the loader script disappears, and the site returns to exactly
its current state. (Leave ads.txt in place while the account exists.)

## CSP change required at go-live (M-02)

The live CSP in `public/_headers` intentionally keeps the no-ads
posture: `connect-src 'self'` and no `frame-src`, so AdSense iframes
and beacons would be blocked even with the loader allowed. Before
flipping `ads.enabled`, replace the `Content-Security-Policy` line
with the extended policy below (adds Google ad frame/connect/img
origins; everything else unchanged), deploy, and verify with ads in
test mode that the console shows no CSP violations:

```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://pagead2.googlesyndication.com https://www.googletagservices.com https://tpc.googlesyndication.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self' https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://tpc.googlesyndication.com; frame-src https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://www.google.com; frame-ancestors 'none'
```

Do not apply this early "just in case": while ads are off, the
stricter current policy is the safer posture. Rollback = restore the
current line together with `enabled: false`.
