# Jemini & Tejendra — A Sacred Celebration

A complete responsive wedding invitation, built with Next.js App Router, TypeScript, Tailwind CSS 4, Framer Motion, Three.js and Lenis. All illustrations are original inline SVG; Google font assets are downloaded by Next.js during the production build and served locally. No API keys, paid assets, image services, database, or runtime external font requests are required.

## Run locally

Use Node.js 22 or later (validated with Node 24) and npm.

```powershell
cd "C:\Users\Harsh Supeda\Desktop\CODEX JEMINI\tejendra-jemini"
npm ci
npm run dev
```

Open http://localhost:3000. Tap the envelope, scroll downward, swipe upward, or press Space, Enter, or Arrow Down; the ribbon and gates open automatically. Escape opens the invitation immediately; Skip introduction is available before the sequence starts. The footer can replay the opening.

## Production

```powershell
npm run build
npm run start
```

The complete deployable static website is in `out/`. Upload that folder to any static host, or import this project into Vercel with the Next.js preset. For another domain, change `metadataBase` in `src/app/layout.tsx`. The project uses the [documented Next.js static export configuration](https://nextjs.org/docs/app/guides/static-exports).

The Sites deployment is private by default. Its source identity is in `.openai/hosting.json`; credentials are not stored in this project. Private access must be changed separately before the hosted invitation can be shared with guests who lack access.

## Personalize

- Wedding date, maps URL, portrait paths, and event copy: `src/lib/wedding.ts`.
- The existing real photographs at `public/images/groom.jpeg` and `public/images/bride.jpeg` are preserved. Replace those files or update the paths in the central wedding data. Use 4:5 images, ideally 1080 × 1350 or larger. `object-fit: cover` preserves the frames. An image failure exposes the monogram fallback. The optional combined portrait is intentionally omitted until a photograph is supplied.
- Parent attributions are in `src/lib/wedding.ts` and appear in both the hero and portraits. Optional short captions remain in `src/components/Invitation.tsx`.
- Colors, responsive layouts, paper folds, foil, and 3D gates: `src/app/globals.css`. Tailwind 4 theme tokens are configured with `@theme inline`; PostCSS is configured in `postcss.config.mjs`.
- Temple, floral, lotus, crest, pillar, and event illustrations: `src/components/Art.tsx`.
- Music: both languages use the recording of “Lover” at `public/audio/Lover.mp3`. The opening gesture starts one looping player with a two-second fade. Changing languages only updates the control labels.
- The complete invitation is at `/`. Share `/short/` for the envelope-only reveal, Ganesh blessings and a compact schedule with map links. Both versions show the swipe cue after each page reload.
- Personalized invitations: append `?guest=Patel+Family` to the invitation URL. The aliases `to` and `name` also work with Unicode names.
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
    Invitation.tsx         Reveal, hero, countdown, portraits, events, both venues, footer
    Art.tsx                Original SVG illustration system
    CeremonyArt.tsx        Detailed ceremony illustrations and corner filigree
    SilkRibbon.tsx         Layered woven-satin SVG with continuous path morphs
    Opening.tsx            Guarded single-click cinematic timeline
    WeddingAudio.tsx       Gesture-triggered looping audio and controls
    Ambient.tsx            Instanced Three.js petals and light motes
  lib/wedding.ts           Editable wedding data and pure countdown function
public/
  fonts/                   Local fonts and license notices
  images/                  Existing photographs and replacement instructions
  audio/README.txt         Music file placement instructions
  favicon.svg
  og-image.svg
  og-image.png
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

Custom tapered, cupped, softly notched petal BufferGeometry meshes use one instanced draw call; gold motes use a separate points draw. Mobile starts with 31 petals versus 73 on desktop, about 40% more than the previous release. Distribution is edge-weighted, with radial translucent shading, flutter and a four-second gentle arrival shower. Pixel ratio is capped at 1.5, sustained slow frames reduce the active instance count, and animation work pauses in hidden tabs. Pointer movement, scroll velocity, and available device orientation influence the scene. Gyroscope access requiring a browser permission prompt is not requested; touch devices work without sensor access. If WebGL is unavailable, the invitation remains fully usable with its SVG and CSS artwork.

The CSS reveal uses perspective transforms. Framer Motion gives the countdown and artwork depth, while Lenis provides desktop wheel inertia. Touch scrolling remains native. Reduced-motion preferences disable ambient particles and inertial scrolling, remove spatial transitions, and simplify the opening. The ambient loop stops in hidden tabs and respects the system’s reduced-motion preference. Actual frame rate depends on device/browser capabilities and is not guaranteed to be 60fps on every device.

The opening is a keyboard-accessible modal with focus containment, Escape dismissal, and inert background content. Focus returns to the main invitation heading. Links, audio controls, motion pause, and replay are keyboard accessible. Countdown ticks are not announced every second by screen readers. Real portraits have monogram fallbacks if their image files are missing.

## Verification

```powershell
npm run lint
npm run typecheck
npm run build
npm test
```

Tests use an installed Google Chrome via Playwright and start an isolated production static server at http://localhost:3107. If Chrome is unavailable, install Playwright Chromium with `npx playwright install chromium` and remove `channel: 'chrome'` from `playwright.config.ts`.

Coverage: the single-click seal to automatic bow to gates sequence, rapid double-click safety, reduced-motion timing, focus return, ticking timer, measured hero/artwork clearance, both exact venue links, all event maps, parent names, ceremony timelines, absence of calendar links, audio autoplay/fade/loop/play/pause with a silent test fixture, missing-song fallback, and no horizontal overflow at 360, 390, 430, 768, 1280, and 1920 pixels.

Browser tests run in desktop Chrome with mobile viewport emulation. Physical iOS/Android and real-device GPU performance have not been measured. The shared interactive browser host was unavailable; automated Chrome testing and screenshot inspection were used for verification.

The hero artwork now participates in document flow, with a 48px desktop / 40px mobile margin below the timing block. Celebration cards use double borders, corner filigree, arched illustration panels and bilingual ceremony schedules. Both venue cards stack on phones. All directions links use the two venue URLs in the wedding data. The calendar feature and its public file have been removed.

The countdown targets 26 January 2027 at 11:00 AM IST (Hast Melap); Jaan Aagman is at 9:00 AM. Gujarati calendar labels are supplied by the family. The automatic opening includes a 0.7-second tension release, 1.8-second physical bow untying, and 2.8-second gate reveal. No secondary audio or synthesized sound effects are used.

The language pill switches between English and Gujarati and remembers the selection on the guest’s device. Edit guest-facing translations in src/lib/language.ts and ceremony data in src/lib/wedding.ts. A scroll gesture that encounters an audio autoplay restriction retries playback on the next tap.
