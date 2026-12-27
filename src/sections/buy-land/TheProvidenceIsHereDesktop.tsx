import { estate } from '@/data/properties';
import { CoverImage } from '@/components/site/Img';
import { NestedLink } from '@/components/site/NestedLink';
import { SiteLink } from '@/components/site/SiteLink';

export function TheProvidenceIsHereDesktop() {
  return (
    <SiteLink
      className="evc-zJSiS evc-yynjtv evc-v-yynjtv evc-py66t8"
      style={{ backgroundColor: 'var(--bg-d8c8e8, rgb(216, 200, 232))', width: '100%', borderRadius: '24px' }}
      href="/the-providence"
    >
      <div className="evc-1umxcnc">
        <div className="evc-nhlghp">
          <div className="evc-17467c1">
            <div className="evc-iv3sbq">
              <div className="evc-1c7j5cj t-232" data-evc-component-type="RichTextContainer">
                <h5 className="evc-text t-45">
                  {estate('the-providence').name}
                </h5>
              </div>
            </div>
            <div className="evc-1pyq8fe t-46" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-47">
                {estate('the-providence').cardSummary}
              </p>
            </div>
            <div className="evc-2oerxu t-48" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-49">
                {estate('the-providence').location}
              </p>
            </div>
          </div>
          <div className="evc-73qw6v">
            <div className="evc-15ld62c-container">
              <div
                className="evc-3F3Ys evc-13quw5w evc-v-13quw5w"
                style={{ backgroundColor: 'var(--token-0e3436e2-7f48-4903-84e0-821bcb024abd, rgb(115, 18, 148))', borderRadius: '36px' }}
              >
                <div className="evc-5z9j0c-container">
                  <div style={{ display: 'contents' }} />
                </div>
                <div className="evc-1mtm7dv t-61" data-evc-component-type="RichTextContainer">
                  <p className="evc-text t-51">
                    {estate('the-providence').cardHighlights[1]!}
                  </p>
                </div>
              </div>
            </div>
            <div className="evc-1qagllu-container">
              <div
                className="evc-3F3Ys evc-13quw5w evc-v-13quw5w"
                style={{ backgroundColor: 'var(--token-0e3436e2-7f48-4903-84e0-821bcb024abd, rgb(115, 18, 148))', borderRadius: '36px' }}
              >
                <div className="evc-5z9j0c-container">
                  <div style={{ display: 'contents' }} />
                </div>
                <div className="evc-1mtm7dv t-61" data-evc-component-type="RichTextContainer">
                  <p className="evc-text t-51">
                    {"Available in Acres & Square Meters"}
                  </p>
                </div>
              </div>
            </div>
            <div className="evc-8nto9e-container">
              <div
                className="evc-3F3Ys evc-13quw5w evc-v-13quw5w"
                style={{ backgroundColor: 'var(--token-0e3436e2-7f48-4903-84e0-821bcb024abd, rgb(115, 18, 148))', borderRadius: '36px' }}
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
          </div>
        </div>
        <NestedLink className="evc-t9lgj3 evc-py66t8" href="/the-providence" data-nested-link="true">
          <div className="evc-1dagx18-container">
            <div className="evc-bGcM3 evc-po6bkp evc-v-po6bkp">
              <div className="evc-7vpjh9 t-52" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-53">
                  View Project
                </p>
              </div>
              <div className="evc-i46y15-container">
                <div style={{ display: 'contents' }} />
              </div>
            </div>
          </div>
        </NestedLink>
      </div>
      <div className="evc-1uejt58">
        <div className="evc-1hrcu0v" style={{ borderRadius: '16px' }}>
          <CoverImage src="/images/fNgenhjLFViJOiOMPVeCBwiNIY.png" width={607} height={530} sizes="(min-width: 1225.81px) max(min(100vw - 100px, 1280px) - 128px, 1px), (min-width: 1200px) and (max-width: 1224.81px) max(min(100vw - 100px, 1280px) - 128px, 1px)" lazy />
        </div>
        <div className="evc-13oow1d" style={{ borderRadius: '16px' }}>
          <CoverImage src="/images/XsagG8P20f1jElhw1uZ5YxltiE.webp" width={554} height={777} sizes="(min-width: 1225.81px) max(min(100vw - 100px, 1280px) - 128px, 1px), (min-width: 1200px) and (max-width: 1224.81px) max(min(100vw - 100px, 1280px) - 128px, 1px)" lazy />
        </div>
      </div>
    </SiteLink>
  );
}
