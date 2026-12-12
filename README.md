# My Workouts — Official Website

Official product website and landing page for **[My Workouts](https://github.com/chathushkaimasara/My-Workouts)** by Chathushka Imasara.

Built with **Vite**, **React**, **TypeScript**, **Tailwind CSS**, **GSAP**, and **Lenis** in pure Dark Mode, ready for automated deployment on **GitHub Pages**, Cloudflare Pages, or Vercel.

## Architecture

- **Minimal Dark Hero ([HeroSection.tsx](src/components/HeroSection.tsx)):** Flush editorial condensed display typography with `BLOAT.` highlighter accent, mouse-reactive studio parallax, and direct links to GitHub Releases and the [Orion Store](https://rookieenough.github.io/Orion-Data/app/?id=my-workouts).
- **App Screenshots Gallery ([AppScreensSection.tsx](src/components/AppScreensSection.tsx)):** Staggered scroll-parallax gallery and keyboard-accessible fullscreen lightbox for real Android app screenshots.
- **Interactive Product Stage ([FeatureShowcase.tsx](src/components/FeatureShowcase.tsx)):** Hairline index switching cleanly between 5 live instruments:
  - Synchronized **Active Rest Pill + Android Live Notification** teardown demo
  - Multi-provider **GPS & Indoor Running** vector cartography (`OpenStreetMap`, `OSM Humanitarian`, `OpenTopoMap`, `Carto Basemaps`)
  - Sculpted **Body Atlas** (`Male` / `Female`, `Front` / `Back`, `cm` / `in` / `mm` trend delta)
  - **Google Health Connect** heart-rate zone curve & activity telemetry
  - **Jetpack Glance** home widgets & lossless `.json` / optional Google Drive backup
- **Personalization Bench ([ThemePlayground.tsx](src/components/ThemePlayground.tsx)):** 8 theme presets, Material You harmonization toggle, 9 live pulse colors, 3 switchable launcher icons (`Dark`, `Light`, `Legacy`), and adjustable Frosted Glass blur intensity (`2.5σ`–`14.0σ`).
- **Privacy & Release Sheet ([DownloadSection.tsx](src/components/DownloadSection.tsx)):** 3-column typographic privacy guarantee, split-ABI release guide (`arm64-v8a`, `armeabi-v7a`, `x86_64`), Orion Store listing link, GitHub release changelog link, and Flutter build commands.

## GitHub Pages Deployment

The project uses relative asset paths (`base: './'` in `vite.config.ts`), `public/.nojekyll`, and an automated workflow at [.github/workflows/deploy.yml](.github/workflows/deploy.yml). Enable **Settings -> Pages -> Source: GitHub Actions** on the repository to auto-deploy every push to `main`.

## Development & Verification

```bash
npm install
npm run dev
npm run build
```

## License

Website source code is licensed under the MIT License. App assets and `PermanentMarker-Regular.ttf` (Apache License 2.0) belong to their respective copyright holders.
