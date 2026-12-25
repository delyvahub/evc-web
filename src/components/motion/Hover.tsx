'use client';

import { createContext, useContext, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { SiteLink } from '@/components/site/SiteLink';

type HoverStyle = Record<string, string | number>;

interface HoverProps extends HTMLAttributes<HTMLElement> {
  as?: 'div' | 'a' | 'p';
  hover?: HoverStyle;
  href?: string;
  target?: string;
}

const HoverContext = createContext(false);

const merge = (style: CSSProperties | undefined, hover: HoverStyle | undefined, active: boolean) =>
  (active && hover ? { ...style, ...hover } : style) as CSSProperties | undefined;

/** Hovering anywhere in the group activates its own and its parts' hover styles. */
export function HoverGroup({ as = 'div', hover, className = '', style, ...props }: HoverProps) {
  const [hovered, setHovered] = useState(false);
  const Tag = as === 'a' ? SiteLink : as;
  return (
    <HoverContext.Provider value={hovered}>
      <Tag
        className={`hover-fx ${className}${hovered ? ' hover' : ''}`}
        style={merge(style, hover, hovered)}
        onPointerEnter={(event: React.PointerEvent) => event.pointerType === 'mouse' && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        {...props}
      />
    </HoverContext.Provider>
  );
}

export function HoverPart({ as = 'div', hover, style, ...props }: HoverProps) {
  const hovered = useContext(HoverContext);
  const Tag = as === 'a' ? SiteLink : as;
  return <Tag style={merge(style, hover, hovered)} {...props} />;
}
