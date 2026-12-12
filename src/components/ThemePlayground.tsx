import React, { useState } from 'react';
import { Moon, Sparkles, Sun } from 'lucide-react';
import {
  APP_ICON_VARIANTS,
  LIVE_INDICATOR_PRESETS,
  THEME_PRESETS,
  type AppIconVariant,
} from '../data/appData';

interface ThemePlaygroundProps {
  frostedEnabled: boolean;
  onToggleFrosted: () => void;
  blurIntensity: number;
  onChangeBlurIntensity: (sigma: number) => void;
}

export const ThemePlayground: React.FC<ThemePlaygroundProps> = ({
  frostedEnabled,
  onToggleFrosted,
  blurIntensity,
  onChangeBlurIntensity,
}) => {
  const [previewDark, setPreviewDark] = useState<boolean>(true);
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
    ? previewDark
      ? '#D0BCFF'
      : '#6750A4'
    : previewDark
      ? activePreset.accentDark
      : activePreset.accentLight;

  const previewSurface = materialYou
    ? previewDark
      ? '#1E1A26'
      : '#F3EDF7'
    : previewDark
      ? activePreset.surfaceTintDark
      : activePreset.surfaceTintLight;

  const liveDotHex =
    activeIndicator.hex ?? (activePreset.isMidnight && !materialYou ? '#22C55E' : previewAccent);

  const previewGlassAlpha = Math.max(
    0.55,
    Math.min(0.90, (previewDark ? 0.70 : 0.86) - ((blurIntensity - 2.5) / 11.5) * 0.12)
  );

  return (
    <section
      id="customize"
      className="scroll-mt-16 section-seam py-12 sm:py-24 px-4 sm:px-8 lg:px-12 border-b border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-[1640px] grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
        {/* Heading on mobile stays above preview card; left column holds controls on desktop */}
        <div className="lg:col-span-7 space-y-6 sm:space-y-8 order-2 lg:order-1">
          <div data-reveal className="hidden lg:block">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-3">
              Surface &amp; Material Engine
            </div>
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

            <div className="grid grid-cols-8 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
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
                    className={`spring-press w-full max-w-[34px] aspect-square sm:w-8 sm:h-8 sm:max-w-none rounded-full border-2 cursor-pointer mx-auto sm:mx-0 ${
                      selected
                        ? 'border-white scale-110'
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
              <div className="grid grid-cols-9 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5">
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
                      className={`w-full max-w-[28px] aspect-square sm:w-6 sm:h-6 sm:max-w-none rounded-full border-2 cursor-pointer transition-transform mx-auto sm:mx-0 ${
                        active
                          ? 'border-white scale-115'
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
                          ? 'border-[#E8F54F]'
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
                onClick={() => setPreviewDark((d) => !d)}
                className="spring-press inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold border border-white/16 text-white cursor-pointer hover:bg-white/6"
              >
                {previewDark ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                <span>{previewDark ? 'App Card: Midnight' : 'App Card: Light'}</span>
              </button>

              <button
                type="button"
                onClick={onToggleFrosted}
                aria-pressed={frostedEnabled}
                className={`spring-press inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold border cursor-pointer ${
                  frostedEnabled
                    ? 'bg-[#E8F54F] text-[#09090B] border-[#E8F54F]'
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
                  background: 'rgba(255,255,255,0.16)',
                }}
              />
            </div>
          </div>
        </div>

        {/* Right: Single Calm Hardware Preview Card over Geometric Wallpaper Layer (shows above controls on mobile) */}
        <div data-reveal className="lg:col-span-5 order-1 lg:order-2 space-y-6">
          <div className="lg:hidden">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-2.5">
              Surface &amp; Material Engine
            </div>
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[var(--ink)]">
              Make It Yours
            </h2>
            <p className="mt-2.5 text-sm text-[var(--ink-muted)] leading-[1.58]">
              Eight curated presets, Android 12+ Material You harmonization, three launcher icons,
              and adjustable Frosted Glass.
            </p>
          </div>
          <div
            className="gradient-border-panel shadow-beautiful-lg relative rounded-[24px] sm:rounded-[28px] p-5 sm:p-8 min-h-[290px] sm:min-h-[360px] flex flex-col justify-center overflow-hidden transition-colors duration-300"
            style={{
              backgroundColor: '#09090B',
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
                  background: 'rgba(255,255,255,0.22)',
                }}
              />
            </div>

            <div
              className="shadow-beautiful-md relative z-10 rounded-[22px] p-5 border space-y-5 transition-all duration-200"
              style={{
                backgroundColor: frostedEnabled
                  ? previewDark
                    ? `rgba(18, 18, 22, ${previewGlassAlpha})`
                    : `rgba(255, 255, 255, ${previewGlassAlpha})`
                  : previewSurface,
                backdropFilter: frostedEnabled ? `blur(${blurIntensity}px) saturate(165%)` : 'none',
                WebkitBackdropFilter: frostedEnabled ? `blur(${blurIntensity}px) saturate(165%)` : 'none',
                borderColor: previewDark ? 'rgba(255,255,255,0.16)' : 'rgba(9,9,11,0.14)',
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
                    <div
                      className="font-marker text-base"
                      style={{ color: previewDark ? '#F7F7F8' : '#09090B' }}
                    >
                      MY WORKOUTS
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: previewDark ? '#D4D4D8' : '#3F3F46' }}
                    >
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
                  <span
                    className="font-semibold"
                    style={{ color: previewDark ? '#F7F7F8' : '#09090B' }}
                  >
                    Upper Strength · Push
                  </span>
                  <span className="font-bold tabular-nums" style={{ color: previewAccent }}>
                    3 / 4 sets
                  </span>
                </div>
                <div
                  className="h-1.5 w-full rounded-full overflow-hidden"
                  style={{
                    backgroundColor: previewDark ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.12)',
                  }}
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

              <div
                className="flex items-center justify-between pt-2 text-xs"
                style={{ color: previewDark ? '#D4D4D8' : '#27272A' }}
              >
                <span>
                  Rest{' '}
                  <strong
                    className="tabular-nums"
                    style={{ color: previewDark ? '#F7F7F8' : '#09090B' }}
                  >
                    01:00
                  </strong>
                </span>
                <span
                  className="rounded-full px-3.5 py-1.5 font-bold"
                  style={{
                    backgroundColor: previewAccent,
                    color:
                      previewDark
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
