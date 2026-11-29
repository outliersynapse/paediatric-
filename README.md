# Paediatric Training Solutions — Phase 1

A local, standalone Next.js prototype for private review. It preserves the original logo, purple palette, website imagery and verified source content. It has no connection to the production website, Wix account, booking system, email delivery, analytics or CRM.

## Run locally

Requires Node.js 20.9 or later and npm. Developed and checked with Node.js 24 on Windows.

```powershell
cd D:\paediatric
npm ci
npm run dev
```

Open http://127.0.0.1:3000. Stop the server with Ctrl+C.

```powershell
npm run lint
npm run typecheck
npm run build
npm start
```

The dev and production servers use the same port; stop one before starting the other. If a restricted execution environment prevents Turbopack's local worker processes from starting, run the commands in an ordinary local terminal. No remote font service or runtime image host is required.

## Pages and interactions

- `/`: complete homepage, all eleven requested areas, including navigation and footer.
- `/about-us`: founder biography using the source-provided image and original biography.
- `/training`: all five featured courses plus the remaining sixteen verified catalogue subjects.
- `/medication-management`: complete course detail, learning outcomes, topics, participants, practical learning and conditional assessment/authorisation information.
- `/training/anaphylaxis`, `/training/epilepsy-awareness`, `/training/enteral-feeding`, `/training/asthma-awareness`: explicitly labelled course previews. No invented clinical descriptions.
- Consultancy and contact navigation lead to working homepage sections. Other catalogue subjects lead to the enquiry section with clear enquiry labels.

The form validates required fields and email format, focuses the first invalid field, and displays an explicit demonstration state. It makes no submission request, stores no data and clears input after a valid demonstration. Use sample details. The email links open the user's email client; they do not send anything automatically.

The prototype includes `noindex, nofollow` metadata. This is an indexing preference, not authentication. Keep any future review hosting private.

## Design and maintenance

- Next.js App Router, TypeScript, Tailwind CSS 4, Lucide and a small Motion reveal component.
- Semantic native components are sufficient for this scope; no additional shadcn component dependency was needed.
- `src/data/content.ts`: business content, course catalogue, testimonials and medication detail, separate from presentation.
- `src/components/`: header/mobile navigation, buttons, page sections, form, reveal and footer.
- `src/app/globals.css`: palette, typography, layout, component styling, breakpoints and reduced-motion rules.
- `public/assets/`: original downloaded assets, without logo alteration or generated portraits.

Purple `#7952A3`, soft lavender surfaces, sage and butter accents, dark plum text, Georgia display headings and system sans body text form the reusable design system. The homepage uses alternating editorial compositions, simple course cards and restrained borders. Responsive layouts were checked at 1440, 1024, 768, 390 and 375px.

## Research and review

- [Current website audit](docs/current-website-audit.md)
- [Exact content inventory and source URLs](docs/content-inventory.md)
- [Asset provenance](docs/asset-manifest.json)
- [Design system](docs/design-system.md)
- [Validation report](docs/validation.md)
- [Phase 2 recommendations](docs/phase-2-recommendations.md)
- [Screenshots](qa/screenshots/)

Important source findings: the supplied `/contact-us` is a 404; the current site uses `/contact`. Direct retrieval of Medication Management returned a revised live page while the search index returned an older archive. The prototype uses the live page. Accreditation is individual to Caroline, not an organisation or course endorsement. Source imagery provenance needs owner confirmation before public launch.

## Repeat browser checks

Start the application first, then run:

```powershell
npm run qa:browser
npm run qa:a11y
```

The scripts use the locally installed Chrome at `C:/Program Files/Google/Chrome/Application/chrome.exe`. Adjust `executablePath` in the two scripts if Chrome is installed elsewhere. `QA_URL` can override the default local URL. Browser screenshots and results are written under `qa/`. The scripts verify responsive overflow, page routes, images, mobile menu/Escape, required-field and email validation, demonstration submission, cleared values and browser storage. Axe checks WCAG 2 A/AA, 2.1 AA and 2.2 AA rules on representative desktop/mobile pages. Automated checks do not replace a manual accessibility audit.

## Dependency note

The lockfile records the installed versions. `npm audit --omit=dev` returned zero production advisories. The full audit reported fourteen high-severity entries through one transitive **development-tooling** `picomatch` advisory, including dependent packages; the installed latest release had no patched version available at review time. The full reports are in `docs/dependency-audit.json` and `docs/production-dependency-audit.json`. Review and update tooling when an upstream patch becomes available; no incompatible downgrade was applied.
