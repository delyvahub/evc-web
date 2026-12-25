'use client';

import { Children, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

interface TickerProps {
  children: ReactNode;
  /** Pixels per second. */
  speed: number;
  gap: number;
  padding?: number;
  align?: CSSProperties['alignItems'];
  fade?: boolean;
}

const FADE = 'linear-gradient(to right, transparent 0%, #000 12.5%, #000 87.5%, transparent 100%)';

/** Endless left-moving strip. Repeats its items until they cover the width. */
export function Ticker({ children, speed, gap, padding = 0, align = 'center', fade }: TickerProps) {
  const items = Children.toArray(children);
  const track = useRef<HTMLUListElement>(null);
  const [copies, setCopies] = useState(2);

  useEffect(() => {
    const list = track.current;
    if (!list) return;
    let animation: Animation | undefined;
    const start = () => {
      const head = list.children[0] as HTMLElement | undefined;
      const repeat = list.children[items.length] as HTMLElement | undefined;
      if (!head || !repeat) return;
      const distance = repeat.offsetLeft - head.offsetLeft;
      if (distance <= 0) return;
      setCopies(Math.round((list.parentElement!.offsetWidth / distance) * 2) + 2);
      animation?.cancel();
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      animation = list.animate([{ transform: 'translateX(0)' }, { transform: `translateX(-${distance}px)` }], {
        duration: (distance / speed) * 1000,
        iterations: Infinity,
        easing: 'linear'
      });
    };
    start();
    const observer = new ResizeObserver(start);
    observer.observe(list.parentElement!);
    return () => {
      observer.disconnect();
      animation?.cancel();
    };
  }, [items.length, speed]);

  return (
    <section
      className="ticker"
      style={{ padding, ...(fade ? { maskImage: FADE, WebkitMaskImage: FADE } : {}) }}
    >
      <ul ref={track} style={{ gap, placeItems: align }}>
        {Array.from({ length: copies }, (_, copy) =>
          items.map((item, index) => (
            <li key={`${copy}-${index}`} aria-hidden={copy > 0 || undefined} inert={copy > 0 || undefined}>
              {item}
            </li>
          ))
        )}
      </ul>
    </section>
  );
}
