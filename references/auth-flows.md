# Auth Flows

The login screen is brand theater plus trust. Build the rolled archetype from
`variation-menus.md`, then wire these states and flows. All are mandatory in the
prototype (client-side demo logic is fine).

## States every login must implement

| State | Behavior |
|-------|----------|
| Default | Fields empty, submit enabled, brand present |
| Validating | Inline errors on blur — specific, not "invalid input" |
| Submitting | Button shows spinner + disabled; fields locked |
| Auth error | Non-field banner: "Email or password is incorrect." Never reveal which |
| Forgot password | Link visible under password field or below form |
| Success | Brief confirmation, then redirect (demo: navigate to dashboard.html) |

## Validation microcopy

| Error | Copy |
|-------|------|
| Empty email | Enter your email address |
| Malformed email | Enter a valid email address |
| Empty password | Enter your password |
| Auth failure | Email or password is incorrect |
| Rate limited | Too many attempts. Try again in 5 minutes |
| Network | Couldn't reach the server. Check your connection and retry |

Rules: sentence case, no exclamation marks, no blame ("you entered..."), always
actionable.

## Demo submit handler (prototype)

```javascript
const form = document.querySelector('.login-form');
const btn = form.querySelector('[type="submit"]');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearErrors(form);

  const email = form.email.value.trim();
  const pass = form.password.value;
  if (!email) return showFieldError(form.email, 'Enter your email address');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))
    return showFieldError(form.email, 'Enter a valid email address');
  if (!pass) return showFieldError(form.password, 'Enter your password');

  btn.disabled = true;
  btn.dataset.loading = 'true';
  await new Promise(r => setTimeout(r, 900)); // simulate request
  window.location.href = 'dashboard.html';
});

function showFieldError(input, msg) {
  input.setAttribute('aria-invalid', 'true');
  const err = input.closest('.field').querySelector('.field-error');
  err.textContent = msg;
  err.hidden = false;
  input.focus();
}
function clearErrors(scope) {
  scope.querySelectorAll('[aria-invalid]').forEach(i => i.removeAttribute('aria-invalid'));
  scope.querySelectorAll('.field-error').forEach(e => e.hidden = true);
}
```

## Forgot password flow

Prototype: swap the form panel content in place (no page change):

1. "Forgot password?" click → panel shows single email field + "Send reset link"
2. Submit → success state: "If an account exists for {email}, a reset link is on its
   way." (never confirm account existence)
3. "Back to sign in" link returns

## Two-step archetype (login roll = 5)

- Step 1: email only, large input, "Continue"
- Step 2: password with the entered email shown above as confirmation + "Not you?" link
- Both steps share the brand panel; progress via subtle step indicator

## 2FA screen (include when industry pack has strong trust cues)

Six-digit code input:

```html
<div class="otp" role="group" aria-label="Verification code">
  <input inputmode="numeric" maxlength="1" pattern="[0-9]" aria-label="Digit 1">
  <!-- x6 -->
</div>
```

Auto-advance on input, backspace moves back, paste distributes digits. Resend link
with 30s countdown.

## Brand presence requirements (all archetypes)

- Client logo visible without scrolling
- Brand hue in: panel/texture, focus rings, submit button
- One line of brand voice near the form (tagline or trust line from research —
  "Serving Muscat since 1990", not "Welcome back!")
- Industry pack trust cues where applicable (license number, compliance badge)

## Security theater to avoid

- No fake "military-grade encryption" claims
- No password strength meter on LOGIN (that's registration)
- No CAPTCHA in a prototype
- Never disable paste in password fields
