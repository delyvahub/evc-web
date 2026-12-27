import { estate } from '@/data/properties';
import { CoverImage } from '@/components/site/Img';
import { NestedLink } from '@/components/site/NestedLink';
import { SiteLink } from '@/components/site/SiteLink';

export function AProjectThatAimsDesktop() {
  return (
    <SiteLink
      className="evc-cfLGg evc-1tswxhv evc-v-1tswxhv evc-15vpad5"
      style={{ backgroundColor: 'var(--bg-dedede, rgb(222, 222, 222))', width: '100%', borderRadius: '24px' }}
    >
      <div className="evc-1n7elpt">
        <div className="evc-11dsytr">
          <div className="evc-ynxsws">
            <div className="evc-2vqt3s">
              <div className="evc-1u5vs7 t-231" data-evc-component-type="RichTextContainer">
                <h5 className="evc-text t-56">
                  {estate('eden-crest').name}
                </h5>
              </div>
            </div>
            <div className="evc-kzj94d t-57" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-58">
                {estate('eden-crest').cardSummary}
              </p>
            </div>
            <div className="evc-1dlp91k t-59" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-60">
                {estate('eden-crest').location}.
              </p>
            </div>
          </div>
          <div className="evc-3s0u4l">
            <div className="evc-1agoipl-container">
              <div
                className="evc-3F3Ys evc-13quw5w evc-v-13quw5w"
                style={{ backgroundColor: 'var(--token-d190c102-fc54-482d-916d-a0fbe9cb65e2, rgb(0, 0, 0))', borderRadius: '36px' }}
              >
                <div className="evc-5z9j0c-container">
                  <div style={{ display: 'contents' }} />
                </div>
                <div className="evc-1mtm7dv t-61" data-evc-component-type="RichTextContainer">
                  <p className="evc-text t-51">
                    {estate('eden-crest').cardHighlights[1]!}
                  </p>
                </div>
              </div>
            </div>
            <div className="evc-19x2nau-container">
              <div
                className="evc-3F3Ys evc-13quw5w evc-v-13quw5w"
                style={{ backgroundColor: 'var(--token-d190c102-fc54-482d-916d-a0fbe9cb65e2, rgb(0, 0, 0))', borderRadius: '36px' }}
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
            <div className="evc-f2s51u-container">
              <div
                className="evc-3F3Ys evc-13quw5w evc-v-13quw5w"
                style={{ backgroundColor: 'var(--token-d190c102-fc54-482d-916d-a0fbe9cb65e2, rgb(0, 0, 0))', borderRadius: '36px' }}
              >
                <div className="evc-5z9j0c-container">
                  <div style={{ display: 'contents' }} />
                </div>
                <div className="evc-1mtm7dv t-61" data-evc-component-type="RichTextContainer">
                  <p className="evc-text t-51">
                    {estate('eden-crest').features[5]!}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <NestedLink className="evc-fofn9i evc-15vpad5" href="/eden-crest" data-nested-link="true">
          <div className="evc-ydl4cv-container">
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
        </NestedLink>
      </div>
      <div className="evc-1ueiokx">
        <div className="evc-z8omlc" style={{ borderRadius: '16px' }}>
          <CoverImage src="/images/IkRFbDpoMDnpxsbQDOf9zBhK8EQ.png" width={1325} height={604} sizes="(min-width: 1225.81px) max(min(100vw - 100px, 1280px) - 128px, 1px), (min-width: 1200px) and (max-width: 1224.81px) max(min(100vw - 100px, 1280px) - 128px, 1px), (max-width: 767.98px) 273px" lazy />
        </div>
        <div className="evc-m3hag" style={{ borderRadius: '16px' }}>
          <CoverImage src="/images/dUZvASmZvj4xtZCZLjLr0yAXm4.png" width={1408} height={768} sizes="(min-width: 1225.81px) max(min(100vw - 100px, 1280px) - 128px, 1px), (min-width: 1200px) and (max-width: 1224.81px) max(min(100vw - 100px, 1280px) - 128px, 1px)" lazy />
        </div>
      </div>
    </SiteLink>
  );
}
