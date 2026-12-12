# DESIGN.md — My Workouts (v2.5.2)

## Phase 0: Brief
- **Subject:** My Workouts (v2.5.2) by Chathushka Imasara — an ad-free, local-first Android strength, body atlas, and GPS/indoor running tracker built in Flutter & Kotlin (MIT License, Android 8.0+ / minSdk 26).
- **Audience:** Android lifters, runners, and privacy-first F-Droid/open-source athletes seeking fast workout logging without ads, tracking, or subscriptions.
- **Job:** Demonstrate speed, tactile craft, and zero-bloat local privacy within 3 seconds, guiding visitors to inspect the real app flows and download the matching v2.5.2 split APK (`arm64-v8a`, `armeabi-v7a`, `x86_64`) or inspect the source on GitHub.
- **Stack Decision:** Existing Vite + React 19 + TypeScript + Tailwind CSS v4 static app (`base: './'` for zero-config static hosting), enhanced with GSAP (`ScrollTrigger`, `SplitText`) + Lenis on a single unified `gsap.ticker` clock, and Playwright + axe-core for production visual QA.
- **Copy Discipline:** Real, verified features, assets, URLs, and v2.5.2 release details only. No fake testimonials or metrics. No em or en dashes in visible copy. Sentence case, active verbs, and `tabular-nums` for telemetry.

---

## Phase 1: Concept Generation & Selection

### Candidate 1: The Chalkboard & Chronometer (Selected)
- **Territory:** Material / Object from the subject's world.
- **Idea:** The website behaves like a precision mechanical gym stopwatch paired with hand-marked chalk split boards, stepping smoothly through workout sets, active rest countdowns, local GPS routes, body measurements, and release binaries.
- **Signature:** Unified scroll-driven **Session Chronometer Driver** (`src/engine/motionEngine.ts`) paired with an interactive **Active Rest & Android Live Notification Sync** and a scroll-scrubbed **Real App Screen Filmstrip** (`1-welcome.webp` to `4-progress.webp`).
- **Emotion:** Disciplined, crisp, heavy iron precision with zero marketing fluff.
- **Screenshot Frame:** The Hero Stage pairing tight geometric `Space Grotesk` display type, `PermanentMarker` (`MY WORKOUTS`) chalk branding, telemetry coordinates, and the layered Android showcase with its gliding `LiquidPillIndicator` dock.
- **Anchor:** Depends directly on My Workouts' `PermanentMarker-Regular.ttf` branding, v2.5.2 `RestTimerService` live notification teardown sync, and 4-tab `MainShellPage` navigation.
- **Scores:** Originality `5` · Fit `5` · Feasibility `5` · Portability `1` (deeply tied to this exact app).

### Candidate 2: Specimen Ledger
- **Territory:** Formal / Typographic System.
- **Idea:** A Swiss typographic strength ledger presenting every muscle group, set count, and split ABI as an austere monochrome specification sheet.
- **Signature:** Expandable hairline spec rows revealing live telemetry slices.
- **Emotion:** Editorial restraint and authority.
- **Scores:** Originality `4` · Fit `4` · Feasibility `5` · Portability `3`.

### Candidate 3: Telemetry Oscilloscope
- **Territory:** Metaphor.
- **Idea:** Full-bleed biometric waveform field reacting to scroll velocity as heart-rate exertion.
- **Signature:** Shader waveform modulated by scroll progress.
- **Emotion:** Biometric, kinetic, synthetic.
- **Scores:** Originality `3` · Fit `3` · Feasibility `4` · Portability `4`.

### Concept Card
- **Idea:** A matte-black gym stopwatch and hand-lettered training ledger that translates My Workouts' local-first Android speed directly onto the web.
- **Metaphor:** A mechanical chronometer, chalk-marked workout board, and calibrated engineering spec sheet.
- **Signature:** Scroll-synced `SessionChronometer` progress rail + Hero 4-Tab `LiquidPillIndicator` showcase + live synchronized Active Rest Pill & Android Live Notification teardown demo.
- **Emotion:** Immediate tactile focus within the first 3 seconds.
- **Motion verb:** **"Snap like a stopwatch, glide like a weighted track."** Crisp initial detents (`power3.out`), subtle tactile overshoot on interactive targets (`back.out(1.6)`), and weighted horizontal glides on screen tracks.
- **Screenshot:** Opening hero composition with asymmetric editorial typography, live status pulse, real `2-home.webp` / `3-workout.webp` / `4-progress.webp` / `1-welcome.webp` frames, and bottom dock.

---

## Phase 2: Art Direction System

