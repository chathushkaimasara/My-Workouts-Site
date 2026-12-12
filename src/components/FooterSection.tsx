import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LINKS, TECH_STACK } from '../data/appData';

const COMMUNITY_LINKS = [
  { title: 'GitHub', detail: 'chathushkaimasara/My-Workouts', href: LINKS.repo },
  { title: 'Orion Store', detail: 'Install via Orion Store', href: LINKS.orionStore },
  { title: 'Telegram', detail: 't.me/myworkoutsapp', href: LINKS.telegram },
  { title: 'Ko-fi', detail: 'ko-fi.com/chathushkaimasara', href: LINKS.kofi },
  { title: 'Email', detail: LINKS.emailAddress, href: LINKS.email },
];

export const FooterSection: React.FC = () => {
  return (
    <footer className="py-12 sm:py-20 px-4 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1640px] space-y-10 sm:space-y-12">
        {/* Minimal Typographic Tech Stack */}
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
            Built With
          </div>
          <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
            {TECH_STACK.join(' · ')}
          </p>
        </div>

        {/* Clean 2-col Mobile / 5-col Desktop Framed Hairline Community & Store Links */}
        <div className="grid grid-cols-2 lg:grid-cols-5 rounded-2xl border border-[var(--border-hairline)] overflow-hidden">
          {COMMUNITY_LINKS.map((item, idx) => {
            const isMail = item.href.startsWith('mailto:');
            const isLastFull = idx === COMMUNITY_LINKS.length - 1;
            return (
              <a
                key={item.title}
                href={item.href}
                target={isMail ? undefined : '_blank'}
                rel={isMail ? undefined : 'noopener noreferrer'}
                className={`flashlight-cell py-4 px-4 sm:py-5 sm:px-5 flex items-center justify-between gap-2 group transition-colors hover:bg-[var(--surface)]/60 border-[var(--border-hairline)] ${
                  isLastFull
                    ? 'col-span-2 lg:col-span-1 border-t lg:border-t-0 lg:border-l'
                    : `${idx % 2 === 1 ? 'border-l' : ''} ${idx >= 2 ? 'border-t lg:border-t-0' : ''} ${
                        idx > 0 ? 'lg:border-l' : ''
                      }`
                }`}
              >
                <div className="min-w-0">
                  <div className="font-display text-sm font-bold text-[var(--ink)]">
                    {item.title}
                  </div>
                  <div className="text-xs text-[var(--ink-muted)] truncate mt-0.5">
                    {item.detail}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--ink)]" />
              </a>
            );
          })}
        </div>

        {/* Legal & Attributions */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[var(--ink-muted)]">
          <div>
            Copyright © 2026{' '}
            <a
              href={LINKS.developerProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-prose-link inline-block py-1.5 text-[var(--ink)] font-semibold"
            >
              Chathushka Imasara
            </a>{' '}
            · MIT License
          </div>
          <div className="max-w-[540px] leading-relaxed md:text-right">
            Map data © OpenStreetMap contributors (ODbL), OpenTopoMap (CC-BY-SA), CARTO Basemaps ·
            Permanent Marker Font (Apache 2.0) · Health Connect is a trademark of Google LLC.
          </div>
        </div>
      </div>
    </footer>
  );
};
