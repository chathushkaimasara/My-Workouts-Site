import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LINKS } from '../data/appData';
import { prefersReducedMotion } from '../engine/motionEngine';

export const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const athleteLayerRef = useRef<HTMLImageElement>(null);
  const spotlightLayerRef = useRef<HTMLDivElement>(null);

  // Smooth self-stopping rAF mouse parallax for the hero athlete & studio rim light
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || prefersReducedMotion()) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.085;
      currentY += (targetY - currentY) * 0.085;

      if (athleteLayerRef.current) {
        athleteLayerRef.current.style.transform = `translate3d(${(-currentX * 32).toFixed(2)}px, ${(-currentY * 22).toFixed(2)}px, 0) scale(1.07)`;
      }
      if (spotlightLayerRef.current) {
        spotlightLayerRef.current.style.transform = `translate3d(${(currentX * 24).toFixed(2)}px, ${(currentY * 18).toFixed(2)}px, 0)`;
      }

      if (Math.abs(targetX - currentX) > 0.002 || Math.abs(targetY - currentY) > 0.002) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startRaf = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = heroEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetX = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
      targetY = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
      startRaf();
    };

    const resetTarget = () => {
      targetX = 0;
      targetY = 0;
      startRaf();
    };

    heroEl.addEventListener('pointermove', onPointerMove, { passive: true });
    heroEl.addEventListener('pointerleave', resetTarget);
    window.addEventListener('blur', resetTarget);

    return () => {
      heroEl.removeEventListener('pointermove', onPointerMove);
      heroEl.removeEventListener('pointerleave', resetTarget);
      window.removeEventListener('blur', resetTarget);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="top"
      className="section-seam relative pt-20 pb-8 sm:pt-28 sm:pb-16 lg:pt-24 lg:pb-16 lg:min-h-[700px] lg:flex lg:items-center px-4 sm:px-8 lg:px-12 border-b border-[var(--border-hairline)] overflow-hidden"
    >
      <div className="mx-auto max-w-[1640px] w-full grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-6 items-center">
        {/* Left: Flush Minimal Editorial Stack + CTA */}
        <div data-scroll-hero="-26" className="lg:col-span-5 relative z-20">
          <h1
            data-intro
            className="font-condensed font-extrabold uppercase text-[54px] sm:text-[84px] lg:text-[98px] xl:text-[108px] leading-[0.89] tracking-[-0.02em] text-[#F7F7F8]"
          >
            Train Heavy.
            <br />
            Zero{' '}
            <span className="relative inline-block px-3 -mx-1">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-2 inset-y-[0.06em] rounded-full bg-[#E8F54F]/25 blur-lg"
              />
              {/* Organic hand-swept paint brush stroke behind BLOAT */}
              <svg
                aria-hidden="true"
                viewBox="0 0 280 116"
                preserveAspectRatio="none"
                className="brush-highlight-stroke pointer-events-none absolute -inset-x-2 -inset-y-1 w-[calc(100%+16px)] h-[calc(100%+8px)]"
              >
                <path
                  d="M16 24 C74 14, 178 9, 266 18 C276 20, 272 29, 258 34 C272 38, 277 49, 263 55 C271 63, 276 79, 259 90 C196 99, 88 103, 18 93 C6 90, 5 77, 17 70 C4 62, 6 47, 20 42 C5 36, 4 27, 16 24 Z"
                  fill="#E8F54F"
                />
                <path
                  d="M238 12 C256 10, 271 12, 279 16 C272 20, 254 20, 240 18 Z M0 83 C9 79, 24 81, 34 86 C21 91, 8 90, 0 83 Z"
                  fill="#E8F54F"
                  fillOpacity="0.72"
                />
              </svg>
              <span className="relative z-10 text-[#09090B]">Bloat.</span>
            </span>
          </h1>

          <p
            data-intro
            className="mt-4 sm:mt-7 text-[15px] sm:text-[16px] leading-[1.6] text-[#B4B4BC] max-w-[430px]"
          >
            A local-first strength, body atlas, and GPS running companion for Android. Fast workout
            logs, live rest timers, and optional Health Connect sync.
          </p>

          <div data-intro className="mt-6 sm:mt-8 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href={LINKS.releasesLatest}
              target="_blank"
              rel="noopener noreferrer"
              className="spring-press shadow-beautiful-sm inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-[6px] bg-[#F5F5F7] text-[#09090B] hover:bg-[#E8F54F] px-3.5 py-3 sm:px-7 sm:py-3.5 text-[11px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.13em]"
            >
              <span>Download APK</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </a>

            <a
              href={LINKS.orionStore}
              target="_blank"
              rel="noopener noreferrer"
              className="spring-press inline-flex items-center justify-center gap-1.5 rounded-[6px] border border-white/18 text-white hover:bg-white/6 px-3.5 py-3 sm:px-5 sm:py-3.5 text-[11px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em]"
            >
              <span>Orion Store</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-75 shrink-0" />
            </a>
          </div>

          <div
            data-intro
            className="mt-4 sm:mt-6 flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 gap-y-1 text-[10.5px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.12em] text-white/50 tabular-nums"
          >
            <span>Android 8.0+</span>
            <span aria-hidden="true">·</span>
            <span>MIT Open Source</span>
            <span aria-hidden="true">·</span>
            <a
              href="#screens"
              className="text-white/75 hover:text-white underline underline-offset-4 py-1"
            >
              Screens
            </a>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <a
              href="#download"
              className="hidden sm:inline text-white/75 hover:text-white underline underline-offset-4 py-1"
            >
              Choose ABI
            </a>
          </div>
        </div>

        {/* Right: Balanced rightward placement inside desktop stage with clean dark breathing margin */}
        <div
          data-scroll-hero="34"
          className="lg:col-span-7 relative flex justify-center lg:justify-end pointer-events-none select-none"
        >
          <div
            data-intro
            className="relative w-full max-w-[390px] sm:max-w-[500px] lg:max-w-[590px] lg:mr-3 xl:mr-8 h-[330px] sm:h-[500px] lg:h-[640px] overflow-hidden"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, rgba(0,0,0,0) 0%, #000 11%, #000 74%, rgba(0,0,0,0) 98%), linear-gradient(to right, rgba(0,0,0,0) 0%, #000 16%, #000 84%, rgba(0,0,0,0) 99%)',
              WebkitMaskComposite: 'source-in',
              maskImage:
                'linear-gradient(to bottom, rgba(0,0,0,0) 0%, #000 11%, #000 74%, rgba(0,0,0,0) 98%), linear-gradient(to right, rgba(0,0,0,0) 0%, #000 16%, #000 84%, rgba(0,0,0,0) 99%)',
              maskComposite: 'intersect',
            }}
          >
            {/* Subtle counter-parallax rim glow behind subject */}
            <div
              ref={spotlightLayerRef}
              aria-hidden="true"
              className="absolute inset-0 will-change-transform"
              style={{
                background:
                  'radial-gradient(circle at 52% 38%, rgba(255,255,255,0.09) 0%, rgba(232,245,79,0.03) 34%, transparent 64%)',
              }}
            />

            <img
              ref={athleteLayerRef}
              src="images/hero-athlete.webp"
              alt="Athlete gripping a heavy 20 kg kettlebell in dark studio lighting"
              width={960}
              height={1707}
              className="w-full h-full object-cover object-[50%_14%] brightness-[0.90] contrast-[1.08] saturate-[0.84] will-change-transform"
              style={{ transform: 'scale(1.07)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
