'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const SHRINK = 0.04;

/** The visible sticky cards, grouped by the column they stack in. */
function findStacks(): HTMLElement[][] {
  const groups = new Map<Element, HTMLElement[]>();
  for (const el of document.querySelectorAll<HTMLElement>('#main [class*="-container"]')) {
    if (!el.getClientRects().length) continue;
    const style = getComputedStyle(el);
    if (style.position !== 'sticky' || el.dataset.stackTop === undefined && parseFloat(style.top) < 60) continue;
    let column = el.parentElement!;
    while (getComputedStyle(column).display === 'contents') column = column.parentElement!;
    groups.set(column, [...(groups.get(column) ?? []), el]);
  }
  return [...groups.values()].filter((cards) => cards.length > 1);
}

/**
 * One behaviour for every stack of sticky cards: even steps below the header, and each card
 * shrinks a little as the next ones cover it. A card taller than the screen scrolls until
 * its bottom is visible before it sticks, so nothing is hidden unread.
 */
export function StickyStack() {
  const pathname = usePathname();

  useEffect(() => {
    let stacks: HTMLElement[][] = [];
    let frame = 0;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');

    const paint = () => {
      frame = 0;
      for (const cards of stacks) {
        const boxes = cards.map((card) => ({ top: card.getBoundingClientRect().top, height: card.offsetHeight }));
        // Keeps the cards' own z-order inside their column, so they never paint over the header.
        let column = cards[0]!.parentElement!;
        while (getComputedStyle(column).display === 'contents') column = column.parentElement!;
        column.style.isolation = 'isolate';
        cards.forEach((card, i) => {
          let depth = 0;
          for (let j = i + 1; j < cards.length; j++) {
            const covered = (boxes[i]!.top + boxes[i]!.height - boxes[j]!.top) / boxes[i]!.height;
            depth += Math.min(Math.max(covered, 0), 1);
          }
          card.style.transform = still.matches || !depth ? 'none' : `scale(${(1 - SHRINK * Math.min(depth, 3)).toFixed(4)})`;
        });
      }
    };
    const schedule = () => (frame ||= requestAnimationFrame(paint));

    const layout = () => {
      stacks = findStacks();
      const header = [...document.querySelectorAll<HTMLElement>('.site-nav')].find((nav) => nav.getClientRects().length)?.offsetHeight ?? 80;
      const step = window.innerWidth < 768 ? 12 : 22;
      for (const cards of stacks) {
        // Keeps the cards' own z-order inside their column, so they never paint over the header.
        let column = cards[0]!.parentElement!;
        while (getComputedStyle(column).display === 'contents') column = column.parentElement!;
        column.style.isolation = 'isolate';
        cards.forEach((card, i) => {
          const top = Math.min(header + 16 + Math.min(i, 3) * step, window.innerHeight - card.offsetHeight - 16);
          card.dataset.stackTop = String(top);
          card.style.top = `${top}px`;
          card.style.zIndex = String(i + 1);
          card.style.transformOrigin = '50% 0';
          card.classList.add('stack-card');
        });
      }
      schedule();
    };

    layout();
    const observer = new ResizeObserver(layout);
    const main = document.getElementById('main');
    if (main) observer.observe(main);
    window.addEventListener('resize', layout);
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', layout);
      window.removeEventListener('scroll', schedule);
    };
  }, [pathname]);

  return null;
}
