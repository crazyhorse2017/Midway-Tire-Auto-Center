# Midway Tire & Auto Center

Responsive React, TypeScript, and Tailwind CSS website for Midway Tire & Auto Center in Rockville, Maryland.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`; preview it with `npm run preview`.

## Current pages

- `/` — home, service overview, published offers, nine hand-picked Google review links, and visit information
- `/services` — service categories listed on the current business website
- `/tires` — tire and wheel information
- `/about` — business overview
- `/reviews` — link to the current Google Business listing
- `/contact` — phone, email, address, and published hours
- `/appointment` — handoff to the existing LeadConnector service-request form

The old `/form.html` address remains an alias for `/appointment`.

## Phase 1: discovery findings

- The repository now contains a Vite/React/TypeScript SPA. It did not contain the original exported `index.html` and `form.html` when this audit began. They are not present in the Git history, so an untouched local copy of that earlier export cannot be restored from this repository.
- The public business site was reviewed at `https://midwaytireofrockville.com/`. Its navigation and most of its content are currently delivered as one long page. Its public service-request CTA points to a LeadConnector/HighLevel-hosted form at `https://link.midwaytireofrockville.com/widget/form/SSJQXhkgPNIkbWGFAFLU`.
- The hosted form is reachable and contains vehicle/service fields plus repair authorization, diagnosis, shop-supplies, storage, and payment terms. Its HTTP response did not include `X-Frame-Options` or a Content-Security-Policy header, but an embedded submission flow and owner notifications were not tested. The redesign therefore keeps the provider handoff instead of replacing it with a custom form.
- The prior local SQLite endpoint accepted requests but did not notify the business or provide staff access. It has been removed; no customer submissions are retained by this redesign. Submitting through the third-party form was not tested because that could create a real business request.
- The original export was not recoverable, so its HTML is not used as a local baseline. The currently published logo was saved locally. A generic-looking hero image was not carried forward; genuine shop photography is still needed.
- The prior redesign contained hard-coded review excerpts and abbreviated attributions, a rating, and business claims about certifications, ownership, and time in business. Review excerpts and unverified claims are not reproduced. The homepage now links to nine user-selected Google reviews; the reviews page continues to link to the business listing.
- The published contact page gives conflicting street-address formats. Public hours and promotions are carried with explicit “published online”/“confirm with the shop” context. The email in the business configuration comes from the project brief; the business should verify it before launch.
- The prior form/API did not establish current appointment availability, create confirmed bookings, or send notifications. This implementation does not claim that a form submission is a confirmed appointment.

## Implementation plan and remaining checks

1. Establish a separate baseline. **Blocked:** the original export is absent from both the worktree and Git history. The current public site and hosted form are documented above as references, not represented as the original files.
2. Organize customer information into concise pages and centralize business details. **Implemented** for Home, Services, Tires, About, Reviews, Contact, and service-request handoff.
3. Use the existing booking provider without losing its service terms. **Implemented** as an explicit handoff. Provider submission, notifications, iframe support, and customizability still require account-owner confirmation/testing.
4. Verify business data and claims with the owner before launch. **Outstanding:** correct street address, email, hours, active promotion terms/expiry, service catalog, payment policy, and any certifications/ownership/experience claims.
5. Add genuine business photography and confirm permission for identifiable people or vehicles. **Outstanding:** no verified original shop/staff photos were available in the repository.
6. Test all routes and interactions at desktop, tablet, and mobile sizes; complete keyboard, screen-reader, contrast, and production-hosting checks. Build validation is run locally; a full assistive-technology and browser matrix has not yet been performed.

## Launch dependencies

- Confirm the contact details and promotions before publishing.
- Confirm that LeadConnector still receives requests and notifies the intended staff. Do not announce successful booking until that flow has been tested by the account owner.
- Confirm deployment hosting, canonical domain behavior, and whether the production host serves Vite’s static output with SPA route fallback.
- Add approved shop photography and any verified credentials/reviews only after receiving confirmation and usage permission.
