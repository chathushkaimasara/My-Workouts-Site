import React, { useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, Copy, Download } from 'lucide-react';
import { APK_BUILDS, LINKS } from '../data/appData';

interface DownloadSectionProps {
  isDark: boolean;
}

const BUILD_COMMANDS = `git clone https://github.com/chathushkaimasara/My-Workouts.git
cd My-Workouts
flutter pub get
flutter build apk --release --split-per-abi`;

export const DownloadSection: React.FC<DownloadSectionProps> = ({ isDark }) => {
  const [copied, setCopied] = useState(false);
  const [showSource, setShowSource] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BUILD_COMMANDS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      id="download"
      className="scroll-mt-16 section-seam py-12 sm:py-24 px-4 sm:px-8 lg:px-12 border-b border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-[1640px] space-y-12 sm:space-y-20">
        {/* Quiet 3-Column Typographic Privacy Promise */}
        <div
          data-reveal
          className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]"
        >
          <div className="py-4 sm:py-7 md:pr-8">
            <h3 className="font-display text-base sm:text-lg font-bold text-[var(--ink)]">
              Local-First Storage
            </h3>
            <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[var(--ink-muted)] leading-[1.58]">
              Workouts, runs, body measurements, and split photos stay on-device with zero telemetry
              SDKs.
            </p>
          </div>
          <div className="py-4 sm:py-7 md:px-8">
            <h3 className="font-display text-base sm:text-lg font-bold text-[var(--ink)]">
              Explicit Consent
            </h3>
            <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[var(--ink-muted)] leading-[1.58]">
              Health Connect sync, Gmail / Google Drive JSON backups, and map tile downloads are
              strictly opt-in.
            </p>
          </div>
          <div className="py-4 sm:py-7 md:pl-8">
            <h3 className="font-display text-base sm:text-lg font-bold text-[var(--ink)]">
              In-App Transparency
            </h3>
            <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[var(--ink-muted)] leading-[1.58]">
              Health Disclaimer, map attributions, Privacy Policy, and MIT open-source licenses live
              inside Settings.
            </p>
          </div>
        </div>

        {/* Release Banner + Split APKs */}
        <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: 'var(--status-green)' }}
              >
                Official Releases · Android 8.0+
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[var(--ink)] mt-2">
                Get My Workouts
              </h2>
              <p className="mt-3 text-base text-[var(--ink-muted)] leading-[1.6]">
                Download the latest split APK from GitHub Releases, install from the Orion Store, or
                compile locally from source.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={LINKS.releasesLatest}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full sm:w-auto justify-center spring-press shadow-beautiful-sm inline-flex items-center gap-2 rounded-xl sm:rounded-full px-6 py-3.5 text-sm font-bold ${
                  isDark
                    ? 'bg-[#E8F54F] text-[#09090B] hover:bg-[#f2fb7a]'
                    : 'bg-[#09090B] text-white hover:bg-[#27272A]'
                }`}
              >
                <Download className="w-4 h-4" />
                <span>Download Latest Release</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={LINKS.orionStore}
                target="_blank"
                rel="noopener noreferrer"
                className="spring-press inline-flex items-center gap-1.5 rounded-xl sm:rounded-full px-4 sm:px-5 py-2.5 sm:py-3 text-xs font-semibold border border-white/18 text-white hover:bg-white/6"
              >
                <span>Orion Store</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-75" />
              </a>

              <a
                href={LINKS.fdroidUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-prose-link text-xs font-semibold py-2 px-1"
                style={{ color: 'var(--status-blue)' }}
              >
                F-Droid · Coming Soon
              </a>
            </div>

            {/* Clean Hairline Split APK Index */}
            <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
              {APK_BUILDS.map((apk) => (
                <a
                  key={apk.file}
                  href={LINKS.releasesLatest}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 py-3.5 group"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-[var(--ink)] truncate">
                        {apk.file}
                      </span>
                      {apk.recommended && (
                        <span
                          className="text-[11px] font-bold"
                          style={{ color: 'var(--status-green)' }}
                        >
                          Recommended
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-[var(--ink-muted)] mt-0.5">{apk.title}</div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--ink)]" />
                </a>
              ))}
            </div>

            {/* Live GitHub Release History & Collapsible Build Command */}
            <div className="flex flex-wrap items-center gap-5 pt-1 text-xs font-semibold">
              <a
                href={LINKS.releasesAll}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 py-1.5 text-[var(--ink)] hover:opacity-80"
              >
                <span>All Release Changelogs</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-75" />
              </a>
              <button
                type="button"
                onClick={() => setShowSource((v) => !v)}
                aria-expanded={showSource}
                className="inline-flex items-center gap-1.5 py-1.5 text-[var(--ink)] cursor-pointer hover:opacity-80"
              >
                <span>Build from Source</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showSource ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {showSource && (
              <div className="space-y-2 pt-2 border-t border-[var(--border-hairline)]">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--ink-muted)]">Flutter &amp; Android SDK (minSdk 26)</span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 font-semibold text-[var(--ink)] py-1 px-2 cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <pre
                  className={`rounded-2xl p-4 text-xs font-mono overflow-x-auto leading-relaxed border ${
                    isDark ? 'bg-[#0A0A0C] border-white/10 text-[#E8F54F]' : 'bg-[#101012] border-black/15 text-[#E8F54F]'
                  }`}
                >
                  <code>{BUILD_COMMANDS}</code>
                </pre>
              </div>
            )}
          </div>

          <div className="lg:col-span-6">
            <div className="gradient-border-panel shadow-beautiful-lg rounded-[24px] overflow-hidden">
              <img
                src="images/banner.webp"
                alt="My Workouts Android app banner"
                width={1501}
                height={926}
                loading="lazy"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
