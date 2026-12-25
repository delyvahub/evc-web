'use client';

import type { HTMLMotionProps, TargetAndTransition } from 'framer-motion';
import { useRef } from 'react';
import { REVEAL, type RevealEffect, type RevealPreset } from './presets';
import { motionTag, withOffset, type MotionTag } from './tags';
import { useInViewAmount } from './useInViewAmount';

interface RevealProps extends Omit<HTMLMotionProps<'div'>, 'transformTemplate'> {
  effect: RevealEffect;
  as?: MotionTag;
  /** Fixed transform that stays in place, such as translateX(-50%). */
  offset?: string;
}

const REST: Record<string, number> = { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0, rotateX: 0, rotateY: 0 };

export function Reveal({ effect, as = 'div', offset, style, ...props }: RevealProps) {
  const preset: RevealPreset = REVEAL[effect];
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInViewAmount(ref, preset.amount, preset.once);
  const Tag = motionTag(as);
  const rest = Object.fromEntries(Object.keys(preset.from).map((key) => [key, REST[key] ?? 0])) as TargetAndTransition;

  return (
    <Tag
      ref={ref}
      initial={preset.from}
      animate={inView ? { ...rest, transition: preset.transition } : { ...(preset.to ?? preset.from), transition: preset.exitTransition }}
      transformTemplate={withOffset(offset)}
      style={{ ...style, ...(preset.perspective ? { transformPerspective: preset.perspective } : {}) }}
      {...props}
    />
  );
}
