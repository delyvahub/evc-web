'use client';

import type { HTMLMotionProps, TargetAndTransition, Transition } from 'framer-motion';
import { motionTag, withOffset, type MotionTag } from './tags';

interface EnterOnLoadProps extends Omit<HTMLMotionProps<'div'>, 'transition' | 'transformTemplate'> {
  from: TargetAndTransition;
  /** Resting pose when it is not the default (opacity 1, no transform). */
  to?: TargetAndTransition;
  transition: Transition;
  perspective?: number;
  as?: MotionTag;
  offset?: string;
}

const REST: Record<string, number> = { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0, rotateX: 0, rotateY: 0 };

export function EnterOnLoad({ from, to, transition, perspective, as = 'div', offset, style, ...props }: EnterOnLoadProps) {
  const Tag = motionTag(as);
  const rest = Object.fromEntries(Object.keys(from).map((key) => [key, REST[key] ?? 0]));
  return (
    <Tag
      initial={from}
      animate={{ ...rest, ...to }}
      transition={transition}
      transformTemplate={withOffset(offset)}
      style={{ ...style, ...(perspective ? { transformPerspective: perspective } : {}) }}
      {...props}
    />
  );
}
