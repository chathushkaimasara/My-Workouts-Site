import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ArrowDown,
  ArrowUp,
  Bell,
  Check,
  CloudUpload,
  Compass,
  Database,
  FileJson,
  Flame,
  Footprints,
  HeartPulse,
  Lock,
  MapPin,
  Navigation,
  Play,
  RotateCcw,
  Shield,
  SkipForward,
  Smartphone,
  Square,
  Timer,
  Watch,
} from 'lucide-react';
import { MAP_COLOR_THEMES, MAP_PROVIDERS, type MapProviderItem } from '../data/appData';

interface BentoHighlightsProps {
  isDark: boolean;
  frostedEnabled: boolean;
}

interface MuscleSpec {
  id: string;
  label: string;
  category: string;
  sampleCm: number;
  trendCm: number[];
}

const FRONT_MUSCLES: MuscleSpec[] = [
  { id: 'chest', label: 'Chest', category: 'Upper Body', sampleCm: 104.5, trendCm: [101.2, 102.0, 102.8, 103.4, 104.1, 104.5] },
  { id: 'shoulders', label: 'Shoulders', category: 'Upper Body', sampleCm: 121.0, trendCm: [118.4, 119.0, 119.6, 120.2, 120.7, 121.0] },
  { id: 'biceps', label: 'Biceps', category: 'Arms', sampleCm: 39.2, trendCm: [37.4, 37.9, 38.2, 38.6, 38.9, 39.2] },
  { id: 'abs', label: 'Abs / Core', category: 'Core', sampleCm: 80.5, trendCm: [83.0, 82.4, 81.9, 81.2, 80.8, 80.5] },
  { id: 'quads', label: 'Quads', category: 'Legs', sampleCm: 61.8, trendCm: [59.1, 59.8, 60.4, 60.9, 61.3, 61.8] },
  { id: 'calves', label: 'Calves', category: 'Legs', sampleCm: 38.6, trendCm: [37.5, 37.8, 38.0, 38.2, 38.4, 38.6] },
];

