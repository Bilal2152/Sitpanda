---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="engFollowers">Followers / Subscribers</label>
        <div class="input-row"><input type="number" id="engFollowers" value="10000" min="1" step="100"><span class="input-suffix">followers</span></div>
        <input type="range" id="engFollowersSlider" aria-label="Followers slider" min="100" max="1000000" step="100" value="10000">
      </div>
      <div class="form-group">
        <label for="engLikes">Likes</label>
        <div class="input-row"><input type="number" id="engLikes" value="450" min="0" step="1"><span class="input-suffix">likes</span></div>
      </div>
      <div class="form-group">
        <label for="engComments">Comments</label>
        <div class="input-row"><input type="number" id="engComments" value="35" min="0" step="1"><span class="input-suffix">comments</span></div>
      </div>
      <div class="form-group">
        <label for="engShares">Shares</label>
        <div class="input-row"><input type="number" id="engShares" value="15" min="0" step="1"><span class="input-suffix">shares</span></div>
      </div>
      <div class="form-group">
        <label for="engSaves">Saves</label>
        <div class="input-row"><input type="number" id="engSaves" value="20" min="0" step="1"><span class="input-suffix">saves</span></div>
        <p class="data-source-note">Use one post, or add up a week of posts and use the same period every time. Platforms count engagement differently — some include saves and shares, some do not — so keep your own formula consistent.</p>
      </div>
      <div class="form-group">
        <label for="engReach">Reach / Views (optional, 0 if unknown)</label>
        <div class="input-row"><input type="number" id="engReach" value="8000" min="0" step="100"><span class="input-suffix">reach</span></div>
        <p class="data-source-note">From the post insights. Rate by reach answers a different question: of the people who actually saw it, how many acted?</p>
      </div>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Your Engagement Rate</div>
      <div class="result-primary-value" id="resEngVerdict">5.20% engagement rate by followers — 520 engagements on 10,000 followers.</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>Total Engagements</span><strong id="resEngTotal">520 engagements</strong></div>
        <div class="breakdown-row"><span>Rate by Followers</span><strong id="resEngByFollowers">5.20%</strong></div>
        <div class="breakdown-row"><span>Rate by Reach</span><strong id="resEngByReach">6.50%</strong></div>
        <div class="breakdown-row"><span>Likes Share</span><strong id="resEngLikesShare">86.5% of engagements</strong></div>
        <div class="breakdown-row"><span>Comments Share</span><strong id="resEngCommentsShare">6.7% of engagements</strong></div>
      </div>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyEngResult">Copy Result</button>
        <button type="button" class="btn-reset" id="resetEngForm">↺ Reset</button>
      </div>
    </div>
  </div>
  <div class="compare-panel">
    <h3>Where the engagement comes from</h3>
    <p class="compare-sub">Likes are the cheapest action; comments, shares and saves usually signal stronger intent. Watch the mix, not only the headline rate.</p>
    <div class="compare-table-wrap">
      <table class="compare-table">
        <caption>Engagement breakdown by type, as a share of total engagements and of followers.</caption>
        <thead><tr><th scope="col">Type</th><th scope="col">Count</th><th scope="col">Share of engagements</th><th scope="col">Per follower</th></tr></thead>
        <tbody id="engTableBody"></tbody>
      </table>
    </div>
  </div>
faqs:
  - q: "How is engagement rate calculated?"
    a: "Engagement rate by followers = total engagements ÷ followers × 100. In the default example, 450 likes + 35 comments + 15 shares + 20 saves = 520 engagements on 10,000 followers, so 520 ÷ 10,000 × 100 = 5.20%. Rate by reach uses reach instead of followers: 520 ÷ 8,000 × 100 = 6.50%."
  - q: "What is a good engagement rate?"
    a: "There is no honest universal number: benchmarks vary by platform, niche and account size, and platforms define engagement differently. A rate is good when it is rising against your own past posts measured with the same formula, and when comments, shares and saves grow — not only likes. Our engagement rate guide explains how to judge it without invented bands."
  - q: "Should I use followers or reach?"
    a: "Use both, for different questions. Rate by followers compares accounts and tracks your audience quality over time. Rate by reach judges a single post: of the people who saw it, how many acted. A post can have a low follower rate because reach was low, while its reach rate shows the content itself worked."
  - q: "Why do small accounts show higher engagement rates?"
    a: "The denominator is small and early followers are usually friends, family and true fans who interact with almost everything. As an account grows, many followers are casual, so the same content quality produces a lower percentage. Compare yourself with accounts of similar size, and mainly with your own history."
  - q: "Do saves and shares count as engagement?"
    a: "On most platforms yes, and they are often the strongest signals because they cost the viewer more effort than a like. But definitions differ between platforms and analytics tools, which is why this calculator shows each type separately — state which formula you used when you quote a rate."
  - q: "How can I raise my engagement rate honestly?"
    a: "Post content your specific audience saves and shares: useful answers, clear before/after results, and questions people genuinely want to answer. Reply to comments, post when your audience is active, and study your own top posts by reach rate. Avoid engagement bait and bought likes — they inflate the numerator while teaching the algorithm the wrong audience."
---

## How to Use the Engagement Rate Calculator

1. **Enter Followers:** Your follower or subscriber count when the post went out.
2. **Enter Likes, Comments, Shares and Saves:** From the post insights, for one post or a consistent period such as a week.
3. **Enter Reach if you have it:** Then compare rate by followers (audience quality) with rate by reach (how the post itself performed). Leave reach at 0 if unknown.

<div class="formula-block">Engagement rate by followers = (likes + comments + shares + saves) ÷ followers × 100 · Rate by reach = total engagements ÷ reach × 100</div>

## How the Calculation Works

### Worked Example (the defaults on this page)

**10,000 followers, 450 likes, 35 comments, 15 shares, 20 saves, 8,000 reach:**

- Total engagements: 450 + 35 + 15 + 20 = **520**
- Rate by followers: 520 ÷ 10,000 × 100 = **5.20%**
- Rate by reach: 520 ÷ 8,000 × 100 = **6.50%**
- Mix: likes are 86.5% of engagements, comments 6.7% — a healthy post usually grows the comment, share and save shares over time.

Read the full walkthrough in our [engagement rate guide](/guides/what-is-a-good-engagement-rate/), and pair it with the [YouTube Watch Hours Calculator](/everyday/youtube-watch-hours-calculator/) if you are working toward monetization.

## Assumptions & Limitations

- **Definitions differ:** platforms and tools count engagement differently. This calculator uses likes + comments + shares + saves and shows each part, so you can restate it in any platform's terms.
- **No universal benchmark:** we deliberately do not print "good" bands, because they vary by platform, niche and account size. Judge against your own past posts with the same formula.
- **One post is noisy:** a single viral or quiet post swings the rate. Average several posts before deciding anything.
- **Rate is not revenue:** high engagement with the wrong audience earns nothing. Track who is engaging, not only how many.
