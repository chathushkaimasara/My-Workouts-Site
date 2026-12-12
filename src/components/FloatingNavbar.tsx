import React, { useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';

interface FloatingNavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  frostedEnabled: boolean;
  progressBarRef: React.RefObject<HTMLDivElement | null>;
}

const NAV_LINKS = [
  { href: '#product', label: 'Product' },
  { href: '#customize', label: 'Customize' },
  { href: '#download', label: 'Download' },
];

export const FloatingNavbar: React.FC<FloatingNavbarProps> = ({
  isDark,
  onToggleTheme,
  frostedEnabled,
  progressBarRef,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none">
      {/* Solid top gradient scrim preventing scrolled lines from peeking above/behind pill */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[76px] pointer-events-none"
        style={{
          background: isDark
            ? 'linear-gradient(to bottom, #050506 0%, #050506 32%, rgba(5,5,6,0.72) 74%, rgba(5,5,6,0) 100%)'
            : 'linear-gradient(to bottom, #F2F2F7 0%, #F2F2F7 32%, rgba(242,242,247,0.74) 74%, rgba(242,242,247,0) 100%)',
        }}
      />

      <div className="relative z-10 w-full h-[2px] overflow-hidden">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left"
          style={{
            transform: 'scaleX(0)',
            backgroundColor: isDark ? '#E8F54F' : '#09090B',
          }}
        />
      </div>

      <div className="relative z-10 px-4 sm:px-6 pt-3">
        <div className="mx-auto max-w-[1040px] pointer-events-auto">
          <nav
            aria-label="Primary navigation"
            className={`flex items-center justify-between gap-4 rounded-full px-3.5 py-2 border transition-colors duration-200 ${
              frostedEnabled ? 'frosted-enabled frosted-surface-nav' : 'solid-surface-nav'
            } ${
              isDark
                ? 'shadow-[0_12px_32px_rgba(0,0,0,0.45)]'
                : 'shadow-[0_8px_24px_rgba(9,9,11,0.06)]'
            }`}
          >
            <a
              href="#top"
              className="flex items-center gap-2.5 pl-0.5 pr-2 py-0.5 rounded-full spring-press shrink-0"
            >
              <img
                src={isDark ? 'images/thumbs/app_icon_dark.png' : 'images/thumbs/app_icon_light.png'}
                alt=""
                aria-hidden="true"
                width={28}
                height={28}
                className="w-7 h-7 rounded-[8px] object-cover"
              />
              <span className="font-display font-bold tracking-tight text-sm text-[var(--ink)]">
                My Workouts
              </span>
            </a>

            <div className="hidden md:flex items-center gap-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`text-[13px] font-medium transition-colors duration-150 py-1 ${
                    isDark
                      ? 'text-[var(--ink-muted)] hover:text-white'
                      : 'text-[var(--ink-muted)] hover:text-[#09090B]'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? 'Switch to Crisp Light theme' : 'Switch to Premium Midnight theme'}
                className={`spring-press flex items-center justify-center w-9 h-9 rounded-full border cursor-pointer ${
                  isDark
                    ? 'bg-transparent text-white border-white/14 hover:bg-white/8'
                    : 'bg-transparent text-[#09090B] border-black/14 hover:bg-black/6'
                }`}
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <a
                href="#download"
                className={`spring-press inline-flex items-center gap-1 rounded-full px-4 py-2 text-xs font-bold ${
                  isDark
                    ? 'bg-[#E8F54F] text-[#09090B] hover:bg-[#f2fb7a]'
                    : 'bg-[#09090B] text-white hover:bg-[#27272A]'
                }`}
              >
                <span>Get APK</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle navigation menu"
                className={`md:hidden spring-press flex items-center justify-center w-9 h-9 rounded-full border cursor-pointer ${
                  isDark
                    ? 'bg-transparent text-white border-white/14'
                    : 'bg-transparent text-[#09090B] border-black/14'
                }`}
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </nav>

          {mobileMenuOpen && (
            <div
              className={`md:hidden mt-2 rounded-2xl p-2.5 border ${
                frostedEnabled ? 'frosted-enabled frosted-surface-nav' : 'solid-surface-nav'
              }`}
            >
              <div className="flex flex-col">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                      isDark ? 'text-white/90 hover:bg-white/8' : 'text-black/90 hover:bg-black/5'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
