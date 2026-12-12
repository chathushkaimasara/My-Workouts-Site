import React, { useState } from 'react';
import { Moon, Sparkles, Sun } from 'lucide-react';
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

  const liveDotHex =
    activeIndicator.hex ?? (activePreset.isMidnight && !materialYou ? '#22C55E' : previewAccent);

  const previewGlassAlpha = Math.max(
    0.45,
    Math.min(0.88, (isDark ? 0.68 : 0.78) - ((blurIntensity - 2.5) / 11.5) * 0.14)
  );

  return (
    <section
      id="customize"
      className="py-16 sm:py-28 px-4 sm:px-6 border-b border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-[1120px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Calm Minimal Controls */}
        <div className="lg:col-span-7 space-y-8">
          <div data-reveal>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[var(--ink)]">
              Make It Yours
            </h2>
            <p className="mt-3 text-base text-[var(--ink-muted)] max-w-[480px] leading-[1.6]">
              Eight curated presets, Android 12+ Material You wallpaper harmonization, three
              launcher icons, and adjustable GPU-light Frosted Glass.
            </p>
          </div>

          {/* Preset Swatches (Pure Circular Color Dots) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[var(--ink)]">
                {materialYou ? 'Material You Harmonized' : activePreset.name}
              </span>
              <button
                type="button"
                onClick={() => setMaterialYou((m) => !m)}
                aria-pressed={materialYou}
                className={`px-3 py-1 rounded-full text-xs font-semibold border cursor-pointer ${
                  materialYou
                    ? 'bg-[#6750A4] text-white border-[#6750A4]'
                    : 'border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                Material You {materialYou ? 'ON' : 'OFF'}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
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
                    aria-label={preset.name}
                    title={preset.name}
                    className={`spring-press w-8 h-8 rounded-full border-2 cursor-pointer ${
                      selected
                        ? isDark
                          ? 'border-white scale-110'
                          : 'border-[#09090B] scale-110'
                        : 'border-white/20 opacity-80 hover:opacity-100'
                    }`}
                    style={{ background: gradient }}
                  />
                );
              })}
            </div>
          </div>

          {/* Live Indicator + Launcher Icons on Clean Hairline Split */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[var(--border-hairline)]">
            <div className="space-y-3">
              <div className="text-xs font-semibold text-[var(--ink)]">
                Live Indicator · <span className="text-[var(--ink-muted)]">{activeIndicator.name}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {LIVE_INDICATOR_PRESETS.map((opt) => {
                  const active = opt.id === indicatorId;
                  const dotHex = opt.hex ?? (activePreset.isMidnight ? '#22C55E' : previewAccent);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setIndicatorId(opt.id)}
                      aria-label={opt.name}
                      title={opt.name}
                      className={`w-6 h-6 rounded-full border-2 cursor-pointer transition-transform ${
                        active
                          ? isDark
                            ? 'border-white scale-115'
                            : 'border-[#09090B] scale-115'
                          : 'border-transparent opacity-80 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: dotHex }}
                    />
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-semibold text-[var(--ink)]">
                Launcher Icon · <span className="text-[var(--ink-muted)]">{activeIcon.name}</span>
              </div>
              <div className="flex items-center gap-4">
                {APP_ICON_VARIANTS.map((icon) => {
                  const active = icon.id === selectedIconId;
                  return (
                    <button
                      key={icon.id}
                      type="button"
                      onClick={() => setSelectedIconId(icon.id)}
                      aria-label={`${icon.name} app icon`}
                      title={icon.subtitle}
                      className={`spring-press rounded-2xl p-1 border-2 cursor-pointer ${
                        active
                          ? isDark
                            ? 'border-[#E8F54F]'
                            : 'border-[#09090B]'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={icon.thumbSrc}
                        alt={`${icon.name} icon`}
                        width={42}
                        height={42}
                        loading="lazy"
                        className="w-10 h-10 rounded-xl"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Dark/Light & Frosted Glass Slider */}
          <div className="pt-6 border-t border-[var(--border-hairline)] space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onToggleTheme}
                className={`spring-press inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold border cursor-pointer ${
                  isDark ? 'border-white/16 text-white' : 'border-black/16 text-[#09090B]'
                }`}
              >
                {isDark ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                <span>{isDark ? 'Premium Midnight' : 'Crisp Light'}</span>
              </button>

              <button
                type="button"
                onClick={onToggleFrosted}
                aria-pressed={frostedEnabled}
                className={`spring-press inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold border cursor-pointer ${
                  frostedEnabled
                    ? isDark
                      ? 'bg-[#E8F54F] text-[#09090B] border-[#E8F54F]'
                      : 'bg-[#09090B] text-white border-[#09090B]'
                    : 'border-[var(--border-hairline)] text-[var(--ink-muted)]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Frosted Glass {frostedEnabled ? 'ON' : 'OFF'}</span>
              </button>
            </div>

            <div className="max-w-[420px]">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-[var(--ink-muted)]">Blur Intensity</span>
                <span className="font-bold tabular-nums text-[var(--ink)]">
                  {frostedEnabled ? `${blurIntensity.toFixed(1)}σ` : '0σ'}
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
                  background: isDark ? 'rgba(255,255,255,0.16)' : 'rgba(9,9,11,0.14)',
                }}
              />
            </div>
          </div>
        </div>

        {/* Right: Single Calm Hardware Preview Card over Geometric Wallpaper Layer */}
        <div className="lg:col-span-5">
          <div
            className="relative rounded-[28px] p-6 sm:p-8 min-h-[360px] flex flex-col justify-center overflow-hidden border transition-colors duration-300"
            style={{
              backgroundColor: isDark ? '#09090B' : '#E5E5EC',
              borderColor: isDark ? 'rgba(255,255,255,0.14)' : 'rgba(9,9,11,0.12)',
            }}
          >
            {/* Underlying geometric shapes so toggling Frosted Glass & Blur Slider visibly refracts */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div
                className="absolute -top-12 -right-10 w-52 h-52 rounded-full opacity-75 transition-colors duration-300"
                style={{
                  background: materialYou
                    ? '#7C3AED'
                    : activePreset.isMidnight
                      ? '#E8F54F'
                      : activePreset.colors[0],
                }}
              />
              <div
                className="absolute -bottom-14 -left-10 w-56 h-56 rounded-full opacity-60 transition-colors duration-300"
                style={{
                  background: materialYou
                    ? '#D0BCFF'
                    : activePreset.colors[1] ?? '#38BDF8',
                }}
              />
              <div
                className="absolute top-1/2 left-1/3 w-36 h-12 -rotate-12 rounded-full opacity-22"
                style={{
                  background: isDark ? 'rgba(255,255,255,0.22)' : 'rgba(9,9,11,0.18)',
                }}
              />
            </div>

            <div
              className="relative z-10 rounded-[22px] p-5 border space-y-5 transition-all duration-200"
              style={{
                backgroundColor: frostedEnabled
                  ? isDark
                    ? `rgba(18, 18, 22, ${previewGlassAlpha})`
                    : `rgba(255, 255, 255, ${previewGlassAlpha})`
                  : previewSurface,
                backdropFilter: frostedEnabled ? `blur(${blurIntensity}px) saturate(165%)` : 'none',
                WebkitBackdropFilter: frostedEnabled ? `blur(${blurIntensity}px) saturate(165%)` : 'none',
                borderColor: isDark ? 'rgba(255,255,255,0.16)' : 'rgba(9,9,11,0.12)',
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={activeIcon.thumbSrc}
                    alt={`${activeIcon.name} icon`}
                    width={42}
                    height={42}
                    className="w-10 h-10 rounded-xl shadow-sm"
                  />
                  <div>
                    <div className="font-marker text-base text-[var(--ink)]">MY WORKOUTS</div>
                    <div className="text-xs text-[var(--ink-muted)]">
                      {materialYou ? 'Material You' : activePreset.name}
                    </div>
                  </div>
                </div>

                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span
                    className="live-pulse-halo absolute inline-flex h-full w-full rounded-full"
                    style={{ backgroundColor: liveDotHex }}
                  />
                  <span
                    className="relative inline-flex rounded-full h-2.5 w-2.5"
                    style={{ backgroundColor: liveDotHex }}
                  />
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--ink)]">Upper Strength · Push</span>
                  <span className="font-bold tabular-nums" style={{ color: previewAccent }}>
                    3 / 4 sets
                  </span>
                </div>
                <div
                  className="h-1.5 w-full rounded-full overflow-hidden"
                  style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.1)' }}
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

              <div className="flex items-center justify-between pt-2 text-xs text-[var(--ink-secondary)]">
                <span>
                  Rest <strong className="tabular-nums text-[var(--ink)]">01:00</strong>
                </span>
                <span
                  className="rounded-full px-3.5 py-1.5 font-bold"
                  style={{
                    backgroundColor: previewAccent,
                    color:
                      isDark
                        ? activePreset.isMidnight && !materialYou
                          ? '#09090B'
                          : '#050507'
                        : '#FFFFFF',
                  }}
                >
                  Active Theme
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
