import { motion } from 'framer-motion';



const TAGS = {
  div: motion.div,
  section: motion.section,
  header: motion.header,
  nav: motion.nav,
  form: motion.form,
  footer: motion.footer,
  main: motion.main
} as const;

export type MotionTag = keyof typeof TAGS;

export function motionTag(tag: MotionTag) {
  // All variants accept the same motion props; one concrete type keeps checking fast.
  return TAGS[tag] as typeof motion.div;
}

/** Prepends a fixed offset (e.g. centring) to the transform motion generates. */
export function withOffset(offset?: string) {
  return offset ? (_: unknown, generated: string) => `${offset} ${generated}` : undefined;
}
