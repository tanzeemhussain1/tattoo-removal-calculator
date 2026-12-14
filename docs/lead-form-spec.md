# /find-a-clinic lead form: spec (DRAFT, not live)

Status: prepared in advance, December 13, 2026. Nothing here is deployed. Go live only after the owner approves and the open decisions below are settled.

## Goal
Validate demand: do visitors want local clinic quotes after seeing their estimate? Measure form submissions per 100 calculator completions, by city/state.

## Placement
1. Primary: /find-a-clinic, a form below the "What to ask every clinic" list.
2. Secondary (later, only if the primary form gets use): a quiet text link under the calculator result card, "Get exact local quotes (free)", linking to /find-a-clinic?size=...&state=... . No pop-ups, no gated results. The estimate stays free and fully visible without any signup.

## Fields (keep to the minimum)
| Field | Type | Required | Note |
|---|---|---|---|
| ZIP code | text, 5 digits | yes | Used only to match nearby clinics |
| Tattoo size | select (same 5 sizes as calculator) | yes | Prefilled from the calculator when linked |
| Ink colors | checkboxes | no | Prefilled when linked |
| Email | email | yes | |
| Phone | tel | no | Optional; say clinics may call or text |
| Consent | checkbox, unchecked by default | yes | Text below |
| Honeypot | hidden text | no | Reject if filled (basic spam control) |

Do NOT collect: name, photos of the tattoo, health information, skin condition, date of birth. Not needed, and they raise the privacy burden.

## Consent text (checkbox label)
> I agree to be contacted about tattoo removal quotes, and I agree that tattooremovalcalculator.com may share my ZIP code, tattoo details and contact information with tattoo removal clinics near me. See the [Privacy Policy](/privacy-policy). This is not medical advice and I am not obligated to book anything.

Under the button: "Free. We are not a clinic. Clinics set their own prices."

## Disclosure
If any clinic pays or gives a referral fee for leads, the page must say so near the form, and sponsored listings stay marked "Sponsored" (existing site rule). Suggested line: "Clinics may pay us for referrals, which does not change your estimate."

## Privacy Policy changes (replace the sentence "we do not ask for your name or email ... do not store your answers")
Keep the calculator statement (answers stay in the browser), then add:

> **Clinic quote requests.** If you choose to submit the "Request quotes" form, we collect your ZIP code, tattoo size, ink colors (optional), email address and, if you provide it, phone number. We use it to pass your request to tattoo removal clinics near you and to understand demand. We share it only with clinics we send your request to, and with the service providers that store or deliver it for us. We do not sell it to data brokers. We keep requests for up to 12 months, then delete them, and you can ask us to delete yours earlier at the contact address below. Submitting the form is optional; the calculator works without it.

Also review: California section (right to know/delete, now applicable), and the "we collect very little" sentence.

## Storage options (owner decides)
| Option | Pros | Cons |
|---|---|---|
| A. Form posts to a Next.js route handler that emails each lead to the owner (Resend / similar) | Simplest, no database, easy to forward to clinics manually | Email provider account and sender-domain setup; no dashboard |
| B. Route handler writes to Vercel-connected Postgres/KV | Queryable, can count by city | Adds a database and a data-retention job |
| C. Third-party form service (Formspree etc.) | Fastest | Extra processor to name in the policy |

Recommendation: A for the validation phase (expected volume is tiny).
Every option needs the account/API key created by the owner. I will not create accounts or handle keys without an explicit go-ahead in chat.

## Anti-spam and tracking
- Honeypot field plus simple rate limit per IP.
- GA4 event `lead_submit` (no PII in the event).
- Thank-you state on the same page, no redirect.

## Open decisions for the owner
1. Storage option (A/B/C) and which email address receives leads.
2. Confirm the contact address. hello@tanzeemhussain.com is still unconfirmed.
3. Whether a named reviewer/legal check of the privacy text is wanted before launch.
4. Go-live trigger. Suggested: weeks 3-4, once the pages rank and there is real traffic.
