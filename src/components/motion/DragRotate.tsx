'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

const DEGREES_PER_PIXEL = 0.2;

/** Drag sideways to spin the 3D ring of project images. */
export function DragRotate({ children }: { children: ReactNode }) {
  const angle = useMotionValue(0);
  const rotateY = useSpring(angle, { stiffness: 600, damping: 100 });
  const origin = useRef(0);
  const start = useRef(0);

  return (
    <motion.div
      className="drag-rotate"
      style={{ rotateY, rotateX: 0, transformPerspective: 1200, transformStyle: 'preserve-3d' }}
      onPanStart={(_, info) => {
        origin.current = angle.get();
        // Turning is measured from where the drag is recognised, as on the source site.
        start.current = info.offset.x;
      }}
      onPan={(_, info) => angle.set(origin.current + (info.offset.x - start.current) * DEGREES_PER_PIXEL)}
    >
      {children}
    </motion.div>
  );
}
