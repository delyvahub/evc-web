// Timing values taken from the original site's published animation settings.
import type { TargetAndTransition, Transition } from 'framer-motion';

export interface RevealPreset {
  from: TargetAndTransition;
  transition?: Transition;
  /** Play once, or again each time the element re-enters the viewport. */
  once: boolean;
  /** Share of the element (or viewport, if smaller) that must be visible. */
  amount: number;
  perspective?: number;
  to?: TargetAndTransition;
  exitTransition?: Transition;
}

export const REVEAL = {
  fadeUpDelay300: { from: { opacity: 0, y: 32 }, transition: { type: 'tween', delay: 0.3, duration: 0.6, ease: [ 0.5, 0, 0.88, 0.77 ] }, once: true, amount: 0.5, perspective: 1200 },
  fadeUpDelay500: { from: { opacity: 0, y: 32 }, transition: { type: 'tween', delay: 0.5, duration: 0.6, ease: [ 0.5, 0, 0.88, 0.77 ] }, once: true, amount: 0.5, perspective: 1200 },
  fadeInDelay300: { from: { opacity: 0 }, transition: { type: 'tween', delay: 0.3, duration: 0.6, ease: [ 0.5, 0, 0.88, 0.77 ] }, once: true, amount: 0.5 },
  fadeInSpringDelay1200Repeat: { from: { opacity: 0 }, transition: { type: 'spring', stiffness: 399, damping: 60, mass: 1, delay: 1.2 }, once: false, amount: 0.5, to: { opacity: 0 }, exitTransition: { type: 'spring', stiffness: 399, damping: 60, mass: 1, delay: 1.2 } },
  fadeInDelay3002: { from: { opacity: 0 }, transition: { type: 'tween', delay: 0.3, duration: 0.6, ease: [ 0.5, 0, 0.88, 0.77 ] }, once: true, amount: 0.5, perspective: 1200 },
  fadeUp: { from: { opacity: 0, y: 32 }, transition: { type: 'tween', delay: 0.1, duration: 0.4, ease: [ 0.5, 0, 0.88, 0.77 ] }, once: true, amount: 0.5, perspective: 1200 },
  fadeInSpring: { from: { opacity: 0 }, transition: { type: 'spring', stiffness: 300, damping: 60, mass: 1 }, once: true, amount: 0.5, perspective: 1200 },
  fadeIn: { from: { opacity: 0 }, transition: { type: 'tween', delay: 0.1, duration: 0.5, ease: [ 0.12, 0.23, 0.5, 1 ] }, once: true, amount: 0.5 },
  fadeUp2: { from: { opacity: 0, y: 32 }, transition: { type: 'tween', delay: 0.1, duration: 0.4, ease: [ 0.5, 0, 0.88, 0.77 ] }, once: true, amount: 0.5 },
  fadeUpSpring: { from: { opacity: 0, y: 50 }, transition: { type: 'spring', stiffness: 200, damping: 40, mass: 1 }, once: true, amount: 0.5, perspective: 1200 }
} satisfies Record<string, RevealPreset>;

export type RevealEffect = keyof typeof REVEAL;