const BACK_MUSCLES: MuscleSpec[] = [
  { id: 'traps', label: 'Traps', category: 'Back', sampleCm: 44.0, trendCm: [42.0, 42.6, 43.1, 43.4, 43.7, 44.0] },
  { id: 'lats', label: 'Upper Back & Lats', category: 'Back', sampleCm: 114.2, trendCm: [110.8, 111.5, 112.4, 113.0, 113.7, 114.2] },
  { id: 'triceps', label: 'Triceps', category: 'Arms', sampleCm: 39.0, trendCm: [37.2, 37.6, 38.1, 38.5, 38.8, 39.0] },
  { id: 'lower_back', label: 'Lower Back & Waist', category: 'Core', sampleCm: 81.0, trendCm: [83.2, 82.6, 82.1, 81.6, 81.2, 81.0] },
  { id: 'glutes', label: 'Glutes', category: 'Legs', sampleCm: 99.4, trendCm: [97.0, 97.6, 98.1, 98.6, 99.0, 99.4] },
  { id: 'hamstrings', label: 'Hamstrings', category: 'Legs', sampleCm: 58.4, trendCm: [56.2, 56.8, 57.3, 57.7, 58.1, 58.4] },
];

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const BentoHighlights: React.FC<BentoHighlightsProps> = ({ isDark, frostedEnabled }) => {
  // Card 1: Custom Workout Splits state
  const [splits, setSplits] = useState([
    { id: 'push', name: 'Push Day', meta: 'Bench · Incline · Tricep', day: 'Sun' },
    { id: 'pull', name: 'Pull Day', meta: 'Barbell Row · Lat Pulldown', day: 'Mon' },
    { id: 'legs', name: 'Legs & Core', meta: 'Squat · RDL · Calves', day: 'Wed' },
  ]);
  const [selectedDay, setSelectedDay] = useState('Sun');

  const moveSplit = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= splits.length) return;
    setSplits((prev) => {
      const next = [...prev];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  // Card 2: Interactive Active Rest Pill + Android Live Notification state
  const [setChecked, setSetChecked] = useState(true);
  const [isResting, setIsResting] = useState(true);
  const [restSeconds, setRestSeconds] = useState(48);
  const [totalSeconds, setTotalSeconds] = useState(60);

  useEffect(() => {
    if (!isResting) return;
    const id = window.setInterval(() => {
      setRestSeconds((prev) => {
        if (prev <= 1) {
          setIsResting(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isResting]);

  const handleToggleSet = () => {
    const nextChecked = !setChecked;
    setSetChecked(nextChecked);
    if (nextChecked) {
      setTotalSeconds(60);
      setRestSeconds(60);
      setIsResting(true);
    } else {
      setIsResting(false);
      setRestSeconds(0);
    }
  };

  const handleAdd15 = () => {
    if (!isResting) {
      setSetChecked(true);
      setTotalSeconds(75);
      setRestSeconds(75);
      setIsResting(true);
      return;
    }
    setRestSeconds((s) => s + 15);
    setTotalSeconds((t) => Math.max(t, restSeconds + 15));
  };

  const handleStopOrSkip = () => {
    setIsResting(false);
    setRestSeconds(0);
  };

  const handleResetTimer = () => {
    setIsResting(false);
    setRestSeconds(0);
    setSetChecked(false);
  };

  const restProgressPct =
    isResting && totalSeconds > 0 ? Math.min(100, Math.max(4, (restSeconds / totalSeconds) * 100)) : 0;

  // Card 3: Running Tracker & Multi-Provider Maps state
  const [runMode, setRunMode] = useState<'gps' | 'indoor'>('gps');
  const [runUnit, setRunUnit] = useState<'km' | 'mi'>('km');
  const [mapProviderId, setMapProviderId] = useState<MapProviderItem['id']>('osm_standard');
  const [mapColorId, setMapColorId] = useState<string>('midnight');
  const [cameraCentered, setCameraCentered] = useState(false);

  const selectedProvider = useMemo(
    () => MAP_PROVIDERS.find((p) => p.id === mapProviderId) ?? MAP_PROVIDERS[0],
    [mapProviderId]
  );
  const selectedMapColor = useMemo(
    () => MAP_COLOR_THEMES.find((c) => c.id === mapColorId) ?? MAP_COLOR_THEMES[0],
    [mapColorId]
  );

  const recenterMap = () => {
    setCameraCentered(true);
    window.setTimeout(() => setCameraCentered(false), 650);
  };

  const mapBg = isDark ? selectedMapColor.bgDark : selectedMapColor.bgLight;
  const mapRoad = isDark ? selectedMapColor.roadDark : selectedMapColor.roadLight;
  const mapAccent = isDark ? selectedMapColor.accentDark : selectedMapColor.accentLight;

  // Card 4: Body Atlas state
  const [atlasSex, setAtlasSex] = useState<'male' | 'female'>('male');
  const [atlasSide, setAtlasSide] = useState<'front' | 'back'>('front');
  const [atlasUnit, setAtlasUnit] = useState<'cm' | 'in' | 'mm'>('cm');
  const [selectedMuscleId, setSelectedMuscleId] = useState<string>('chest');

  const activeMuscleList = atlasSide === 'front' ? FRONT_MUSCLES : BACK_MUSCLES;
  const activeMuscle =
    activeMuscleList.find((m) => m.id === selectedMuscleId) ?? activeMuscleList[0];

  const handleSideChange = (side: 'front' | 'back') => {
    setAtlasSide(side);
    setSelectedMuscleId(side === 'front' ? 'chest' : 'lats');
  };

  const convertMeasurement = (cm: number) => {
    if (atlasUnit === 'in') return (cm / 2.54).toFixed(1);
    if (atlasUnit === 'mm') return Math.round(cm * 10).toString();
    return cm.toFixed(1);
  };

  const cardSurfaceClass = `surface-card rounded-[24px] p-5 sm:p-6 ${
    frostedEnabled ? 'frosted-enabled' : ''
  }`;

  return (
    <section id="features" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-[1160px]">
        {/* Section Heading */}
        <div className="max-w-[680px] mb-10 sm:mb-12">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider mb-3 border ${
              isDark
                ? 'bg-[#E8F54F]/10 text-[#E8F54F] border-[#E8F54F]/25'
                : 'bg-black/6 text-black border-black/10'
            }`}
          >
            Core Highlights
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--ink)]">
            Everything You Need, Nothing in Your Way
          </h2>
          <p className="mt-3 text-base text-[var(--ink-muted)] leading-relaxed">
            Six focused modules inside one lightweight Android app—crafted for fast gym logging,
            synchronized rest alerts, local-first GPS runs, anatomical measurements, and zero clutter.
          </p>
        </div>

        {/* 6-Card Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* 1. Custom Workout Splits & Active Sessions */}
          <article className={`${cardSurfaceClass} min-w-0 md:col-span-6 lg:col-span-5 flex flex-col justify-between`}>
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  01 · Workout Splits
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    isDark ? 'bg-white/8 text-white/80' : 'bg-black/6 text-black/80'
                  }`}
                >
                  RPE &amp; Reps
                </span>
              </div>
              <h3 className="text-xl font-bold text-[var(--ink)] mb-2">
                Custom Workout Splits &amp; Active Sessions
              </h3>
              <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                Build custom workout days (Push, Pull, Legs, Upper) with drag-and-drop card
                reordering, custom cropped cover photos, weekly schedule assignment, RPE &amp; rep
                logs, warmups/dividers, and live timed workout sessions.
              </p>
            </div>

            {/* Interactive Split & Weekly Strip Micro-Widget */}
            <div className="mt-5 space-y-3">
              {/* Calendar Strip mirroring 2-home.webp */}
              <div className="grid grid-cols-5 gap-1.5">
                {[
                  { d: 'Sat', n: '18' },
                  { d: 'Sun', n: '19' },
                  { d: 'Mon', n: '20' },
                  { d: 'Tue', n: '21' },
                  { d: 'Wed', n: '22' },
                ].map((item) => {
                  const active = selectedDay === item.d;
                  return (
                    <button
                      key={item.d}
                      type="button"
                      onClick={() => setSelectedDay(item.d)}
                      className={`spring-press rounded-2xl py-2 text-center border cursor-pointer ${
                        active
                          ? isDark
                            ? 'bg-white text-black border-white'
                            : 'bg-black text-white border-black'
                          : isDark
                            ? 'bg-[#1C1C1E] text-white/75 border-white/8'
                            : 'bg-[#F2F2F7] text-black/75 border-black/8'
                      }`}
                    >
                      <div className="text-[10px] font-medium opacity-75">{item.d}</div>
                      <div className="text-sm font-bold tabular-nums">{item.n}</div>
                    </button>
                  );
                })}
              </div>

              {/* Reorderable Split Cards */}
              <div className="space-y-2">
                {splits.map((split, idx) => (
                  <div
                    key={split.id}
                    className={`flex items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 border transition-all ${
                      split.day === selectedDay
                        ? isDark
                          ? 'bg-[#1C1C1E] border-[#E8F54F]/45'
                          : 'bg-[#F2F2F7] border-black/30'
                        : isDark
                          ? 'bg-[#111113] border-white/8'
                          : 'bg-[#F8F8FA] border-black/6'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[var(--ink)] truncate">
                          {split.name}
                        </span>
                        <span
                          className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                            isDark ? 'bg-white/10 text-white/75' : 'bg-black/8 text-black/75'
                          }`}
                        >
                          {split.day}
                        </span>
                      </div>
                      <p className="text-[11px] text-[var(--ink-muted)] truncate">{split.meta}</p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => moveSplit(idx, -1)}
                        disabled={idx === 0}
                        aria-label={`Move ${split.name} up`}
                        className={`p-1.5 rounded-lg border cursor-pointer disabled:opacity-30 ${
                          isDark ? 'border-white/10 hover:bg-white/10' : 'border-black/10 hover:bg-black/6'
                        }`}
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveSplit(idx, 1)}
                        disabled={idx === splits.length - 1}
                        aria-label={`Move ${split.name} down`}
                        className={`p-1.5 rounded-lg border cursor-pointer disabled:opacity-30 ${
                          isDark ? 'border-white/10 hover:bg-white/10' : 'border-black/10 hover:bg-black/6'
                        }`}
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* 2. Active Rest Pill & Synchronized Android Live Notification */}
          <article className={`${cardSurfaceClass} min-w-0 md:col-span-6 lg:col-span-7 flex flex-col justify-between`}>
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  02 · Active Rest &amp; Live Notification
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold bg-[#22C55E]/15 text-[#22C55E] border border-[#22C55E]/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                  Interactive Preview
                </span>
              </div>
              <h3 className="text-xl font-bold text-[var(--ink)] mb-2">
                Active Rest Pill &amp; Synchronized Android Live Notification
              </h3>
              <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                Checking off a workout set automatically starts your floating Active Rest timer pill
                and mirrors the countdown to an ongoing Android Live Notification (countdown
                chronometer + progress bar + <code className="font-mono text-xs">+15s</code> &amp;{' '}
                <code className="font-mono text-xs">Skip</code> actions) synced cleanly so Stop,
                Skip, Uncheck, or Reset dismisses it immediately.
              </p>
            </div>

            {/* Interactive Micro-Widget */}
            <div className="mt-5 space-y-3">
              {/* Mock Exercise Check Row */}
              <div
                className={`flex items-center justify-between rounded-2xl px-4 py-3 border ${
                  isDark ? 'bg-[#1C1C1E] border-white/10' : 'bg-[#F2F2F7] border-black/8'
                }`}
              >
                <button
                  type="button"
                  onClick={handleToggleSet}
                  className="flex items-center gap-3 text-left cursor-pointer group"
                >
                  <span
                    className={`spring-press w-6 h-6 rounded-full flex items-center justify-center border transition-colors ${
                      setChecked
                        ? 'bg-[#22C55E] border-[#22C55E] text-black'
                        : isDark
                          ? 'border-white/30 text-transparent'
                          : 'border-black/30 text-transparent'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[var(--ink)]">
                      Bench Press · Set 4
                    </div>
                    <div className="text-xs text-[var(--ink-muted)]">
                      {setChecked ? 'Completed — click to uncheck & dismiss timer' : 'Tap checkbox to complete set & start rest'}
                    </div>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={handleResetTimer}
                  title="Reset session timer"
                  className={`spring-press inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold border cursor-pointer ${
                    isDark
                      ? 'bg-white/6 border-white/12 text-white/75 hover:text-white'
                      : 'bg-white border-black/10 text-black/75 hover:text-black'
                  }`}
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Floating Active Rest Pill (mirrors workout_page.dart) */}
              <div
                className={`rounded-[28px] p-2.5 border transition-all duration-300 ${
                  isResting
                    ? isDark
                      ? 'bg-[#141416] border-white/15 opacity-100 translate-y-0'
                      : 'bg-white border-black/12 opacity-100 translate-y-0 shadow-md'
                    : isDark
                      ? 'bg-[#111113] border-white/8 opacity-65'
                      : 'bg-[#F8F8FA] border-black/8 opacity-75'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  {/* Red Stop Circle (#B74B4B from workout_page.dart) */}
                  <button
                    type="button"
                    onClick={handleStopOrSkip}
                    aria-label="Stop rest timer"
                    className="spring-press w-11 h-11 rounded-full bg-[#B74B4B] text-white flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <Square className="w-4 h-4 fill-current" />
                  </button>

                  {/* Center Active Rest Readout */}
                  <div className="min-w-0 flex-1 px-1">
                    <div className="flex items-center gap-1.5">
                      <span className="relative flex h-2 w-2">
                        {isResting && (
                          <span className="live-pulse-halo absolute inline-flex h-full w-full rounded-full bg-[#22C55E]" />
                        )}
                        <span
                          className={`relative inline-flex rounded-full h-2 w-2 ${
                            isResting ? 'bg-[#22C55E]' : 'bg-[#8E8E93]'
                          }`}
                        />
                      </span>
                      <span className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                        {isResting ? 'ACTIVE REST' : 'REST DISMISSED'}
                      </span>
                    </div>
                    <div className="text-2xl font-extrabold tabular-nums text-[var(--ink)] leading-tight">
                      {formatDuration(restSeconds)}
                    </div>
                  </div>

                  {/* +15s & Skip Action */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={handleAdd15}
                      className={`spring-press rounded-full px-3.5 py-2.5 text-xs font-bold border cursor-pointer ${
                        isDark
                          ? 'bg-white/10 text-white border-white/14 hover:bg-white/16'
                          : 'bg-black/6 text-black border-black/10 hover:bg-black/12'
                      }`}
                    >
                      +15s
                    </button>
                    <button
                      type="button"
                      onClick={handleStopOrSkip}
                      aria-label="Skip rest timer"
                      className={`spring-press w-11 h-11 rounded-full flex items-center justify-center cursor-pointer ${
                        isDark ? 'bg-white text-black' : 'bg-black text-white'
                      }`}
                    >
                      <SkipForward className="w-4 h-4 fill-current" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Synchronized Android Ongoing Live Notification */}
              <div
                className={`rounded-2xl p-3.5 border transition-all duration-300 ${
                  isResting
                    ? isDark
                      ? 'bg-[#0C0C0E] border-[#22C55E]/35'
                      : 'bg-[#F8FAFC] border-[#22C55E]/40'
                    : isDark
                      ? 'bg-[#0C0C0E]/50 border-white/6 opacity-55'
                      : 'bg-[#F8F8FA] border-black/6 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs mb-2">
                  <div className="flex items-center gap-2">
                    <Bell className="w-3.5 h-3.5 text-[#22C55E]" />
                    <span className="font-bold text-[var(--ink)]">
                      Android Live Notification
                    </span>
                    <span className="text-[11px] text-[var(--ink-muted)]">
                      · {isResting ? 'Ongoing Chronometer' : 'Dismissed via stopForeground'}
                    </span>
                  </div>
                  <span className="font-bold tabular-nums text-[#22C55E]">
                    {isResting ? formatDuration(restSeconds) : 'Cleared'}
                  </span>
                </div>
                <div
                  className={`h-1.5 w-full rounded-full overflow-hidden mb-2.5 ${
                    isDark ? 'bg-white/10' : 'bg-black/10'
                  }`}
                >
                  <div
                    className="h-full rounded-full bg-[#22C55E] transition-all duration-300"
                    style={{ width: `${restProgressPct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="text-[var(--ink-muted)]">
                    Bench Press · Push Day
                  </span>
                  <div className="flex items-center gap-2 font-bold">
                    <button
                      type="button"
                      onClick={handleAdd15}
                      className="text-[var(--ink)] hover:underline cursor-pointer"
                    >
                      +15s
                    </button>
                    <button
                      type="button"
                      onClick={handleStopOrSkip}
                      className="text-[#EF4444] hover:underline cursor-pointer"
                    >
                      Skip
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* 3. Featured Wide Split Card: GPS & Indoor Running Tracker */}
          <article
            id="running-tracker"
            className={`${cardSurfaceClass} min-w-0 md:col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center`}
          >
            <div className="lg:col-span-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  03 · Running Tracker
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    isDark ? 'bg-[#E8F54F]/15 text-[#E8F54F]' : 'bg-black/8 text-black'
                  }`}
                >
                  Outdoor GPS &amp; Indoor Mode
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--ink)]">
                GPS &amp; Indoor Running Tracker with Multi-Provider Maps
              </h3>

              <p className="text-sm sm:text-[15px] text-[var(--ink-muted)] leading-relaxed">
                Track outdoor GPS runs or switch to battery-friendly Indoor Stopwatch Timer mode
                with target distance goals (<code className="font-mono text-xs">km</code> /{' '}
                <code className="font-mono text-xs">mi</code>), live pace, and calorie estimation
                calibrated from your personal Calorie Profile.
              </p>

              {/* Mode + Unit Controls */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div
                  className={`inline-flex rounded-full p-1 border ${
                    isDark ? 'bg-[#1C1C1E] border-white/10' : 'bg-[#F2F2F7] border-black/10'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setRunMode('gps')}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                      runMode === 'gps'
                        ? isDark
                          ? 'bg-white text-black'
                          : 'bg-black text-white'
                        : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    <Compass className="w-3.5 h-3.5" />
                    Outdoor GPS
                  </button>
                  <button
                    type="button"
                    onClick={() => setRunMode('indoor')}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                      runMode === 'indoor'
                        ? isDark
                          ? 'bg-white text-black'
                          : 'bg-black text-white'
                        : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    <Timer className="w-3.5 h-3.5" />
                    Indoor Stopwatch
                  </button>
                </div>

                <div
                  className={`inline-flex rounded-full p-1 border ${
                    isDark ? 'bg-[#1C1C1E] border-white/10' : 'bg-[#F2F2F7] border-black/10'
                  }`}
                >
                  {(['km', 'mi'] as const).map((unit) => (
                    <button
                      key={unit}
                      type="button"
                      onClick={() => setRunUnit(unit)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                        runUnit === unit
                          ? isDark
                            ? 'bg-[#E8F54F] text-black'
                            : 'bg-black text-white'
                          : 'text-[var(--ink-muted)]'
                      }`}
                    >
                      {unit}
                    </button>
                  ))}
                </div>
              </div>

              {/* Switchable Map Providers */}
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  Switchable Map Styles ({selectedProvider.name})
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {MAP_PROVIDERS.map((prov) => {
                    const active = prov.id === mapProviderId;
                    return (
                      <button
                        key={prov.id}
                        type="button"
                        onClick={() => setMapProviderId(prov.id)}
                        className={`spring-press text-left rounded-2xl px-3 py-2.5 border cursor-pointer ${
                          active
                            ? isDark
                              ? 'bg-[#1C1C1E] border-[#E8F54F]/55'
                              : 'bg-[#F2F2F7] border-black/35'
                            : isDark
                              ? 'bg-[#111113] border-white/8 hover:border-white/18'
                              : 'bg-[#F8F8FA] border-black/8 hover:border-black/20'
                        }`}
                      >
                        <div className="text-xs font-bold text-[var(--ink)]">{prov.name}</div>
                        <div className="text-[11px] text-[var(--ink-muted)] truncate">
                          {prov.subtitle}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Privacy Callout */}
              <div
                className={`rounded-2xl px-3.5 py-2.5 border flex items-start gap-2.5 text-xs leading-relaxed ${
                  isDark
                    ? 'bg-[#111113] border-white/10 text-[var(--ink-secondary)]'
                    : 'bg-[#F2F2F7] border-black/8 text-[var(--ink-secondary)]'
                }`}
              >
                <Lock className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                <span>
                  All GPS routes stay local on your device—no external servers or tracking (only map
                  tile servers are contacted when the map view is consent-enabled).
                </span>
              </div>
            </div>

            {/* Right Interactive Map & Run Canvas */}
            <div className="lg:col-span-6 space-y-3">
              <div
                className="relative h-[300px] sm:h-[330px] rounded-[22px] overflow-hidden border transition-colors duration-300"
                style={{
                  backgroundColor: mapBg,
                  borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)',
                }}
              >
                {runMode === 'gps' ? (
                  <>
                    {/* Vector Map Preview reacting to Provider & Map Color Theme */}
                    <svg
                      viewBox="0 0 480 320"
                      className="w-full h-full transition-transform duration-500 ease-out"
                      style={{
                        transform: cameraCentered ? 'scale(1.09) translate3d(-6px, 4px, 0)' : 'scale(1)',
                      }}
                    >
                      {/* Street Grid / Terrain Contours depending on provider */}
                      {mapProviderId === 'opentopomap' ? (
                        <g fill="none" stroke={mapRoad} strokeWidth="1.5" opacity="0.85">
                          <ellipse cx="140" cy="110" rx="95" ry="52" />
                          <ellipse cx="140" cy="110" rx="64" ry="34" />
                          <ellipse cx="350" cy="215" rx="110" ry="64" />
                          <ellipse cx="350" cy="215" rx="70" ry="40" />
                          <path d="M0 245 Q160 190 310 250 T480 210" strokeDasharray="6 4" />
                        </g>
                      ) : (
                        <g stroke={mapRoad} strokeLinecap="round" opacity="0.9">
                          <path d="M0 64 H480 M0 132 H480 M0 205 H480 M0 270 H480" strokeWidth="4" />
                          <path d="M72 0 V320 M168 0 V320 M272 0 V320 M384 0 V320" strokeWidth="4" />
                          {mapProviderId === 'osm_hot' && (
                            <>
                              <path d="M24 0 L240 320" strokeWidth="2.5" strokeDasharray="4 5" />
                              <path d="M260 0 L470 280" strokeWidth="3" />
                            </>
                          )}
                          {mapProviderId === 'carto' && (
                            <>
                              <rect x="88" y="80" width="64" height="36" rx="6" fill={mapRoad} opacity="0.35" />
                              <rect x="288" y="148" width="80" height="44" rx="6" fill={mapRoad} opacity="0.35" />
                            </>
                          )}
                        </g>
                      )}

                      {/* Recorded GPS Run Polyline */}
                      <path
                        d="M78 250 C102 212, 130 220, 162 178 C196 132, 232 152, 266 112 C298 76, 336 92, 378 62"
                        fill="none"
                        stroke={mapAccent}
                        strokeWidth="6"
                        strokeLinecap="round"
                      />
                      {/* Start Pin */}
                      <circle cx="78" cy="250" r="7" fill="#22C55E" />
                      {/* Live Runner Location Marker */}
                      <circle cx="378" cy="62" r="16" fill={mapAccent} fillOpacity="0.22" />
                      <circle cx="378" cy="62" r="7" fill={mapAccent} />
                    </svg>

                    {/* Top Provider Chip */}
                    <div className="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-black/70 backdrop-blur-md text-white px-3 py-1 text-[11px] font-semibold border border-white/15">
                      <MapPin className="w-3.5 h-3.5" style={{ color: mapAccent }} />
                      <span>{selectedProvider.name}</span>
                      <span className="text-white/55">· {selectedMapColor.name}</span>
                    </div>

                    {/* Recenter my_location button */}
                    <button
                      type="button"
                      onClick={recenterMap}
                      aria-label="Center map on current location"
                      className="spring-press absolute top-3 right-3 w-9 h-9 rounded-full bg-black/75 text-white border border-white/20 flex items-center justify-center cursor-pointer"
                      title="Animate map camera to current location"
                    >
                      <Navigation className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  /* Indoor Stopwatch Mode View */
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 pb-20 text-center">
                    <div className="w-14 h-14 rounded-full bg-[#22C55E]/15 text-[#22C55E] flex items-center justify-center mb-3">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </div>
                    <div className="text-xs font-bold uppercase tracking-widest text-[var(--ink-muted)]">
                      Indoor Stopwatch Timer · Battery-Friendly
                    </div>
                    <div
                      className="text-4xl font-extrabold tabular-nums mt-1"
                      style={{ color: isDark ? '#FFFFFF' : '#000000' }}
                    >
                      24:18
                    </div>
                    <p className="text-xs text-[var(--ink-muted)] mt-2 max-w-[260px]">
                      Zero GPS radio drain for treadmills and indoor tracks—log distance &amp; pace
                      with full Calorie Profile estimation.
                    </p>
                  </div>
                )}

                {/* Bottom Metrics Bar Overlay */}
                <div className="absolute bottom-3 inset-x-3 rounded-2xl bg-black/78 backdrop-blur-md border border-white/12 px-4 py-3 text-white grid grid-cols-3 gap-2">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-white/60">Goal</div>
                    <div className="text-base font-extrabold tabular-nums">
                      {runUnit === 'km' ? '5.00 km' : '3.11 mi'}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-white/60">Pace</div>
                    <div className="text-base font-extrabold tabular-nums">
                      {runUnit === 'km' ? '04:52 /km' : '07:50 /mi'}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-white/60">Calorie Est.</div>
                    <div className="text-base font-extrabold tabular-nums">340 kcal</div>
                  </div>
                </div>
              </div>

              {/* Map Color Theme Pills + Attribution */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  {MAP_COLOR_THEMES.map((colorOpt) => {
                    const active = colorOpt.id === mapColorId;
                    return (
                      <button
                        key={colorOpt.id}
                        type="button"
                        onClick={() => setMapColorId(colorOpt.id)}
                        className={`spring-press inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border cursor-pointer ${
                          active
                            ? isDark
                              ? 'bg-white text-black border-white'
                              : 'bg-black text-white border-black'
                            : isDark
                              ? 'bg-[#1C1C1E] text-white/75 border-white/10'
                              : 'bg-[#F2F2F7] text-black/75 border-black/10'
                        }`}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-white/30"
                          style={{ backgroundColor: colorOpt.swatch }}
                        />
                        {colorOpt.name}
                      </button>
                    );
                  })}
                </div>
                <span className="text-[11px] text-[var(--ink-muted)]">
                  {selectedProvider.attribution}
                </span>
              </div>
            </div>
          </article>

          {/* 4. Interactive Anatomical Body Atlas & Measurements */}
          <article
            id="body-atlas"
            className={`${cardSurfaceClass} min-w-0 md:col-span-6 lg:col-span-7 flex flex-col justify-between`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  04 · Body Atlas &amp; Measurements
                </span>
                <div className="flex items-center gap-1.5">
                  {/* Male / Female Toggle */}
                  <div
                    className={`inline-flex rounded-full p-0.5 border text-[11px] font-bold ${
                      isDark ? 'bg-[#1C1C1E] border-white/10' : 'bg-[#F2F2F7] border-black/10'
                    }`}
                  >
                    {(['male', 'female'] as const).map((sex) => (
                      <button
                        key={sex}
                        type="button"
                        onClick={() => setAtlasSex(sex)}
                        className={`px-2.5 py-1 rounded-full capitalize cursor-pointer ${
                          atlasSex === sex
                            ? isDark
                              ? 'bg-white text-black'
                              : 'bg-black text-white'
                            : 'text-[var(--ink-muted)]'
                        }`}
                      >
                        {sex}
                      </button>
                    ))}
                  </div>
                  {/* Front / Back Toggle */}
                  <div
                    className={`inline-flex rounded-full p-0.5 border text-[11px] font-bold ${
                      isDark ? 'bg-[#1C1C1E] border-white/10' : 'bg-[#F2F2F7] border-black/10'
                    }`}
                  >
                    {(['front', 'back'] as const).map((side) => (
                      <button
                        key={side}
                        type="button"
                        onClick={() => handleSideChange(side)}
                        className={`px-2.5 py-1 rounded-full capitalize cursor-pointer ${
                          atlasSide === side
                            ? isDark
                              ? 'bg-[#E8F54F] text-black'
                              : 'bg-black text-white'
                            : 'text-[var(--ink-muted)]'
                        }`}
                      >
                        {side}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <h3 className="text-xl font-bold text-[var(--ink)] mb-2">
                Interactive Anatomical Body Atlas &amp; Measurements
              </h3>
              <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                Toggle between Front and Back views and Male and Female anatomical muscle diagrams
                directly in the app. Log per-muscle or custom measurements, switch units (
                <code className="font-mono text-xs">cm</code>,{' '}
                <code className="font-mono text-xs">in</code>,{' '}
                <code className="font-mono text-xs">mm</code>), and view historical progress trend
                charts.
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              {/* Clickable SVG Anatomy Diagram */}
              <div
                className={`sm:col-span-5 rounded-2xl p-3 border flex items-center justify-center h-[240px] ${
                  isDark ? 'bg-[#09090B] border-white/10' : 'bg-[#F2F2F7] border-black/8'
                }`}
              >
                <svg viewBox="0 0 200 260" className="h-full w-auto" role="img" aria-label={`${atlasSex} ${atlasSide} anatomy diagram`}>
                  {/* Head & Neck */}
                  <circle cx="100" cy="24" r="14" fill="#1C1C1E" stroke={isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)'} strokeWidth="1.5" />
                  {/* Body Silhouette scaled cleanly for Male vs Female proportions */}
                  <path
                    d={
                      atlasSex === 'male'
                        ? 'M78 44 L122 44 L146 62 L156 126 L141 130 L132 88 L128 144 L136 244 L112 244 L103 166 L97 166 L88 244 L64 244 L72 144 L68 88 L59 130 L44 126 L54 62 Z'
                        : 'M82 44 L118 44 L138 62 L148 124 L134 128 L126 88 L121 138 L134 162 L128 244 L110 244 L103 168 L97 168 L90 244 L72 244 L66 162 L79 138 L74 88 L66 128 L52 124 L62 62 Z'
                    }
                    fill="#141418"
                    stroke={isDark ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.45)'}
                    strokeWidth="1.5"
                  />

                  {atlasSide === 'front' ? (
                    <>
                      {/* Shoulders */}
                      <g onClick={() => setSelectedMuscleId('shoulders')} className="cursor-pointer">
                        <ellipse cx="62" cy="64" rx="11" ry="12" fill={selectedMuscleId === 'shoulders' ? '#E8F54F' : '#F3F0EE'} opacity={selectedMuscleId === 'shoulders' ? 1 : 0.78} />
                        <ellipse cx="138" cy="64" rx="11" ry="12" fill={selectedMuscleId === 'shoulders' ? '#E8F54F' : '#F3F0EE'} opacity={selectedMuscleId === 'shoulders' ? 1 : 0.78} />
                      </g>
                      {/* Chest */}
                      <g onClick={() => setSelectedMuscleId('chest')} className="cursor-pointer">
                        <path d="M74 60 Q100 66 98 84 L73 82 Z" fill={selectedMuscleId === 'chest' ? '#E8F54F' : '#F3F0EE'} opacity={selectedMuscleId === 'chest' ? 1 : 0.8} />
                        <path d="M126 60 Q100 66 102 84 L127 82 Z" fill={selectedMuscleId === 'chest' ? '#E8F54F' : '#F3F0EE'} opacity={selectedMuscleId === 'chest' ? 1 : 0.8} />
                      </g>
                      {/* Biceps */}
                      <g onClick={() => setSelectedMuscleId('biceps')} className="cursor-pointer">
                        <rect x="49" y="80" width="11" height="28" rx="5" fill={selectedMuscleId === 'biceps' ? '#E8F54F' : '#F3F0EE'} opacity={selectedMuscleId === 'biceps' ? 1 : 0.78} />
                        <rect x="140" y="80" width="11" height="28" rx="5" fill={selectedMuscleId === 'biceps' ? '#E8F54F' : '#F3F0EE'} opacity={selectedMuscleId === 'biceps' ? 1 : 0.78} />
                      </g>
                      {/* Abs */}
                      <g onClick={() => setSelectedMuscleId('abs')} className="cursor-pointer">
                        <rect x="85" y="88" width="13" height="42" rx="4" fill={selectedMuscleId === 'abs' ? '#E8F54F' : '#F3F0EE'} opacity={selectedMuscleId === 'abs' ? 1 : 0.78} />
                        <rect x="102" y="88" width="13" height="42" rx="4" fill={selectedMuscleId === 'abs' ? '#E8F54F' : '#F3F0EE'} opacity={selectedMuscleId === 'abs' ? 1 : 0.78} />
                      </g>
                      {/* Quads */}
                      <g onClick={() => setSelectedMuscleId('quads')} className="cursor-pointer">
                        <rect x="74" y="150" width="19" height="46" rx="8" fill={selectedMuscleId === 'quads' ? '#E8F54F' : '#F3F0EE'} opacity={selectedMuscleId === 'quads' ? 1 : 0.78} />
                        <rect x="107" y="150" width="19" height="46" rx="8" fill={selectedMuscleId === 'quads' ? '#E8F54F' : '#F3F0EE'} opacity={selectedMuscleId === 'quads' ? 1 : 0.78} />
                      </g>
                      {/* Calves */}
                      <g onClick={() => setSelectedMuscleId('calves')} className="cursor-pointer">
                        <rect x="72" y="204" width="15" height="32" rx="6" fill={selectedMuscleId === 'calves' ? '#E8F54F' : '#F3F0EE'} opacity={selectedMuscleId === 'calves' ? 1 : 0.75} />
                        <rect x="113" y="204" width="15" height="32" rx="6" fill={selectedMuscleId === 'calves' ? '#E8F54F' : '#F3F0EE'} opacity={selectedMuscleId === 'calves' ? 1 : 0.75} />
                      </g>
                    </>
                  ) : (
                    <>
                      {/* Traps */}
                      <path
                        onClick={() => setSelectedMuscleId('traps')}
                        className="cursor-pointer"
                        d="M84 44 L116 44 L126 62 L100 72 L74 62 Z"
                        fill={selectedMuscleId === 'traps' ? '#E8F54F' : '#F3F0EE'}
                        opacity={selectedMuscleId === 'traps' ? 1 : 0.8}
                      />
                      {/* Lats */}
                      <path
                        onClick={() => setSelectedMuscleId('lats')}
                        className="cursor-pointer"
                        d="M73 66 L100 76 L127 66 L118 108 L82 108 Z"
                        fill={selectedMuscleId === 'lats' ? '#E8F54F' : '#F3F0EE'}
                        opacity={selectedMuscleId === 'lats' ? 1 : 0.8}
                      />
                      {/* Triceps */}
                      <g onClick={() => setSelectedMuscleId('triceps')} className="cursor-pointer">
                        <rect x="49" y="78" width="11" height="28" rx="5" fill={selectedMuscleId === 'triceps' ? '#E8F54F' : '#F3F0EE'} opacity={selectedMuscleId === 'triceps' ? 1 : 0.78} />
                        <rect x="140" y="78" width="11" height="28" rx="5" fill={selectedMuscleId === 'triceps' ? '#E8F54F' : '#F3F0EE'} opacity={selectedMuscleId === 'triceps' ? 1 : 0.78} />
                      </g>
                      {/* Lower Back */}
                      <rect
                        onClick={() => setSelectedMuscleId('lower_back')}
                        className="cursor-pointer"
                        x="84"
                        y="110"
                        width="32"
                        height="24"
                        rx="6"
                        fill={selectedMuscleId === 'lower_back' ? '#E8F54F' : '#F3F0EE'}
                        opacity={selectedMuscleId === 'lower_back' ? 1 : 0.78}
                      />
                      {/* Glutes */}
                      <g onClick={() => setSelectedMuscleId('glutes')} className="cursor-pointer">
                        <ellipse cx="87" cy="148" rx="13" ry="14" fill={selectedMuscleId === 'glutes' ? '#E8F54F' : '#F3F0EE'} opacity={selectedMuscleId === 'glutes' ? 1 : 0.8} />
                        <ellipse cx="113" cy="148" rx="13" ry="14" fill={selectedMuscleId === 'glutes' ? '#E8F54F' : '#F3F0EE'} opacity={selectedMuscleId === 'glutes' ? 1 : 0.8} />
                      </g>
                      {/* Hamstrings */}
                      <g onClick={() => setSelectedMuscleId('hamstrings')} className="cursor-pointer">
                        <rect x="74" y="168" width="18" height="44" rx="8" fill={selectedMuscleId === 'hamstrings' ? '#E8F54F' : '#F3F0EE'} opacity={selectedMuscleId === 'hamstrings' ? 1 : 0.78} />
                        <rect x="108" y="168" width="18" height="44" rx="8" fill={selectedMuscleId === 'hamstrings' ? '#E8F54F' : '#F3F0EE'} opacity={selectedMuscleId === 'hamstrings' ? 1 : 0.78} />
                      </g>
                    </>
                  )}
                </svg>
              </div>

              {/* Muscle Selector + Trend Chart */}
              <div className="sm:col-span-7 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {activeMuscleList.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedMuscleId(m.id)}
                      className={`spring-press px-2.5 py-1 rounded-full text-[11px] font-semibold border cursor-pointer ${
                        m.id === activeMuscle.id
                          ? isDark
                            ? 'bg-[#E8F54F] text-black border-[#E8F54F]'
                            : 'bg-black text-white border-black'
                          : isDark
                            ? 'bg-[#1C1C1E] text-white/75 border-white/10'
                            : 'bg-[#F2F2F7] text-black/75 border-black/10'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                {/* Selected Measurement + Sparkline Card */}
                <div
                  className={`rounded-2xl p-4 border ${
                    isDark ? 'bg-[#1C1C1E] border-white/10' : 'bg-[#F2F2F7] border-black/8'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                        {activeMuscle.category} · {atlasSex === 'male' ? 'Male' : 'Female'} {atlasSide}
                      </div>
                      <div className="text-2xl font-extrabold tabular-nums text-[var(--ink)]">
                        {convertMeasurement(activeMuscle.sampleCm)}{' '}
                        <span className="text-sm font-semibold text-[var(--ink-muted)]">
                          {atlasUnit}
                        </span>
                      </div>
                    </div>

                    {/* Unit Switcher */}
                    <div
                      className={`inline-flex rounded-full p-0.5 border text-[11px] font-bold ${
                        isDark ? 'bg-black/50 border-white/10' : 'bg-white border-black/10'
                      }`}
                    >
                      {(['cm', 'in', 'mm'] as const).map((unit) => (
                        <button
                          key={unit}
                          type="button"
                          onClick={() => setAtlasUnit(unit)}
                          className={`px-2 py-0.5 rounded-full cursor-pointer ${
                            atlasUnit === unit
                              ? isDark
                                ? 'bg-white text-black'
                                : 'bg-black text-white'
                              : 'text-[var(--ink-muted)]'
                          }`}
                        >
                          {unit}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Historical Trend SVG Line */}
                  <svg viewBox="0 0 240 56" className="w-full h-14 overflow-visible">
                    {(() => {
                      const vals = activeMuscle.trendCm;
                      const min = Math.min(...vals);
                      const max = Math.max(...vals);
                      const span = Math.max(0.5, max - min);
                      const pts = vals
                        .map((v, i) => {
                          const x = 10 + (i / (vals.length - 1)) * 220;
                          const y = 44 - ((v - min) / span) * 32;
                          return `${x},${y}`;
                        })
                        .join(' ');
                      return (
                        <>
                          <polyline
                            fill="none"
                            stroke={isDark ? '#E8F54F' : '#111113'}
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            points={pts}
                          />
                          {vals.map((v, i) => {
                            const x = 10 + (i / (vals.length - 1)) * 220;
                            const y = 44 - ((v - min) / span) * 32;
                            return (
                              <circle
                                key={i}
                                cx={x}
                                cy={y}
                                r={i === vals.length - 1 ? 4 : 2.5}
                                fill={isDark ? '#E8F54F' : '#111113'}
                              />
                            );
                          })}
                        </>
                      );
                    })()}
                  </svg>
                </div>
              </div>
            </div>
          </article>

          {/* 5. Google Health Connect & Wearable Telemetry */}
          <article className={`${cardSurfaceClass} min-w-0 md:col-span-6 lg:col-span-5 flex flex-col justify-between`}>
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  05 · Health Connect
                </span>
                <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold bg-[#EF4444]/15 text-[#EF4444] border border-[#EF4444]/25">
                  <HeartPulse className="w-3 h-3" />
                  Optional Two-Way Sync
                </span>
              </div>
              <h3 className="text-xl font-bold text-[var(--ink)] mb-2">
                Google Health Connect &amp; Wearable Telemetry
              </h3>
              <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                Optional two-way workout &amp; run syncing with Google Health Connect plus wearable
                insights (Heart Rate zones/BPM curves, active calories, active minutes, and daily
                steps) surfaced cleanly in Session Breakdowns and the Overview Panel.
              </p>
            </div>

            {/* Wearable Telemetry Preview Cards */}
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              {/* Heart Rate BPM Curve */}
              <div
                className={`col-span-2 rounded-2xl p-3.5 border ${
                  isDark ? 'bg-[#1C1C1E] border-white/10' : 'bg-[#F2F2F7] border-black/8'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
                    <HeartPulse className="w-4 h-4 text-[#EF4444]" />
                    <span>Heart Rate Zones &amp; BPM Curve</span>
                  </div>
                  <span className="text-xs font-extrabold tabular-nums text-[#EF4444]">
                    142 bpm peak
                  </span>
                </div>
                <svg viewBox="0 0 280 46" className="w-full h-11">
                  <path
                    d="M4 38 L28 32 L54 28 L82 22 L112 14 L144 10 L176 16 L208 9 L240 19 L276 26"
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div
                className={`rounded-2xl p-3 border ${
                  isDark ? 'bg-[#1C1C1E] border-white/10' : 'bg-[#F2F2F7] border-black/8'
                }`}
              >
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--ink-muted)]">
                  <Flame className="w-3.5 h-3.5 text-[#FF9500]" />
                  <span>Active Calories</span>
                </div>
                <div className="mt-1 text-lg font-extrabold tabular-nums text-[var(--ink)]">
                  480 <span className="text-xs font-medium text-[var(--ink-muted)]">kcal</span>
                </div>
              </div>

              <div
                className={`rounded-2xl p-3 border ${
                  isDark ? 'bg-[#1C1C1E] border-white/10' : 'bg-[#F2F2F7] border-black/8'
                }`}
              >
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--ink-muted)]">
                  <Activity className="w-3.5 h-3.5 text-[#22C55E]" />
                  <span>Active Minutes</span>
                </div>
                <div className="mt-1 text-lg font-extrabold tabular-nums text-[var(--ink)]">
                  58 <span className="text-xs font-medium text-[var(--ink-muted)]">min</span>
                </div>
              </div>

              <div
                className={`col-span-2 rounded-2xl p-3 border flex items-center justify-between ${
                  isDark ? 'bg-[#1C1C1E] border-white/10' : 'bg-[#F2F2F7] border-black/8'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Footprints className="w-4 h-4 text-[#007AFF]" />
                  <div>
                    <div className="text-xs font-bold text-[var(--ink)]">Daily Steps</div>
                    <div className="text-[11px] text-[var(--ink-muted)]">
                      Wearable telemetry · Samsung / Garmin / Fitbit via Health Connect
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-sm font-extrabold tabular-nums text-[var(--ink)]">
                  <Watch className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
                  <span>8,420</span>
                </div>
              </div>
            </div>
          </article>

          {/* 6. Jetpack Glance Widgets & Lossless Backups */}
          <article
            className={`${cardSurfaceClass} min-w-0 md:col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center`}
          >
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  06 · Widgets &amp; Backups
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[var(--ink)]">
                Jetpack Glance Widgets &amp; Lossless Backups
              </h3>
              <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                Android home screen widgets (<em>&ldquo;Today&apos;s Workout&rdquo;</em> &amp;{' '}
                <em>&ldquo;Weekly Stats&rdquo;</em>), full lossless{' '}
                <code className="font-mono text-xs">.json</code> local Export/Import (preserving
                custom day photos, GPS routes, and Health metrics), plus optional Gmail / Google
                Drive cloud backup.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* TodayWorkoutWidget preview */}
              <div
                className={`rounded-[22px] p-4 border ${
                  isDark ? 'bg-[#1C1C1E] border-white/12' : 'bg-[#F2F2F7] border-black/10'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-bold text-[var(--ink-muted)] mb-2">
                  <span>Today&apos;s Workout</span>
                  <Smartphone className="w-3.5 h-3.5" />
                </div>
                <div className="text-base font-extrabold text-[var(--ink)]">Push Day</div>
                <div className="text-xs text-[var(--ink-muted)] mt-0.5">
                  4 exercises · 11 sets
                </div>
                <div className="mt-3 inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold bg-[#E8F54F] text-black">
                  Glance Widget
                </div>
              </div>

              {/* WeeklyStatsWidget preview */}
              <div
                className={`rounded-[22px] p-4 border ${
                  isDark ? 'bg-[#1C1C1E] border-white/12' : 'bg-[#F2F2F7] border-black/10'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-bold text-[var(--ink-muted)] mb-2">
                  <span>Weekly Stats</span>
                  <Shield className="w-3.5 h-3.5" />
                </div>
                <div className="text-base font-extrabold tabular-nums text-[var(--ink)]">
                  4 Sessions
                </div>
                <div className="mt-2 flex items-end gap-1.5 h-7">
                  {[45, 70, 55, 90, 35, 80, 60].map((h, idx) => (
                    <span
                      key={idx}
                      className={`flex-1 rounded-sm ${
                        idx === 3
                          ? isDark
                            ? 'bg-[#E8F54F]'
                            : 'bg-black'
                          : isDark
                            ? 'bg-white/20'
                            : 'bg-black/20'
                      }`}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>

              {/* Lossless JSON & Optional Drive Sync */}
              <div
                className={`rounded-[22px] p-4 border flex flex-col justify-between ${
                  isDark ? 'bg-[#1C1C1E] border-white/12' : 'bg-[#F2F2F7] border-black/10'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
                    <FileJson className="w-4 h-4 text-[#22C55E]" />
                    <span>Lossless .json</span>
                  </div>
                  <p className="text-[11px] text-[var(--ink-muted)] leading-snug">
                    Includes custom day photos, GPS tracks &amp; health telemetry.
                  </p>
                </div>
                <div className="mt-3 pt-2.5 border-t border-[var(--border-hairline)] flex items-center justify-between text-[11px] font-semibold text-[var(--ink)]">
                  <span className="inline-flex items-center gap-1">
                    <Database className="w-3 h-3" />
                    Local Export
                  </span>
                  <span className="inline-flex items-center gap-1 text-[var(--ink-muted)]">
                    <CloudUpload className="w-3 h-3" />
                    Opt-in Drive
                  </span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
