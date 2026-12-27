import { CONTACT_CHANNELS } from '@/data/site';
import { Icon } from '@/components/site/Icon';
import { CoverImage } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';
import { BuySellAndList } from './BuySellAndList';

export function BuySellAndList2() {
  return (
    <div className="evc-1m2ddzf">
      <BuySellAndList />
      <div className="evc-13got3n">
        <div
          className="evc-85txo7"
          style={{ imageRendering: 'pixelated', flexShrink: 0, backgroundSize: '100% 100%', backgroundImage: "url(/images/xlink%22 viewBox=%220 0 20 20%22><path d=%22M 16.667 3.333 L 3.333 3.333 C 2.414 3.333 1.667 4.081 1.667 5 L 1.667 15 C 1.667 15.919 2.414 16.667 3.333 16.667 L 16.667 16.667 C 17.586 16.667 18.333 15.919 18.333 15 L 18.333 5 C 18.333 4.081 17.586 3.333 16.667 3.333 Z M 16.667 5 L 16.667 5.426 L 10 10.612 L 3.333 5.427 L 3.333 5 Z M 3.333 15 L 3.333 7.537 L 9.488 12.324 C 9.789 12.56 10.211 12.56 10.512 12.324 L 16.667 7.537 L 16.668 15 Z%22 fill=%22rgb(102,112,133)%22></path></svg>')" }}
          aria-hidden="true"
        />
        <div className="ssr-variant hidden-10k7bfg">
          <div className="evc-1a9nb8q" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-288">
              <SiteLink
                className="evc-text evc-styles-preset-l0yxrx"
                href={CONTACT_CHANNELS.emailHref}
                target="_blank"
              >
                {CONTACT_CHANNELS.email}
              </SiteLink>
            </h2>
          </div>
        </div>
        <div className="ssr-variant hidden-9p63ex hidden-xst72p hidden-1pgdon1">
          <div className="evc-1a9nb8q" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-288">
              <SiteLink className="evc-text evc-styles-preset-1sxla52" href={CONTACT_CHANNELS.emailHref}>
                {CONTACT_CHANNELS.email}
              </SiteLink>
            </h2>
          </div>
        </div>
      </div>
      <div className="evc-7hyu6j">
        <SiteLink
          className="evc-pw0ayu evc-19homf4"
          style={{ imageRendering: 'pixelated', flexShrink: 0, fill: 'var(--token-3d0d0197-a63b-438c-8804-4e2f1bd1c4b5, rgb(245, 127, 37))', color: 'var(--token-3d0d0197-a63b-438c-8804-4e2f1bd1c4b5, rgb(245, 127, 37))' }}
          href="https://instagram.com/evc_ng"
          target="_blank"
          aria-hidden="true"
        >
          <div className="svgContainer" style={{ width: '100%', height: '100%', aspectRatio: 'inherit' }}>
            <Icon name="icon6" />
          </div>
        </SiteLink>
        <SiteLink
          className="evc-17s1o4k evc-19homf4"
          style={{ imageRendering: 'pixelated', flexShrink: 0, fill: 'var(--fg-000000, rgba(0,0,0,1))', color: 'var(--fg-000000, rgba(0,0,0,1))' }}
          href="https://x.com/evc_ng"
          target="_blank"
          aria-hidden="true"
        >
          <div className="svgContainer" style={{ width: '100%', height: '100%', aspectRatio: 'inherit' }}>
            <Icon name="icon7" />
          </div>
        </SiteLink>
        <div
          className="evc-ed8bvz"
          style={{ imageRendering: 'pixelated', flexShrink: 0, fill: 'var(--fg-000000, rgba(0,0,0,1))', color: 'var(--fg-000000, rgba(0,0,0,1))' }}
          aria-hidden="true"
        >
          <div className="svgContainer" style={{ width: '100%', height: '100%', aspectRatio: 'inherit' }}>
            <Icon name="icon8" />
          </div>
        </div>
        <div
          className="evc-15mjjnb"
          style={{ imageRendering: 'pixelated', flexShrink: 0, fill: 'var(--fg-000000, rgba(0,0,0,1))', color: 'var(--fg-000000, rgba(0,0,0,1))' }}
          aria-hidden="true"
        >
          <div className="svgContainer" style={{ width: '100%', height: '100%', aspectRatio: 'inherit' }}>
            <Icon name="icon9" />
          </div>
        </div>
      </div>
      <div className="evc-1r3bzmh">
        <div className="evc-18c6puz" data-evc-component-type="RichTextContainer">
          <h2 className="evc-text t-289">
            <SiteLink className="evc-text evc-styles-preset-4cw6si" href="/why-us">
              Learn more
            </SiteLink>
          </h2>
        </div>
        <div className="evc-102vei" data-evc-component-type="RichTextContainer">
          <h2 className="evc-text t-290">
            about EVC
          </h2>
        </div>
      </div>
      <SiteLink className="evc-1yij2fk evc-19homf4" href="/">
        <CoverImage src="/images/Ocs5ycFPrY1OrwO0VlsaYGvY.png" width={1896} height={710} sizes="(min-width: 1317px) 136px, (min-width: 1200px) and (max-width: 1316px) 136px, (min-width: 768px) and (max-width: 1199px) 136px, (max-width: 767px) 136px" fit="contain" />
      </SiteLink>
    </div>
  );
}
