import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import {
  Bell,
  Check,
  Compass,
  Navigation,
  Play,
  RotateCcw,
  SkipForward,
  Square,
  Timer,
} from 'lucide-react';
import { MAP_COLOR_THEMES, MAP_PROVIDERS, type MapProviderItem } from '../data/appData';
import { CartographicMap } from './CartographicMap';

const preloadBodyAtlas = () => import('./BodyAtlasSvg');
const BodyAtlasSvg = lazy(() =>
  preloadBodyAtlas().then((m) => ({ default: m.BodyAtlasSvg }))
);

interface FeatureShowcaseProps {
  isDark: boolean;
}

type ModuleId = 'rest' | 'running' | 'atlas' | 'health' | 'widgets';

const MODULES: { id: ModuleId; shortLabel: string; title: string; summary: string }[] = [
  {
    id: 'rest',
    shortLabel: 'Splits & Rest',
    title: 'Workout Splits & Synchronized Rest Alerts',
    summary:
      'Custom Push/Pull/Legs splits with drag reordering, RPE logs, and an Active Rest pill mirrored directly to an Android Live Notification.',
  },
  {
    id: 'running',
    shortLabel: 'Running Maps',
    title: 'GPS & Indoor Running with Multi-Style Maps',
    summary:
      'Outdoor GPS or battery-friendly Indoor stopwatch mode with OpenStreetMap, OSM Humanitarian, OpenTopoMap, and Carto routes stored purely on-device.',
  },
  {
    id: 'atlas',
    shortLabel: 'Body Atlas',
    title: 'Interactive Anatomical Body Atlas',
    summary:
      'Toggle Front/Back and Male/Female muscle diagrams, convert units across cm, in, and mm, and inspect historical measurement trends.',
  },
  {
    id: 'health',
    shortLabel: 'Health Connect',
    title: 'Google Health Connect Telemetry',
    summary:
      'Optional two-way workout syncing plus heart rate zone curves, active calories, active minutes, and daily steps surfaced cleanly per session.',
  },
  {
    id: 'widgets',
    shortLabel: 'Widgets & JSON',
    title: 'Jetpack Glance Widgets & Lossless JSON',
    summary:
      'Home screen widgets for Today’s Workout and Weekly Stats paired with full lossless .json export/import and opt-in Google Drive backup.',
  },
];

const FRONT_MUSCLES = [
  { id: 'chest', label: 'Chest', cm: 104.5, trend: [101.2, 102.0, 102.8, 103.4, 104.1, 104.5] },
  { id: 'shoulders', label: 'Shoulders', cm: 121.0, trend: [118.4, 119.0, 119.6, 120.2, 120.7, 121.0] },
  { id: 'biceps', label: 'Biceps', cm: 39.2, trend: [37.4, 37.9, 38.2, 38.6, 38.9, 39.2] },
  { id: 'abs', label: 'Abs / Core', cm: 80.5, trend: [83.0, 82.4, 81.9, 81.2, 80.8, 80.5] },
  { id: 'quads', label: 'Quads', cm: 61.8, trend: [59.1, 59.8, 60.4, 60.9, 61.3, 61.8] },
  { id: 'calves', label: 'Calves', cm: 38.6, trend: [37.5, 37.8, 38.0, 38.2, 38.4, 38.6] },
];

