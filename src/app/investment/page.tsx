import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { GetTheLatestGist2 } from '@/sections/investment/GetTheLatestGist2';
import { InvestSmartlyWithEVC } from '@/sections/investment/InvestSmartlyWithEVC';
import { InvestSmartlyWithEVC2 } from '@/sections/investment/InvestSmartlyWithEVC2';
import { OtherTrendingProperties } from '@/sections/investment/OtherTrendingProperties';
import '@/styles/pages/investment.css';

export const metadata = pageMetadata({
  path: '/investment',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export default function InvestmentPage() {
  return (
    <PageShell className="evc-1MDXf evc-1eiqqlf" background="var(--bg-eae8e1, var(--token-f0989dd8-6b42-4981-882e-6f9fe7f602ce, rgb(234, 232, 225)))">
      <div className="ssr-variant hidden-f5jffn hidden-1zjhh6">
        <EnterOnLoad
          className="evc-1sejpcd-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="desktop" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-1zjhh6 hidden-1eiqqlf hidden-1ulxgsl">
        <EnterOnLoad
          className="evc-1sejpcd-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="tablet" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-f5jffn hidden-1eiqqlf hidden-1ulxgsl">
        <EnterOnLoad
          className="evc-1sejpcd-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="phone" />
        </EnterOnLoad>
      </div>
      <InvestSmartlyWithEVC />
      <InvestSmartlyWithEVC2 />
      <OtherTrendingProperties />
      <GetTheLatestGist2 />
      <div className="ssr-variant hidden-f5jffn hidden-1zjhh6">
        <div className="evc-yps0r2-container">
          <SiteFooter layout="desktop" />
        </div>
      </div>
      <div className="ssr-variant hidden-1zjhh6 hidden-1eiqqlf hidden-1ulxgsl">
        <div className="evc-yps0r2-container">
          <SiteFooter layout="tablet" />
        </div>
      </div>
      <div className="ssr-variant hidden-f5jffn hidden-1eiqqlf hidden-1ulxgsl">
        <div className="evc-yps0r2-container">
          <SiteFooter layout="phone" />
        </div>
      </div>
    </PageShell>
  );
}
