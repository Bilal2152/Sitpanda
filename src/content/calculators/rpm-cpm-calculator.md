---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="rpmRevenue">Estimated Revenue (USD)</label>
        <div class="input-row"><span class="input-suffix">$</span><input type="number" id="rpmRevenue" value="120" min="0" step="1"></div>
        <p class="data-source-note">From YouTube Studio → Revenue, for the same period as the views below. Use the same period for both or the RPM is meaningless.</p>
      </div>
      <div class="form-group">
        <label for="rpmViews">Total Views (same period)</label>
        <div class="input-row"><input type="number" id="rpmViews" value="50000" min="1" step="1000"><span class="input-suffix">views</span></div>
        <input type="range" id="rpmViewsSlider" aria-label="Views slider" min="1000" max="1000000" step="1000" value="50000">
      </div>
      <div class="form-group">
        <label for="rpmAdCost">Advertiser Cost (USD, 0 if unknown)</label>
        <div class="input-row"><span class="input-suffix">$</span><input type="number" id="rpmAdCost" value="90" min="0" step="1"></div>
      </div>
      <div class="form-group">
        <label for="rpmImpressions">Ad Impressions (0 if unknown)</label>
        <div class="input-row"><input type="number" id="rpmImpressions" value="30000" min="0" step="1000"><span class="input-suffix">impressions</span></div>
        <p class="data-source-note">CPM is the advertiser side: what ads cost per 1,000 impressions. It cannot be derived exactly from your revenue, because the platform keeps a share — enter ad cost and impressions only if you have them.</p>
      </div>
      <div class="form-group">
        <label for="rpmTarget">Target Income (USD)</label>
        <div class="input-row"><span class="input-suffix">$</span><input type="number" id="rpmTarget" value="1000" min="0" step="50"></div>
      </div>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Your RPM & CPM</div>
      <div class="result-primary-value" id="resRpmVerdict">Your RPM is USD 2.40 per 1,000 views — advertiser CPM is USD 3.00.</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>RPM (You Keep)</span><strong id="resRpmValue">USD 2.40 / 1,000 views</strong></div>
        <div class="breakdown-row"><span>CPM (Advertisers Pay)</span><strong id="resCpmValue">USD 3.00 / 1,000 impressions</strong></div>
        <div class="breakdown-row"><span>Views Needed for Target</span><strong id="resRpmViewsNeeded">416,667 views</strong></div>
        <div class="breakdown-row"><span>Revenue at 100,000 Views</span><strong id="resRpmAt100k">USD 240.00</strong></div>
        <div class="breakdown-row"><span>Revenue at 1,000,000 Views</span><strong id="resRpmAt1m">USD 2,400.00</strong></div>
      </div>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyRpmResult">Copy Result</button>
        <button type="button" class="btn-reset" id="resetRpmForm">↺ Reset</button>
      </div>
    </div>
  </div>
  <div class="compare-panel">
    <h2>Revenue at your current RPM</h2>
    <p class="compare-sub">Same RPM, different view counts. RPM moves with niche, country and season, so treat this as planning maths, not a promise.</p>
    <div class="compare-table-wrap">
      <table class="compare-table">
        <caption>Estimated revenue at the current RPM for different view counts.</caption>
        <thead><tr><th scope="col">Views</th><th scope="col">Estimated revenue</th></tr></thead>
        <tbody id="rpmTableBody"></tbody>
      </table>
    </div>
  </div>
faqs:
  - q: "What is RPM and how is it calculated?"
    a: "RPM is revenue per mille: what you keep per 1,000 views. RPM = estimated revenue ÷ total views × 1,000. In the default example, USD 120 from 50,000 views gives 120 ÷ 50,000 × 1,000 = USD 2.40 RPM. At that RPM, USD 1,000 of income needs about 416,667 views."
  - q: "What is CPM and how is it different from RPM?"
    a: "CPM is what advertisers pay per 1,000 ad impressions: ad cost ÷ impressions × 1,000. USD 90 for 30,000 impressions is USD 3.00 CPM. RPM is your side after the platform share and after counting all views, including views with no ad — so RPM is normally lower than CPM and the two are never interchangeable."
  - q: "Can I calculate CPM from my YouTube revenue?"
    a: "Not exactly. Between advertiser spend and your revenue sit the platform revenue share, views without ads, Premium revenue and adjustments. Anyone converting your RPM into an exact CPM is inventing a number. This calculator only computes CPM from ad cost and impressions you enter."
  - q: "Where do I find revenue and views in YouTube Studio?"
    a: "Studio → Analytics → Revenue shows estimated revenue and RPM for a period; Analytics → Content shows views. Use the same date range for revenue and views, and remember estimated revenue can be adjusted later, so final RPM can shift slightly."
  - q: "Why does RPM change so much between channels?"
    a: "Advertisers pay for audience value: niche, viewer country, language, season and ad formats all move CPM, and RPM follows. Finance and business audiences in high-income countries usually command far higher rates than general entertainment — which is why comparing your RPM with a channel in another niche tells you little."
  - q: "How many views do I need to make USD 1,000?"
    a: "Divide the target by your RPM and multiply by 1,000. At USD 2.40 RPM: 1,000 ÷ 2.40 × 1,000 = 416,667 views. At USD 10 RPM it would be 100,000 views; at USD 1 RPM, a million. Your RPM matters as much as your view count."
---

## How to Use the RPM / CPM Calculator

1. **Enter Estimated Revenue and Views:** Same period for both, from YouTube Studio → Analytics.
2. **Enter Ad Cost and Impressions if you have them:** Only then can CPM be computed honestly. Leave at 0 if unknown.
3. **Enter a Target Income:** See the views needed at your current RPM, plus revenue at 100K and 1M views.

<div class="formula-block">RPM = revenue ÷ views × 1,000 · CPM = ad cost ÷ impressions × 1,000 · Views for target = target ÷ RPM × 1,000</div>

## How the Calculation Works

### Worked Example (the defaults on this page)

**USD 120 revenue, 50,000 views, USD 90 ad cost, 30,000 impressions, USD 1,000 target:**

- RPM: 120 ÷ 50,000 × 1,000 = **USD 2.40 per 1,000 views**
- CPM: 90 ÷ 30,000 × 1,000 = **USD 3.00 per 1,000 impressions**
- Views for USD 1,000: 1,000 ÷ 2.40 × 1,000 = **416,667 views**
- At 100,000 views: **USD 240** · At 1,000,000 views: **USD 2,400**

Read the full walkthrough in our [RPM vs CPM guide](/guides/rpm-vs-cpm-explained/), and check your [engagement rate](/everyday/engagement-rate-calculator/) alongside it — audience quality is what advertisers are paying for.

## Assumptions & Limitations

- **RPM is not CPM:** RPM is your keep per 1,000 views; CPM is advertiser cost per 1,000 ad impressions. Exact CPM cannot be derived from creator revenue.
- **Same period rule:** revenue and views must cover identical dates, or the RPM is fiction.
- **RPM moves:** niche, country, season and formats shift rates month to month. Projections here hold your current RPM constant for planning only.
- **Estimated revenue adjusts:** Studio figures are estimates until finalised, so treat small differences as noise.
