import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { ProjectGallery } from '@/components/site/ProjectGallery';
import '@/styles/estate.css';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { GetTheLatestGist2 } from '@/sections/the-castle/GetTheLatestGist2';
import { Media } from '@/sections/the-castle/Media';
import { WelcomeToARedefined3 } from '@/sections/the-castle/WelcomeToARedefined3';
import '@/styles/pages/the-castle.css';

export const metadata = pageMetadata({
  path: '/the-castle',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export default function TheCastlePage() {
  return (
    <PageShell className="evc-SeHtB evc-u1NDz evc-wikkxn" background="var(--bg-eae8e1, var(--token-f0989dd8-6b42-4981-882e-6f9fe7f602ce, rgb(234, 232, 225)))">
      <div className="ssr-variant hidden-khi3yt">
        <EnterOnLoad
          className="evc-z54jnz-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <div className="ssr-variant hidden-1c4jcr6">
            <SiteNav layout="desktop" />
          </div>
          <div className="ssr-variant hidden-1r5nfad hidden-wikkxn">
            <SiteNav layout="tablet" />
          </div>
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-1c4jcr6 hidden-1r5nfad hidden-wikkxn">
        <EnterOnLoad
          className="evc-z54jnz-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="phone" />
        </EnterOnLoad>
      </div>
      <Media />
      <WelcomeToARedefined3 />
      <ProjectGallery slug="the-castle" />
      <GetTheLatestGist2 />
      <div className="evc-123kk2m-container">
        <div className="ssr-variant hidden-1c4jcr6 hidden-khi3yt">
          <SiteFooter layout="desktop" />
        </div>
        <div className="ssr-variant hidden-1r5nfad hidden-khi3yt hidden-wikkxn">
          <SiteFooter layout="tablet" />
        </div>
        <div className="ssr-variant hidden-1c4jcr6 hidden-1r5nfad hidden-wikkxn">
          <SiteFooter layout="phone" />
        </div>
      </div>
    </PageShell>
  );
}
