import { Reveal } from '@/components/motion/Reveal';
import { CoverImage } from '@/components/site/Img';
import { NewsletterForm } from '@/components/site/NewsletterForm';
import { GetTheLatestGist } from './GetTheLatestGist';

export function GetTheLatestGist2() {
  return (
    <div className="evc-16w6kg7">
      <Reveal className="news-card evc-1jhorcr" effect="fadeIn" id="cta">
        <GetTheLatestGist />
        <div className="evc-1lne6uq-container" id="1lne6uq">
          <div className="ssr-variant hidden-1ddcrho">
            <div
              className="t-102"
              style={{ width: '100%', position: 'relative', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
            >
              <NewsletterForm />
            </div>
          </div>
          <div className="ssr-variant hidden-1kdw80q hidden-l2g3zs hidden-13fqxoo">
            <div
              className="t-102"
              style={{ width: '100%', position: 'relative', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
            >
              <NewsletterForm stacked />
            </div>
          </div>
        </div>
        <div className="evc-iow7h">
          <CoverImage src="/images/PqZa0FsbZMhbbKr0NwZyz94FZo.svg" width={1038} height={704} sizes="(min-width: 1225.81px) 468px, (min-width: 1200px) and (max-width: 1224.81px) 468px, (min-width: 768px) and (max-width: 1199px) 468px, (max-width: 767px) 468px" />
        </div>
      </Reveal>
    </div>
  );
}
