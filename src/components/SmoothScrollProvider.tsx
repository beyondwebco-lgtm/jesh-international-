'use client';

import { useEffect, type ReactNode } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.95,
      orientation: 'vertical',
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1.2,
      autoRaf: false,
    });

    let frameId = 0;
    let isRunning = true;

    const raf = (time: number) => {
      if (!isRunning) return;
      lenis.raf(time);
      frameId = window.requestAnimationFrame(raf);
    };
    frameId = window.requestAnimationFrame(raf);

    const onVisibilityChange = () => {
      if (document.hidden) {
        isRunning = false;
        window.cancelAnimationFrame(frameId);
      } else {
        isRunning = true;
        frameId = window.requestAnimationFrame(raf);
      }
    };

    const onAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const el = document.querySelector(id);
      if (el instanceof HTMLElement) {
        e.preventDefault();
        lenis.scrollTo(el, { offset: -88, duration: 1.1 });
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    document.addEventListener('click', onAnchorClick);

    return () => {
      isRunning = false;
      document.removeEventListener('visibilitychange', onVisibilityChange);
      document.removeEventListener('click', onAnchorClick);
      window.cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
