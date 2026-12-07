import React, { useState } from 'react';
import { Check, Moon, Palette, Sparkles, Sun, Wallpaper } from 'lucide-react';
import {
  APP_ICON_VARIANTS,
  LIVE_INDICATOR_PRESETS,
  THEME_PRESETS,
  type AppIconVariant,
} from '../data/appData';

interface ThemePlaygroundProps {
  isDark: boolean;
  onToggleTheme: () => void;
  frostedEnabled: boolean;
  onToggleFrosted: () => void;
  blurIntensity: number;
  onChangeBlurIntensity: (sigma: number) => void;
}

export const ThemePlayground: React.FC<ThemePlaygroundProps> = ({
  isDark,
  onToggleTheme,
  frostedEnabled,
  onToggleFrosted,
  blurIntensity,
  onChangeBlurIntensity,
}) => {
  const [selectedPresetId, setSelectedPresetId] = useState<string>('default_black');
  const [materialYou, setMaterialYou] = useState<boolean>(false);
  const [indicatorId, setIndicatorId] = useState<string>('classic_green');
  const [selectedIconId, setSelectedIconId] = useState<AppIconVariant['id']>('dark');

  const activePreset =
    THEME_PRESETS.find((p) => p.id === selectedPresetId) ?? THEME_PRESETS[0];
  const activeIndicator =
    LIVE_INDICATOR_PRESETS.find((i) => i.id === indicatorId) ?? LIVE_INDICATOR_PRESETS[0];
  const activeIcon =
    APP_ICON_VARIANTS.find((i) => i.id === selectedIconId) ?? APP_ICON_VARIANTS[0];

  const previewAccent = materialYou
    ? isDark
      ? '#D0BCFF'
      : '#6750A4'
    : isDark
      ? activePreset.accentDark
      : activePreset.accentLight;

  const previewSurface = materialYou
    ? isDark
      ? '#1E1A26'
      : '#F3EDF7'
    : isDark
      ? activePreset.surfaceTintDark
      : activePreset.surfaceTintLight;

  const liveDotHex = activeIndicator.hex ?? (activePreset.isMidnight && !materialYou ? '#22C55E' : previewAccent);

  const previewGlassAlpha = Math.max(0.45, Math.min(0.88, (isDark ? 0.68 : 0.78) - ((blurIntensity - 2.5) / 11.5) * 0.14));

  return (
    <section id="customize" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-[1160px]">
        <div className="max-w-[680px] mb-10">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider mb-3 border ${
              isDark
                ? 'bg-[#E8F54F]/10 text-[#E8F54F] border-[#E8F54F]/25'
                : 'bg-black/6 text-black border-black/10'
            }`}
          >
            Personalization Playground
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--ink)]">
            Make It Yours
          </h2>
          <p className="mt-3 text-base text-[var(--ink-muted)] leading-relaxed">
            Switch between 8 curated theme presets, Android 12+ Material You wallpaper harmonization,
            custom live pulse colors, 3 switchable launcher icons, and GPU-light Frosted Glass blur.
          </p>
        </div>

        <div
          className={`surface-card rounded-[28px] p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start ${
            frostedEnabled ? 'frosted-enabled' : ''
          }`}
        >
          {/* Left Controls */}
          <div className="lg:col-span-7 space-y-6">
            {/* Theme Presets + Material You */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] flex items-center gap-1.5">
                  <Palette className="w-3.5 h-3.5" />
                  Theme Preset Swatches
                </span>
                <button
                  type="button"
                  onClick={() => setMaterialYou((m) => !m)}
                  aria-pressed={materialYou}
                  className={`spring-press inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold border cursor-pointer ${
                    materialYou
                      ? 'bg-[#6750A4] text-white border-[#6750A4]'
                      : isDark
                        ? 'bg-[#1C1C1E] text-white/80 border-white/12'
                        : 'bg-[#F2F2F7] text-black/80 border-black/10'
                  }`}
                >
                  <Wallpaper className="w-3.5 h-3.5" />
                  <span>Material You {materialYou ? 'ON' : 'OFF'}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {THEME_PRESETS.map((preset) => {
                  const selected = !materialYou && preset.id === selectedPresetId;
                  const gradient =
                    preset.colors.length >= 2
                      ? `linear-gradient(135deg, ${preset.colors.join(', ')})`
                      : preset.colors[0];
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setMaterialYou(false);
                        setSelectedPresetId(preset.id);
                      }}
                      className={`spring-press flex items-center gap-2.5 rounded-2xl p-2.5 border text-left cursor-pointer ${
                        selected
                          ? isDark
                            ? 'bg-white/12 border-white/40'
                            : 'bg-black/8 border-black/35'
                          : isDark
                            ? 'bg-[#1C1C1E] border-white/8 hover:border-white/20'
                            : 'bg-[#F2F2F7] border-black/8 hover:border-black/20'
                      }`}
                    >
                      <span
                        className="w-6 h-6 rounded-full shrink-0 border border-white/25 flex items-center justify-center"
                        style={{ background: gradient }}
                      >
                        {selected && <Check className="w-3.5 h-3.5 text-white drop-shadow" />}
                      </span>
                      <span className="text-xs font-semibold text-[var(--ink)] leading-tight">
                        {preset.name}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2.5 text-xs text-[var(--ink-muted)]">
                <strong>Material You Mode:</strong> Dynamic Android 12+ wallpaper color harmonization
                with normalized M3 tonal container surfaces so cards and progress tracks stay crisp.
              </p>
            </div>

            {/* Live Indicator Color Picker */}
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-2.5">
                Live Indicator Color · {activeIndicator.name}
              </div>
              <div className="flex flex-wrap gap-2">
                {LIVE_INDICATOR_PRESETS.map((opt) => {
                  const active = opt.id === indicatorId;
                  const dotHex = opt.hex ?? (activePreset.isMidnight ? '#22C55E' : previewAccent);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setIndicatorId(opt.id)}
                      className={`spring-press inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                        active
                          ? isDark
                            ? 'bg-white text-black border-white'
                            : 'bg-black text-white border-black'
                          : isDark
                            ? 'bg-[#1C1C1E] text-white/80 border-white/10'
                            : 'bg-[#F2F2F7] text-black/80 border-black/10'
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: dotHex }}
                      />
                      <span>{opt.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Switchable Android Launcher Icons */}
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-2.5">
                Switchable Android Launcher Icons (In-App Activity Alias)
              </div>
              <div className="grid grid-cols-3 gap-3">
                {APP_ICON_VARIANTS.map((icon) => {
                  const active = icon.id === selectedIconId;
                  return (
                    <button
                      key={icon.id}
                      type="button"
                      onClick={() => setSelectedIconId(icon.id)}
                      className={`spring-press flex flex-col items-center text-center rounded-2xl p-3 border cursor-pointer ${
                        active
                          ? isDark
                            ? 'bg-white/12 border-[#E8F54F]/60'
                            : 'bg-black/6 border-black/40'
                          : isDark
                            ? 'bg-[#1C1C1E] border-white/8 hover:border-white/20'
                            : 'bg-[#F2F2F7] border-black/8 hover:border-black/20'
                      }`}
                    >
                      <img
                        src={icon.thumbSrc}
                        alt={`${icon.name} launcher icon variant`}
                        width={56}
                        height={56}
                        loading="lazy"
                        className="w-14 h-14 rounded-2xl shadow-md mb-2"
                      />
                      <span className="text-xs font-bold text-[var(--ink)]">{icon.name}</span>
                      <span className="text-[10px] text-[var(--ink-muted)] leading-tight mt-0.5">
                        {icon.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dark/Light Switch + Frosted Glass Toggle + Blur Intensity Slider */}
            <div
              className={`rounded-2xl p-4 border space-y-4 ${
                isDark ? 'bg-[#1C1C1E] border-white/10' : 'bg-[#F2F2F7] border-black/8'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className={`spring-press inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-bold border cursor-pointer ${
                    isDark
                      ? 'bg-black text-white border-white/15'
                      : 'bg-white text-black border-black/15'
                  }`}
                >
                  {isDark ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                  <span>{isDark ? 'Premium Midnight (Dark)' : 'Crisp Light'}</span>
                </button>

                <button
                  type="button"
                  onClick={onToggleFrosted}
                  aria-pressed={frostedEnabled}
                  className={`spring-press inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-bold border cursor-pointer ${
                    frostedEnabled
                      ? 'bg-[#E8F54F] text-black border-[#E8F54F]'
                      : isDark
                        ? 'bg-white/8 text-white/80 border-white/12'
                        : 'bg-white text-black/80 border-black/12'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Frosted Glass: {frostedEnabled ? 'ON' : 'OFF'}</span>
                </button>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-semibold text-[var(--ink)]">
                    AppFrostedSurface Blur Intensity
                  </span>
                  <span className="font-bold tabular-nums text-[var(--ink-muted)]">
                    {frostedEnabled ? `${blurIntensity.toFixed(1)}σ` : '0σ (GPU Zero-Cost)'}
                  </span>
                </div>
                <input
                  type="range"
                  min={2.5}
                  max={14}
                  step={0.5}
                  value={blurIntensity}
                  onChange={(e) => onChangeBlurIntensity(parseFloat(e.target.value))}
                  aria-label="Frosted glass blur intensity"
                  className="glass-slider w-full cursor-pointer"
                  style={{
                    background: isDark ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.14)',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Right Live Preview Card */}
          <div className="lg:col-span-5">
            <div
              className="relative rounded-[28px] p-5 overflow-hidden border transition-colors duration-300"
              style={{
                background: materialYou
                  ? isDark
                    ? 'radial-gradient(circle at top right, #4F378B, #141218 68%)'
                    : 'radial-gradient(circle at top right, #EADDFF, #F7F2FA 68%)'
                  : activePreset.colors.length >= 2
                    ? `linear-gradient(145deg, ${activePreset.colors[0]}33, ${
                        isDark ? '#08080A' : '#FFFFFF'
                      } 60%, ${activePreset.colors[activePreset.colors.length - 1]}28)`
                    : isDark
                      ? '#08080A'
                      : '#F2F2F7',
                borderColor: isDark ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.1)',
              }}
            >
              {/* Frosted / Solid In-App Card Preview */}
              <div
                className="rounded-[24px] p-5 border transition-all duration-200 space-y-5"
                style={{
                  backgroundColor: frostedEnabled
                    ? isDark
                      ? `rgba(20, 20, 24, ${previewGlassAlpha})`
                      : `rgba(255, 255, 255, ${previewGlassAlpha})`
                    : previewSurface,
                  backdropFilter: frostedEnabled ? `blur(${blurIntensity}px) saturate(165%)` : 'none',
                  WebkitBackdropFilter: frostedEnabled ? `blur(${blurIntensity}px) saturate(165%)` : 'none',
                  borderColor: isDark ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.1)',
                }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={activeIcon.thumbSrc}
                      alt={`${activeIcon.name} selected icon`}
                      width={44}
                      height={44}
                      className="w-11 h-11 rounded-[14px] shadow-md"
                    />
                    <div>
                      <div className="font-marker text-base tracking-wide text-[var(--ink)]">
                        MY WORKOUTS
                      </div>
                      <div className="text-[11px] font-semibold text-[var(--ink-muted)]">
                        {materialYou ? 'Material You Harmonized' : activePreset.name} ·{' '}
                        {activeIcon.name} Icon
                      </div>
                    </div>
                  </div>

                  {/* Live Pulse Indicator Dot */}
                  <div
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold border ${
                      isDark ? 'bg-black/40 border-white/12 text-white' : 'bg-white/80 border-black/10 text-black'
                    }`}
                  >
                    <span className="relative flex h-2 w-2">
                      <span
                        className="live-pulse-halo absolute inline-flex h-full w-full rounded-full"
                        style={{ backgroundColor: liveDotHex }}
                      />
                      <span
                        className="relative inline-flex rounded-full h-2 w-2"
                        style={{ backgroundColor: liveDotHex }}
                      />
                    </span>
                    LIVE
                  </div>
                </div>

                {/* Sample Routine Card inside Live Preview */}
                <div
                  className="rounded-2xl p-4 border space-y-2"
                  style={{
                    backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)',
                    borderColor: isDark ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.07)',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-[var(--ink)]">Upper Strength · Push</span>
                    <span
                      className="text-xs font-extrabold tabular-nums"
                      style={{ color: previewAccent }}
                    >
                      3 / 4 sets
                    </span>
                  </div>
                  <div
                    className="h-2 w-full rounded-full overflow-hidden"
                    style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)' }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: '75%',
                        background:
                          !materialYou && activePreset.colors.length >= 2 && !activePreset.isMidnight
                            ? `linear-gradient(90deg, ${activePreset.colors.join(', ')})`
                            : previewAccent,
                      }}
                    />
                  </div>
                </div>

                {/* Bottom Action Pill */}
                <div className="flex items-center justify-between gap-3">
                  <div className="text-xs text-[var(--ink-muted)]">
                    Rest Timer · <strong className="tabular-nums text-[var(--ink)]">01:00</strong>
                  </div>
                  <span
                    className="rounded-full px-4 py-2 text-xs font-bold shadow-sm"
                    style={{
                      backgroundColor: previewAccent,
                      color:
                        isDark
                          ? activePreset.isMidnight && !materialYou
                            ? '#000000'
                            : '#050507'
                          : '#FFFFFF',
                    }}
                  >
                    Active Accent
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
