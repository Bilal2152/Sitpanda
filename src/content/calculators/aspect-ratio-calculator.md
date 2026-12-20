---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-grid-2">
        <div class="form-group">
          <label for="arWidth">Original Width</label>
          <div class="input-row">
            <input type="number" id="arWidth" value="1920" min="0" step="any">
            <span class="input-suffix">px</span>
          </div>
        </div>
        <div class="form-group">
          <label for="arHeight">Original Height</label>
          <div class="input-row">
            <input type="number" id="arHeight" value="1080" min="0" step="any">
            <span class="input-suffix">px</span>
          </div>
        </div>
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label for="arSolveFor">Calculate</label>
          <div class="input-row">
            <select id="arSolveFor">
              <option value="height" selected>New height from width</option>
              <option value="width">New width from height</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label for="arTarget">Target Size</label>
          <div class="input-row">
            <input type="number" id="arTarget" value="1280" min="0" step="any">
            <span class="input-suffix">px</span>
          </div>
        </div>
      </div>
      <p class="data-source-note">Works for pixels, centimetres, inches — any unit, as long as width and height use the same one.</p>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Aspect Ratio</div>
      <div class="result-primary-value" id="resArRatio">16:9</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>Decimal Ratio</span><strong id="resArDecimal">1.7778</strong></div>
        <div class="breakdown-row"><span id="resArTargetLabel">New Height (for target width)</span><strong id="resArScaled">1280 × 720</strong></div>
        <div class="breakdown-row"><span>Orientation</span><strong id="resArOrientation">Landscape</strong></div>
      </div>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyArResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetArForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "What is the aspect ratio of 1920 × 1080?"
    a: "Divide both numbers by their greatest common divisor, 120: 1920 ÷ 120 = 16 and 1080 ÷ 120 = 9, so the ratio is 16:9 — the standard widescreen format for HD and 4K video."
  - q: "How do I resize 1920 × 1080 to a width of 1280 without distortion?"
    a: "Keep the ratio: new height = 1280 × 1080 ÷ 1920 = 720. So 1280 × 720 has exactly the same 16:9 shape, just smaller."
  - q: "What aspect ratio should I use for social media?"
    a: "Common choices: 16:9 for YouTube and widescreen video, 9:16 for vertical Reels, Shorts and TikTok, 1:1 for square posts, and 4:5 for portrait feed posts that take up more screen space."
  - q: "Why does my scaled size have decimals?"
    a: "Not every target size divides evenly into the ratio. For example, scaling 16:9 to a width of 1000 gives a height of 562.5. Round to the nearest whole pixel (563) — the distortion is invisible."
---

## How to Use the Aspect Ratio Calculator

1. **Enter the original width and height** of your image, video or screen.
2. **Choose what to calculate:** a new height from a target width, or a new width from a target height.
3. **Enter the target size** and read the scaled dimensions that keep exactly the same shape — no stretching, no squashing.

## Aspect Ratio Formula

<p class="formula-block">Ratio = Width ÷ GCD(Width, Height) : Height ÷ GCD(Width, Height)</p>

<p class="formula-block">New Height = Target Width × Height ÷ Width</p>

### Worked Examples

- **Full HD video:** 1920 × 1080 simplifies by the GCD 120 to **16:9**. Scaling to a 1280 width gives 1280 × 1080 ÷ 1920 = **720**, so 1280 × 720.
- **Vertical video:** 1080 × 1920 simplifies to **9:16**. Scaling to a 540 width gives a height of 540 × 1920 ÷ 1080 = **960**, so 540 × 960 — perfect for a smaller vertical export.
- **Print photo:** A 6000 × 4000 photo is 3:2. Printing it 30 cm wide needs a height of 30 × 4000 ÷ 6000 = **20 cm**, the classic 30 × 20 cm print size.

## Common Aspect Ratios

| Ratio | Typical use | Example sizes |
|---|---|---|
| 16:9 | Widescreen video, YouTube, TVs | 1920 × 1080, 1280 × 720, 3840 × 2160 |
| 9:16 | Vertical video, Reels, Shorts, TikTok | 1080 × 1920, 720 × 1280 |
| 1:1 | Square posts and profile images | 1080 × 1080 |
| 4:5 | Portrait social feed posts | 1080 × 1350 |
| 4:3 | Older TVs, presentations, some tablets | 1024 × 768, 1600 × 1200 |
| 3:2 | DSLR/mirrorless photos, 6×4 prints | 6000 × 4000, 1800 × 1200 |
| 21:9 | Ultrawide monitors, cinematic video | 2560 × 1080, 3440 × 1440 |

## Choosing a Ratio Before You Shoot or Design

Deciding the ratio up front saves painful cropping later. Video intended for both YouTube and vertical feeds is often shot in 4K 16:9 with the subject centred, so a 9:16 crop still works. Photographers printing standard sizes should compose with the print ratio in mind — a 3:2 frame crops noticeably to fit a 4:5 social post, potentially cutting heads or feet. Designers should also think in ratio rather than fixed pixels for responsive layouts: a 16:9 hero image scales cleanly from a phone to a 4K monitor, while an odd ratio like 1000 × 373 forces awkward crops at every breakpoint. When a platform specifies exact pixels, match both the ratio and at least the recommended resolution to avoid upscaling blur.

## Assumptions & Limitations

- Simplification to whole numbers needs whole-number inputs; with decimals the calculator shows the ratio relative to 1 instead.
- Scaled sizes may be fractional. Round to whole pixels for images and video, choosing even numbers for video codecs, which often require them.
- Keeping the ratio avoids distortion but may leave empty bars when fitting into a fixed frame. Cropping to fill is a design choice this calculator does not make for you. For unit conversions while resizing, see the [Unit Converter](/everyday/unit-converter/).
