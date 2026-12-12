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
 * hero entrance choreography, scroll-progress rail, and optional pointer flashlight rim.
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
        lenis.scrollTo(dest as HTMLElement, { offset: -68 });
      } else {
        dest.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    // Meng To: gradient-border-flashlight single document-level rAF tracker
    let rafId = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const updateFlashlight = () => {
      rafId = 0;
      const cells = root.querySelectorAll<HTMLElement>('.flashlight-cell');
      if (cells.length === 0) return;
      const radius = 240;
      const rects = Array.from(cells, (el) => ({ el, rect: el.getBoundingClientRect() }));
      for (const { el, rect } of rects) {
        const x = pointerX - rect.left;
        const y = pointerY - rect.top;
        const dx = Math.max(0, -x, x - rect.width);
        const dy = Math.max(0, -y, y - rect.height);
        const lit = Math.hypot(dx, dy) < radius;
        if (lit) {
          el.style.setProperty('--fx', `${x.toFixed(1)}px`);
          el.style.setProperty('--fy', `${y.toFixed(1)}px`);
          el.style.setProperty('--flash-opacity', '1');
        } else {
          el.style.setProperty('--flash-opacity', '0');
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reduced || !isFinePointer) return;
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!rafId) rafId = window.requestAnimationFrame(updateFlashlight);
    };

    const clearFlashlight = () => {
      const cells = root.querySelectorAll<HTMLElement>('.flashlight-cell');
      cells.forEach((el) => el.style.setProperty('--flash-opacity', '0'));
    };

    if (!reduced && isFinePointer) {
      document.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('pointerleave', clearFlashlight);
      window.addEventListener('blur', clearFlashlight);
    }

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set('[data-intro], [data-reveal]', { clearProps: 'all', opacity: 1 });
        return;
      }

      // Snappy GPU-aligned wheel smoothing on desktop; mobile touch stays raw hardware momentum
      lenis = new Lenis({
        lerp: 0.12,
        smoothWheel: true,
        wheelMultiplier: 1.0,
      });

      lenis.on('scroll', ScrollTrigger.update);
      tickerCb = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerCb);
      gsap.ticker.lagSmoothing(500, 33);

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

      const introItems = gsap.utils.toArray<HTMLElement>('[data-intro]');
      if (introItems.length > 0) {
        gsap.from(introItems, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      const revealBlocks = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      if (revealBlocks.length > 0) {
        const revealBatch = (batch: Element[]) => {
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          });
        };

        gsap.set(revealBlocks, { y: 32, opacity: 0.08 });
        ScrollTrigger.batch(revealBlocks, {
          start: 'top 94%',
          once: true,
          onEnter: revealBatch,
          onLeave: revealBatch,
          onEnterBack: revealBatch,
        });
      }

      // Smooth GPU-only scroll parallax layers on desktop (mm cleans up automatically)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const heroLayers = gsap.utils.toArray<HTMLElement>('[data-scroll-hero]');
        heroLayers.forEach((el) => {
          const distance = parseFloat(el.dataset.scrollHero || '0');
          if (!distance) return;
          gsap.fromTo(
            el,
            { y: 0 },
            {
              y: distance,
              ease: 'none',
              scrollTrigger: {
                trigger: '#top',
                start: 'top top',
                end: 'bottom top',
                scrub: 0.35,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        const parallaxNodes = gsap.utils.toArray<HTMLElement>('[data-scroll-y]');
        parallaxNodes.forEach((el) => {
          const distance = parseFloat(el.dataset.scrollY || '0');
          if (!distance) return;
          gsap.fromTo(
            el,
            { y: -distance * 0.35 },
            {
              y: distance * 0.65,
              ease: 'none',
              scrollTrigger: {
                trigger: el.closest('section') ?? el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.4,
                invalidateOnRefresh: true,
              },
            }
          );
        });
      });
    }, root);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', clearFlashlight);
      window.removeEventListener('blur', clearFlashlight);
      if (rafId) window.cancelAnimationFrame(rafId);
      ctx.revert();
      if (tickerCb) gsap.ticker.remove(tickerCb);
      if (lenis) lenis.destroy();
    };
  }, [rootRef, progressBarRef]);
}
