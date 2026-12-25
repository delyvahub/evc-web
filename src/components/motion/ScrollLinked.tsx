'use client';

import { transform, useMotionValue, useMotionValueEvent, useScroll, useSpring, type HTMLMotionProps } from 'framer-motion';
import { useCallback, useEffect, useRef } from 'react';
import { motionTag, type MotionTag } from './tags';

interface Pose {
  x?: number;
  y?: number;
  scale?: number;
}

interface Step {
  /** Selector of the element whose arrival drives this step. */
  target?: string;
  to: Pose;
}

interface ScrollLinkedProps extends HTMLMotionProps<'div'> {
  spring: { stiffness: number; damping: number; mass: number };
  /** Moves from this pose to rest while the element enters the viewport. */
  from?: Pose;
  /** Moves between poses as each target reaches `threshold` of the viewport. */
  steps?: Step[];
  threshold?: number;
  as?: MotionTag;
}

interface Range {
  start: number;
  end: number;
  a: Required<Pose>;
  b: Required<Pose>;
}

const REST: Required<Pose> = { x: 0, y: 0, scale: 1 };

/** Distance from the top of the document. A stuck element reports where it is stuck, as on the source site. */
function documentTop(element: HTMLElement) {
  let top = 0;
  for (let node: HTMLElement | null = element; node; node = node.offsetParent as HTMLElement | null) top += node.offsetTop;
  return top;
}

const visible = (selector: string) =>
  [...document.querySelectorAll<HTMLElement>(selector)].find((element) => element.getClientRects().length > 0);

export function ScrollLinked({ spring, from, steps, threshold = 0, as = 'div', style, ...props }: ScrollLinkedProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const first = { ...REST, ...(from ?? steps?.[0]?.to) };
  const x = useMotionValue(first.x);
  const y = useMotionValue(first.y);
  const scale = useMotionValue(first.scale);
  const options = { ...spring };
  const springX = useSpring(x, options);
  const springY = useSpring(y, options);
  const springScale = useSpring(scale, options);

  const apply = useCallback(
    (scroll: number) => {
      const element = ref.current;
      if (!element || !element.getClientRects().length) return;
      const viewport = window.innerHeight;
      const list: Range[] = [];
      if (from) {
        // From "top enters at the bottom edge" to "bottom reaches the bottom edge".
        const top = documentTop(element);
        list.push({ start: top - viewport, end: top + element.clientHeight - viewport, a: { ...REST, ...from }, b: REST });
      } else if (steps) {
        // Recomputed on every scroll because sticky targets move with the page.
        let next: number | undefined;
        for (let i = steps.length - 1; i > 0; i--) {
          const selector = steps[i]!.target;
          const target = selector && visible(selector);
          if (!target) continue;
          const arrival = documentTop(target) - 1 - threshold * viewport;
          const past = Math.max(arrival + target.clientHeight, 0);
          const end = next === undefined ? past : Math.min(past, Math.max(next - 1, 0));
          list.unshift({ start: Math.max(arrival, 0), end, a: { ...REST, ...steps[i - 1]!.to }, b: { ...REST, ...steps[i]!.to } });
          next = arrival;
        }
      }
      if (!list.length) return;
      // Framer Motion's own interpolation: targets can arrive out of order, and the source site relies on how it resolves that.
      const input = list.flatMap(({ start, end }) => [start, end]);
      const at = (key: keyof Pose) => transform(scroll, input, list.flatMap(({ a, b }) => [a[key], b[key]]));
      const pose = { x: at("x"), y: at("y"), scale: at("scale") };
      x.set(pose.x);
      y.set(pose.y);
      scale.set(pose.scale);
    },
    // The generated poses are constant for the lifetime of the element.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [threshold, x, y, scale]
  );

  useEffect(() => {
    const measure = () => apply(scrollY.get());
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [apply, scrollY]);

  useMotionValueEvent(scrollY, 'change', apply);

  const Tag = motionTag(as);
  return <Tag ref={ref} style={{ ...style, x: springX, y: springY, scale: springScale, transformPerspective: 1200 }} {...props} />;
}
