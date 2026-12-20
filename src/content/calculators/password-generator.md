---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="pwLength">Password Length (8–64)</label>
        <div class="input-row">
          <input type="number" id="pwLength" value="16" min="8" max="64" step="1">
          <span class="input-suffix">characters</span>
        </div>
      </div>
      <div class="checkbox-group">
        <label><input type="checkbox" id="pwUpper" checked> Uppercase (A–Z)</label>
        <label><input type="checkbox" id="pwLower" checked> Lowercase (a–z)</label>
        <label><input type="checkbox" id="pwDigits" checked> Numbers (0–9)</label>
        <label><input type="checkbox" id="pwSymbols" checked> Symbols (!@#$…)</label>
        <label><input type="checkbox" id="pwExcludeAmbiguous"> Exclude ambiguous (I, l, 1, O, 0)</label>
      </div>
      <p class="data-source-note">Generated locally in your browser with crypto.getRandomValues. The password is never sent anywhere and never appears in the page URL — share links carry only these settings.</p>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Your Password</div>
      <div class="result-primary-value password-output" id="resPwPassword">—</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>Entropy</span><strong id="resPwEntropy">—</strong></div>
        <div class="breakdown-row"><span>Strength</span><strong id="resPwStrength">—</strong></div>
        <div class="breakdown-row"><span>Character Set</span><strong id="resPwCharset">—</strong></div>
      </div>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="regenPw">↻ Regenerate</button>
        <button type="button" class="btn-copy" id="copyPwResult">📋 Copy Password</button>
        <button type="button" class="btn-reset" id="resetPwForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "Is this password generator safe to use?"
    a: "Yes. Passwords are generated entirely in your browser using crypto.getRandomValues, the operating system's cryptographically secure random source. Nothing is sent to a server, stored, or placed in the page URL — share links contain only the length and character settings, never the password itself."
  - q: "How long should a password be?"
    a: "At least 12 characters for everyday accounts and 16 or more for email, banking and your password manager. Length matters more than complexity: each extra character multiplies the combinations an attacker must try by the size of the character set."
  - q: "What does entropy in bits mean?"
    a: "Entropy measures unpredictability: it is log2 of the number of possible passwords. Because this generator guarantees at least one character of every selected type, the count is slightly smaller than length × log2(character set size): the 16-character, 88-character default has about 103.1 bits, meaning about 2^103 combinations — far beyond brute-force reach. Above 75 bits is strong; above 100 is excellent."
  - q: "Should I exclude ambiguous characters?"
    a: "Only if you will read or type the password by hand, since I, l, 1, O and 0 look alike in many fonts. Excluding them slightly shrinks the character set, so add a character or two of length to compensate."
---

## How to Use the Password Generator

1. **Choose a length** between 8 and 64 characters. 16 is a good default for most accounts.
2. **Pick character types.** All four (uppercase, lowercase, numbers, symbols) gives the largest set — 88 characters — and the most entropy per character. Every generated password is guaranteed to contain at least one character of each selected type, so sites that demand a digit or symbol will accept it. Some websites restrict symbols; untick them if a site rejects your password.
3. **Copy the password** straight into your password manager. Press **Regenerate** for a fresh one; changing any setting also generates a new password.

## Entropy Formula

<p class="formula-block">Entropy (bits) = log₂(number of passwords containing at least one of each selected type)</p>

One character is drawn from each selected type, the remaining positions are filled uniformly at random from the combined set, and the result is shuffled — all using rejection sampling over `crypto.getRandomValues`, so no character is favoured. The entropy figure is the exact log₂ count of that guaranteed-type space (inclusion–exclusion), slightly below the unconstrained length × log₂(set size). `Math.random` is never used — it is predictable and unsuitable for passwords.

### Worked Examples

- **Default settings:** 16 characters from 88 possible characters, with at least one of each type guaranteed, gives ≈ **103.1 bits** of entropy — rated Excellent.
- **Letters and numbers only:** Unticking symbols leaves 62 characters, so 16 characters with each type guaranteed gives ≈ **95.2 bits** — still Strong.
- **Short password warning:** 8 characters from the full 88-character set is only ≈ **50.6 bits** with each type guaranteed. Modern hardware can brute-force that offline, which is why length matters: going from 8 to 16 characters does not double the work for an attacker, it squares it.

## Using Generated Passwords Well

A strong password only helps if it is unique. Credential stuffing attacks reuse email-and-password pairs leaked from one site against hundreds of others, so the same excellent password everywhere is still a single point of failure. Generate a fresh password for every account and store them in a reputable password manager protected by one long passphrase you memorise. Turn on two-factor authentication wherever it is offered, preferring an authenticator app or security key over SMS codes. If a site limits password length or bans symbols, maximise length within its rules instead — a 20-character letters-and-numbers password (about 119 bits) beats a 10-character password with symbols (about 64 bits) every time.

## Assumptions & Limitations

- Every generated password contains at least one character of each selected type (including after excluding ambiguous characters), shuffled into unpredictable positions. The entropy shown accounts for that guarantee exactly, so it reads slightly lower than the unconstrained formula.
- Strength bands are a guide: under 50 bits Weak, 50–74 Fair, 75–99 Strong, 100+ Excellent. Unique passwords per account and two-factor authentication matter as much as raw entropy.
- Never reuse a generated password across sites, and store it in a password manager rather than a notes file. This page cannot recover a password once you leave — generate a new one instead.
