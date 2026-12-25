'use client';

import { motion } from 'framer-motion';
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { SiteLink } from './SiteLink';

interface GlowButtonProps {
  href: string;
  children: ReactNode;
  newTab?: boolean;
  fill?: string;
  style?: CSSProperties;
}

const GLOW = 'rgb(111, 153, 84) 0%, rgba(199, 222, 184, 0) 100%';
const STROKE = 'rgb(218, 255, 194) 0%, rgba(229, 255, 217, 0) 100%';

// The light sits on the top, right, bottom, then left edge.
const EDGES = [
  { glow: '25% 50% at 50% 0%', stroke: '20.7% 50% at 50% 0%' },
  { glow: '25% 35.4% at 100% 50%', stroke: '16.2% 41.2% at 100% 50%' },
  { glow: '25% 50% at 50% 100%', stroke: '20.7% 50% at 50% 100%' },
  { glow: '25% 34.4% at 0% 50%', stroke: '16.6% 43.1% at 0% 50%' }
] as const;
const HOVER = { glow: '50% 100% at 50% 50%', stroke: '75% 181.16% at 50% 50%' };

const TWEEN = { duration: 0.8, ease: 'linear' } as const;
const radial = (shape: string, stops: string) => `radial-gradient(${shape}, ${stops})`;

export function GlowButton({ href, children, newTab, fill = 'rgb(245, 127, 37)', style }: GlowButtonProps) {
  const [edge, setEdge] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setEdge((value) => (value + 1) % EDGES.length), 700);
    return () => clearInterval(timer);
  }, []);

  const shape = hovered ? HOVER : EDGES[edge]!;
  return (
    <SiteLink
      className="evc-9krk4 evc-q87imx evc-v-q87imx evc-9eljf"
      href={href}
      target={newTab ? '_blank' : undefined}
      style={{ backgroundColor: fill, borderRadius: 118, ...style }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        className="evc-drbxgg"
        initial={false}
        animate={{ background: radial(shape.glow, GLOW) }}
        transition={TWEEN}
        style={{ borderRadius: 72, filter: 'blur(15px)' }}
      />
      <motion.div
        className="evc-dtehu2"
        initial={false}
        animate={{ background: radial(shape.stroke, STROKE) }}
        transition={TWEEN}
        style={{ borderRadius: 72 }}
      />
      <div className="evc-ydos1v" style={{ backgroundColor: fill, borderRadius: 114 }} />
      <div className="evc-5588qu" data-evc-component-type="RichTextContainer">
        <p className="evc-text glow-button-label">{children}</p>
      </div>
    </SiteLink>
  );
}
