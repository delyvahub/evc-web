import { estate } from '@/data/properties';
import { CoverImage } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';

export function ThisNewMasterpieceOfDesktop2() {
  return (
    <div
      className="evc-ul1Gd evc-50co8b evc-v-50co8b"
      style={{ backgroundColor: 'var(--bg-ffffeb, rgb(255, 255, 235))', width: '100%', borderRadius: '24px' }}
    >
      <div className="evc-rw0v20">
        <div className="evc-o9ucyr">
          <div className="evc-1i3317i">
            <div className="evc-f5fua6">
              <div className="evc-tcu0p7 t-240" data-evc-component-type="RichTextContainer">
                <h5 className="evc-text t-241">
                  {estate('riyadh-tech-city').name}
                </h5>
              </div>
            </div>
            <div className="evc-4wxks5 t-57" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-58">
                This new masterpiece of crafts and expertise stands tall as an embodiment of modernity intertwined with the pleasure and soothing ease that comes with the serenity that the calm waves of Asadam ocean has to offer
              </p>
            </div>
            <div className="evc-937vmu t-242" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-243">
                Asa Dam, Ilorin, Kwara State.
              </p>
            </div>
          </div>
          <div className="evc-17t4c79">
            <div className="evc-8uvbc1-container">
              <div
                className="evc-3F3Ys evc-13quw5w evc-v-13quw5w"
                style={{ backgroundColor: 'var(--token-3d0d0197-a63b-438c-8804-4e2f1bd1c4b5, rgb(245, 127, 37))', borderRadius: '36px' }}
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
            <div className="evc-6kxhpi-container">
              <div
                className="evc-3F3Ys evc-13quw5w evc-v-13quw5w"
                style={{ backgroundColor: 'var(--token-3d0d0197-a63b-438c-8804-4e2f1bd1c4b5, rgb(245, 127, 37))', borderRadius: '36px' }}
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
            <div className="evc-16xonu5-container">
              <div
                className="evc-3F3Ys evc-13quw5w evc-v-13quw5w"
                style={{ backgroundColor: 'var(--token-3d0d0197-a63b-438c-8804-4e2f1bd1c4b5, rgb(245, 127, 37))', borderRadius: '36px' }}
              >
                <div className="evc-5z9j0c-container">
                  <div style={{ display: 'contents' }} />
                </div>
                <div className="evc-1mtm7dv t-61" data-evc-component-type="RichTextContainer">
                  <p className="evc-text t-51">
                    {estate('riyadh-tech-city').features[0]!}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <SiteLink className="evc-liq3rj evc-1kxhtld" href="/riyadh-tech-city">
          <div className="evc-342dwl-container">
            <div className="evc-vkFGw evc-v-1sphvs4" style={{ display: 'contents' }}>
              <div className="evc-1sphvs4">
                <div className="evc-1nvwhuy t-62" data-evc-component-type="RichTextContainer">
                  <p className="evc-text t-63">
                    View Project
                  </p>
                </div>
                <div className="evc-oqsfjh-container">
                  <div style={{ display: 'contents' }} />
                </div>
              </div>
            </div>
          </div>
        </SiteLink>
      </div>
      <div className="evc-ncak96">
        <div className="evc-x8a53c" style={{ borderRadius: '16px' }}>
          <CoverImage src="/images/0NNmUy7od8WZmYUSyIRb8LlKs.png" width={520} height={341} sizes="(min-width: 1225.81px) max(min(100vw - 100px, 1280px) - 128px, 1px), (min-width: 1200px) and (max-width: 1224.81px) max(min(100vw - 100px, 1280px) - 128px, 1px)" lazy />
        </div>
        <div className="evc-8lrmx6" style={{ borderRadius: '16px' }}>
          <CoverImage src="/images/a0Q0cOdH4YXuvp8uFjHOp4aghE.jpeg" width={2365} height={1330} sizes="(min-width: 1225.81px) max(min(100vw - 100px, 1280px) - 128px, 1px), (min-width: 1200px) and (max-width: 1224.81px) max(min(100vw - 100px, 1280px) - 128px, 1px)" lazy />
        </div>
      </div>
    </div>
  );
}
