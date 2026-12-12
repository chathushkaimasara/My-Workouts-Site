import React, { useEffect, useRef, useState } from 'react';
import { AppScreensSection } from './components/AppScreensSection';
import { DownloadSection } from './components/DownloadSection';
import { FeatureShowcase } from './components/FeatureShowcase';
import { FloatingNavbar } from './components/FloatingNavbar';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { ProgressiveBlurTop } from './components/ProgressiveBlurTop';
import { ThemePlayground } from './components/ThemePlayground';
import { useSiteMotion } from './engine/motionEngine';

export const App: React.FC = () => {
  const [frostedEnabled, setFrostedEnabled] = useState(true);
  const [blurIntensity, setBlurIntensity] = useState(14);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const appRootRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useSiteMotion(appRootRef, progressBarRef);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('dark');
    root.classList.remove('light');
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty('--glass-blur', `${blurIntensity}px`);
  }, [blurIntensity]);

  return (
    <div
      ref={appRootRef}
      className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] selection:bg-[#E8F54F] selection:text-[#09090B]"
    >
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <ProgressiveBlurTop enabled={frostedEnabled} />

      <FloatingNavbar progressBarRef={progressBarRef} />

      <div className="container-lines">
        <main id="main-content" tabIndex={-1}>
          <HeroSection onOpenScreenshot={(idx) => setLightboxIdx(idx)} />
          <AppScreensSection
            activeLightboxIdx={lightboxIdx}
            onOpenLightbox={setLightboxIdx}
            onCloseLightbox={() => setLightboxIdx(null)}
          />
          <FeatureShowcase isDark={true} />
          <ThemePlayground
            frostedEnabled={frostedEnabled}
            onToggleFrosted={() => setFrostedEnabled((prev) => !prev)}
            blurIntensity={blurIntensity}
            onChangeBlurIntensity={setBlurIntensity}
          />
          <DownloadSection isDark={true} />
        </main>

        <FooterSection />
      </div>
    </div>
  );
};

export default App;
