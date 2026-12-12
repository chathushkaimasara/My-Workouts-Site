# My Workouts — Official Website

Official product website and landing page for **[My Workouts](https://github.com/chathushkaimasara/My-Workouts)** (`v2.5.2`) by Chathushka Imasara.

Built with **Vite**, **React**, **TypeScript**, **Tailwind CSS**, **GSAP**, and **Lenis** as a minimalist static application ready for GitHub Pages, Cloudflare Pages, or Vercel.

## Architecture

- **Minimal Poster Hero ([HeroSection.tsx](src/components/HeroSection.tsx)):** Editorial display typography paired with `PermanentMarker-Regular.ttf` branding and an interactive 4-screen dock (`LiquidPillTabs`) displaying real `v2.5.2` screenshots.
- **Interactive Product Stage ([FeatureShowcase.tsx](src/components/FeatureShowcase.tsx)):** Hairline index switching cleanly between 5 live instruments:
  - Synchronized **Active Rest Pill + Android Live Notification** teardown demo
  - Multi-provider **GPS & Indoor Running** vector cartography (`OpenStreetMap`, `OSM Humanitarian`, `OpenTopoMap`, `Carto Basemaps`)
  - Sculpted **Body Atlas** (`Male` / `Female`, `Front` / `Back`, `cm` / `in` / `mm` trend delta)
  - **Google Health Connect** heart-rate zone curve & activity telemetry
  - **Jetpack Glance** home widgets & lossless `.json` / optional Google Drive backup
- **Personalization Bench ([ThemePlayground.tsx](src/components/ThemePlayground.tsx)):** 8 theme presets, Material You harmonization toggle, 9 live pulse colors, 3 switchable launcher icons (`Dark`, `Light`, `Legacy`), and adjustable Frosted Glass blur intensity (`2.5σ`–`14.0σ`).
- **Privacy & Release Sheet ([DownloadSection.tsx](src/components/DownloadSection.tsx)):** 3-column typographic privacy guarantee, split-ABI release guide (`arm64-v8a`, `armeabi-v7a`, `x86_64`), collapsible `v2.5.2` changelog, and Flutter build commands.

## Development & Verification

```bash
npm install
npm run dev
npm run build
```

## License

Website source code is licensed under the MIT License. App assets and `PermanentMarker-Regular.ttf` (Apache License 2.0) belong to their respective copyright holders.
