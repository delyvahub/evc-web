import { estate } from '@/data/properties';
import { CoverImage } from '@/components/site/Img';
import { NestedLink } from '@/components/site/NestedLink';
import { SiteLink } from '@/components/site/SiteLink';

export function TheLandIsLocatedDesktop() {
  return (
    <SiteLink
      className="evc-meD8Z evc-v3p0go evc-v-v3p0go evc-1dp6sjw"
      style={{ backgroundColor: 'var(--bg-d2e8c8, var(--token-d6c6c240-81d1-457a-acc7-2c9ba215693c, rgb(210, 232, 200)))', width: '100%', borderRadius: '24px' }}
    >
      <div className="evc-2g7rdu">
        <div className="evc-1e44n1">
          <div className="evc-ht9oam">
            <div className="evc-h6wxcb">
              <div className="evc-1ag0tyw t-64" data-evc-component-type="RichTextContainer">
                <h5 className="evc-text t-65">
                  {estate('riyadh-golf-city').name}
                </h5>
              </div>
            </div>
            <div className="evc-4xbe7d t-66" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-67">
                The land is located in a serene neighborhood, and has everything you need to accommodate a large group.
              </p>
            </div>
            <div className="evc-nmk3sj t-48" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-49">
                {estate('riyadh-golf-city').location}
              </p>
            </div>
          </div>
          <div className="evc-kkjgkr">
            <div className="evc-1iui2o7-container">
              <div
                className="evc-3F3Ys evc-13quw5w evc-v-13quw5w"
                style={{ backgroundColor: 'var(--token-d4bfd2f4-30cb-40d7-a8d2-8576c3730b7e, rgb(44, 128, 62))', borderRadius: '36px' }}
              >
                <div className="evc-5z9j0c-container">
                  <div style={{ display: 'contents' }} />
                </div>
                <div className="evc-1mtm7dv t-61" data-evc-component-type="RichTextContainer">
                  <p className="evc-text t-51">
                    Available in Square Meters Only
                  </p>
                </div>
              </div>
            </div>
            <div className="evc-u65mnm-container">
              <div
                className="evc-3F3Ys evc-13quw5w evc-v-13quw5w"
                style={{ backgroundColor: 'var(--token-d4bfd2f4-30cb-40d7-a8d2-8576c3730b7e, rgb(44, 128, 62))', borderRadius: '36px' }}
              >
                <div className="evc-5z9j0c-container">
                  <div style={{ display: 'contents' }} />
                </div>
                <div className="evc-1mtm7dv t-61" data-evc-component-type="RichTextContainer">
                  <p className="evc-text t-51">
                    Serene Environment
                  </p>
                </div>
              </div>
            </div>
            <div className="evc-11ay05v-container">
              <div
                className="evc-3F3Ys evc-13quw5w evc-v-13quw5w"
                style={{ backgroundColor: 'var(--token-d4bfd2f4-30cb-40d7-a8d2-8576c3730b7e, rgb(44, 128, 62))', borderRadius: '36px' }}
              >
                <div className="evc-5z9j0c-container">
                  <div style={{ display: 'contents' }} />
                </div>
                <div className="evc-1mtm7dv t-61" data-evc-component-type="RichTextContainer">
                  <p className="evc-text t-51">
                    {estate('riyadh-golf-city').cardHighlights[2]!}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <NestedLink
          className="evc-14err5d evc-1dp6sjw"
          href="/riyadh-golf-city"
          data-nested-link="true"
        >
          <div className="evc-1kbt1x0-container">
            <div className="evc-ai715 evc-1xqagz3 evc-v-1xqagz3">
              <div className="evc-sdl1l3 t-68" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-69">
                  View Project
                </p>
              </div>
              <div className="evc-i0ju9b-container">
                <div style={{ display: 'contents' }} />
              </div>
            </div>
          </div>
        </NestedLink>
      </div>
      <div className="evc-129q3i0">
        <div className="evc-v13qu2" style={{ borderRadius: '16px' }}>
          <CoverImage src="/images/ReaOWSs2JY8Z72hRjmgcq2z0WCY.png" width={521} height={471} sizes="(min-width: 1225.81px) max(min(100vw - 100px, 1280px) - 128px, 1px), (min-width: 1200px) and (max-width: 1224.81px) max(min(100vw - 100px, 1280px) - 128px, 1px)" />
        </div>
        <div className="evc-1iyt08s" style={{ borderRadius: '16px' }}>
          <CoverImage src="/images/m2jRtVCT541asDOtKGlo39N0iU.jpeg" width={474} height={355} />
        </div>
      </div>
    </SiteLink>
  );
}
