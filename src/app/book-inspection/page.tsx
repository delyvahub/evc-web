import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { EmpoweringYouToMake } from '@/sections/book-inspection/EmpoweringYouToMake';
import { GetTheLatestGist2 } from '@/sections/book-inspection/GetTheLatestGist2';
import '@/styles/pages/book-inspection.css';

export const metadata = pageMetadata({
  path: '/book-inspection',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export default function BookInspectionPage() {
  return (
    <PageShell className="evc-gu3ML evc-19qaohw" background="var(--bg-eae8e1, var(--token-f0989dd8-6b42-4981-882e-6f9fe7f602ce, rgb(234, 232, 225)))">
      <EnterOnLoad
        className="evc-9xmxew-container"
        from={{ opacity: 0.001, y: -50 }}
        transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
      >
        <div className="ssr-variant hidden-1p905ry hidden-gn1vhf">
          <SiteNav layout="desktop" />
        </div>
        <div className="ssr-variant hidden-19qaohw hidden-gn1vhf hidden-gmbb5g">
          <SiteNav layout="phone" />
        </div>
        <div className="ssr-variant hidden-19qaohw hidden-1p905ry hidden-gmbb5g">
          <SiteNav layout="tablet" />
        </div>
      </EnterOnLoad>
      <EmpoweringYouToMake />
      <GetTheLatestGist2 />
      <div className="evc-knb3bp-container">
        <div className="ssr-variant hidden-1p905ry hidden-gn1vhf">
          <SiteFooter layout="desktop" />
        </div>
        <div className="ssr-variant hidden-19qaohw hidden-gn1vhf hidden-gmbb5g">
          <SiteFooter layout="phone" />
        </div>
        <div className="ssr-variant hidden-19qaohw hidden-1p905ry hidden-gmbb5g">
          <SiteFooter layout="tablet" />
        </div>
      </div>
    </PageShell>
  );
}
