'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const ORANGE = 'rgb(245, 127, 37)';

/**
 * Dark mode only (styles/dusk.css): a soft light that follows the pointer, plus
 * tags on cards and orange buttons so they can catch the light.
 */
export function DuskLayer() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || root.dataset.theme !== 'dark') return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty('--lamp-x', `${event.clientX}px`);
        root.style.setProperty('--lamp-y', `${event.clientY}px`);
      });
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
    };
  }, []);

  useEffect(() => {
    const tag = () => {
      for (const el of document.querySelectorAll<HTMLElement>('#main div, #main a, #main button')) {
        if (el.offsetWidth < 90 || el.offsetHeight < 36) continue;
        const style = getComputedStyle(el);
        const radius = parseFloat(style.borderTopLeftRadius);
        if (radius < 8 || style.backgroundColor === 'rgba(0, 0, 0, 0)') continue;
        if (style.backgroundColor === ORANGE && el.offsetHeight < 90) el.classList.add('dusk-cta');
        // Full-width banners and panels stay flat; only smaller cards catch the light.
        else if (el.offsetWidth > 220 && el.offsetHeight > 160 && el.offsetWidth < window.innerWidth * 0.7 && !el.closest('.news-card, .map-card')) el.classList.add('dusk-card');
      }
    };
    // Again after a moment for content that appears on scroll or after hydration.
    const timers = [300, 2000].map((delay) => window.setTimeout(tag, delay));
    return () => timers.forEach(window.clearTimeout);
  }, [pathname]);

  return <div className="dusk-lamp" aria-hidden="true" />;
}
