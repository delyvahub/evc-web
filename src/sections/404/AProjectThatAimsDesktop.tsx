import { estate } from '@/data/properties';
import { CoverImage } from '@/components/site/Img';
import { NestedLink } from '@/components/site/NestedLink';
import { SiteLink } from '@/components/site/SiteLink';

export function AProjectThatAimsDesktop() {
  return (
    <SiteLink
      className="evc-cfLGg evc-1tswxhv evc-v-1tswxhv evc-15vpad5"
      style={{ backgroundColor: 'var(--bg-dce4ea, var(--token-7df4512d-fde4-4dc3-8272-5a2dba68f2c7, rgb(220, 228, 234)))', width: '100%', borderRadius: '24px' }}
    >
      <div className="evc-1n7elpt">
        <div className="evc-11dsytr">
          <div className="evc-ynxsws">
            <div className="evc-2vqt3s">
              <div className="evc-1u5vs7 t-55" data-evc-component-type="RichTextContainer">
                <h5 className="evc-text t-56">
                  {estate('vision-smart-city').name}
                </h5>
              </div>
            </div>
            <div className="evc-kzj94d t-57" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-58">
                {estate('vision-smart-city').cardSummary}
              </p>
            </div>
            <div className="evc-1dlp91k t-59" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-60">
                {estate('vision-smart-city').cardHighlights[0]!}
              </p>
            </div>
          </div>
          <div className="evc-3s0u4l">
            <div className="evc-1agoipl-container">
              <div
                className="evc-3F3Ys evc-13quw5w evc-v-13quw5w"
                style={{ backgroundColor: 'var(--token-f00c4374-77f1-4d27-9240-7c28132bcda3, rgb(0, 0, 128))', borderRadius: '36px' }}
              >
                <div className="evc-5z9j0c-container">
                  <div style={{ display: 'contents' }} />
                </div>
                <div className="evc-1mtm7dv t-61" data-evc-component-type="RichTextContainer">
                  <p className="evc-text t-51">
                    {estate('vision-smart-city').cardHighlights[1]!}
                  </p>
                </div>
              </div>
            </div>
            <div className="evc-19x2nau-container">
              <div
                className="evc-3F3Ys evc-13quw5w evc-v-13quw5w"
                style={{ backgroundColor: 'var(--token-f00c4374-77f1-4d27-9240-7c28132bcda3, rgb(0, 0, 128))', borderRadius: '36px' }}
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
                style={{ backgroundColor: 'var(--token-f00c4374-77f1-4d27-9240-7c28132bcda3, rgb(0, 0, 128))', borderRadius: '36px' }}
              >
                <div className="evc-5z9j0c-container">
                  <div style={{ display: 'contents' }} />
                </div>
                <div className="evc-1mtm7dv t-61" data-evc-component-type="RichTextContainer">
                  <p className="evc-text t-51">
                    {estate('vision-smart-city').features[5]!}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <NestedLink className="evc-fofn9i evc-15vpad5" href="/" data-nested-link="true">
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
          <CoverImage src="/images/Q8zNjdKTptblR8JvbgscuApwzc.png" width={495} height={319} />
        </div>
        <div className="evc-m3hag" style={{ borderRadius: '16px' }}>
          <CoverImage src="/images/JLOv3dBORetS3V2IQIKcbI589S0.webp" width={554} height={777} sizes="(min-width: 1225.81px) max(min(100vw - 100px, 1280px) - 128px, 1px), (min-width: 1200px) and (max-width: 1224.81px) max(min(100vw - 100px, 1280px) - 128px, 1px)" position="47.5% 72.5%" />
        </div>
      </div>
    </SiteLink>
  );
}
