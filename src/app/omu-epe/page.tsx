import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { COfOIn3 } from '@/sections/omu-epe/COfOIn3';
import { OtherTrendingProperties } from '@/sections/omu-epe/OtherTrendingProperties';
import '@/styles/pages/omu-epe.css';

export const metadata = pageMetadata({
  path: '/omu-epe',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export default function OmuEpePage() {
  return (
    <PageShell className="evc-aAKqw evc-u1NDz evc-m3i0j8" background="var(--bg-f8deff, var(--token-da647a58-b58e-4d41-b5c8-1f6cb36d7945, rgb(248, 222, 255)))">
      <div className="ssr-variant hidden-o6qkrv hidden-1hdl0g">
        <EnterOnLoad
          className="evc-1o353v7-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="desktop" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-366wx7 hidden-m3i0j8 hidden-1hdl0g">
        <EnterOnLoad
          className="evc-1o353v7-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="tablet" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-o6qkrv hidden-366wx7 hidden-m3i0j8">
        <EnterOnLoad
          className="evc-1o353v7-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="phone" />
        </EnterOnLoad>
      </div>
      <COfOIn3 />
      <OtherTrendingProperties />
      <div className="ssr-variant hidden-o6qkrv hidden-1hdl0g">
        <div className="evc-trq5mc-container">
          <SiteFooter layout="desktop" />
        </div>
      </div>
      <div className="ssr-variant hidden-366wx7 hidden-m3i0j8 hidden-1hdl0g">
        <div className="evc-trq5mc-container">
          <SiteFooter layout="tablet" />
        </div>
      </div>
      <div className="ssr-variant hidden-o6qkrv hidden-366wx7 hidden-m3i0j8">
        <div className="evc-trq5mc-container">
          <SiteFooter layout="phone" />
        </div>
      </div>
    </PageShell>
  );
}
