# SitPanda — Google AdSense go-live checklist

Status today: **ads are OFF.** No publisher ID exists yet, no Google ad
script is loaded anywhere, and every reserved slot renders collapsed
(`.ad-slot--off`, `display:none`) — the site looks and behaves exactly as
before. Going live is a config change, not a redesign.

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
6. **Update the Privacy Policy first** (`src/content/legal/privacy.md`):
   the Advertising section currently states no ads run. Before flipping
   `enabled`, rewrite it to describe live AdSense cookies + opt-out links
   (Google Ads Settings / aboutads.info) and bump `lastUpdated`. Also
   revisit the cookie-banner wording in `public/assets/js/main.js`.
7. **Bump asset versions** (`?v=` in templates/`scripts/build.js` and the
   service-worker cache in `public/sw.js`) as with every CSS/JS change.
8. **Build, validate, test, deploy**, then verify live:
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
