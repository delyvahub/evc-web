import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { ProjectGallery } from '@/components/site/ProjectGallery';
import '@/styles/estate.css';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { Block1stSmartCityIn2 } from '@/sections/riyadh-tech-city/Block1stSmartCityIn2';
import { GetTheLatestGist2 } from '@/sections/riyadh-tech-city/GetTheLatestGist2';
import { Media } from '@/sections/riyadh-tech-city/Media';
import '@/styles/pages/riyadh-tech-city.css';

export const metadata = pageMetadata({
  path: '/riyadh-tech-city',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export default function RiyadhTechCityPage() {
  return (
    <PageShell className="evc-HhvB3 evc-u1NDz evc-excwi1" background="var(--bg-eae8e1, var(--token-f0989dd8-6b42-4981-882e-6f9fe7f602ce, rgb(234, 232, 225)))">
      <div className="ssr-variant hidden-11rhpkd">
        <EnterOnLoad
          className="evc-rum1tc-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <div className="ssr-variant hidden-1sd4fw8">
            <SiteNav layout="desktop" />
          </div>
          <div className="ssr-variant hidden-1f2c1i6 hidden-excwi1">
            <SiteNav layout="tablet" />
          </div>
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-1f2c1i6 hidden-excwi1 hidden-1sd4fw8">
        <EnterOnLoad
          className="evc-rum1tc-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="phone" />
        </EnterOnLoad>
      </div>
      <Media />
      <Block1stSmartCityIn2 />
      <ProjectGallery slug="riyadh-tech-city" />
      <GetTheLatestGist2 />
      <div className="evc-1ka5q9l-container">
        <div className="ssr-variant hidden-11rhpkd hidden-1sd4fw8">
          <SiteFooter layout="desktop" />
        </div>
        <div className="ssr-variant hidden-1f2c1i6 hidden-excwi1 hidden-1sd4fw8">
          <SiteFooter layout="phone" />
        </div>
        <div className="ssr-variant hidden-1f2c1i6 hidden-excwi1 hidden-11rhpkd">
          <SiteFooter layout="tablet" />
        </div>
      </div>
    </PageShell>
  );
}
