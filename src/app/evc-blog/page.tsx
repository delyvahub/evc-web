import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { GetTheLatestGist2 } from '@/sections/evc-blog/GetTheLatestGist2';
import { OtherTrendingProperties } from '@/sections/evc-blog/OtherTrendingProperties';
import { StayUpdatedWithOur } from '@/sections/evc-blog/StayUpdatedWithOur';
import '@/styles/pages/evc-blog.css';

export const metadata = pageMetadata({
  path: '/evc-blog',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export default function EvcBlogPage() {
  return (
    <PageShell className="evc-5kMjl evc-pXeUb evc-13fqxoo" background="var(--bg-eae8e1, var(--token-f0989dd8-6b42-4981-882e-6f9fe7f602ce, rgb(234, 232, 225)))">
      <div className="ssr-variant hidden-1ddcrho hidden-l2g3zs">
        <EnterOnLoad
          className="evc-1hifqqw-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="desktop" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-1kdw80q hidden-l2g3zs hidden-13fqxoo">
        <EnterOnLoad
          className="evc-1hifqqw-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="phone" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-1ddcrho hidden-1kdw80q hidden-13fqxoo">
        <EnterOnLoad
          className="evc-1hifqqw-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="tablet" />
        </EnterOnLoad>
      </div>
      <StayUpdatedWithOur />
      <OtherTrendingProperties />
      <GetTheLatestGist2 />
      <div className="evc-wk8vco-container">
        <div className="ssr-variant hidden-1ddcrho hidden-l2g3zs">
          <SiteFooter layout="desktop" />
        </div>
        <div className="ssr-variant hidden-1kdw80q hidden-l2g3zs hidden-13fqxoo">
          <SiteFooter layout="phone" />
        </div>
        <div className="ssr-variant hidden-1ddcrho hidden-1kdw80q hidden-13fqxoo">
          <SiteFooter layout="tablet" />
        </div>
      </div>
    </PageShell>
  );
}
