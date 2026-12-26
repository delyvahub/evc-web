import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { COfOIn3 } from '@/sections/alabata/COfOIn3';
import { OtherTrendingProperties } from '@/sections/alabata/OtherTrendingProperties';
import '@/styles/pages/alabata.css';

export const metadata = pageMetadata({
  path: '/alabata',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export default function AlabataPage() {
  return (
    <PageShell className="evc-Zf2wl evc-u1NDz evc-28hnnd" background="var(--bg-f8deff, var(--token-da647a58-b58e-4d41-b5c8-1f6cb36d7945, rgb(248, 222, 255)))">
      <div className="ssr-variant hidden-ni5x61 hidden-k8mgvt">
        <EnterOnLoad
          className="evc-dhsj6n-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="desktop" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-28hnnd hidden-1ki8ahe hidden-k8mgvt">
        <EnterOnLoad
          className="evc-dhsj6n-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="tablet" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-ni5x61 hidden-28hnnd hidden-1ki8ahe">
        <EnterOnLoad
          className="evc-dhsj6n-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="phone" />
        </EnterOnLoad>
      </div>
      <COfOIn3 />
      <OtherTrendingProperties />
      <div className="ssr-variant hidden-ni5x61 hidden-k8mgvt">
        <div className="evc-1h891dv-container">
          <SiteFooter layout="desktop" />
        </div>
      </div>
      <div className="ssr-variant hidden-28hnnd hidden-1ki8ahe hidden-k8mgvt">
        <div className="evc-1h891dv-container">
          <SiteFooter layout="tablet" />
        </div>
      </div>
      <div className="ssr-variant hidden-ni5x61 hidden-28hnnd hidden-1ki8ahe">
        <div className="evc-1h891dv-container">
          <SiteFooter layout="phone" />
        </div>
      </div>
    </PageShell>
  );
}
