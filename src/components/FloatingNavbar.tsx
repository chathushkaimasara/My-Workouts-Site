import React, { useState } from 'react';
import { Download, Menu, Moon, Sparkles, Sun, X } from 'lucide-react';

interface FloatingNavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  frostedEnabled: boolean;
  onToggleFrosted: () => void;
}

const NAV_LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#running-tracker', label: 'Running Tracker' },
  { href: '#body-atlas', label: 'Body Atlas' },
  { href: '#customize', label: 'Customize' },
  { href: '#download', label: 'Download' },
];

export const FloatingNavbar: React.FC<FloatingNavbarProps> = ({
  isDark,
  onToggleTheme,
  frostedEnabled,
  onToggleFrosted,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-3 inset-x-0 z-50 px-3 sm:px-5 pointer-events-none">
      <div className="mx-auto max-w-[1120px] pointer-events-auto">
        <nav
          aria-label="Primary navigation"
          className={`flex items-center justify-between gap-2 rounded-full px-3 py-2 border transition-all duration-200 ${
            frostedEnabled ? 'frosted-enabled frosted-surface-nav' : 'solid-surface-nav'
          } ${
            isDark
              ? 'shadow-[0_14px_38px_rgba(0,0,0,0.55)]'
              : 'shadow-[0_10px_30px_rgba(15,23,42,0.08)]'
          }`}
        >
          {/* Left: App Icon + Wordmark + v2.5.2 badge */}
          <a
            href="#top"
            className="flex items-center gap-2.5 pl-1 pr-2 py-0.5 rounded-full spring-press shrink-0"
          >
            <img
              src={isDark ? 'images/thumbs/app_icon_dark.png' : 'images/thumbs/app_icon_light.png'}
              alt="My Workouts app icon"
              width={32}
              height={32}
              className="w-8 h-8 rounded-[10px] object-cover border border-white/10 shadow-sm"
            />
            <span className="font-bold tracking-tight text-sm sm:text-[15px] text-[var(--ink)]">
              My Workouts
            </span>
            <span
              className={`hidden sm:inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums border ${
                isDark
                  ? 'bg-[#E8F54F]/12 text-[#E8F54F] border-[#E8F54F]/30'
                  : 'bg-black/6 text-black border-black/10'
              }`}
            >
              v2.5.2
            </span>
          </a>

          {/* Center Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded-full text-[13px] font-medium transition-colors duration-150 ${
                  isDark
                    ? 'text-white/75 hover:text-white hover:bg-white/8'
                    : 'text-black/70 hover:text-black hover:bg-black/5'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Frosted Glass Toggle Pill */}
            <button
              type="button"
              onClick={onToggleFrosted}
              aria-pressed={frostedEnabled}
              title="Toggle Frosted Glass backdrop blur"
              className={`spring-press hidden sm:inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold border cursor-pointer ${
                frostedEnabled
                  ? isDark
                    ? 'bg-white/15 text-white border-white/25'
                    : 'bg-black/10 text-black border-black/20'
                  : isDark
                    ? 'bg-white/5 text-[#8E8E93] border-white/10 hover:text-white'
                    : 'bg-black/4 text-[#636366] border-black/10 hover:text-black'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Glass</span>
              <span
                className={`inline-block w-1.5 h-1.5 rounded-full ${
                  frostedEnabled ? 'bg-[#E8F54F]' : 'bg-[#8E8E93]/60'
                }`}
              />
            </button>

            {/* Light/Dark Theme Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to Crisp Light theme' : 'Switch to Premium Midnight theme'}
              title={isDark ? 'Switch to Crisp Light theme' : 'Switch to Premium Midnight theme'}
              className={`spring-press flex items-center justify-center w-8 h-8 rounded-full border cursor-pointer ${
                isDark
                  ? 'bg-white/8 text-white border-white/12 hover:bg-white/14'
                  : 'bg-black/5 text-black border-black/10 hover:bg-black/10'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Primary Get APK CTA */}
            <a
              href="#download"
              className={`spring-press inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs sm:text-[13px] font-bold ${
                isDark
                  ? 'bg-white text-black hover:bg-[#E8F54F]'
                  : 'bg-black text-white hover:bg-black/85'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Get APK</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className={`lg:hidden spring-press flex items-center justify-center w-8 h-8 rounded-full border cursor-pointer ${
                isDark
                  ? 'bg-white/8 text-white border-white/12'
                  : 'bg-black/5 text-black border-black/10'
              }`}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div
            className={`lg:hidden mt-2 rounded-3xl p-3 border transition-all ${
              frostedEnabled ? 'frosted-enabled frosted-surface-nav' : 'solid-surface-nav'
            }`}
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3.5 py-2.5 rounded-2xl text-sm font-medium ${
                    isDark ? 'text-white/85 hover:bg-white/8' : 'text-black/85 hover:bg-black/5'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  onToggleFrosted();
                  setMobileMenuOpen(false);
                }}
                className={`mt-1 flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-sm font-semibold border cursor-pointer ${
                  isDark
                    ? 'bg-white/6 border-white/12 text-white'
                    : 'bg-black/5 border-black/10 text-black'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Frosted Glass Mode
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  {frostedEnabled ? 'ON' : 'OFF'}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
