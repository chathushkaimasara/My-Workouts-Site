import React from 'react';
import { ArrowUpRight, Coffee, Mail, Send } from 'lucide-react';
import { GitHubIcon } from './AppIcons';
import { LINKS, TECH_STACK } from '../data/appData';

interface FooterSectionProps {
  isDark: boolean;
  frostedEnabled: boolean;
}

const COMMUNITY_CARDS = [
  {
    icon: GitHubIcon,
    title: 'Star on GitHub',
    subtitle: 'Explore source code, file issues, or contribute PRs.',
    href: LINKS.repo,
    label: 'github.com/chathushkaimasara/My-Workouts',
  },
  {
    icon: Send,
    title: 'Join Telegram Community',
    subtitle: 'Share workout routines, test releases, and discuss features.',
    href: LINKS.telegram,
    label: 't.me/myworkoutsapp',
  },
  {
    icon: Coffee,
    title: 'Support Development on Ko-fi',
    subtitle: 'Keep My Workouts ad-free, open source, and independent.',
    href: LINKS.kofi,
    label: 'ko-fi.com/chathushkaimasara',
  },
  {
    icon: Mail,
    title: 'Contact / Bug Reports',
    subtitle: 'Reach out directly for feedback, crashes, or device notes.',
    href: LINKS.email,
    label: LINKS.emailAddress,
  },
];

export const FooterSection: React.FC<FooterSectionProps> = ({ isDark, frostedEnabled }) => {
  return (
    <footer className="pt-8 pb-16 px-4 sm:px-6">
      <div className="mx-auto max-w-[1160px] space-y-10">
        {/* Tech Stack Pills */}
        <div
          className={`surface-card rounded-[24px] p-6 ${
            frostedEnabled ? 'frosted-enabled' : ''
          }`}
        >
          <div className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-3.5">
            Built With Native &amp; Open-Source Technologies
          </div>
          <div className="flex flex-wrap gap-2">
            {TECH_STACK.map((tech) => (
              <span
                key={tech}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border ${
                  isDark
                    ? 'bg-[#1C1C1E] border-white/10 text-[var(--ink-secondary)]'
                    : 'bg-[#F2F2F7] border-black/8 text-[var(--ink-secondary)]'
                }`}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Community & Support Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COMMUNITY_CARDS.map((card) => {
            const Icon = card.icon;
            const isMail = card.href.startsWith('mailto:');
            return (
              <a
                key={card.title}
                href={card.href}
                target={isMail ? undefined : '_blank'}
                rel={isMail ? undefined : 'noopener noreferrer'}
                className="surface-card spring-press min-w-0 rounded-[22px] p-5 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        isDark ? 'bg-white/8 text-white' : 'bg-black/6 text-black'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--ink)]" />
                  </div>
                  <h3 className="text-sm font-bold text-[var(--ink)]">{card.title}</h3>
                  <p className="mt-1 text-xs text-[var(--ink-muted)] leading-relaxed">
                    {card.subtitle}
                  </p>
                </div>
                <div className="mt-4 pt-2.5 border-t border-[var(--border-hairline)] text-[11px] font-semibold text-[var(--ink-secondary)] truncate">
                  {card.label}
                </div>
              </a>
            );
          })}
        </div>

        {/* Legal & Attributions Footer */}
        <div className="pt-6 border-t border-[var(--border-hairline)] flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[var(--ink-muted)]">
          <div className="space-y-1">
            <div className="font-semibold text-[var(--ink)]">
              Copyright © 2026{' '}
              <a
                href={LINKS.developerProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-dotted underline-offset-2 hover:text-[#E8F54F]"
              >
                Chathushka Imasara
              </a>{' '}
              · MIT License
            </div>
            <p className="leading-relaxed">
              Independent open-source software · My Workouts v2.5.2
            </p>
          </div>

          <div className="max-w-[560px] leading-relaxed md:text-right">
            Map data © OpenStreetMap contributors (ODbL), OpenTopoMap (CC-BY-SA), CARTO Basemaps ·
            Permanent Marker Font (Font Diner, Apache 2.0) · Health Connect is a trademark of Google
            LLC.
          </div>
        </div>
      </div>
    </footer>
  );
};
