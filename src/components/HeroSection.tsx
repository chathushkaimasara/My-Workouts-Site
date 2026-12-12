import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LINKS, REAL_SCREENSHOTS } from '../data/appData';
import {
  DumbbellNavIcon,
  LiquidPillTabs,
  MuscularManNavIcon,
  RunningShoeNavIcon,
  StockUpNavIcon,
} from './AppIcons';

interface HeroSectionProps {
  isDark: boolean;
  frostedEnabled: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ isDark, frostedEnabled }) => {
  const [activeIdx, setActiveIdx] = useState(0);

  const dockItems = [
    { id: 'home', label: 'Schedule', icon: <DumbbellNavIcon size={17} /> },
    { id: 'workout', label: 'Routine', icon: <RunningShoeNavIcon size={18} /> },
    { id: 'welcome', label: 'Overview', icon: <MuscularManNavIcon size={18} /> },
    { id: 'progress', label: 'Progress', icon: <StockUpNavIcon size={17} /> },
  ];

  // Match dock tabs cleanly to the 4 real screenshots
  const screens = [
    REAL_SCREENSHOTS[0], // Home
    REAL_SCREENSHOTS[1], // Workout
    REAL_SCREENSHOTS[3], // Welcome
    REAL_SCREENSHOTS[2], // Progress
  ];

  const currentScreen = screens[activeIdx];

  return (
    <section
      id="top"
      className="relative pt-24 sm:pt-28 pb-14 sm:pb-24 px-4 sm:px-6 border-b border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-[1120px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left: Calm Editorial Poster Typography */}
        <div className="lg:col-span-7 space-y-6 sm:space-y-8">
          <div data-intro className="flex flex-wrap items-center gap-3 text-xs font-medium text-[var(--ink-muted)] tabular-nums">
            <span className="inline-flex items-center gap-2 text-[var(--ink)] font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="live-pulse-halo absolute inline-flex h-full w-full rounded-full bg-[#22C55E]" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22C55E]" />
              </span>
              v2.5.2
            </span>
            <span aria-hidden="true">·</span>
            <span>Android 8.0+</span>
            <span aria-hidden="true">·</span>
            <span>MIT Open Source</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">Zero Ads</span>
          </div>

          <div data-intro className="space-y-4">
            <div
              className="font-marker text-2xl sm:text-3xl tracking-wide select-none"
              style={{ color: isDark ? '#E8F54F' : '#09090B' }}
            >
              MY WORKOUTS
            </div>

            <h1 className="font-display text-[38px] sm:text-6xl xl:text-[66px] font-bold tracking-[-0.04em] leading-[1.02] text-[var(--ink)]">
              Train Heavy. Track Everything.{' '}
              <span
                className={`whitespace-nowrap ${
                  isDark
                    ? 'text-[#E8F54F]'
                    : 'bg-[#E8F54F] text-[#09090B] px-2 py-0.5 rounded-xl inline-block'
                }`}
              >
                Zero Bloat.
              </span>
            </h1>
          </div>

          <p
            data-intro
            className="text-base sm:text-lg leading-[1.6] text-[var(--ink-muted)] max-w-[520px]"
          >
            A local-first strength, body atlas, and GPS running companion for Android. Live rest
            timer notifications, multi-style run maps, and optional Health Connect plus Google
            Drive sync.
          </p>

          <div data-intro className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href={LINKS.releasesLatest}
              target="_blank"
              rel="noopener noreferrer"
              className={`spring-press inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold ${
                isDark
                  ? 'bg-[#E8F54F] text-[#09090B] hover:bg-[#f2fb7a]'
                  : 'bg-[#09090B] text-white hover:bg-[#27272A]'
              }`}
            >
              <span>Download v2.5.2 APK</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href={LINKS.repo}
              target="_blank"
              rel="noopener noreferrer"
              className={`spring-press inline-flex items-center gap-1.5 rounded-full px-5 py-3.5 text-sm font-semibold border ${
                isDark
                  ? 'border-white/16 text-white hover:bg-white/6'
                  : 'border-black/16 text-[#09090B] hover:bg-black/5'
              }`}
            >
              <span>Source on GitHub</span>
              <ArrowUpRight className="w-4 h-4 opacity-70" />
            </a>
          </div>

          <div data-intro className="flex flex-wrap items-center gap-4 text-xs text-[var(--ink-muted)] pt-1">
            <a href="#download" className="inline-prose-link font-medium text-[var(--ink)] py-1.5">
              Choose device ABI
            </a>
            <span aria-hidden="true">·</span>
            <span>F-Droid coming soon</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="w-full sm:w-auto">Built in Flutter &amp; Kotlin by Chathushka Imasara</span>
          </div>
        </div>

        {/* Right: Single Clean Interactive Frame (Zero clutter, zero nested boxes) */}
        <div data-intro className="lg:col-span-5 flex flex-col items-center">
          <div
            className={`w-[244px] sm:w-[276px] aspect-[464/1008] rounded-[26px] overflow-hidden border ${
              isDark
                ? 'border-white/16 shadow-[0_32px_80px_rgba(0,0,0,0.8)]'
                : 'border-black/14 shadow-[0_24px_60px_rgba(9,9,11,0.18)]'
            }`}
          >
            <div
              className="flex w-full h-full"
              style={{
                transform: `translate3d(-${activeIdx * 100}%, 0, 0)`,
                transition: 'transform 340ms cubic-bezier(0.28, 0.80, 0.28, 1.0)',
              }}
            >
              {screens.map((shot) => (
                <div key={shot.id} className="w-full h-full shrink-0 bg-black">
                  <img
                    src={shot.src}
                    alt={shot.title}
                    width={shot.width}
                    height={shot.height}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 w-[244px] sm:w-[276px] space-y-2">
            <div className="flex items-center justify-between px-1 text-xs text-[var(--ink-muted)]">
              <span className="font-semibold text-[var(--ink)]">{currentScreen.title}</span>
              <span className="tabular-nums">
                {activeIdx + 1} / {screens.length}
              </span>
            </div>
            <LiquidPillTabs
              items={dockItems}
              activeIndex={activeIdx}
              onChange={setActiveIdx}
              frosted={frostedEnabled}
              isDark={isDark}
              accentColor={isDark ? '#E8F54F' : '#09090B'}
              compact
            />
          </div>
        </div>
      </div>
    </section>
  );
};
