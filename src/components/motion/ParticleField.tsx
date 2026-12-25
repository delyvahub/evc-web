'use client';

import { useEffect, useRef } from 'react';

const COLORS = ['255, 255, 255', '250, 229, 209', '223, 209, 230', '210, 232, 200'];
const COUNT = 3;
const MIN_SIZE = 120;
const MAX_SIZE = 440;
const SPEED = 2;
const FRAME = 1000 / 30;
/** Share of the backdrop repainted per frame; low values leave long trails. */
const TRAIL = 1 / 100;

const between = (min: number, max: number) => min + Math.random() * (max - min);

/** Large soft triangles orbiting the centre of the hero, blurred by the parent. */
export function ParticleField({ background }: { background: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const ratio = window.devicePixelRatio || 1;
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let onScreen = false;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const particles = Array.from({ length: COUNT }, () => ({
      u: Math.random() - 0.5,
      v: Math.random() - 0.5,
      angle: Math.random() * Math.PI * 2,
      size: between(MIN_SIZE, MAX_SIZE),
      opacity: between(0.6, 1),
      color: COLORS[Math.floor(Math.random() * COLORS.length)]!
    }));

    const draw = (elapsed: number) => {
      context.fillStyle = background;
      context.globalAlpha = still ? 1 : TRAIL;
      context.fillRect(0, 0, width, height);
      const limit = Math.max(width, height);
      for (const particle of particles) {
        const orbit = Math.hypot(particle.u * width, particle.v * height);
        const speed = ((SPEED * ratio) / 2) * (elapsed / (1000 / 60));
        particle.angle += (speed / 100) * Math.max(1 - orbit / limit, 0);
        const cx = width / 2 + orbit * Math.cos(particle.angle);
        const cy = height / 2 + orbit * Math.sin(particle.angle);
        const side = particle.size * ratio * 2;
        const left = cx - side / 2;
        const base = cy + side / 2 / 1.66;
        context.globalAlpha = particle.opacity;
        context.fillStyle = `rgb(${particle.color})`;
        context.beginPath();
        context.moveTo(left, base);
        context.lineTo(left + side, base);
        context.lineTo(left + side / 2, base - (side * Math.sqrt(3)) / 2);
        context.fill();
      }
    };

    const loop = (time: number) => {
      frame = requestAnimationFrame(loop);
      const elapsed = time - last;
      if (elapsed < FRAME) return;
      last = time;
      draw(Math.min(elapsed, 100));
    };

    const update = () => {
      cancelAnimationFrame(frame);
      if (!still && onScreen && !document.hidden) frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      width = canvas.width = canvas.offsetWidth * ratio;
      height = canvas.height = canvas.offsetHeight * ratio;
      context.globalAlpha = 1;
      context.fillStyle = background;
      context.fillRect(0, 0, width, height);
      draw(0);
    };

    const resizing = new ResizeObserver(resize);
    resizing.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => {
      onScreen = Boolean(entry?.isIntersecting);
      update();
    });
    seen.observe(canvas);
    document.addEventListener('visibilitychange', update);
    return () => {
      cancelAnimationFrame(frame);
      resizing.disconnect();
      seen.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, [background]);

  return (
    <div className="particle-field" style={{ backgroundColor: background }}>
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
