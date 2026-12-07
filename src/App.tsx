import React, { useEffect, useState } from 'react';
import { BentoHighlights } from './components/BentoHighlights';
import { DownloadSection } from './components/DownloadSection';
import { FloatingNavbar } from './components/FloatingNavbar';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { PrivacyPromise } from './components/PrivacyPromise';
import { ThemePlayground } from './components/ThemePlayground';

export const App: React.FC = () => {
  const [isDark, setIsDark] = useState(true);
  const [frostedEnabled, setFrostedEnabled] = useState(true);
  const [blurIntensity, setBlurIntensity] = useState(14);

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
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] selection:bg-[#E8F54F] selection:text-black">
      <FloatingNavbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        frostedEnabled={frostedEnabled}
        onToggleFrosted={() => setFrostedEnabled((prev) => !prev)}
      />

      <main>
        <HeroSection isDark={isDark} frostedEnabled={frostedEnabled} />
        <BentoHighlights isDark={isDark} frostedEnabled={frostedEnabled} />
        <ThemePlayground
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          frostedEnabled={frostedEnabled}
          onToggleFrosted={() => setFrostedEnabled((prev) => !prev)}
          blurIntensity={blurIntensity}
          onChangeBlurIntensity={setBlurIntensity}
        />
        <PrivacyPromise isDark={isDark} frostedEnabled={frostedEnabled} />
        <DownloadSection isDark={isDark} frostedEnabled={frostedEnabled} />
      </main>

      <FooterSection isDark={isDark} frostedEnabled={frostedEnabled} />
    </div>
  );
};

export default App;
