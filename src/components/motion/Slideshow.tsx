'use client';

import { animate, motion, useMotionValue, useTransform, wrap, type PanInfo } from 'framer-motion';
import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

interface SlideshowProps {
  children: ReactNode;
  /** Slides visible at once. */
  perView: number;
  gap: number;
  startFrom: number;
  fade?: boolean;
  draggable?: boolean;
}

const COPIES = 4;
const INTERVAL = 3000;
const SPRING = { type: 'spring', stiffness: 200, damping: 40 } as const;
const FADE = 'linear-gradient(to right, transparent 0%, #000 12.5%, #000 87.5%, transparent 100%)';

/** Infinite autoplaying carousel with previous and next buttons. */
export function Slideshow({ children, perView, gap, startFrom, fade, draggable }: SlideshowProps) {
  const slides = Children.toArray(children);
  const count = slides.length;
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [step, setStep] = useState(0);
  const [current, setCurrent] = useState(startFrom + count);
  const [visible, setVisible] = useState(false);
  const [dragging, setDragging] = useState(false);
  const placed = useRef(0);
  const position = useMotionValue(0);
  const setWidth = step * count;
  const x = useTransform(position, (value) => (setWidth ? wrap(-setWidth, -setWidth * 2, value) : 0));

  useEffect(() => {
    const measure = () => {
      const slide = track.current?.children[0] as HTMLElement | undefined;
      if (slide?.offsetWidth) setStep(slide.offsetWidth + gap);
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(root.current!);
    const seen = new IntersectionObserver(([entry]) => setVisible(Boolean(entry?.isIntersecting)));
    seen.observe(root.current!);
    return () => {
      resize.disconnect();
      seen.disconnect();
    };
  }, [gap]);

  // Slides waiting off to the side must be loaded before they move in, as on the source site.
  useEffect(() => {
    if (visible) root.current?.querySelectorAll("img").forEach((image) => (image.loading = "eager"));
  }, [visible]);

  useEffect(() => {
    if (!step || dragging) return;
    const target = -current * step;
    // Jump on first layout and on resize, spring between slides.
    if (placed.current !== step) {
      placed.current = step;
      position.jump(target);
      return;
    }
    const controls = animate(position, target, SPRING);
    return () => controls.stop();
  }, [current, step, dragging, position]);

  useEffect(() => {
    if (!visible || dragging || count < 2) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const run = () => {
      clearTimeout(timer);
      if (!document.hidden) timer = setTimeout(() => setCurrent((value) => value + 1), INTERVAL);
    };
    run();
    document.addEventListener('visibilitychange', run);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', run);
    };
  }, [current, visible, dragging, count]);

  const move = useCallback((by: number) => setCurrent((value) => value + by), []);

  const onDragEnd = (_: unknown, { offset, velocity }: PanInfo) => {
    setDragging(false);
    const moved = Math.round(Math.abs(offset.x) / step);
    if (velocity.x > 200) move(-(moved || 1));
    else if (velocity.x < -200) move(moved || 1);
    else if (Math.abs(offset.x) > step / 2) move(offset.x < 0 ? moved : -moved);
  };

  const width = perView > 1 ? `calc(${100 / perView}% - ${gap}px + ${gap / perView}px)` : '100%';

  return (
    <section
      ref={root}
      className="slideshow"
      aria-roledescription="carousel"
      style={fade ? { maskImage: FADE, WebkitMaskImage: FADE } : undefined}
    >
      <div className="slideshow-window">
        <motion.ul
          ref={track}
          style={{ x, gap }}
          {...(draggable
            ? {
                drag: 'x' as const,
                dragDirectionLock: true,
                dragMomentum: false,
                _dragX: position,
                className: 'is-draggable',
                onDragStart: () => setDragging(true),
                onDragEnd
              }
            : {})}
        >
          {Array.from({ length: COPIES }, (_, copy) =>
            slides.map((slide, index) => (
              <li key={`${copy}-${index}`} style={{ width }} aria-hidden={copy !== 1 || undefined} inert={copy === 0 || copy === 3}>
                {slide}
              </li>
            ))
          )}
        </motion.ul>
      </div>
      <div className="slideshow-controls" role="group" aria-label="Slideshow controls">
        <motion.button type="button" aria-label="Previous" whileTap={{ scale: 0.9 }} transition={{ duration: 0.15 }} onClick={() => move(-1)}>
          <img src="/images/6tTbkXggWgQCAJ4DO2QEdXXmgM.svg" width={40} height={40} alt="" />
        </motion.button>
        <motion.button type="button" aria-label="Next" whileTap={{ scale: 0.9 }} transition={{ duration: 0.15 }} onClick={() => move(1)}>
          <img src="/images/11KSGbIZoRSg4pjdnUoif6MKHI.svg" width={40} height={40} alt="" />
        </motion.button>
      </div>
    </section>
  );
}
