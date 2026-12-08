/**
 * Contact Form Validation & Submission Handler
 *
 * To enable direct server-side form delivery without an email client,
 * set FORM_ENDPOINT below to your Formspree / Web3Forms / backend URL, e.g.:
 * const FORM_ENDPOINT = 'https://formspree.io/f/your-form-id';
 *
 * When FORM_ENDPOINT is empty, the form validates all inputs and honestly
 * informs the visitor that no backend is configured, offering a one-click
 * mailto link or clipboard copy instead of pretending the message was sent.
 */
(function () {
  const FORM_ENDPOINT = '';
  const TARGET_EMAIL = 'devinshabu25@gmail.com';

  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');
  const submitBtn = document.getElementById('submit-btn');
  const statusBox = document.getElementById('form-status');

  const fields = [
    {
      input: nameInput,
      errorEl: document.getElementById('error-name'),
      validate: (val) => {
        if (!val.trim()) return 'Please enter your name.';
        return '';
      },
    },
    {
      input: emailInput,
      errorEl: document.getElementById('error-email'),
      validate: (val) => {
        const trimmed = val.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!trimmed || !emailPattern.test(trimmed)) {
          return 'Please enter a valid email address.';
        }
        return '';
      },
    },
    {
      input: subjectInput,
      errorEl: document.getElementById('error-subject'),
      validate: (val) => {
        if (!val.trim()) return 'Please enter a subject.';
        return '';
      },
    },
    {
      input: messageInput,
      errorEl: document.getElementById('error-message'),
      validate: (val) => {
        if (!val.trim()) return 'Please enter your message.';
        return '';
      },
    },
  ];

  function showFieldError(field, message) {
    field.input.classList.toggle('is-invalid', Boolean(message));
    field.errorEl.textContent = message;
    field.errorEl.classList.toggle('is-visible', Boolean(message));
  }

  function clearStatus() {
    statusBox.className = 'form-alert';
    statusBox.innerHTML = '';
  }

  function setStatus(type, html) {
    statusBox.className = `form-alert form-alert--${type} is-visible`;
    statusBox.innerHTML = html;
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  fields.forEach((field) => {
    field.input.addEventListener('blur', () => {
      showFieldError(field, field.validate(field.input.value));
    });
    field.input.addEventListener('input', () => {
      if (field.input.classList.contains('is-invalid')) {
        showFieldError(field, field.validate(field.input.value));
      }
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearStatus();

    let isValid = true;
    let firstInvalid = null;

    fields.forEach((field) => {
      const errorMsg = field.validate(field.input.value);
      showFieldError(field, errorMsg);
      if (errorMsg) {
        isValid = false;
        if (!firstInvalid) firstInvalid = field.input;
      }
    });

    if (!isValid) {
      setStatus('error', 'Please review the highlighted fields above before submitting.');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const payload = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      subject: subjectInput.value.trim(),
      message: messageInput.value.trim(),
    };

    // If no backend endpoint is configured, do not pretend the message was sent
    if (!FORM_ENDPOINT) {
      const mailBody = `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`;
      const mailtoHref = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(
        payload.subject
      )}&body=${encodeURIComponent(mailBody)}`;

      setStatus(
        'info',
        `<strong>Ready to send via email:</strong> No server-side form backend is currently configured on this static site, so your message has not been transmitted automatically.<br />
        Use your email app to send directly to <strong>${escapeHtml(TARGET_EMAIL)}</strong>, or copy the message below.
        <div class="form-alert-actions">
          <a href="${mailtoHref}" class="btn btn--accent btn--sm">Open in Email App</a>
          <button type="button" id="copy-inquiry-btn" class="btn btn--secondary btn--sm">Copy Message</button>
        </div>`
      );

      const copyBtn = document.getElementById('copy-inquiry-btn');
      if (copyBtn && navigator.clipboard) {
        copyBtn.addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(`Subject: ${payload.subject}\n${mailBody}`);
            copyBtn.textContent = 'Copied';
          } catch {
            copyBtn.textContent = 'Copy failed';
          }
        });
      }
      return;
    }

    // Backend endpoint configured: submit via fetch
    submitBtn.disabled = true;
    const originalLabel = submitBtn.innerHTML;
    submitBtn.textContent = 'Sending...';

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      form.reset();
      setStatus(
        'success',
        '<strong>Message sent.</strong> Thank you for reaching out. Devin Shabu will respond to your inquiry shortly.'
      );
    } catch (err) {
      setStatus(
        'error',
        `<strong>Unable to send message.</strong> Please try again or email directly at <a href="mailto:${TARGET_EMAIL}" style="text-decoration:underline;">${TARGET_EMAIL}</a>.`
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalLabel;
    }
  });
})();
