import { Reveal } from '@/components/motion/Reveal';
import { CoverImage } from '@/components/site/Img';
import { NewsletterForm } from '@/components/site/NewsletterForm';
import { GetTheLatestGist } from './GetTheLatestGist';

export function GetTheLatestGist2() {
  return (
    <div className="evc-12x3pod">
      <Reveal className="news-card evc-1nieuep" effect="fadeIn" id="cta">
        <GetTheLatestGist />
        <div className="evc-107zqav-container" id="107zqav">
          <div className="ssr-variant hidden-wcbn0n">
            <div
              className="t-102"
              style={{ width: '100%', position: 'relative', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
            >
              <NewsletterForm />
            </div>
          </div>
          <div className="ssr-variant hidden-hhj99y hidden-6sf1v9 hidden-1atk43w">
            <div
              className="t-102"
              style={{ width: '100%', position: 'relative', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
            >
              <NewsletterForm stacked />
            </div>
          </div>
        </div>
        <div className="evc-1mlybh0">
          <CoverImage src="/images/PqZa0FsbZMhbbKr0NwZyz94FZo.svg" width={1038} height={704} sizes="(min-width: 1400px) 468px, (min-width: 1200px) and (max-width: 1399.98px) 468px, (max-width: 767.98px) 468px, (min-width: 768px) and (max-width: 1199.98px) 468px" />
        </div>
      </Reveal>
      <Reveal className="map-card evc-13mcv5h" effect="fadeUp2">
        <div className="evc-k1awkm-container">
          <div
            style={{ height: '100%', width: '100%', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', borderRadius: '0px' }}
            id="zgXtvPy0o"
          >
            <iframe title="EVC office map" loading="lazy" style={{ height: '100%', width: '100%', border: 0 }} src="https://maps.google.com/maps?q=8.490193843410005,4.582427437426635&z=15&output=embed" />
          </div>
        </div>
      </Reveal>
    </div>
  );
}
