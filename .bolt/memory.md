# Project memory

## Product intent & audience

- CO2 skin resurfacing landing page for Seamless Health (seamlesshealth.ca), a medical/aesthetic clinic.
- Primary conversion: e-book lead magnet (first name, email, optional phone) feeding follow-up on treatment bookings.
- Reference brand assets: clinic video ad (Google Drive) and existing treatment page — branding/colors must be followed strictly.

## Brand personality & voice

- Professional, clinical, trustworthy; benefit-driven but medical-grade tone.
- Headline style: concise claims ("One treatment. Multiple skin concerns.").

## Visual design & UX direction

- Brand colors (from Seamless Health site): navy `#102341` primary, signature lime green `#A6CE39` accent/CTA.
- Font: Poppins.
- Uses the clinic's real logo and before/after treatment photos.
- Layout: single landing page — hero with video + CTA, benefits, about, downtime timeline, 4-step treatment experience, pricing (starting $1,200), FAQ, e-book form section, branded footer with accreditations, call button, copyright.
- CTAs: prominent green buttons ("Download the Free E-Book").

## Decisions, constraints & rationale

- E-book form submissions stored in a `ebook_leads` database table (migration created) for lead follow-up.
- Post-submit UX: personalized "You're all set" confirmation showing the clinic phone number (no instant download yet).
- E-book cover uses a treatment photo placeholder until a designed PDF is provided.
- Branding copied strictly from the reference page per user request.
- Vite + React; app code at `src/` via `@/` alias; Tailwind + lucide-react per project conventions; database skill used for persistence.

## Open questions & assumptions

- Real e-book PDF/cover asset not yet available — needs to be supplied, then wire instant download after signup.
- Phone number shown in confirmation assumed to be the clinic's official number — verify.
- Video hosting: currently using Google Drive embed; may need a self-hosted copy for reliability.