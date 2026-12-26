import type { ReactNode } from 'react';
import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { GetTheLatestGist2 } from '@/sections/buy-land/GetTheLatestGist2';
import '@/styles/pages/buy-land.css';
import '@/styles/editorial.css';

const enter = { from: { opacity: 0.001, y: -50 }, transition: { type: 'spring', stiffness: 140, damping: 30, mass: 1 } } as const;

/** Navbar, newsletter and footer around a written page. */
export function EditorialFrame({ children }: { children: ReactNode }) {
  return (
    <PageShell className="evc-vW8YW evc-1qk250e">
      <div className="ssr-variant hidden-12igxpu">
        <EnterOnLoad className="evc-3j42i6-container" {...enter}>
          <div className="ssr-variant hidden-1nsfbez">
            <SiteNav layout="desktop" />
          </div>
          <div className="ssr-variant hidden-8vauro hidden-1qk250e">
            <SiteNav layout="tablet" />
          </div>
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-8vauro hidden-1nsfbez hidden-1qk250e">
        <EnterOnLoad className="evc-3j42i6-container" {...enter}>
          <SiteNav layout="phone" />
        </EnterOnLoad>
      </div>
      {children}
      <GetTheLatestGist2 />
      <div className="ssr-variant hidden-12igxpu hidden-1nsfbez">
        <div className="evc-1t904ew-container">
          <SiteFooter layout="desktop" />
        </div>
      </div>
      <div className="ssr-variant hidden-8vauro hidden-1nsfbez hidden-1qk250e">
        <div className="evc-1t904ew-container">
          <SiteFooter layout="phone" />
        </div>
      </div>
      <div className="ssr-variant hidden-8vauro hidden-12igxpu hidden-1qk250e">
        <div className="evc-1t904ew-container">
          <SiteFooter layout="tablet" />
        </div>
      </div>
    </PageShell>
  );
}
