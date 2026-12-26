import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { ProjectGallery } from '@/components/site/ProjectGallery';
import '@/styles/estate.css';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { EmbodyingTheFutureOf2 } from '@/sections/the-providence/EmbodyingTheFutureOf2';
import { GetTheLatestGist2 } from '@/sections/the-providence/GetTheLatestGist2';
import { Media } from '@/sections/the-providence/Media';
import '@/styles/pages/the-providence.css';

export const metadata = pageMetadata({
  path: '/the-providence',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export default function TheProvidencePage() {
  return (
    <PageShell className="evc-nlRLN evc-pXeUb evc-1mbdpxr" background="var(--bg-eae8e1, var(--token-f0989dd8-6b42-4981-882e-6f9fe7f602ce, rgb(234, 232, 225)))">
      <div className="ssr-variant hidden-eqjqm3">
        <EnterOnLoad
          className="evc-qgdoyy-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <div className="ssr-variant hidden-1qubx4l">
            <SiteNav layout="desktop" />
          </div>
          <div className="ssr-variant hidden-1mbdpxr hidden-1f1g90x">
            <SiteNav layout="tablet" />
          </div>
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-1mbdpxr hidden-1f1g90x hidden-1qubx4l">
        <EnterOnLoad
          className="evc-qgdoyy-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="phone" />
        </EnterOnLoad>
      </div>
      <Media />
      <EmbodyingTheFutureOf2 />
      <ProjectGallery slug="the-providence" />
      <GetTheLatestGist2 />
      <div className="evc-gdu025-container">
        <div className="ssr-variant hidden-1qubx4l hidden-eqjqm3">
          <SiteFooter layout="desktop" />
        </div>
        <div className="ssr-variant hidden-1mbdpxr hidden-1f1g90x hidden-eqjqm3">
          <SiteFooter layout="tablet" />
        </div>
        <div className="ssr-variant hidden-1mbdpxr hidden-1f1g90x hidden-1qubx4l">
          <SiteFooter layout="phone" />
        </div>
      </div>
    </PageShell>
  );
}
