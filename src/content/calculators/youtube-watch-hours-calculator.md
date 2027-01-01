---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="ytHours">Current Qualified Watch Hours (last 12 months)</label>
        <div class="input-row"><input type="number" id="ytHours" value="1200" min="0" step="10"><span class="input-suffix">hours</span></div>
        <input type="range" id="ytHoursSlider" aria-label="Current watch hours slider" min="0" max="8000" step="50" value="1200">
        <p class="data-source-note">From YouTube Studio → Earn. Only public long-form watch hours count toward 4,000; Shorts Feed watch time does not.</p>
      </div>
      <div class="form-group">
        <label for="ytSubs">Subscribers</label>
        <div class="input-row"><input type="number" id="ytSubs" value="650" min="0" step="10"><span class="input-suffix">subs</span></div>
        <input type="range" id="ytSubsSlider" aria-label="Subscribers slider" min="0" max="5000" step="10" value="650">
      </div>
      <div class="form-group">
        <label for="ytViews">Long-Form Views per Month</label>
        <div class="input-row"><input type="number" id="ytViews" value="20000" min="0" step="500"><span class="input-suffix">views</span></div>
        <input type="range" id="ytViewsSlider" aria-label="Monthly views slider" min="0" max="200000" step="1000" value="20000">
        <p class="data-source-note">Studio → Analytics → Content → Videos (not Shorts or Live), last 28 days or last full month.</p>
      </div>
      <div class="form-group">
        <label for="ytAvdMin">Average View Duration</label>
        <div class="input-row"><input type="number" id="ytAvdMin" value="4" min="0" max="600" step="1"><span class="input-suffix">min</span><input type="number" id="ytAvdSec" value="0" min="0" max="59" step="1" aria-label="Average view duration seconds"><span class="input-suffix">sec</span></div>
        <p class="data-source-note">How long one view watches on average, from the same Analytics view. This is the lever most creators underestimate.</p>
      </div>
      <p class="data-source-note">Projection only: it assumes your pace holds and your current hours stay counted. In reality old hours expire out of the rolling 12-month window — see limitations below.</p>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Your Monetization Pace</div>
      <div class="result-primary-value" id="resYtVerdict">2,800 hours to go — about 2.1 months at your current pace.</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>Watch Hours Added per Month</span><strong id="resYtMonthlyHours">1,333.3 hours</strong></div>
        <div class="breakdown-row"><span>Hours to 4,000 (current bar)</span><strong id="resYtTo4000">2,800 hours</strong></div>
        <div class="breakdown-row"><span>Months to 4,000 at This Pace</span><strong id="resYtMonths4000">2.1 months</strong></div>
        <div class="breakdown-row"><span>Estimated Date for 4,000</span><strong id="resYtDate4000">—</strong></div>
        <div class="breakdown-row"><span>Hours to 8,000 (new-applicant bar from 1 Feb 2027)</span><strong id="resYtTo8000">6,800 hours</strong></div>
        <div class="breakdown-row"><span>Months to 8,000 at This Pace</span><strong id="resYtMonths8000">5.1 months</strong></div>
        <div class="breakdown-row"><span>Estimated Date for 8,000</span><strong id="resYtDate8000">—</strong></div>
        <div class="breakdown-row"><span>Subscribers to 1,000</span><strong id="resYtSubsToGo">350 subscribers</strong></div>
        <div class="breakdown-row"><span>Daily Views Needed for 4,000 Before 1 Feb 2027</span><strong id="resYtDailyViews">—</strong></div>
      </div>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyYtResult">Copy Result</button>
        <button type="button" class="btn-reset" id="resetYtForm">↺ Reset</button>
      </div>
    </div>
  </div>
  <div class="compare-panel">
    <h2>The average-view-duration lever</h2>
    <p class="compare-sub">Same remaining hours, different average view duration. Doubling how long people watch halves the views you need — retention is worth as much as reach.</p>
    <div class="compare-table-wrap">
      <table class="compare-table">
        <caption>Total long-form views still needed to reach 4,000 watch hours, by average view duration.</caption>
        <thead><tr><th scope="col">Average view duration</th><th scope="col">Views still needed for 4,000</th><th scope="col">Views per day over 90 days</th></tr></thead>
        <tbody id="ytTableBody"></tbody>
      </table>
    </div>
  </div>
