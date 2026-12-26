import { Reveal } from '@/components/motion/Reveal';
import { CoverImage } from '@/components/site/Img';
import { NewsletterForm } from '@/components/site/NewsletterForm';
import { GetTheLatestGist } from './GetTheLatestGist';

export function GetTheLatestGist2() {
  return (
    <div className="evc-108gst0">
      <Reveal className="news-card evc-1s7yhxu" effect="fadeIn" id="cta">
        <GetTheLatestGist />
        <div className="evc-lwzmbv-container" id="lwzmbv">
          <div className="ssr-variant hidden-1zjhh6">
            <div
              className="t-102"
              style={{ width: '100%', position: 'relative', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
            >
              <NewsletterForm />
            </div>
          </div>
          <div className="ssr-variant hidden-f5jffn hidden-1eiqqlf hidden-1ulxgsl">
            <div
              className="t-102"
              style={{ width: '100%', position: 'relative', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
            >
              <NewsletterForm stacked />
            </div>
          </div>
        </div>
        <div className="evc-rnaeod">
          <CoverImage src="/images/PqZa0FsbZMhbbKr0NwZyz94FZo.svg" width={1038} height={704} sizes="(min-width: 1225.81px) 468px, (min-width: 1200px) and (max-width: 1224.81px) 468px, (min-width: 768px) and (max-width: 1199.98px) 468px, (max-width: 767.98px) 468px" />
        </div>
      </Reveal>
      <Reveal className="map-card evc-16uvm1z" effect="fadeUp2">
        <div className="evc-1gzmpyv-container">
          <div
            style={{ height: '100%', width: '100%', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', borderRadius: '0px' }}
            id="dgZz9jtUD"
          >
            <iframe title="EVC office map" loading="lazy" style={{ height: '100%', width: '100%', border: 0 }} src="https://maps.google.com/maps?q=8.499050578817483,4.584398437218385&z=15&output=embed" />
          </div>
        </div>
      </Reveal>
    </div>
  );
}
