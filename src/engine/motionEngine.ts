import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Single unified clock (gsap.ticker) driving Lenis smooth scroll, ScrollTrigger,
 * hero entrance choreography, and scroll-scrubbed progress rail.
 * Sections remain readable at opacity 1 at all times so rapid jumps never leave hidden frames.
 */
export function useSiteMotion(
  rootRef: RefObject<HTMLElement | null>,
  progressBarRef: RefObject<HTMLDivElement | null>
): void {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = prefersReducedMotion();
    let lenis: Lenis | null = null;
    let tickerCb: ((time: number) => void) | null = null;

    const handleNativeScroll = () => ScrollTrigger.update();
    window.addEventListener('scroll', handleNativeScroll, { passive: true });

    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const dest = document.querySelector(href);
      if (!dest) return;
      e.preventDefault();
      if (lenis && !reduced) {
        lenis.scrollTo(dest as HTMLElement, { offset: -76 });
      } else {
        dest.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set('[data-intro], [data-reveal], [data-film-card]', {
          clearProps: 'all',
          opacity: 1,
        });
        return;
      }

      // 1. Unified Lenis <-> GSAP Ticker Clock
      lenis = new Lenis({
        duration: 1.0,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.35,
      });

      lenis.on('scroll', ScrollTrigger.update);
      tickerCb = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerCb);
      gsap.ticker.lagSmoothing(0);

      // 2. Top Chronometer Progress Rail driven by total scroll progress
      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.15,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // 3. Hero Entrance Choreography
      const introItems = gsap.utils.toArray<HTMLElement>('[data-intro]');
      if (introItems.length > 0) {
        gsap.from(introItems, {
          y: 16,
          opacity: 0,
          duration: 0.52,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      // 4. Section Detent Settle (transform-only so fast jumps never expose blank opacity:0 areas)
      const revealBlocks = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      if (revealBlocks.length > 0) {
        ScrollTrigger.batch(revealBlocks, {
          start: 'top 95%',
          once: true,
          onEnter: (batch) => {
            gsap.fromTo(
              batch,
              { y: 16 },
              {
                y: 0,
                duration: 0.5,
                stagger: 0.05,
                ease: 'power3.out',
                clearProps: 'transform',
              }
            );
          },
        });
      }
    }, root);

    return () => {
      window.removeEventListener('scroll', handleNativeScroll);
      document.removeEventListener('click', handleAnchorClick);
      ctx.revert();
      if (tickerCb) {
        gsap.ticker.remove(tickerCb);
      }
      if (lenis) {
        lenis.destroy();
      }
    };
  }, [rootRef, progressBarRef]);
}