### Palette (Role Tokens)
- **Dark Mode ("Premium Midnight"):**
  - `ground`: `#050506`
  - `surface`: `#101012`
  - `surfaceElevated`: `#18181C`
  - `ink`: `#F7F7F8`
  - `muted`: `#98989F` (WCAG AA+ contrast on `#050506` and `#101012`)
  - `line`: `rgba(255, 255, 255, 0.11)`
  - `accent`: `#E8F54F` (Chalk Volt from onboarding screen)
  - `curtain`: `#0A0A0C`
- **Light Mode ("Crisp Light"):**
  - `ground`: `#F2F2F7`
  - `surface`: `#FFFFFF`
  - `surfaceElevated`: `#F8F8FA`
  - `ink`: `#09090B`
  - `muted`: `#52525B` (WCAG AA+ contrast on `#FFFFFF` and `#F2F2F7`)
  - `line`: `rgba(9, 9, 11, 0.11)`
  - `accent`: `#111113` (with `#E8F54F` badge accents with `#09090B` ink)
  - `curtain`: `#E6E6ED`

### Typography
- **Display Chalk Stamp:** `WorkoutMarker` (`fonts/PermanentMarker-Regular.ttf`) for `MY WORKOUTS` signature wordmark.
- **Architectural Display:** `Space Grotesk` (weights `500`, `600`, `700`) with tight negative display tracking (`-0.035em` on hero `<h1>`, `-0.025em` on `<h2>`).
- **UI & Body Copy:** `Plus Jakarta Sans` (`400`, `500`, `600`, `700`) at `16px–17px` body (`1.55` leading) and `tabular-nums` for timers, distances, and ABI strings.

### Grid, Shape & Rhythm
- **Container:** `max-w-[1200px]`, 12-column grid with `20px–24px` gutters and structural `1px` hairline borders.
- **Shape:** `24px` primary container radius, `16px` nested element radius, `9999px` interactive pills.
- **Motion Clock:** Single `gsap.ticker` driving Lenis smooth scroll and `ScrollTrigger` timelines. Respects `prefers-reduced-motion: reduce` (disables Lenis smooth scroll, intro motion, and scrubs, keeping 100% of content visible immediately).
- **Idle State Decision:** Intentional quiet precision at rest. Only active telemetry beacons (`LivePulseDot` and active countdown timer when running) pulse softly on GPU `transform` + `opacity` when visible on screen and reduced-motion is off.

### Composition Plan (Varied Section Families)
1. **Top Navigation & Chronometer Rail:** Floating pill navbar (`solid` or `frosted` toggleable) + 2px top session progress hairline driven by scroll progress.
2. **Hero Stage (Asymmetric Split):** Left editorial lockup (`<h1>`, metadata coordinates, dual CTAs, F-Droid badge, trust row) + Right layered real-screenshot Android stage with 4-tab `LiquidPillTabs` dock.
3. **Real App Screen Filmstrip (Scrubbed Gallery Strip):** 4-column editorial poster strip showcasing `1-welcome.webp`, `2-home.webp`, `3-workout.webp`, and `4-progress.webp` cleanly side-by-side with optical alignment and zero overlapping UI chrome.
4. **Feature Architecture (Asymmetric Ledger):** Varied 5/7, 12-col split console, 7/5 atlas/telemetry, and horizontal bar layouts. No decorative numbered eyebrow pills above headings.
5. **Make It Yours Lab (Interactive Customizer Bench):** Split left controls / right live preview card demonstrating real theme presets, Material You, Live Pulse dots, 3 launcher icons, Light/Dark, and Frosted Glass blur slider.
6. **Privacy Manifesto Strip:** Open 3-column typographic layout separated by vertical hairline dividers rather than boxed cards.
7. **Download v2.5.2 & Release Sheet:** Full-width release header with `banner.webp`, 3 split-ABI cards, copyable Flutter build terminal, and collapsible `v2.5.2` release notes.
8. **Tech Stack & Colophon Footer:** Architectural spec pills, 4 community cards, and legal/map/font attributions.

### Genericness Test Applied
- Removed radial gradient glow blob behind the hero.
- Removed decorative `01 ·`, `02 ·`, `03 ·` eyebrow tags above every module heading.
- Restricted `backdrop-filter` blur strictly to floating chrome (`FloatingNavbar`, `LiquidPillTabs`) and the user-controlled customizer preview, replacing static card glassmorphism with crisp solid architectural surfaces.
- Stripped all em/en dashes from visible copy and enforced WCAG AA ink contrast across Dark and Light modes.
