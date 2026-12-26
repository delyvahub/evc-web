import { Reveal } from '@/components/motion/Reveal';
import { CoverImage } from '@/components/site/Img';
import { NewsletterForm } from '@/components/site/NewsletterForm';
import { GetTheLatestGist } from './GetTheLatestGist';

export function GetTheLatestGist2() {
  return (
    <div className="evc-1uaqkrm">
      <Reveal className="news-card evc-1s88es4" effect="fadeIn" id="cta">
        <GetTheLatestGist />
        <div className="evc-1izey2c-container" id="1izey2c">
          <div className="ssr-variant hidden-11rhpkd">
            <div
              className="t-102"
              style={{ width: '100%', position: 'relative', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
            >
              <NewsletterForm />
            </div>
          </div>
          <div className="ssr-variant hidden-1f2c1i6 hidden-excwi1 hidden-1sd4fw8">
            <div
              className="t-102"
              style={{ width: '100%', position: 'relative', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
            >
              <NewsletterForm stacked />
            </div>
          </div>
        </div>
        <div className="evc-15s6bpv">
          <CoverImage src="/images/PqZa0FsbZMhbbKr0NwZyz94FZo.svg" width={1038} height={704} sizes="(min-width: 1225.81px) 468px, (min-width: 1200px) and (max-width: 1224.81px) 468px, (min-width: 768px) and (max-width: 1199px) 468px, (max-width: 767px) 468px" />
        </div>
      </Reveal>
      <Reveal className="map-card evc-15te8a5" effect="fadeUp2">
        <div className="evc-exnj4s-container">
          <div
            style={{ height: '100%', width: '100%', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', borderRadius: '0px' }}
            id="RRgcqBxlo"
          >
            <iframe title="EVC office map" loading="lazy" style={{ height: '100%', width: '100%', border: 0 }} src="https://maps.google.com/maps?q=8.499050578817483,4.584398437218385&z=15&output=embed" />
          </div>
        </div>
      </Reveal>
    </div>
  );
}
