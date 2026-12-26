import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { COfOIn3 } from '@/sections/eden-crest/COfOIn3';
import { OtherTrendingProperties } from '@/sections/eden-crest/OtherTrendingProperties';
import '@/styles/pages/eden-crest.css';

export const metadata = pageMetadata({
  path: '/eden-crest',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export default function EdenCrestPage() {
  return (
    <PageShell className="evc-WUItR evc-u1NDz evc-1c8ej37" background="var(--bg-dce4ea, var(--token-7df4512d-fde4-4dc3-8272-5a2dba68f2c7, rgb(220, 228, 234)))">
      <div className="ssr-variant hidden-1kouaeg hidden-10glwj1">
        <EnterOnLoad
          className="evc-d8u5u9-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="desktop" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-87mgv3 hidden-1c8ej37 hidden-10glwj1">
        <EnterOnLoad
          className="evc-d8u5u9-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="tablet" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-87mgv3 hidden-1kouaeg hidden-1c8ej37">
        <EnterOnLoad
          className="evc-d8u5u9-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="phone" />
        </EnterOnLoad>
      </div>
      <COfOIn3 />
      <OtherTrendingProperties />
      <div className="ssr-variant hidden-1kouaeg hidden-10glwj1">
        <div className="evc-s84vsv-container">
          <SiteFooter layout="desktop" />
        </div>
      </div>
      <div className="ssr-variant hidden-87mgv3 hidden-1c8ej37 hidden-10glwj1">
        <div className="evc-s84vsv-container">
          <SiteFooter layout="tablet" />
        </div>
      </div>
      <div className="ssr-variant hidden-87mgv3 hidden-1kouaeg hidden-1c8ej37">
        <div className="evc-s84vsv-container">
          <SiteFooter layout="phone" />
        </div>
      </div>
    </PageShell>
  );
}
