import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LINKS } from '../data/appData';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="top"
      className="section-seam relative pt-28 pb-12 sm:pt-32 sm:pb-20 lg:pt-28 lg:pb-16 lg:min-h-[680px] lg:flex lg:items-center px-4 sm:px-6 border-b border-[var(--border-hairline)] overflow-hidden"
    >
      <div className="mx-auto max-w-[1120px] w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-4 items-center">
        {/* Left: Ultra-minimal stacked editorial typography */}
        <div className="lg:col-span-6 relative z-20 lg:pr-4">
          <h1
            data-intro
            className="font-condensed font-extrabold uppercase text-[62px] sm:text-[84px] lg:text-[96px] leading-[0.88] tracking-[-0.02em] text-[#F7F7F8]"
          >
            Train Heavy.
            <br />
            Zero Bloat.
          </h1>

          <p
            data-intro
            className="mt-6 sm:mt-8 text-[15px] sm:text-[16px] leading-[1.62] text-[#B4B4BC] max-w-[395px]"
            style={{ textIndent: '2.75rem' }}
          >
            A local-first strength, body atlas, and GPS running companion for Android. Fast workout
            logs, live rest timers, and optional Health Connect sync.
          </p>

          <div data-intro className="mt-8">
            <a
              href={LINKS.releasesLatest}
              target="_blank"
              rel="noopener noreferrer"
              className="spring-press shadow-beautiful-sm inline-flex items-center gap-2 rounded-[6px] bg-[#F5F5F7] text-[#09090B] hover:bg-[#E8F54F] px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em]"
            >
              <span>Download v2.5.2 APK</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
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

        {/* Right: Authentic v2.5.2 Dark Studio Athlete fading seamlessly into OLED canvas */}
        <div
          data-intro
          className="lg:col-span-6 relative flex justify-center lg:justify-end pointer-events-none select-none"
        >
          <div className="relative w-full max-w-[380px] sm:max-w-[420px] lg:max-w-[460px] h-[490px] sm:h-[580px] lg:h-[640px] overflow-hidden">
            <img
              src="images/hero-athlete.webp"
              alt="Athlete gripping a heavy 20 kg kettlebell in dark studio lighting"
              width={960}
              height={1707}
              className="w-full h-full object-cover object-[50%_20%] brightness-[0.90] contrast-[1.08] saturate-[0.84]"
            />
            {/* Seamless multi-edge dark canvas vignettes so the subject floats in pure midnight black */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to right, #050506 0%, rgba(5,5,6,0.58) 12%, rgba(5,5,6,0) 32%)',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to left, #050506 0%, rgba(5,5,6,0.52) 10%, rgba(5,5,6,0) 28%)',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to bottom, #050506 0%, rgba(5,5,6,0.55) 9%, rgba(5,5,6,0) 22%)',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to top, #050506 1%, rgba(5,5,6,0.78) 10%, rgba(5,5,6,0.22) 22%, rgba(5,5,6,0) 40%)',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
