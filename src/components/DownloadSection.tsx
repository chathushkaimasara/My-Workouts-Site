import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Cpu,
  Download,
  PackageCheck,
  Terminal,
} from 'lucide-react';
import { APK_BUILDS, LINKS, RELEASE_NOTES_252 } from '../data/appData';

interface DownloadSectionProps {
  isDark: boolean;
  frostedEnabled: boolean;
}

const BUILD_COMMANDS = `git clone https://github.com/chathushkaimasara/My-Workouts.git
cd My-Workouts
flutter pub get
flutter build apk --release --split-per-abi`;

export const DownloadSection: React.FC<DownloadSectionProps> = ({ isDark, frostedEnabled }) => {
  const [copied, setCopied] = useState(false);
  const [openNoteIdx, setOpenNoteIdx] = useState<number | null>(0);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BUILD_COMMANDS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable in insecure contexts
    }
  };

  return (
    <section id="download" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-[1160px] space-y-8">
        {/* Main Download Banner Card */}
        <div
          className={`surface-card rounded-[28px] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
            frostedEnabled ? 'frosted-enabled' : ''
          }`}
        >
          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold border ${
                  isDark
                    ? 'bg-[#E8F54F]/12 text-[#E8F54F] border-[#E8F54F]/30'
                    : 'bg-black/6 text-black border-black/10'
                }`}
              >
                Release v2.5.2 · Android 8.0+
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold bg-[#1976D2]/15 text-[#3B82F6] border border-[#3B82F6]/30">
                F-Droid · Coming Soon
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--ink)]">
              Get My Workouts v2.5.2
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
              Install the optimized split release APK straight from GitHub Releases—zero ads, zero
              account creation, and full offline functionality from first launch.
            </p>

            <div className="flex flex-wrap items-center gap-3">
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
                <Download className="w-4 h-4" />
                <span>Download Latest Release (GitHub)</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={LINKS.fdroidUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`spring-press inline-flex items-center gap-2 rounded-full px-4 py-3.5 text-xs font-bold border ${
                  isDark
                    ? 'bg-[#1C1C1E] text-white border-white/12'
                    : 'bg-[#F2F2F7] text-black border-black/10'
                }`}
              >
                <PackageCheck className="w-4 h-4 text-[#3B82F6]" />
                <span>F-Droid · Coming Soon</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[22px] overflow-hidden border border-[var(--border-hairline)] shadow-lg">
              <img
                src="images/banner.webp"
                alt="My Workouts Android app banner showcasing Your Ultimate Gym Log"
                width={1501}
                height={926}
                loading="lazy"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>

        {/* Architecture Split APK Picker */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {APK_BUILDS.map((apk) => (
            <a
              key={apk.file}
              href={LINKS.releasesLatest}
              target="_blank"
              rel="noopener noreferrer"
              className={`surface-card spring-press min-w-0 rounded-[24px] p-5 flex flex-col justify-between group ${
                apk.recommended
                  ? isDark
                    ? 'border-[#E8F54F]/45'
                    : 'border-black/35'
                  : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                      isDark ? 'bg-white/8 text-white' : 'bg-black/6 text-black'
                    }`}
                  >
                    <Cpu className="w-3.5 h-3.5" />
                    {apk.abi}
                  </span>
                  {apk.recommended && (
                    <span className="rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider bg-[#E8F54F] text-black">
                      Recommended
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-[var(--ink)]">{apk.title}</h3>
                <p className="mt-1.5 text-xs text-[var(--ink-muted)] leading-relaxed">
                  {apk.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-mono">
                <span className="text-[var(--ink)] truncate pr-2">{apk.file}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--ink)]" />
              </div>
            </a>
          ))}
        </div>

        {/* Build From Source + v2.5.2 Release Notes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Build from Source */}
          <div
            className={`surface-card rounded-[24px] p-6 lg:col-span-5 min-w-0 flex flex-col justify-between ${
              frostedEnabled ? 'frosted-enabled' : ''
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-2 text-sm font-bold text-[var(--ink)]">
                  <Terminal className="w-4 h-4 text-[#E8F54F]" />
                  Build from Source
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className={`spring-press inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold border cursor-pointer ${
                    isDark
                      ? 'bg-white/8 border-white/12 text-white hover:bg-white/14'
                      : 'bg-black/6 border-black/10 text-black hover:bg-black/10'
                  }`}
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#22C55E]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <p className="text-xs text-[var(--ink-muted)] mb-4">
                Compile verifiable split APKs locally with Flutter SDK &amp; Android SDK (
                <code className="font-mono">minSdk 26</code>).
              </p>
            </div>

            <pre
              className={`rounded-2xl p-4 text-xs font-mono overflow-x-auto leading-relaxed border ${
                isDark
                  ? 'bg-[#09090B] border-white/10 text-[#E8F54F]'
                  : 'bg-[#141416] border-black/15 text-[#E8F54F]'
              }`}
            >
              <code>{BUILD_COMMANDS}</code>
            </pre>
          </div>

          {/* v2.5.2 Release Notes Accordion */}
          <div
            className={`surface-card rounded-[24px] p-6 lg:col-span-7 min-w-0 ${
              frostedEnabled ? 'frosted-enabled' : ''
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-4">
              <h3 className="text-lg font-bold text-[var(--ink)]">v2.5.2 Release Notes</h3>
              <span className="text-xs font-semibold text-[var(--ink-muted)]">
                What&apos;s New
              </span>
            </div>

            <div className="space-y-2.5">
              {RELEASE_NOTES_252.map((note, idx) => {
                const isOpen = openNoteIdx === idx;
                return (
                  <div
                    key={note.title}
                    className={`rounded-2xl border overflow-hidden transition-colors ${
                      isDark ? 'bg-[#1C1C1E]/75 border-white/8' : 'bg-[#F2F2F7] border-black/8'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenNoteIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left cursor-pointer"
                    >
                      <span className="text-sm font-bold text-[var(--ink)]">{note.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-3.5 text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                        {note.detail}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
