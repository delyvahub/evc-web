import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { ProjectGallery } from '@/components/site/ProjectGallery';
import '@/styles/estate.css';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { AffordabilityHasANew2 } from '@/sections/almond-garden/AffordabilityHasANew2';
import { GetTheLatestGist2 } from '@/sections/almond-garden/GetTheLatestGist2';
import { Media } from '@/sections/almond-garden/Media';
import '@/styles/pages/almond-garden.css';

export const metadata = pageMetadata({
  path: '/almond-garden',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export default function AlmondGardenPage() {
  return (
    <PageShell className="evc-84kYH evc-u1NDz evc-1wn0w5g" background="var(--bg-eae8e1, var(--token-f0989dd8-6b42-4981-882e-6f9fe7f602ce, rgb(234, 232, 225)))">
      <div className="ssr-variant hidden-153uqbc">
        <EnterOnLoad
          className="evc-1npf9sw-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <div className="ssr-variant hidden-1eqehmd">
            <SiteNav layout="desktop" />
          </div>
          <div className="ssr-variant hidden-1wn0w5g hidden-tsj167">
            <SiteNav layout="tablet" />
          </div>
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-1wn0w5g hidden-1eqehmd hidden-tsj167">
        <EnterOnLoad
          className="evc-1npf9sw-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="phone" />
        </EnterOnLoad>
      </div>
      <Media />
      <AffordabilityHasANew2 />
      <ProjectGallery slug="almond-garden" />
      <GetTheLatestGist2 />
      <div className="evc-1c6q55y-container">
        <div className="ssr-variant hidden-1eqehmd hidden-153uqbc">
          <SiteFooter layout="desktop" />
        </div>
        <div className="ssr-variant hidden-1wn0w5g hidden-153uqbc hidden-tsj167">
          <SiteFooter layout="tablet" />
        </div>
        <div className="ssr-variant hidden-1wn0w5g hidden-1eqehmd hidden-tsj167">
          <SiteFooter layout="phone" />
        </div>
      </div>
    </PageShell>
  );
}
