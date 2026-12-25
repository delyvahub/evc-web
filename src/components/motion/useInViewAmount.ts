'use client';

import { useEffect, useState, type RefObject } from 'react';

const STEPS = Array.from({ length: 101 }, (_, i) => i / 100);

/**
 * True once `amount` of the element is visible. Elements taller than the
 * viewport are measured against the viewport instead, so they still trigger.
 */
export function useInViewAmount(ref: RefObject<Element | null>, amount: number, once: boolean) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        const { boundingClientRect: box, intersectionRect: visible, isIntersecting } = entry;
        const shown =
          box.height === 0
            ? isIntersecting
            : isIntersecting && visible.height / Math.min(box.height, window.innerHeight) >= amount;
        if (shown) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold: STEPS }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, amount, once]);

  return inView;
}