const BACK_MUSCLES = [
  { id: 'lats', label: 'Upper Back & Lats', cm: 114.2, trend: [110.8, 111.5, 112.4, 113.0, 113.7, 114.2] },
  { id: 'traps', label: 'Traps', cm: 44.0, trend: [42.0, 42.6, 43.1, 43.4, 43.7, 44.0] },
  { id: 'triceps', label: 'Triceps', cm: 39.0, trend: [37.2, 37.6, 38.1, 38.5, 38.8, 39.0] },
  { id: 'lower_back', label: 'Lower Back', cm: 81.0, trend: [83.2, 82.6, 82.1, 81.6, 81.2, 81.0] },
  { id: 'glutes', label: 'Glutes', cm: 99.4, trend: [97.0, 97.6, 98.1, 98.6, 99.0, 99.4] },
  { id: 'hamstrings', label: 'Hamstrings', cm: 58.4, trend: [56.2, 56.8, 57.3, 57.7, 58.1, 58.4] },
];

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const FeatureShowcase: React.FC<FeatureShowcaseProps> = ({ isDark }) => {
  const [activeModule, setActiveModule] = useState<ModuleId>('rest');

  // Rest Timer state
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
    const next = !setChecked;
    setSetChecked(next);
    if (next) {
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

  const restPct =
    isResting && totalSeconds > 0 ? Math.min(100, Math.max(4, (restSeconds / totalSeconds) * 100)) : 0;

  // Running Map state
  const [runMode, setRunMode] = useState<'gps' | 'indoor'>('gps');
  const [runUnit, setRunUnit] = useState<'km' | 'mi'>('km');
  const [mapProviderId, setMapProviderId] = useState<MapProviderItem['id']>('osm_standard');
  const [mapColorId, setMapColorId] = useState<string>('auto');
  const [cameraCentered, setCameraCentered] = useState(false);

  const selectedProvider = useMemo(
    () => MAP_PROVIDERS.find((p) => p.id === mapProviderId) ?? MAP_PROVIDERS[0],
    [mapProviderId]
  );
  const selectedColor = useMemo(
    () => MAP_COLOR_THEMES.find((c) => c.id === mapColorId) ?? MAP_COLOR_THEMES[0],
    [mapColorId]
  );

  // Body Atlas state
  const [atlasSex, setAtlasSex] = useState<'male' | 'female'>('male');
  const [atlasSide, setAtlasSide] = useState<'front' | 'back'>('front');
  const [atlasUnit, setAtlasUnit] = useState<'cm' | 'in' | 'mm'>('cm');
  const [muscleId, setMuscleId] = useState<string>('chest');

  const muscleList = atlasSide === 'front' ? FRONT_MUSCLES : BACK_MUSCLES;
  const activeMuscle = muscleList.find((m) => m.id === muscleId) ?? muscleList[0];

  useEffect(() => {
    const id = window.setTimeout(() => {
      void preloadBodyAtlas();
    }, 800);
    return () => window.clearTimeout(id);
  }, []);

  const convertVal = (cm: number) => {
    if (atlasUnit === 'in') return (cm / 2.54).toFixed(1);
    if (atlasUnit === 'mm') return Math.round(cm * 10).toString();
    return cm.toFixed(1);
  };

  return (
    <section
      id="product"
      className="scroll-mt-16 section-seam py-12 sm:py-24 px-4 sm:px-8 lg:px-12 border-b border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-[1640px]">
        <div data-reveal className="max-w-[580px] mb-8 sm:mb-16">
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-3">
            System Instruments
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-[var(--ink)]">
            Five Focused Instruments. One Offline App.
          </h2>
          <p className="mt-4 text-base text-[var(--ink-muted)] leading-[1.6]">
            Select any capability to test its real interaction model right on the stage.
          </p>
        </div>

        {/* Mobile Horizontal Selector Pills + Desktop 5/7 Index + Interactive Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-start">
          {/* Mobile: Compact Scrollable Instrument Tabs pinned right above live stage */}
          <div className="lg:hidden flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:-mx-8 sm:px-8 pb-1">
            {MODULES.map((mod) => {
              const active = activeModule === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onMouseEnter={mod.id === 'atlas' ? preloadBodyAtlas : undefined}
                  onFocus={mod.id === 'atlas' ? preloadBodyAtlas : undefined}
                  onClick={() => setActiveModule(mod.id)}
                  className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#E8F54F] text-[#09090B] border-[#E8F54F]'
                      : 'bg-[#0E0E11] text-[var(--ink-muted)] border-[var(--border-hairline)] hover:text-white'
                  }`}
                >
                  {mod.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Desktop: Clean Hairline Index List (zero box clutter) */}
          <div
            data-reveal
            className="hidden lg:block lg:col-span-5 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]"
          >
            {MODULES.map((mod) => {
              const active = activeModule === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onMouseEnter={mod.id === 'atlas' ? preloadBodyAtlas : undefined}
                  onFocus={mod.id === 'atlas' ? preloadBodyAtlas : undefined}
                  onClick={() => setActiveModule(mod.id)}
                  className="w-full text-left py-3 sm:py-5 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-display text-base sm:text-lg font-bold tracking-tight transition-colors ${
                        active
                          ? isDark
                            ? 'text-[#E8F54F]'
                            : 'text-[#09090B]'
                          : 'text-[var(--ink-muted)] group-hover:text-[var(--ink)]'
                      }`}
                    >
                      {mod.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-2 h-2 rounded-full shrink-0 transition-transform ${
                        active
                          ? isDark
                            ? 'bg-[#E8F54F] scale-100'
                            : 'bg-[#09090B] scale-100'
                          : 'bg-transparent scale-0'
                      }`}
                    />
                  </div>
                  {active && (
                    <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[var(--ink-muted)] leading-[1.55]">
                      {mod.summary}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right: Single Calm Focused Stage */}
          <div
            data-reveal
            className="lg:col-span-7 arch-card gradient-border-panel shadow-beautiful-md rounded-[22px] sm:rounded-[28px] p-4 sm:p-8 min-h-[340px] sm:min-h-[430px] flex flex-col justify-between"
          >
            <p className="lg:hidden text-xs text-[var(--ink-muted)] leading-relaxed pb-3 mb-3 border-b border-[var(--border-hairline)]">
              {MODULES.find((m) => m.id === activeModule)?.summary}
            </p>
            {activeModule === 'rest' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--ink-muted)]">
                  <span>Active Rest &amp; Live Notification</span>
                  <span style={{ color: 'var(--status-green)' }}>Interactive</span>
                </div>

                {/* Workout Set Check Row */}
                <div
                  className={`flex items-center justify-between rounded-2xl px-4 py-3.5 border ${
                    isDark ? 'bg-[#18181C] border-white/12' : 'bg-[#F2F2F7] border-black/10'
                  }`}
                >
                  <button
                    type="button"
                    onClick={handleToggleSet}
                    className="flex items-center gap-3 text-left cursor-pointer"
                  >
                    <span
                      className={`spring-press w-6 h-6 rounded-full flex items-center justify-center border shrink-0 ${
                        setChecked
                          ? 'bg-[#22C55E] border-[#22C55E] text-[#09090B]'
                          : isDark
                            ? 'border-white/35'
                            : 'border-black/35'
                      }`}
                    >
                      {setChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </span>
                    <div>
                      <div className="text-sm font-bold text-[var(--ink)]">Bench Press · Set 4</div>
                      <div className="text-xs text-[var(--ink-muted)]">
                        {setChecked ? 'Completed: tap to uncheck and dismiss' : 'Tap to complete set'}
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetTimer}
                    className={`spring-press inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                      isDark ? 'border-white/14 text-white' : 'border-black/14 text-[#09090B]'
                    }`}
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset
                  </button>
                </div>

                {/* Floating Rest Pill */}
                <div
                  className={`rounded-[28px] p-3 border ${
                    isDark ? 'bg-[#08080A] border-white/14' : 'bg-white border-black/12'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={handleStopOrSkip}
                      aria-label="Stop rest timer"
                      className="spring-press w-11 h-11 rounded-full bg-[#B74B4B] text-white flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <Square className="w-4 h-4 fill-current" />
                    </button>

                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                        {isResting ? 'ACTIVE REST' : 'REST DISMISSED'}
                      </div>
                      <div className="text-3xl font-extrabold tabular-nums text-[var(--ink)]">
                        {formatDuration(restSeconds)}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleAdd15}
                        className={`spring-press rounded-full px-3.5 py-2.5 text-xs font-bold border cursor-pointer ${
                          isDark ? 'bg-white/10 text-white border-white/14' : 'bg-black/6 text-[#09090B] border-black/12'
                        }`}
                      >
                        +15s
                      </button>
                      <button
                        type="button"
                        onClick={handleStopOrSkip}
                        aria-label="Skip rest timer"
                        className={`spring-press w-11 h-11 rounded-full flex items-center justify-center cursor-pointer ${
                          isDark ? 'bg-white text-[#09090B]' : 'bg-[#09090B] text-white'
                        }`}
                      >
                        <SkipForward className="w-4 h-4 fill-current" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Synced Android Notification */}
                <div
                  className={`rounded-2xl p-4 border ${
                    isDark ? 'bg-[#0A0A0C] border-white/10' : 'bg-[#F8F8FA] border-black/10'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-2.5">
                    <span className="inline-flex items-center gap-2 font-bold text-[var(--ink)]">
                      <Bell className="w-3.5 h-3.5" style={{ color: 'var(--status-green)' }} />
                      Android Live Notification
                    </span>
                    <span className="font-bold tabular-nums" style={{ color: 'var(--status-green)' }}>
                      {isResting ? formatDuration(restSeconds) : 'Cleared'}
                    </span>
                  </div>
                  <div className={`h-1.5 w-full rounded-full overflow-hidden mb-3 ${isDark ? 'bg-white/10' : 'bg-black/10'}`}>
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${restPct}%`, backgroundColor: 'var(--status-green)' }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
                    <span>Push Day · Ongoing Chronometer</span>
                    <div className="flex items-center gap-3 font-bold">
                      <button type="button" onClick={handleAdd15} className="text-[var(--ink)] py-1 px-2 cursor-pointer">
                        +15s
                      </button>
                      <button type="button" onClick={handleStopOrSkip} style={{ color: 'var(--status-red)' }} className="py-1 px-2 cursor-pointer">
                        Skip
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeModule === 'running' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex rounded-full p-1 border border-[var(--border-hairline)]">
                    <button
                      type="button"
                      onClick={() => setRunMode('gps')}
                      className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                        runMode === 'gps'
                          ? isDark
                            ? 'bg-white text-[#09090B]'
                            : 'bg-[#09090B] text-white'
                          : 'text-[var(--ink-muted)]'
                      }`}
                    >
                      <Compass className="w-3.5 h-3.5" />
                      Outdoor GPS
                    </button>
                    <button
                      type="button"
                      onClick={() => setRunMode('indoor')}
                      className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                        runMode === 'indoor'
                          ? isDark
                            ? 'bg-white text-[#09090B]'
                            : 'bg-[#09090B] text-white'
                          : 'text-[var(--ink-muted)]'
                      }`}
                    >
                      <Timer className="w-3.5 h-3.5" />
                      Indoor
                    </button>
                  </div>

                  <div className="inline-flex rounded-full p-1 border border-[var(--border-hairline)]">
                    {(['km', 'mi'] as const).map((u) => (
                      <button
                        key={u}
                        type="button"
                        onClick={() => setRunUnit(u)}
                        className={`px-2.5 py-1 rounded-full text-xs font-bold cursor-pointer ${
                          runUnit === u
                            ? isDark
                              ? 'bg-[#E8F54F] text-[#09090B]'
                              : 'bg-[#09090B] text-white'
                            : 'text-[var(--ink-muted)]'
                        }`}
                      >
                        {u}
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  className="relative h-[260px] rounded-[20px] overflow-hidden border border-[var(--border-hairline)]"
                  style={{ backgroundColor: isDark ? selectedColor.bgDark : selectedColor.bgLight }}
                >
                  {runMode === 'gps' ? (
                    <>
                      <CartographicMap
                        providerId={mapProviderId}
                        colorTheme={selectedColor}
                        isDark={isDark}
                        cameraCentered={cameraCentered}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setCameraCentered(true);
                          window.setTimeout(() => setCameraCentered(false), 600);
                        }}
                        aria-label="Center map on current location"
                        className="spring-press absolute top-3 right-3 w-9 h-9 rounded-full bg-black/80 text-white border border-white/20 flex items-center justify-center cursor-pointer"
                      >
                        <Navigation className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center pb-14 text-center px-4">
                      <Play className="w-8 h-8 mb-2" style={{ color: 'var(--status-green)' }} />
                      <div className="text-3xl font-extrabold tabular-nums text-[var(--ink)]">24:18</div>
                      <div className="text-xs text-[var(--ink-muted)] mt-1">
                        Zero GPS battery drain for indoor tracks
                      </div>
                    </div>
                  )}

                  <div className="absolute bottom-3 inset-x-3 rounded-xl bg-black/82 backdrop-blur-md px-4 py-2.5 text-white grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <div className="text-[10px] text-white/65">GOAL</div>
                      <div className="font-extrabold tabular-nums">{runUnit === 'km' ? '5.00 km' : '3.11 mi'}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-white/65">PACE</div>
                      <div className="font-extrabold tabular-nums">{runUnit === 'km' ? '04:52 /km' : '07:50 /mi'}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-white/65">CALORIES</div>
                      <div className="font-extrabold tabular-nums">340 kcal</div>
                    </div>
                  </div>
                </div>

                {/* Minimal Provider & Color Selector */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {MAP_PROVIDERS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setMapProviderId(p.id)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                          p.id === mapProviderId
                            ? isDark
                              ? 'bg-white text-[#09090B] border-white'
                              : 'bg-[#09090B] text-white border-[#09090B]'
                            : 'border-[var(--border-hairline)] text-[var(--ink-muted)]'
                        }`}
                      >
                        {p.name}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5">
                    {MAP_COLOR_THEMES.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setMapColorId(c.id)}
                        aria-label={`Map color ${c.name}`}
                        title={c.name}
                        className={`w-7 h-7 sm:w-6 sm:h-6 rounded-full border-2 cursor-pointer ${
                          c.id === mapColorId
                            ? isDark
                              ? 'border-white scale-110'
                              : 'border-[#09090B] scale-110'
                            : 'border-transparent opacity-75 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: c.swatch }}
                      />
                    ))}
                  </div>
                </div>

                <div className="text-xs text-[var(--ink-muted)]">
                  GPS routes stay strictly on-device. {selectedProvider.attribution}.
                </div>
              </div>
            )}

            {activeModule === 'atlas' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="inline-flex rounded-full p-0.5 border border-[var(--border-hairline)] text-xs font-bold">
                      {(['male', 'female'] as const).map((sex) => (
                        <button
                          key={sex}
                          type="button"
                          onClick={() => setAtlasSex(sex)}
                          className={`px-3 py-1 rounded-full capitalize cursor-pointer ${
                            atlasSex === sex
                              ? isDark
                                ? 'bg-white text-[#09090B]'
                                : 'bg-[#09090B] text-white'
                              : 'text-[var(--ink-muted)]'
                          }`}
                        >
                          {sex}
                        </button>
                      ))}
                    </div>
                    <div className="inline-flex rounded-full p-0.5 border border-[var(--border-hairline)] text-xs font-bold">
                      {(['front', 'back'] as const).map((side) => (
                        <button
                          key={side}
                          type="button"
                          onClick={() => {
                            setAtlasSide(side);
                            setMuscleId(side === 'front' ? 'chest' : 'lats');
                          }}
                          className={`px-3 py-1 rounded-full capitalize cursor-pointer ${
                            atlasSide === side
                              ? isDark
                                ? 'bg-[#E8F54F] text-[#09090B]'
                                : 'bg-[#09090B] text-white'
                              : 'text-[var(--ink-muted)]'
                          }`}
                        >
                          {side}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="inline-flex rounded-full p-0.5 border border-[var(--border-hairline)] text-xs font-bold">
                    {(['cm', 'in', 'mm'] as const).map((u) => (
                      <button
                        key={u}
                        type="button"
                        onClick={() => setAtlasUnit(u)}
                        className={`px-2.5 py-1 rounded-full cursor-pointer ${
                          atlasUnit === u
                            ? isDark
                              ? 'bg-white text-[#09090B]'
                              : 'bg-[#09090B] text-white'
                            : 'text-[var(--ink-muted)]'
                        }`}
                      >
                        {u}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                  <div
                    className={`sm:col-span-5 h-[265px] rounded-2xl border p-2 flex items-center justify-center ${
                      isDark ? 'bg-[#0A0A0C] border-white/10' : 'bg-[#F2F2F7] border-black/10'
                    }`}
                  >
                    <Suspense
                      fallback={
                        <div className="text-xs font-mono text-[var(--ink-muted)]">
                          Loading anatomy atlas...
                        </div>
                      }
                    >
                      <BodyAtlasSvg
                        sex={atlasSex}
                        side={atlasSide}
                        selectedMuscleId={activeMuscle.id}
                        onSelectMuscle={setMuscleId}
                        isDark={isDark}
                        accentColor="#E8F54F"
                      />
                    </Suspense>
                  </div>

                  <div className="sm:col-span-7 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {muscleList.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setMuscleId(m.id)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                            m.id === activeMuscle.id
                              ? isDark
                                ? 'bg-[#E8F54F] text-[#09090B] border-[#E8F54F]'
                                : 'bg-[#09090B] text-white border-[#09090B]'
                              : 'border-[var(--border-hairline)] text-[var(--ink-muted)]'
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-[var(--border-hairline)]">
                      <div className="text-xs text-[var(--ink-muted)]">{activeMuscle.label}</div>
                      <div className="text-3xl font-extrabold tabular-nums text-[var(--ink)] mt-0.5">
                        {convertVal(activeMuscle.cm)}{' '}
                        <span className="text-sm font-semibold text-[var(--ink-muted)]">
                          {atlasUnit}
                        </span>
                      </div>
                      <svg viewBox="0 0 240 52" className="w-full h-12 mt-2" aria-hidden="true">
                        {(() => {
                          const vals = activeMuscle.trend;
                          const min = Math.min(...vals);
                          const max = Math.max(...vals);
                          const span = Math.max(0.5, max - min);
                          const pts = vals
                            .map((v, i) => `${8 + (i / (vals.length - 1)) * 224},${42 - ((v - min) / span) * 30}`)
                            .join(' ');
                          return (
                            <>
                              <polyline
                                fill="none"
                                stroke={isDark ? '#E8F54F' : '#09090B'}
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                points={pts}
                              />
                              {vals.map((v, i) => {
                                const x = 8 + (i / (vals.length - 1)) * 224;
                                const y = 42 - ((v - min) / span) * 30;
                                return (
                                  <circle
                                    key={i}
                                    cx={x}
                                    cy={y}
                                    r={i === vals.length - 1 ? 3.5 : 2}
                                    fill={isDark ? '#E8F54F' : '#09090B'}
                                  />
                                );
                              })}
                            </>
                          );
                        })()}
                      </svg>
                      <div className="flex items-center justify-between text-[11px] tabular-nums text-[var(--ink-muted)] mt-1">
                        <span>Start {convertVal(activeMuscle.trend[0])} {atlasUnit}</span>
                        <span style={{ color: 'var(--status-green)' }} className="font-semibold">
                          {activeMuscle.trend[activeMuscle.trend.length - 1] >= activeMuscle.trend[0] ? '+' : ''}
                          {convertVal(activeMuscle.trend[activeMuscle.trend.length - 1] - activeMuscle.trend[0])} {atlasUnit}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeModule === 'health' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--ink-muted)]">
                  <span>Google Health Connect</span>
                  <span style={{ color: 'var(--status-red)' }}>142 bpm peak</span>
                </div>

                <svg viewBox="0 0 320 96" className="w-full h-28" aria-hidden="true">
                  <rect x="0" y="6" width="320" height="22" rx="3" fill="#EF4444" fillOpacity="0.10" />
                  <rect x="0" y="32" width="320" height="22" rx="3" fill="#F59E0B" fillOpacity="0.08" />
                  <rect x="0" y="58" width="320" height="22" rx="3" fill="#22C55E" fillOpacity="0.07" />
                  <text x="6" y="20" fontSize="8" fontWeight="700" fill={isDark ? '#FCA5A5' : '#991B1B'}>Peak</text>
                  <text x="6" y="46" fontSize="8" fontWeight="700" fill={isDark ? '#FCD34D' : '#92400E'}>Cardio</text>
                  <text x="6" y="72" fontSize="8" fontWeight="700" fill={isDark ? '#86EFAC' : '#166534'}>Warmup</text>
                  <path
                    d="M44 74 L76 64 L112 58 L146 46 L180 30 L214 20 L248 34 L276 16 L310 38"
                    fill="none"
                    stroke={isDark ? '#F87171' : '#DC2626'}
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="276" cy="16" r="4" fill={isDark ? '#F87171' : '#DC2626'} />
                </svg>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[var(--border-hairline)]">
                  <div>
                    <div className="text-xs text-[var(--ink-muted)]">Active Calories</div>
                    <div className="text-2xl font-extrabold tabular-nums text-[var(--ink)] mt-1">
                      480 <span className="text-xs font-medium text-[var(--ink-muted)]">kcal</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[var(--ink-muted)]">Active Minutes</div>
                    <div className="text-2xl font-extrabold tabular-nums text-[var(--ink)] mt-1">
                      58 <span className="text-xs font-medium text-[var(--ink-muted)]">min</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[var(--ink-muted)]">Daily Steps</div>
                    <div className="text-2xl font-extrabold tabular-nums text-[var(--ink)] mt-1">
                      8,420
                    </div>
                  </div>
                </div>

                <p className="text-xs text-[var(--ink-muted)]">
                  Optional two-way sync surfaces Samsung, Garmin, and Fitbit metrics inside session breakdowns.
                </p>
              </div>
            )}

            {activeModule === 'widgets' && (
              <div className="space-y-6">
                <div className="text-xs font-semibold text-[var(--ink-muted)]">
                  Jetpack Glance &amp; Local Export
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div
                    className={`rounded-2xl p-5 border ${
                      isDark ? 'bg-[#18181C] border-white/12' : 'bg-[#F2F2F7] border-black/10'
                    }`}
                  >
                    <div className="text-xs text-[var(--ink-muted)]">Today&apos;s Workout Widget</div>
                    <div className="text-xl font-bold text-[var(--ink)] mt-1">Push Day</div>
                    <div className="text-xs text-[var(--ink-muted)] mt-1">4 exercises · 11 sets</div>
                  </div>

                  <div
                    className={`rounded-2xl p-5 border ${
                      isDark ? 'bg-[#18181C] border-white/12' : 'bg-[#F2F2F7] border-black/10'
                    }`}
                  >
                    <div className="text-xs text-[var(--ink-muted)]">Weekly Stats Widget</div>
                    <div className="text-xl font-bold tabular-nums text-[var(--ink)] mt-1">4 Sessions</div>
                    <div className="mt-3 flex items-end gap-1.5 h-6">
                      {[45, 70, 55, 95, 35, 80, 60].map((h, i) => (
                        <span
                          key={i}
                          className={`flex-1 rounded-sm ${
                            i === 3
                              ? isDark
                                ? 'bg-[#E8F54F]'
                                : 'bg-[#09090B]'
                              : isDark
                                ? 'bg-white/20'
                                : 'bg-black/20'
                          }`}
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border-hairline)] space-y-1.5">
                  <div className="text-sm font-bold text-[var(--ink)]">
                    Lossless <code className="font-mono text-xs">.json</code> Backup &amp; Optional Google Drive
                  </div>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                    Export or restore your full workout history, custom cropped split photos, GPS
                    routes, and health telemetry locally at any time, or enable manual cloud sync to
                    your personal Drive.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
