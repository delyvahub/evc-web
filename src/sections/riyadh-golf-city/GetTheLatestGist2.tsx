import { Reveal } from '@/components/motion/Reveal';
import { CoverImage } from '@/components/site/Img';
import { NewsletterForm } from '@/components/site/NewsletterForm';
import { GetTheLatestGist } from './GetTheLatestGist';

export function GetTheLatestGist2() {
  return (
    <div className="evc-9bqp68">
      <Reveal className="news-card evc-1tz6i2c" effect="fadeIn" id="cta">
        <GetTheLatestGist />
        <div className="evc-ma5326-container" id="ma5326">
          <div className="ssr-variant hidden-1o9g8q">
            <div
              className="t-102"
              style={{ width: '100%', position: 'relative', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
            >
              <NewsletterForm />
            </div>
          </div>
          <div className="ssr-variant hidden-1s0qygb hidden-gforw8 hidden-1ng2u5w">
            <div
              className="t-102"
              style={{ width: '100%', position: 'relative', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
            >
              <NewsletterForm stacked />
            </div>
          </div>
        </div>
        <div className="evc-1xmhqsh">
          <CoverImage src="/images/PqZa0FsbZMhbbKr0NwZyz94FZo.svg" width={1038} height={704} sizes="(min-width: 1225.81px) 468px, (min-width: 1200px) and (max-width: 1224.81px) 468px, (min-width: 768px) and (max-width: 1199.98px) 468px, (max-width: 767.98px) 468px" />
        </div>
      </Reveal>
      <Reveal className="map-card evc-1t7d2ip" effect="fadeUp2">
        <div className="evc-8sluaf-container">
          <div
            style={{ height: '100%', width: '100%', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', borderRadius: '0px' }}
            id="QjXddajPH"
          >
            <iframe title="EVC office map" loading="lazy" style={{ height: '100%', width: '100%', border: 0 }} src="https://maps.google.com/maps?q=8.499050578817483,4.584398437218385&z=15&output=embed" />
          </div>
        </div>
      </Reveal>
    </div>
  );
}
