import type { ReactNode } from 'react';
import { StickyStack } from '@/components/motion/StickyStack';
import { ProjectStatus } from '@/components/site/ProjectStatus';
import { TagRow } from './TagRow';

interface PageShellProps {
  className: string;
  /** Page backdrop, also shown when over-scrolling. */
  background?: string;
  children: ReactNode;
}

export function PageShell({ className, background, children }: PageShellProps) {
  return (
    <div id="main">
      {background ? <style>{`html body{background:${background}}`}</style> : null}
      <div className={className} style={{ minHeight: '100vh', width: 'auto' }}>
        {children}
      </div>
      <StickyStack />
      <ProjectStatus />
      <TagRow />
    </div>
  );
}
