import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { ProjectGallery } from '@/components/site/ProjectGallery';
import '@/styles/estate.css';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { ExploreASymphonyOf2 } from '@/sections/riyadh-golf-city/ExploreASymphonyOf2';
import { GetTheLatestGist2 } from '@/sections/riyadh-golf-city/GetTheLatestGist2';
import { Media } from '@/sections/riyadh-golf-city/Media';
import '@/styles/pages/riyadh-golf-city.css';

export const metadata = pageMetadata({
  path: '/riyadh-golf-city',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export default function RiyadhGolfCityPage() {
  return (
    <PageShell className="evc-vIjIS evc-u1NDz evc-gforw8" background="var(--bg-eae8e1, var(--token-f0989dd8-6b42-4981-882e-6f9fe7f602ce, rgb(234, 232, 225)))">
      <div className="ssr-variant hidden-1o9g8q">
        <EnterOnLoad
          className="evc-1uoxl86-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <div className="ssr-variant hidden-1ng2u5w">
            <SiteNav layout="desktop" />
          </div>
          <div className="ssr-variant hidden-1s0qygb hidden-gforw8">
            <SiteNav layout="tablet" />
          </div>
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-1s0qygb hidden-gforw8 hidden-1ng2u5w">
        <EnterOnLoad
          className="evc-1uoxl86-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="phone" />
        </EnterOnLoad>
      </div>
      <Media />
      <ExploreASymphonyOf2 />
      <ProjectGallery slug="riyadh-golf-city" />
      <GetTheLatestGist2 />
      <div className="evc-14h4z7n-container">
        <div className="ssr-variant hidden-1o9g8q hidden-1ng2u5w">
          <SiteFooter layout="desktop" />
        </div>
        <div className="ssr-variant hidden-1s0qygb hidden-gforw8 hidden-1ng2u5w">
          <SiteFooter layout="phone" />
        </div>
        <div className="ssr-variant hidden-1s0qygb hidden-1o9g8q hidden-gforw8">
          <SiteFooter layout="tablet" />
        </div>
      </div>
    </PageShell>
  );
}
