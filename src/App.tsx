import React, { useEffect, useRef, useState } from 'react';
import { DownloadSection } from './components/DownloadSection';
import { FeatureShowcase } from './components/FeatureShowcase';
import { FloatingNavbar } from './components/FloatingNavbar';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { ThemePlayground } from './components/ThemePlayground';
import { useSiteMotion } from './engine/motionEngine';

export const App: React.FC = () => {
  const [isDark, setIsDark] = useState(true);
  const [frostedEnabled, setFrostedEnabled] = useState(true);
  const [blurIntensity, setBlurIntensity] = useState(14);

  const appRootRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useSiteMotion(appRootRef, progressBarRef);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [isDark]);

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

      <FloatingNavbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        frostedEnabled={frostedEnabled}
        progressBarRef={progressBarRef}
      />

      <main id="main-content" tabIndex={-1}>
        <HeroSection isDark={isDark} frostedEnabled={frostedEnabled} />
        <FeatureShowcase isDark={isDark} />
        <ThemePlayground
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          frostedEnabled={frostedEnabled}
          onToggleFrosted={() => setFrostedEnabled((prev) => !prev)}
          blurIntensity={blurIntensity}
          onChangeBlurIntensity={setBlurIntensity}
        />
        <DownloadSection isDark={isDark} />
      </main>

      <FooterSection />
    </div>
  );
};

export default App;
