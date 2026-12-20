---
quickAnswer: "Password strength is measured in bits of entropy: each bit doubles the number of guesses an attacker needs. A random 8-character lowercase password has about 37.6 bits and can fall in seconds to a fast offline attack. A random 12-character alphanumeric password has about 71.5 bits, and SitPanda's default 16 characters from an 88-character set has 103.1 bits (with at least one of each character type guaranteed) — far beyond brute force. Length beats complexity, uniqueness beats both: never reuse a password, use a password manager, and turn on two-factor authentication."
faqs:
  - q: "How many bits of entropy does a password need?"
    a: "Around 70 bits puts a random password beyond practical offline brute force for the foreseeable future, and 80+ bits is comfortable. SitPanda's default — 16 characters drawn from 88 possible characters, with at least one of each type guaranteed — gives 103.1 bits. Below about 50 bits, a determined attacker with leaked password hashes and fast hardware can succeed in hours to days, so short passwords should be treated as already cracked."
  - q: "Is a passphrase better than a random password?"
    a: "For something you must memorise, yes. Five words chosen truly at random from a 7,776-word list give about 64.6 bits; six words give about 77.5 bits, comparable to a strong random password and far easier to type. The catch is 'truly at random' — a famous quote or song lyric is not random and appears in attacker dictionaries."
  - q: "Why is reusing passwords so dangerous?"
    a: "Because breaches are constant and attackers automate 'credential stuffing': trying email-and-password pairs leaked from one site against hundreds of others. A strong password reused everywhere is only as safe as the weakest site storing it. Unique passwords per site, kept in a password manager, contain any single breach to that one account."
  - q: "Do symbols and complexity rules actually help?"
    a: "A little, but length helps more. Adding symbols expands the character set from 62 to 88, worth about 0.5 extra bits per character; adding four more characters at 62 characters is worth about 23.8 bits. Modern NIST guidance favours long passwords and screening against known-breached lists over forced complexity rules and periodic expiry, which mostly push people toward predictable patterns."
---

"Use a strong password" is advice everyone has heard and few can quantify. How strong is strong? Security engineers answer with **entropy**, measured in bits: a password with 40 bits of entropy is one of about 2⁴⁰ equally likely possibilities, and every additional bit doubles the work an attacker must do. This guide explains how entropy is calculated, what the numbers mean in crack time, and why length, randomness and uniqueness matter more than clever substitutions like `P@ssw0rd`. It uses the same maths as SitPanda's [Password Generator](/everyday/password-generator/), whose default settings produce **103.1 bits**.

## The entropy formula

<p class="formula-block">Entropy (bits) = length × log₂(character set size), for a password chosen uniformly at random</p>

Each character multiplies the number of possibilities by the size of the set it was drawn from. Lowercase letters give 26 options (about 4.70 bits per character); adding uppercase gives 52 (5.70 bits); alphanumeric gives 62 (5.95 bits); and a full set with symbols, like the generator's 88 characters, gives 6.46 bits per character. Multiply by length:

| Character set | 8 chars | 12 chars | 16 chars | 20 chars |
| :--- | :--- | :--- | :--- | :--- |
| Lowercase (26) | 37.6 bits | 56.4 bits | 75.2 bits | 94.0 bits |
| Letters (52) | 45.6 bits | 68.4 bits | 91.2 bits | 114.0 bits |
| Alphanumeric (62) | 47.6 bits | 71.5 bits | 95.3 bits | 119.1 bits |
| With symbols (88) | 51.7 bits | 77.5 bits | 103.4 bits | 129.2 bits |

The formula carries a condition that does all the work: **chosen uniformly at random**. A human inventing a password does not choose uniformly — we pick words, names, dates and keyboard patterns, all of which attackers try first. Entropy numbers only describe machine-generated randomness, which is why generators exist.

## What bits mean in crack time

Attackers rarely guess through a login page, where rate limits apply. The dangerous scenario is a leaked database of password hashes, attacked offline on specialised hardware with no rate limit. The table below is **illustrative**: it assumes an average of half the keyspace must be searched, at a fast-hash rate of 10 billion guesses per second. Real rates vary enormously with the hashing algorithm — a slow, modern password hash can cut attacker speed by a factor of a million or more — but the comparison between rows is what matters.

