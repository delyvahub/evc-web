import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { COfOIn3 } from '@/sections/moniya/COfOIn3';
import { OtherTrendingProperties } from '@/sections/moniya/OtherTrendingProperties';
import '@/styles/pages/moniya.css';

export const metadata = pageMetadata({
  path: '/moniya',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export default function MoniyaPage() {
  return (
    <PageShell className="evc-ibYMp evc-u1NDz evc-1df5za8" background="var(--bg-f8deff, var(--token-da647a58-b58e-4d41-b5c8-1f6cb36d7945, rgb(248, 222, 255)))">
      <div className="ssr-variant hidden-azke1s hidden-bdd1pn">
        <EnterOnLoad
          className="evc-1enjezt-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="desktop" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-1df5za8 hidden-1ibz9wx hidden-bdd1pn">
        <EnterOnLoad
          className="evc-1enjezt-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="tablet" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-azke1s hidden-1df5za8 hidden-1ibz9wx">
        <EnterOnLoad
          className="evc-1enjezt-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="phone" />
        </EnterOnLoad>
      </div>
      <COfOIn3 />
      <OtherTrendingProperties />
      <div className="ssr-variant hidden-azke1s hidden-bdd1pn">
        <div className="evc-15xlyx9-container">
          <SiteFooter layout="desktop" />
        </div>
      </div>
      <div className="ssr-variant hidden-1df5za8 hidden-1ibz9wx hidden-bdd1pn">
        <div className="evc-15xlyx9-container">
          <SiteFooter layout="tablet" />
        </div>
      </div>
      <div className="ssr-variant hidden-azke1s hidden-1df5za8 hidden-1ibz9wx">
        <div className="evc-15xlyx9-container">
          <SiteFooter layout="phone" />
        </div>
      </div>
    </PageShell>
  );
}
