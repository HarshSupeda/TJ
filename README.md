# Tejendra & Jemini — A Sacred Celebration

A complete responsive wedding invitation, built with Next.js App Router, TypeScript, Tailwind CSS 4, Framer Motion, Three.js and Lenis. All illustrations are original inline SVG; fonts are self-hosted. No API keys, paid assets, image services, database, or runtime external font requests are required.

## Run locally

Use Node.js 22 or later (validated with Node 24) and npm.

```powershell
cd "C:\Users\Harsh Supeda\Desktop\CODEX JEMINI\tejendra-jemini"
npm ci
npm run dev
```

Open http://localhost:3000. Tap the wax seal, then the satin bow. Escape or “Skip introduction” opens the invitation immediately. The footer can replay the opening.

## Production

```powershell
npm run build
npm run start
```

The complete deployable static website is in `out/`. Upload that folder to any static host, or import this project into Vercel with the Next.js preset. For another domain, change `metadataBase` in `src/app/layout.tsx`. The project uses the [documented Next.js static export configuration](https://nextjs.org/docs/app/guides/static-exports).

The Sites deployment is private by default. Its source identity is in `.openai/hosting.json`; credentials are not stored in this project. Private access must be changed separately before the hosted invitation can be shared with guests who lack access.

## Personalize

- Wedding date, maps URL, portrait paths, and event copy: `src/lib/wedding.ts`.
- Put real photographs at `public/images/groom.jpg` and `public/images/bride.jpg`, then set the two portrait values from `null` to `/images/groom.jpg` and `/images/bride.jpg`. Use 4:5 images, ideally 1080 × 1350 or larger. `object-fit: cover` preserves the frames. An image failure exposes the monogram fallback. The optional combined portrait is intentionally omitted until a photograph is supplied.
- Replace the two short portrait captions in `src/components/Invitation.tsx` when personal copy is available.
- Colors, responsive layouts, paper folds, foil, and 3D gates: `src/app/globals.css`. Tailwind 4 theme tokens are configured with `@theme inline`; PostCSS is configured in `postcss.config.mjs`.
- Temple, floral, lotus, bow, crest, pillar, and event illustrations: `src/components/Art.tsx`.
- Calendar file: `public/tejendra-jemini-wedding.ics`. The start is `20270126T063000Z`, exactly noon IST. No ceremony end time is invented. If the date changes, update both this file and the central wedding data.
- Social preview: `public/og-image.png` and its editable SVG source. No real portraits have been fabricated.

The mandir artwork is a decorative interpretation, not a measured architectural reproduction. The venue address is based on the [official BAPS Nadiad page](https://www.baps.org/nadiad). Event dates, venue assignment, and times follow the supplied brief; the application does not verify a booking or event access arrangements.

## Project structure

```text
src/
  app/
    layout.tsx             Metadata, root document and no-JavaScript notice
    page.tsx               App Router entry point
    globals.css            Complete responsive design and Tailwind theme
    fonts.css              Local font-face declarations
  components/
    Invitation.tsx         Reveal, hero, countdown, portraits, events, venue, footer
    Art.tsx                Original SVG illustration system
    Ambient.tsx            Instanced Three.js petals and light motes
  lib/wedding.ts           Editable wedding data and pure countdown function
public/
  fonts/                   Local fonts and license notices
  images/README.txt        Portrait replacement instructions
  favicon.svg
  og-image.svg
  og-image.png
  tejendra-jemini-wedding.ics
scripts/download-fonts.py Optional one-time font asset downloader
tests/invitation.spec.ts   End-to-end functional and responsive tests
.openai/hosting.json       Private Sites deployment configuration
next.config.ts            Static export configuration
postcss.config.mjs         Tailwind PostCSS integration
playwright.config.ts      Browser tests against production output
tsconfig.json             Strict TypeScript configuration
package.json
package-lock.json         Reproducible, pinned dependency tree
```

## Motion, accessibility and performance

Curved petal meshes use one instanced draw call; gold motes use a separate points draw. Mobile starts with 22 petals versus 52 on desktop. Pixel ratio is capped at 1.5, sustained slow frames reduce the active instance count, and animation work pauses in hidden tabs. Pointer movement, scroll velocity, and available device orientation influence the scene. Gyroscope access requiring a browser permission prompt is not requested; touch devices work without sensor access. If WebGL is unavailable, the invitation remains fully usable with its SVG and CSS artwork.

The CSS reveal uses perspective transforms. Framer Motion gives the countdown and artwork depth, while Lenis provides desktop wheel inertia. Touch scrolling remains native. Reduced-motion preferences disable ambient particles and inertial scrolling, remove spatial transitions, and simplify the opening. A floating pause button disables ambient movement, tilt, and parallax. Actual frame rate depends on device/browser capabilities and is not guaranteed to be 60fps on every device.

The opening is a keyboard-accessible modal with focus containment, Escape dismissal, and inert background content. Focus returns to the main invitation heading. Links, calendar download, motion pause, and replay are keyboard accessible. Countdown ticks are not announced every second by screen readers. Portrait labels are explicit placeholders.

## Verification

```powershell
npm run typecheck
npm run build
npm test
```

Tests use an installed Google Chrome via Playwright and start the production static server if necessary. If Chrome is unavailable, install Playwright Chromium with `npx playwright install chromium` and remove `channel: 'chrome'` from `playwright.config.ts`.

Coverage: the full seal → bow → invitation sequence, focus return, ticking timer, all four events, maps target, UTC calendar timestamp, motion pause, replay, Escape, reduced motion, and no horizontal overflow at 360, 390, 430, 768, 1280, and 1920 pixels. Test screenshots are saved in `test-results/` and excluded from source control.

Browser tests run in desktop Chrome with mobile viewport emulation. Physical iOS/Android and real-device GPU performance have not been measured. The shared interactive browser host was unavailable; automated Chrome testing and screenshot inspection were used for verification.