| Random password | Entropy | Illustrative average crack time at 10¹⁰ guesses/sec |
| :--- | :--- | :--- |
| 8 lowercase letters | 37.6 bits | about 10 seconds |
| 8 alphanumeric | 47.6 bits | about 3 hours |
| 12 alphanumeric | 71.5 bits | about 5,100 years |
| 16 chars, 88-char set | 103.4 bits | about 20 trillion years |

The jump from 8 to 12 characters is the difference between an afternoon and geological time. That is the exponential at work: four extra alphanumeric characters multiply the search space by 62⁴, roughly 14.8 million. Conversely, no amount of symbol cleverness rescues a short password — 8 characters from the full 88-character set is still only 51.7 bits.

## Length beats complexity

Compare two ways to strengthen a 12-character alphanumeric password (71.5 bits). Adding symbols to the set raises it to 77.5 bits, a gain of 6 bits. Adding four more alphanumeric characters raises it to about 95.3 bits, a gain of nearly 24 bits — the attacker must do roughly 15 million times more work. Length is simply the stronger lever, which is why modern guidance from NIST (SP 800-63B) emphasises long passwords, allows pasting and password managers, screens new passwords against known-breached lists, and drops the old rituals of forced symbol classes and 90-day expiry that trained users into `Password1!`, `Password2!` and so on.

## Passphrases: entropy you can remember

For the few passwords you must type from memory — your password-manager master password, your device login — a passphrase of random words is the practical option. Drawing words uniformly from a 7,776-word list (the classic Diceware list) gives about 12.92 bits per word: four words ≈ 51.7 bits, five ≈ 64.6 bits, six ≈ 77.5 bits. Six random words match a 12-character symbol-rich password and are far easier to remember and type. The randomness is non-negotiable, though: words you choose yourself, or a line from a song, collapse the entropy because attackers' dictionaries contain exactly those phrases. Generate the words, then memorise the result — not the other way round.

## The threats entropy does not solve

Entropy defends against guessing. It does nothing against the three ways accounts actually fall. **Reuse:** credential stuffing replays leaked email-password pairs across sites automatically, so one breached forum can unlock your email, banking and shopping if the password is shared. **Phishing:** a convincing fake login page collects whatever you type, however many bits it has. **Malware and session theft:** a compromised device reads keystrokes or steals logged-in sessions directly. The defences are correspondingly different: a **unique password per site** stored in a password manager, **two-factor authentication** (authenticator app or hardware key where possible) so a stolen password alone is insufficient, and scepticism toward login links arriving by message or email.

## A practical setup

1. **Install a password manager** and protect it with a long passphrase (six random words) plus two-factor authentication.
2. **Generate every other password** — 16 characters from the full set, like the [Password Generator](/everyday/password-generator/) default, gives 103.1 bits and costs you nothing to remember because the manager does.
3. **Never reuse**, especially email, banking and the manager itself; change any password that appears in a breach notification.
4. **Turn on two-factor authentication** everywhere it is offered, preferring authenticator apps or hardware keys over SMS.
5. **Ignore complexity theatre** — if a site forces symbols or a short maximum length, comply minimally there and compensate with uniqueness and 2FA.

SitPanda's generator runs entirely in your browser using cryptographic randomness (`crypto.getRandomValues`); the password is never sent anywhere and never appears in the page URL. Generate one, save it in your manager, and let the bits do their work.

## Sources

The formulas, thresholds and methods above follow these references:

- [NIST SP 800-63B — Digital Identity Guidelines: Authentication](https://pages.nist.gov/800-63-3/sp800-63b.html) — U.S. National Institute of Standards and Technology guidance favouring length, breached-password screening and against forced complexity/expiry.
- [Cybersecurity and Infrastructure Security Agency (CISA)](https://www.cisa.gov/) — U.S. government guidance on strong unique passwords, password managers and multi-factor authentication.
- [U.S. Federal Trade Commission (FTC)](https://www.ftc.gov/) — consumer guidance on account security and avoiding password reuse.
