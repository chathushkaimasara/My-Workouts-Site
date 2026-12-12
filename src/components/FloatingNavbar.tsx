import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { LINKS } from '../data/appData';

interface FloatingNavbarProps {
  progressBarRef: React.RefObject<HTMLDivElement | null>;
}

const NAV_LINKS = [
  { href: '#screens', label: 'Screens' },
  { href: '#product', label: 'Product' },
  { href: '#customize', label: 'Customize' },
  { href: '#download', label: 'Download' },
];

export const FloatingNavbar: React.FC<FloatingNavbarProps> = ({ progressBarRef }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  // Zero-reflow IntersectionObserver reading-band scroll spy + cheap passive scrollY check
  useEffect(() => {
    let rafId = 0;

    const checkScrolled = () => {
      rafId = 0;
      const isScrolled = window.scrollY > 36;
      setScrolled((prev) => (prev === isScrolled ? prev : isScrolled));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(checkScrolled);
    };

    checkScrolled();
    window.addEventListener('scroll', onScroll, { passive: true });

    const observedIds = ['#top', ...NAV_LINKS.map((l) => l.href)];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            setActiveHref(id === '#top' ? null : id);
          }
        }
      },
      { rootMargin: '-28% 0px -60% 0px', threshold: 0 }
    );

    observedIds.forEach((sel) => {
      const el = document.querySelector(sel);
      if (el) observer.observe(el);
    });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color] duration-200 ${
        scrolled
          ? 'bg-[#050506]/90 md:bg-[#050506]/84 md:backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="relative z-10 w-full h-[2px] overflow-hidden">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-[#E8F54F]"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <div className="relative z-10 px-4 sm:px-8 lg:px-12 py-3.5 sm:py-4">
        <div className="mx-auto max-w-[1640px]">
          <nav
            aria-label="Primary navigation"
            className="flex items-center justify-between gap-6"
          >
            <a
              href="#top"
              className="spring-press inline-flex items-center gap-2.5 py-1 shrink-0"
            >
              <img
                src="images/thumbs/app_icon_dark.png"
                alt=""
                aria-hidden="true"
                width={26}
                height={26}
                className="w-[26px] h-[26px] rounded-[6px] object-cover border border-white/12"
              />
              <span className="font-condensed font-extrabold uppercase tracking-[0.04em] text-[20px] leading-none text-[#F7F7F8]">
                MY WORKOUTS
              </span>
            </a>

            <div className="flex items-center gap-6 sm:gap-8">
              <div className="hidden md:flex items-center gap-7">
                {NAV_LINKS.map((link) => {
                  const isCurrent = activeHref === link.href;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      aria-current={isCurrent ? 'location' : undefined}
                      className={`text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-150 py-1.5 ${
                        isCurrent ? 'text-white' : 'text-white/55 hover:text-white'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
                <a
                  href={LINKS.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55 hover:text-white transition-colors duration-150 py-1.5"
                >
                  GitHub
                </a>
              </div>

              <a
                href="#download"
                className="spring-press shadow-beautiful-sm inline-flex items-center gap-1.5 rounded-[6px] px-4 sm:px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] bg-[#F5F5F7] text-[#09090B] hover:bg-[#E8F54F]"
              >
                <span>Get APK</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle navigation menu"
                className="md:hidden spring-press flex items-center justify-center w-9 h-9 rounded-[6px] border border-white/14 bg-[#0E0E11] text-white cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </nav>

          {mobileMenuOpen && (
            <div className="md:hidden mt-3 gradient-border-panel shadow-beautiful-md rounded-xl p-2 bg-[#0E0E11]/95 backdrop-blur-md">
              <div className="flex flex-col">
                {NAV_LINKS.map((link) => {
                  const isCurrent = activeHref === link.href;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      aria-current={isCurrent ? 'location' : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`px-3.5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-[0.12em] ${
                        isCurrent ? 'bg-white/10 text-white' : 'text-white/75 hover:bg-white/6 hover:text-white'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
                <a
                  href={LINKS.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-[0.12em] text-white/75 hover:bg-white/6 hover:text-white"
                >
                  GitHub
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
