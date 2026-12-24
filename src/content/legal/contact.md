---
title: "Contact Us"
metaDescription: "Get in touch with SitPanda to report a formula issue, suggest a new calculator, or inquire about partnerships."
lastReviewed: "2026-12-24"
---

Have a suggestion for a new calculator, noticed a rate or formula update we should review, or want to report a bug? Send us a message below or email us directly at **support@sitpanda.com**.

<form id="spContactForm" action="https://formsubmit.co/contact@sitpanda.com" method="POST" novalidate style="max-width:600px;margin:1.5rem 0;display:grid;gap:14px;">
  <input type="hidden" name="_subject" value="SitPanda contact form">
  <input type="hidden" name="_template" value="table">
  <input type="hidden" name="_captcha" value="true">
  <input type="hidden" name="_next" value="https://sitpanda.com/contact/?sent=1">
  <!-- Anti-Spam Honeypot (Hidden from humans, traps automated bots) -->
  <div style="position:absolute;left:-9999px;" aria-hidden="true">
    <label for="spWebsite">Leave this field empty</label>
    <input type="text" id="spWebsite" name="_honey" tabindex="-1" autocomplete="off">
  </div>

  <div>
    <label for="spName" style="display:block;font-weight:600;margin-bottom:4px;">Your Name *</label>
    <input type="text" id="spName" name="name" required minlength="2" maxlength="80" placeholder="e.g., Bilal Ahmad"
      style="width:100%;padding:10px 12px;border:1px solid #CBD5E1;border-radius:8px;font-size:1rem;">
  </div>

  <div>
    <label for="spEmail" style="display:block;font-weight:600;margin-bottom:4px;">Email Address *</label>
    <input type="email" id="spEmail" name="email" required placeholder="you@example.com"
      style="width:100%;padding:10px 12px;border:1px solid #CBD5E1;border-radius:8px;font-size:1rem;">
  </div>

  <div>
    <label for="spTopic" style="display:block;font-weight:600;margin-bottom:4px;">Topic *</label>
    <select id="spTopic" name="topic" style="width:100%;padding:10px 12px;border:1px solid #CBD5E1;border-radius:8px;font-size:1rem;">
      <option value="Calculator Request">Request a New Calculator</option>
      <option value="Rate / Formula Correction">Report a Rate / Formula Correction</option>
      <option value="Bug Report">Report a Technical Bug</option>
      <option value="General Inquiry">General / Advertising Inquiry</option>
    </select>
  </div>

  <div>
    <label for="spMessage" style="display:block;font-weight:600;margin-bottom:4px;">Message * (min. 15 characters)</label>
    <textarea id="spMessage" name="message" rows="5" required minlength="15" maxlength="2000" placeholder="Describe your feedback or calculator idea..."
      style="width:100%;padding:10px 12px;border:1px solid #CBD5E1;border-radius:8px;font-size:1rem;"></textarea>
  </div>

  <div>
    <label for="spSpamCheck" style="display:block;font-weight:600;margin-bottom:4px;">Spam Protection: What is 4 + 3? *</label>
    <input type="number" id="spSpamCheck" required placeholder="Enter number"
      style="width:160px;padding:10px 12px;border:1px solid #CBD5E1;border-radius:8px;font-size:1rem;">
  </div>

  <div id="spFormFeedback" role="alert" style="font-weight:600;font-size:0.95rem;"></div>

  <button type="submit"
    style="width:fit-content;background:#1D4ED8;color:#FFFFFF;border:none;padding:11px 22px;border-radius:8px;font-size:1rem;font-weight:600;cursor:pointer;">
    Send Message
  </button>
</form>

<script>
(function () {
  const form = document.getElementById('spContactForm');
  const feedback = document.getElementById('spFormFeedback');
  if (!form) return;

  if (new URLSearchParams(window.location.search).get('sent') === '1') {
    feedback.style.color = '#15803D';
    feedback.textContent = 'Thanks — your message has been sent. We usually reply within 24 to 48 business hours.';
  }

  form.addEventListener('submit', function (e) {
    feedback.style.color = '#DC2626';

    // 1. Honeypot check
    if (document.getElementById('spWebsite').value.trim() !== '') {
      e.preventDefault();
      return;
    }

    const name = document.getElementById('spName').value.trim();
    const email = document.getElementById('spEmail').value.trim();
    const topic = document.getElementById('spTopic').value;
    const message = document.getElementById('spMessage').value.trim();
    const spamAns = Number(document.getElementById('spSpamCheck').value);

    // 2. Field validation
    if (name.length < 2) {
      e.preventDefault();
      feedback.textContent = 'Please enter your name (at least 2 characters).';
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      e.preventDefault();
      feedback.textContent = 'Please enter a valid email address.';
      return;
    }
    if (message.length < 15) {
      e.preventDefault();
      feedback.textContent = 'Please write a message of at least 15 characters.';
      return;
    }
    if (spamAns !== 7) {
      e.preventDefault();
      feedback.textContent = 'Incorrect anti-spam answer. Please enter 7 for 4 + 3.';
      return;
    }

    // 3. Valid: let the form POST to FormSubmit, which emails it to us.
    feedback.style.color = '#1D4ED8';
    feedback.textContent = 'Sending your message...';
  });
})();
</script>

## Response Time

We review all calculator requests and rate-correction reports within **24 to 48 business hours**.
