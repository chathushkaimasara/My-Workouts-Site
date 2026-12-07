import React from 'react';
import { Eye, HardDrive, ShieldCheck } from 'lucide-react';

interface PrivacyPromiseProps {
  isDark: boolean;
  frostedEnabled: boolean;
}

const GUARANTEES = [
  {
    icon: HardDrive,
    title: 'Local-First Storage',
    description:
      'Workouts, runs, body measurements, and custom split cover photos stay right on your device—no cloud lock-in or telemetry SDKs.',
  },
  {
    icon: ShieldCheck,
    title: 'Explicit Consent',
    description:
      'Optional Health Connect sync, optional Gmail / Google Drive JSON backup, and opt-in map tile downloads—never silent background harvesting.',
  },
  {
    icon: Eye,
    title: 'In-App Transparency',
    description:
      'Built-in Health Disclaimer, Map Data & API Attributions, Privacy Policy, and complete Open-Source Licenses page right inside Settings.',
  },
];

export const PrivacyPromise: React.FC<PrivacyPromiseProps> = ({ isDark, frostedEnabled }) => {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6">
      <div className="mx-auto max-w-[1160px]">
        <div
          className={`surface-card rounded-[28px] p-6 sm:p-8 ${
            frostedEnabled ? 'frosted-enabled' : ''
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 pb-5 border-b border-[var(--border-hairline)]">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#22C55E]">
                Privacy &amp; Architecture Promise
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--ink)] mt-1">
                Your Training Log Belongs Only to You
              </h2>
            </div>
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold border self-start sm:self-auto ${
                isDark
                  ? 'bg-white/6 border-white/12 text-white/85'
                  : 'bg-black/5 border-black/10 text-black/85'
              }`}
            >
              Zero Ads · Zero Subscriptions · MIT Open Source
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {GUARANTEES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`rounded-2xl p-5 border ${
                    isDark ? 'bg-[#1C1C1E]/75 border-white/8' : 'bg-[#F2F2F7] border-black/8'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                      isDark ? 'bg-[#22C55E]/15 text-[#22C55E]' : 'bg-black text-[#E8F54F]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[var(--ink)] mb-1.5">{item.title}</h3>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