faqs:
  - q: "How many watch hours do I need for YouTube monetization?"
    a: "For the full YouTube Partner Program tier today: 1,000 subscribers plus 4,000 qualified public watch hours in the last 12 months, or 1,000 subscribers plus 10 million qualified Shorts views in the last 90 days. From 1 February 2027, new applicants need 8,000 qualified watch hours in the last 365 days or 20 million qualified Shorts views in 90 days, still with 1,000 subscribers. Channels already in the program are not affected by the higher entry bar."
  - q: "How are watch hours calculated from views?"
    a: "Watch hours = views × average view duration in minutes ÷ 60. In the default example, 20,000 long-form views a month at 4:00 average view duration add 20,000 × 4 ÷ 60 = 1,333.3 hours a month. With 1,200 hours already counted, the remaining 2,800 hours to 4,000 take about 2.1 months at that pace, and the 6,800 hours to 8,000 take about 5.1 months."
  - q: "Do Shorts watch hours count toward the 4,000 hours?"
    a: "No. Watch time from the Shorts Feed does not count toward the 4,000-hour requirement. Shorts have their own route: 10 million qualified Shorts views in the last 90 days today, rising to 20 million for new applicants from 1 February 2027. Only public long-form watch hours count on the hours route."
  - q: "Where do I find my current watch hours?"
    a: "In YouTube Studio, open Earn to see your official progress toward the Partner Program thresholds — that is the number to enter as current qualified watch hours. For monthly long-form views and average view duration, open Analytics → Content and choose Videos (not Shorts or Live), then read views and average view duration for the last 28 days or a full month."
  - q: "Why might I reach 4,000 later than this calculator says?"
    a: "The 12-month window rolls: hours earned more than 12 months ago stop counting, so a channel whose early hours are expiring must replace them before it gains. This projection assumes your current hours stay counted and your monthly pace holds. Paid-campaign views also do not count as qualified watch hours, and private, unlisted or deleted video hours are removed."
  - q: "Is it better to chase views or average view duration?"
    a: "Mathematically they multiply, so either works — but duration is often cheaper to move. Needing 2,800 more hours takes 84,000 views at 2:00 average duration, 42,000 at 4:00, and only 21,000 at 8:00. Improving hooks and pacing on videos people already click can halve the views required."
  - q: "What about the expanded Partner Program at 3,000 hours?"
    a: "Eligible creators can join the expanded program earlier — 500 subscribers, 3 valid public uploads in the last 90 days, and either 3,000 qualified watch hours in 12 months or 3 million qualified Shorts views in 90 days — for fan funding and Shopping features. Ad and Premium revenue sharing still needs the full 4,000-hour (later 8,000-hour for new applicants) tier."
---

## How to Use the YouTube Watch Hours Calculator

1. **Enter Your Current Qualified Watch Hours:** YouTube Studio → Earn shows your official progress. Use that number, not total watch time from Analytics, because only qualified public long-form hours count.
2. **Enter Subscribers:** The full tier also needs 1,000 subscribers, whichever route you take.
3. **Enter Long-Form Views per Month:** Studio → Analytics → Content → Videos. Exclude Shorts and Live, since Shorts Feed watch time never counts toward the hours bar.
4. **Enter Average View Duration:** Minutes and seconds from the same Analytics view. Then read months and estimated dates for both bars — 4,000 today and 8,000 for new applicants from 1 February 2027 — plus the daily views needed to beat that date change.

<div class="formula-block">Watch hours per month = monthly long-form views × average view duration (minutes) ÷ 60 · Months to target = hours still needed ÷ hours per month</div>

## How the Calculation Works

Everything here is one multiplication and one division. Views tell you how many people started watching; average view duration tells you how long each one stayed. Multiply them and you have watch minutes; divide by 60 for hours.

### Worked Example (the defaults on this page)

**1,200 qualified hours, 650 subscribers, 20,000 long-form views a month, 4:00 average view duration:**

- Hours added per month: 20,000 × 4 ÷ 60 = **1,333.3 hours**
- To 4,000: 2,800 hours left ÷ 1,333.3 = **about 2.1 months**
- To 8,000: 6,800 hours left ÷ 1,333.3 = **about 5.1 months**
- Subscribers: **350 to go** to reach 1,000

The duration lever, for the same 2,800 remaining hours:

| Average view duration | Views still needed | Views per day over 90 days |
|---|---|---|
| 2:00 | 84,000 | 933 |
| 4:00 | 42,000 | 467 |
| 6:00 | 28,000 | 311 |
| 8:00 | 21,000 | 233 |
| 10:00 | 16,800 | 187 |

Rules checked against YouTube Help on 27 December 2026: the current full tier is 1,000 subscribers plus 4,000 qualified public watch hours in the last 12 months, or 10 million qualified Shorts views in 90 days; from 1 February 2027 new applicants need 8,000 qualified watch hours in 365 days or 20 million qualified Shorts views, per YouTube's [Partner Program overview](https://support.google.com/youtube/answer/72851) and its [changes page](https://support.google.com/youtube/answer/12843009). Read the full walkthrough in our [watch hours guide](/guides/how-to-get-4000-youtube-watch-hours/).

## Assumptions & Limitations

- **Rolling window:** qualified hours only count for 12 months. This projection assumes your current hours stay counted; if old hours are expiring faster than you add new ones, your real date is later.
- **Pace holds:** monthly views and average view duration are treated as constant. One viral video or one quiet month moves the date a lot on a small channel.
- **Qualified only:** public long-form hours count. Shorts Feed watch time, paid-campaign views, and hours on private, unlisted or deleted videos do not.
- **Estimate, not eligibility:** YouTube reviews channels after thresholds are met, and policy compliance matters as much as numbers. Studio → Earn is the official progress tracker.
