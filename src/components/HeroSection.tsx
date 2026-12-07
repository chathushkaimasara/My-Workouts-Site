import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, CheckCircle2, MapPin, Navigation, ShieldCheck } from 'lucide-react';
import { LINKS, REAL_SCREENSHOTS } from '../data/appData';
import {
  DumbbellNavIcon,
  GitHubIcon,
  LiquidPillTabs,
  MuscularManNavIcon,
  RunningShoeNavIcon,
  StockUpNavIcon,
} from './AppIcons';

interface HeroSectionProps {
  isDark: boolean;
  frostedEnabled: boolean;
}

const WORKOUT_REAL_SUBS = [
  { id: 'home', label: 'Home Schedule', src: 'images/screenshots/2-home.webp', width: 464, height: 1006 },
  { id: 'workout', label: 'Active Routine', src: 'images/screenshots/3-workout.webp', width: 463, height: 1012 },
  { id: 'welcome', label: 'Onboarding', src: 'images/screenshots/1-welcome.webp', width: 467, height: 1012 },
] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({ isDark, frostedEnabled }) => {
  // 0: Workouts, 1: Running, 2: Body Atlas, 3: Progress
  const [activeTab, setActiveTab] = useState(0);
  const [workoutShotIdx, setWorkoutShotIdx] = useState(0);
  const [atlasSide, setAtlasSide] = useState<'Front' | 'Back'>('Front');

  const dockItems = [
    { id: 'workouts', label: 'Workouts', icon: <DumbbellNavIcon size={17} /> },
    { id: 'running', label: 'Running', icon: <RunningShoeNavIcon size={18} /> },
    { id: 'atlas', label: 'Body Atlas', icon: <MuscularManNavIcon size={18} /> },
    { id: 'progress', label: 'Progress', icon: <StockUpNavIcon size={17} /> },
  ];

  const handleQuickScreenshot = (shotId: string) => {
    if (shotId === 'progress') {
      setActiveTab(3);
      return;
    }
    setActiveTab(0);
    const idx = WORKOUT_REAL_SUBS.findIndex((s) => s.id === shotId);
    if (idx >= 0) setWorkoutShotIdx(idx);
  };

  const activeWorkoutShot = WORKOUT_REAL_SUBS[workoutShotIdx];

  return (
    <section id="top" className="relative pt-24 sm:pt-28 pb-16 sm:pb-24 px-4 sm:px-6 overflow-hidden">
      {/* Subtle radial OLED glow behind hero showcase (pure opacity gradient, zero animated blur) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-1/2 translate-x-1/2 lg:right-8 lg:translate-x-0 w-[520px] h-[520px] rounded-full opacity-25"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(232,245,79,0.22) 0%, rgba(232,245,79,0.0) 70%)'
            : 'radial-gradient(circle, rgba(200,214,25,0.28) 0%, rgba(200,214,25,0.0) 70%)',
        }}
      />

      <div className="mx-auto max-w-[1160px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Positioning, Brand Marker & CTAs */}
        <div className="lg:col-span-6 space-y-6 hero-enter">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold border ${
                isDark
                  ? 'bg-[#141414] border-white/12 text-white/90'
                  : 'bg-white border-black/10 text-black/85 shadow-xs'
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="live-pulse-halo absolute inline-flex h-full w-full rounded-full bg-[#22C55E]" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22C55E]" />
              </span>
              Android 8.0+ (minSdk 26) · v2.5.2
            </span>
            <span
              className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold border ${
                isDark
                  ? 'bg-white/5 border-white/10 text-[#8E8E93]'
                  : 'bg-black/5 border-black/10 text-[#636366]'
              }`}
            >
              Flutter + Kotlin
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span
                className="font-marker text-2xl sm:text-3xl tracking-wide select-none"
                style={{ color: isDark ? '#E8F54F' : '#111113' }}
              >
                MY WORKOUTS
              </span>
              <span
                className={`text-xs font-semibold uppercase tracking-widest px-2 py-0.5 rounded-md ${
                  isDark ? 'bg-white/8 text-white/70' : 'bg-black/8 text-black/70'
                }`}
              >
                By Chathushka Imasara
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[56px] font-extrabold tracking-[-0.03em] leading-[1.06] text-[var(--ink)]">
              Train Heavy. Track Everything.{' '}
              <span
                className={isDark ? 'text-[#E8F54F]' : 'underline decoration-[#C8D619] decoration-4 underline-offset-4'}
              >
                Zero Bloat.
              </span>
            </h1>

            <p className="text-base sm:text-[17px] leading-relaxed text-[var(--ink-muted)] max-w-[540px]">
              A local-first strength &amp; running companion for Android with live rest timer
              notifications, multi-style GPS run maps, anatomical body measurements, and optional
              Health Connect + Google Drive sync.
            </p>
          </div>

          {/* Primary & Secondary CTAs + F-Droid Coming Soon Badge */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={LINKS.releasesLatest}
              target="_blank"
              rel="noopener noreferrer"
              className={`spring-press inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold shadow-lg ${
                isDark
                  ? 'bg-[#E8F54F] text-black hover:bg-[#f0fb6e]'
                  : 'bg-black text-white hover:bg-black/88'
              }`}
            >
              <span>Download v2.5.2 APK</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href={LINKS.fdroidUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`spring-press inline-flex items-center gap-2 rounded-full px-4 py-3.5 text-xs font-bold border ${
                isDark
                  ? 'bg-[#141414] text-white/90 border-white/14 hover:border-white/25'
                  : 'bg-white text-black border-black/12 shadow-xs hover:border-black/25'
              }`}
            >
              <span className="inline-block w-2 h-2 rounded-full bg-[#1976D2]" />
              <span>F-Droid · Coming Soon</span>
            </a>

            <a
              href={LINKS.repo}
              target="_blank"
              rel="noopener noreferrer"
              className={`spring-press inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold border ${
                isDark
                  ? 'bg-transparent text-white border-white/16 hover:bg-white/6'
                  : 'bg-white text-black border-black/14 hover:bg-black/4'
              }`}
            >
              <GitHubIcon size={16} />
              <span>Source on GitHub</span>
            </a>
          </div>

          <div className="flex items-center gap-3 text-xs text-[var(--ink-muted)]">
            <a
              href="#download"
              className="inline-flex items-center gap-1 font-semibold hover:text-[var(--ink)] transition-colors"
            >
              <ArrowDown className="w-3.5 h-3.5" />
              <span>Choose your device ABI (arm64-v8a / armv7a / x86_64)</span>
            </a>
          </div>

          {/* Trust Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {[
              '100% Free & Ad-Free',
              'MIT Open Source',
              'Offline-First',
              'Android 8.0+',
            ].map((pill) => (
              <span
                key={pill}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium border ${
                  isDark
                    ? 'bg-[#141414] border-white/8 text-[var(--ink-secondary)]'
                    : 'bg-white border-black/8 text-[var(--ink-secondary)]'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E]" />
                {pill}
              </span>
            ))}
          </div>
        </div>

        {/* Right Column: Layered Interactive Android Showcase */}
        <div className="lg:col-span-6 flex flex-col items-center hero-enter-delay-1">
          {/* Sub-selector for real Play Store screens when viewing Workouts */}
          <div className="mb-3 flex flex-wrap items-center justify-center gap-1.5">
            {REAL_SCREENSHOTS.map((shot) => {
              const isSelected =
                (activeTab === 0 && activeWorkoutShot.id === shot.id) ||
                (activeTab === 3 && shot.id === 'progress');
              return (
                <button
                  key={shot.id}
                  type="button"
                  onClick={() => handleQuickScreenshot(shot.id)}
                  className={`spring-press px-3 py-1 rounded-full text-[11px] font-semibold border cursor-pointer ${
                    isSelected
                      ? isDark
                        ? 'bg-white text-black border-white'
                        : 'bg-black text-white border-black'
                      : isDark
                        ? 'bg-[#141414] text-[#8E8E93] border-white/10 hover:text-white'
                        : 'bg-white text-[#636366] border-black/10 hover:text-black'
                  }`}
                >
                  {shot.label}
                </button>
              );
            })}
          </div>

          {/* Layered Stage */}
          <div className="relative flex items-center justify-center w-full max-w-[540px] py-2">
            {/* Left Layered Peek Card: 1-welcome.webp */}
            <button
              type="button"
              onClick={() => handleQuickScreenshot('welcome')}
              aria-label="Preview Welcome & Onboarding screenshot"
              className="hidden sm:block absolute left-2 lg:left-0 w-[188px] aspect-[467/1012] rounded-[24px] overflow-hidden border border-white/12 shadow-2xl opacity-55 hover:opacity-85 transition-all duration-300 -rotate-6 -translate-x-2 cursor-pointer"
            >
              <img
                src="images/screenshots/1-welcome.webp"
                alt="My Workouts Welcome and Onboarding screen"
                width={467}
                height={1012}
                className="w-full h-full object-cover"
              />
            </button>

            {/* Right Layered Peek Card: 3-workout.webp or 4-progress.webp */}
            <button
              type="button"
              onClick={() => handleQuickScreenshot(activeTab === 3 ? 'workout' : 'progress')}
              aria-label="Preview Progress or Workout screenshot"
              className="hidden sm:block absolute right-2 lg:right-0 w-[188px] aspect-[463/1008] rounded-[24px] overflow-hidden border border-white/12 shadow-2xl opacity-55 hover:opacity-85 transition-all duration-300 rotate-6 translate-x-2 cursor-pointer"
            >
              <img
                src={
                  activeTab === 3
                    ? 'images/screenshots/3-workout.webp'
                    : 'images/screenshots/4-progress.webp'
                }
                alt={
                  activeTab === 3
                    ? 'My Workouts Push Day routine screen'
                    : 'My Workouts Bench Press progress chart screen'
                }
                width={463}
                height={1008}
                className="w-full h-full object-cover"
              />
            </button>

            {/* Center Foreground Android Frame */}
            <div
              className={`relative z-10 w-[274px] sm:w-[294px] rounded-[36px] p-2 border transition-colors ${
                isDark
                  ? 'bg-[#0b0b0d] border-white/18 shadow-[0_28px_70px_rgba(0,0,0,0.8)]'
                  : 'bg-[#1c1c1e] border-black/20 shadow-[0_24px_60px_rgba(15,23,42,0.28)]'
              }`}
            >
              <div className="relative w-full aspect-[464/1008] rounded-[28px] overflow-hidden bg-black">
                {/* Horizontal sliding viewport mirroring MainShellPage PageView */}
                <div
                  className="flex w-full h-full"
                  style={{
                    transform: `translate3d(-${activeTab * 100}%, 0, 0)`,
                    transition: 'transform 340ms cubic-bezier(0.28, 0.80, 0.28, 1.0)',
                  }}
                >
                  {/* Tab 0: Workouts (Real Screenshots) */}
                  <div className="w-full h-full shrink-0 relative bg-black">
                    <img
                      src={activeWorkoutShot.src}
                      alt={activeWorkoutShot.label}
                      width={activeWorkoutShot.width}
                      height={activeWorkoutShot.height}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Tab 1: Running Tracker Interactive Preview */}
                  <div className="w-full h-full shrink-0 bg-[#050507] text-white p-4 pb-20 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-[11px] text-white/60 mb-3">
                        <span>22:32</span>
                        <span className="px-2 py-0.5 rounded-full bg-[#22C55E]/18 text-[#22C55E] font-semibold">
                          Outdoor GPS
                        </span>
                      </div>
                      <h2 className="font-marker text-xl tracking-wide text-white mb-1">
                        RUN TRACKER
                      </h2>
                      <p className="text-[11px] text-[#8E8E93] mb-3">
                        OpenStreetMap · Local-Only Route
                      </p>

                      {/* Simulated GPS Map Canvas */}
                      <div className="relative h-56 rounded-2xl overflow-hidden bg-[#0B1220] border border-white/10 p-3">
                        <svg viewBox="0 0 220 180" className="w-full h-full">
                          <path
                            d="M0 35 H220 M0 85 H220 M0 135 H220 M45 0 V180 M115 0 V180 M175 0 V180"
                            stroke="rgba(255,255,255,0.08)"
                            strokeWidth="2"
                          />
                          <path
                            d="M35 142 C48 112, 75 118, 92 88 C108 58, 134 64, 152 40 C166 24, 182 32, 188 52"
                            fill="none"
                            stroke="#E8F54F"
                            strokeWidth="4.5"
                            strokeLinecap="round"
                          />
                          <circle cx="35" cy="142" r="5" fill="#22C55E" />
                          <circle cx="188" cy="52" r="9" fill="#E8F54F" fillOpacity="0.25" />
                          <circle cx="188" cy="52" r="4.5" fill="#E8F54F" />
                        </svg>
                        <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-semibold text-white border border-white/10">
                          <MapPin className="w-3 h-3 text-[#E8F54F]" />
                          OSM Standard
                        </div>
                        <div className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-[#1C1C1E] border border-white/15 flex items-center justify-center">
                          <Navigation className="w-3.5 h-3.5 text-white" />
                        </div>
                      </div>
                    </div>

                    {/* Metrics Readout */}
                    <div className="rounded-2xl bg-[#141414] border border-white/10 p-3.5 space-y-3">
                      <div className="flex items-baseline justify-between">
                        <div>
                          <div className="text-[10px] uppercase tracking-wider text-[#8E8E93]">
                            Sample Goal Run
                          </div>
                          <div className="text-3xl font-extrabold tabular-nums">
                            5.00 <span className="text-sm font-semibold text-[#8E8E93]">km</span>
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-[#E8F54F] tabular-nums">
                          04:52 /km
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="rounded-xl bg-white/5 p-2">
                          <div className="text-[10px] text-[#8E8E93]">Stopwatch</div>
                          <div className="font-bold tabular-nums">24:20</div>
                        </div>
                        <div className="rounded-xl bg-white/5 p-2">
                          <div className="text-[10px] text-[#8E8E93]">Calorie Profile</div>
                          <div className="font-bold tabular-nums">340 kcal</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Tab 2: Body Atlas Interactive Preview */}
                  <div className="w-full h-full shrink-0 bg-[#050507] text-white p-4 pb-20 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h2 className="font-marker text-xl tracking-wide">BODY ATLAS</h2>
                        <div className="flex rounded-full bg-white/10 p-0.5 text-[10px] font-bold">
                          {(['Front', 'Back'] as const).map((side) => (
                            <button
                              key={side}
                              type="button"
                              onClick={() => setAtlasSide(side)}
                              className={`px-2.5 py-1 rounded-full cursor-pointer ${
                                atlasSide === side ? 'bg-white text-black' : 'text-white/70'
                              }`}
                            >
                              {side}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="h-64 rounded-2xl bg-[#141414] border border-white/10 flex items-center justify-center p-3">
                        <svg viewBox="0 0 180 240" className="h-full w-auto" aria-hidden="true">
                          {/* Minimal Anatomical Silhouette */}
                          <circle cx="90" cy="24" r="14" fill="#1C1C1E" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
                          <path
                            d="M72 44 L108 44 L128 60 L138 118 L124 122 L116 82 L114 134 L120 222 L100 222 L92 152 L88 152 L80 222 L60 222 L66 134 L64 82 L56 122 L42 118 L52 60 Z"
                            fill="#101014"
                            stroke="rgba(255,255,255,0.42)"
                            strokeWidth="1.5"
                          />
                          {atlasSide === 'Front' ? (
                            <>
                              <path d="M68 58 Q90 65 89 79 L66 78 Z" fill="#E8F54F" />
                              <path d="M112 58 Q90 65 91 79 L114 78 Z" fill="#E8F54F" />
                              <rect x="76" y="84" width="12" height="32" rx="4" fill="#F3F0EE" opacity="0.85" />
                              <rect x="92" y="84" width="12" height="32" rx="4" fill="#F3F0EE" opacity="0.85" />
                              <rect x="68" y="138" width="16" height="42" rx="7" fill="#F3F0EE" opacity="0.82" />
                              <rect x="96" y="138" width="16" height="42" rx="7" fill="#F3F0EE" opacity="0.82" />
                            </>
                          ) : (
                            <>
                              <path d="M68 56 L90 48 L112 56 L104 92 L76 92 Z" fill="#E8F54F" />
                              <rect x="70" y="122" width="18" height="24" rx="8" fill="#F3F0EE" opacity="0.85" />
                              <rect x="92" y="122" width="18" height="24" rx="8" fill="#F3F0EE" opacity="0.85" />
                              <rect x="69" y="152" width="15" height="36" rx="7" fill="#F3F0EE" opacity="0.82" />
                              <rect x="96" y="152" width="15" height="36" rx="7" fill="#F3F0EE" opacity="0.82" />
                            </>
                          )}
                        </svg>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-[#141414] border border-white/10 p-3.5 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-[#8E8E93]">
                          {atlasSide === 'Front' ? 'Chest · Front View' : 'Upper Back & Lats'}
                        </div>
                        <div className="text-lg font-bold text-white">Tap muscle to log</div>
                      </div>
                      <span className="rounded-full bg-[#E8F54F] text-black text-xs font-bold px-2.5 py-1">
                        cm / in / mm
                      </span>
                    </div>
                  </div>

                  {/* Tab 3: Progress (Real 4-progress.webp Screenshot) */}
                  <div className="w-full h-full shrink-0 bg-black">
                    <img
                      src="images/screenshots/4-progress.webp"
                      alt="My Workouts Progress and Bench Press Weight History chart"
                      width={463}
                      height={1008}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Floating Bottom Dock Pill Switcher inside Hero Stage */}
                <div className="absolute bottom-3 inset-x-3 z-20 space-y-1.5">
                  <div className="flex justify-center">
                    <span className="rounded-full bg-black/75 backdrop-blur-md border border-white/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-white/90">
                      {dockItems[activeTab].label}
                    </span>
                  </div>
                  <LiquidPillTabs
                    items={dockItems}
                    activeIndex={activeTab}
                    onChange={setActiveTab}
                    frosted={frostedEnabled}
                    isDark={true}
                    accentColor="#E8F54F"
                    compact
                  />
                </div>
              </div>
            </div>
          </div>

          <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)] text-center">
            <ShieldCheck className="w-3.5 h-3.5 text-[#22C55E]" />
            <span>
              Real screenshots from My Workouts v2.5.2 · Click the 4 floating dock tabs above
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};
