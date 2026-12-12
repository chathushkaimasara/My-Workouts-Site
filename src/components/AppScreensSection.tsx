import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { REAL_SCREENSHOTS } from '../data/appData';

interface AppScreensSectionProps {
  activeLightboxIdx: number | null;
  onOpenLightbox: (index: number) => void;
  onCloseLightbox: () => void;
}

export const AppScreensSection: React.FC<AppScreensSectionProps> = ({
  activeLightboxIdx,
  onOpenLightbox,
  onCloseLightbox,
}) => {
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (activeLightboxIdx !== null) {
      if (!lastFocusedRef.current && document.activeElement instanceof HTMLElement) {
        lastFocusedRef.current = document.activeElement;
      }
    } else if (lastFocusedRef.current) {
      lastFocusedRef.current.focus();
      lastFocusedRef.current = null;
    }
  }, [activeLightboxIdx]);

  useEffect(() => {
    if (activeLightboxIdx === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseLightbox();
      } else if (e.key === 'ArrowRight') {
        onOpenLightbox((activeLightboxIdx + 1) % REAL_SCREENSHOTS.length);
      } else if (e.key === 'ArrowLeft') {
        onOpenLightbox(
          (activeLightboxIdx - 1 + REAL_SCREENSHOTS.length) % REAL_SCREENSHOTS.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeLightboxIdx, onCloseLightbox, onOpenLightbox]);

  const activeShot =
    activeLightboxIdx !== null ? REAL_SCREENSHOTS[activeLightboxIdx] ?? null : null;

  return (
    <section
      id="screens"
      className="section-seam py-16 sm:py-24 px-4 sm:px-8 lg:px-12 border-b border-[var(--border-hairline)] overflow-hidden"
    >
      <div className="mx-auto max-w-[1640px]">
        <div
          data-reveal
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16"
        >
          <div className="max-w-[600px]">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-3">
              Inside My Workouts v2.5.2
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-[var(--ink)]">
              Built for Fast Sets on the Floor.
            </h2>
          </div>
          <p className="text-sm text-[var(--ink-muted)] max-w-[380px] leading-relaxed">
            Real screens captured from the release APK. Tap any device frame to inspect in full
            resolution.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 pb-4 lg:pb-8">
          {REAL_SCREENSHOTS.map((shot, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <div
                key={shot.id}
                data-scroll-y={isEven ? '30' : '-24'}
                className={isEven ? 'lg:mt-8' : ''}
              >
                <div data-reveal>
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(idx)}
                    className="spring-press group w-full text-left cursor-pointer"
                  >
                    <div className="gradient-border-panel shadow-beautiful-lg rounded-[22px] overflow-hidden bg-[#0E0E11] aspect-[464/1008] relative">
                      <img
                        src={shot.src}
                        alt={shot.title}
                        width={shot.width}
                        height={shot.height}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-3 right-3 flex items-center justify-center w-8 h-8 rounded-full bg-black/75 border border-white/18 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 backdrop-blur-md"
                      >
                        <Expand className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <div className="mt-3.5 flex items-center justify-between gap-2 px-1">
                      <span className="font-display text-sm font-bold text-[var(--ink)]">
                        {shot.title}
                      </span>
                      <span className="text-[11px] font-mono text-[var(--ink-muted)] tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Crisp Dark Lightbox Modal mounted via Portal so ancestors never clip */}
      {activeShot &&
        activeLightboxIdx !== null &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeShot.title}
            className="fixed inset-0 z-[90] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={onCloseLightbox}
          >
            <div
              className="relative max-w-[440px] w-full flex flex-col items-center gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full flex items-center justify-between text-xs text-white/80">
                <span className="font-display font-bold text-sm text-white">
                  {activeShot.title}
                </span>
                <button
                  type="button"
                  onClick={onCloseLightbox}
                  aria-label="Close screenshot preview"
                  className="flex items-center justify-center w-9 h-9 rounded-full border border-white/18 bg-[#101014] text-white cursor-pointer hover:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="gradient-border-panel shadow-beautiful-lg rounded-[26px] overflow-hidden w-full max-h-[75vh] aspect-[464/1008] bg-black">
                <img
                  src={activeShot.src}
                  alt={activeShot.title}
                  width={activeShot.width}
                  height={activeShot.height}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox(
                      (activeLightboxIdx - 1 + REAL_SCREENSHOTS.length) % REAL_SCREENSHOTS.length
                    )
                  }
                  aria-label="Previous screenshot"
                  className="flex items-center justify-center w-9 h-9 rounded-full border border-white/18 bg-[#101014] text-white cursor-pointer hover:bg-white/10"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono text-white/70 tabular-nums px-2">
                  {activeLightboxIdx + 1} / {REAL_SCREENSHOTS.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox((activeLightboxIdx + 1) % REAL_SCREENSHOTS.length)
                  }
                  aria-label="Next screenshot"
                  className="flex items-center justify-center w-9 h-9 rounded-full border border-white/18 bg-[#101014] text-white cursor-pointer hover:bg-white/10"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
