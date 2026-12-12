import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LINKS, REAL_SCREENSHOTS } from '../data/appData';
import { prefersReducedMotion } from '../engine/motionEngine';

interface HeroSectionProps {
  onOpenScreenshot: (index: number) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenScreenshot }) => {
  const heroRef = useRef<HTMLElement>(null);
  const athleteLayerRef = useRef<HTMLImageElement>(null);
  const spotlightLayerRef = useRef<HTMLDivElement>(null);
  const screensLayerRef = useRef<HTMLDivElement>(null);

  // Smooth self-stopping rAF mouse parallax for the hero athlete & layered planes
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
        spotlightLayerRef.current.style.transform = `translate3d(${(currentX * 26).toFixed(2)}px, ${(currentY * 20).toFixed(2)}px, 0)`;
      }
      if (screensLayerRef.current) {
        screensLayerRef.current.style.transform = `translate3d(${(currentX * 14).toFixed(2)}px, ${(currentY * 10).toFixed(2)}px, 0)`;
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

  // Show Workout & Progress screens directly at Hero (indices 1 & 2 in REAL_SCREENSHOTS)
  const heroBackScreen = REAL_SCREENSHOTS[2];
  const heroFrontScreen = REAL_SCREENSHOTS[1];

  return (
    <section
      ref={heroRef}
      id="top"
      className="section-seam relative pt-24 pb-14 sm:pt-28 sm:pb-20 lg:pt-24 lg:pb-16 lg:min-h-[700px] lg:flex lg:items-center px-4 sm:px-8 lg:px-12 border-b border-[var(--border-hairline)] overflow-hidden"
    >
      <div className="mx-auto max-w-[1640px] w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
        {/* Left: Wide Editorial Stack + CTA */}
        <div data-scroll-y="-34" className="lg:col-span-5 relative z-20">
          <h1
            data-intro
            className="font-condensed font-extrabold uppercase text-[62px] sm:text-[84px] lg:text-[96px] xl:text-[104px] leading-[0.87] tracking-[-0.02em] text-[#F7F7F8]"
          >
            Train Heavy.
            <br />
            Zero Bloat.
          </h1>

          <p
            data-intro
            className="mt-6 sm:mt-8 text-[15px] sm:text-[16px] leading-[1.62] text-[#B4B4BC] max-w-[400px]"
            style={{ textIndent: '2.75rem' }}
          >
            A local-first strength, body atlas, and GPS running companion for Android. Fast workout
            logs, live rest timers, and optional Health Connect sync.
          </p>

          <div data-intro className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={LINKS.releasesLatest}
              target="_blank"
              rel="noopener noreferrer"
              className="spring-press shadow-beautiful-sm inline-flex items-center gap-2 rounded-[6px] bg-[#F5F5F7] text-[#09090B] hover:bg-[#E8F54F] px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em]"
            >
              <span>Download v2.5.2 APK</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href="#screens"
              className="inline-flex items-center gap-1.5 px-3 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/75 hover:text-white underline underline-offset-4"
            >
              <span>App Screens</span>
            </a>
          </div>

          <div
            data-intro
            className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] uppercase tracking-[0.12em] text-white/45 tabular-nums"
          >
            <span>v2.5.2</span>
            <span aria-hidden="true">·</span>
            <span>Android 8.0+</span>
            <span aria-hidden="true">·</span>
            <span>MIT Open Source</span>
            <span aria-hidden="true">·</span>
            <a
              href="#download"
              className="text-white/75 hover:text-white underline underline-offset-4 py-1"
            >
              Choose ABI
            </a>
          </div>
        </div>

        {/* Center-Bottom Staggered App Screens Anchor (scroll-y outer wrapper separated from data-intro) */}
        <div
          data-scroll-y="-18"
          className="lg:col-span-2 relative z-30 flex items-end justify-start lg:justify-center lg:self-end lg:pb-6"
        >
          <div data-intro>
            <div ref={screensLayerRef} className="flex items-end gap-2.5 will-change-transform">
            <button
              type="button"
              onClick={() => onOpenScreenshot(1)}
              aria-label={`Preview ${heroFrontScreen.title} screenshot`}
              className="spring-press gradient-border-panel shadow-beautiful-lg group relative w-[86px] sm:w-[96px] aspect-[463/1012] rounded-xl overflow-hidden bg-[#0E0E11] cursor-pointer"
            >
              <img
                src={heroFrontScreen.src}
                alt={heroFrontScreen.title}
                width={heroFrontScreen.width}
                height={heroFrontScreen.height}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </button>
            <button
              type="button"
              onClick={() => onOpenScreenshot(2)}
              aria-label={`Preview ${heroBackScreen.title} screenshot`}
              className="spring-press gradient-border-panel shadow-beautiful-lg group relative w-[74px] sm:w-[82px] aspect-[463/1008] rounded-xl overflow-hidden bg-[#0E0E11] mb-3 opacity-85 hover:opacity-100 cursor-pointer"
            >
              <img
                src={heroBackScreen.src}
                alt={heroBackScreen.title}
                width={heroBackScreen.width}
                height={heroBackScreen.height}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </button>
          </div>
          </div>
        </div>

        {/* Right: Authentic v2.5.2 Dark Studio Athlete with fluid GPU mouse + scroll parallax */}
        <div
          data-scroll-y="44"
          className="lg:col-span-5 relative flex justify-center lg:justify-end pointer-events-none select-none"
        >
          <div
            data-intro
            className="relative w-full max-w-[460px] lg:max-w-none lg:w-[116%] lg:-mr-[8%] h-[490px] sm:h-[580px] lg:h-[640px] overflow-hidden"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, rgba(0,0,0,0) 0%, #000 11%, #000 74%, rgba(0,0,0,0) 98%), linear-gradient(to right, rgba(0,0,0,0) 0%, #000 22%, #000 84%, rgba(0,0,0,0) 99%)',
              WebkitMaskComposite: 'source-in',
              maskImage:
                'linear-gradient(to bottom, rgba(0,0,0,0) 0%, #000 11%, #000 74%, rgba(0,0,0,0) 98%), linear-gradient(to right, rgba(0,0,0,0) 0%, #000 22%, #000 84%, rgba(0,0,0,0) 99%)',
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
                  'radial-gradient(circle at 58% 36%, rgba(255,255,255,0.09) 0%, rgba(232,245,79,0.03) 34%, transparent 64%)',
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

            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to top, #050506 2%, rgba(5,5,6,0.72) 14%, rgba(5,5,6,0) 36%)',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
