import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { ParticleField } from '@/components/motion/ParticleField';
import { Reveal } from '@/components/motion/Reveal';
import { Icon } from '@/components/site/Icon';
import { CoverImage } from '@/components/site/Img';
import { ConnectingYouToPremium } from './ConnectingYouToPremium';

export function ConnectingYouToPremium2() {
  return (
    <div className="evc-1s3tfkq">
      <div className="evc-eth2ec">
        <div className="evc-1dkslhs-container">
          <ParticleField background="var(--bg-ffffff, rgb(255, 255, 255))" />
        </div>
      </div>
      <div className="evc-jee9x3">
        <div className="evc-k2ut84">
          <ConnectingYouToPremium />
        </div>
        <div className="evc-1tl9wru hidden-wcbn0n">
          <Reveal className="evc-1hxr7fb" effect="fadeInSpringDelay1200Repeat">
            <div
              className="evc-b0ax3s"
              style={{ imageRendering: 'pixelated', flexShrink: 0 }}
              aria-hidden="true"
            >
              <div
                className="svgContainer"
                style={{ width: '100%', height: '100%', aspectRatio: 'inherit' }}
              >
                <Icon name="icon2" />
              </div>
            </div>
            <div
              className="evc-zeqg7p"
              style={{ imageRendering: 'pixelated', flexShrink: 0 }}
              aria-hidden="true"
            >
              <div
                className="svgContainer"
                style={{ width: '100%', height: '100%', aspectRatio: 'inherit' }}
              >
                <Icon name="icon3" />
              </div>
            </div>
            <div
              className="evc-1nm61j6"
              style={{ imageRendering: 'pixelated', flexShrink: 0 }}
              aria-hidden="true"
            >
              <div
                className="svgContainer"
                style={{ width: '100%', height: '100%', aspectRatio: 'inherit' }}
              >
                <Icon name="icon3" />
              </div>
            </div>
            <div
              className="evc-38hkr4"
              style={{ imageRendering: 'pixelated', flexShrink: 0 }}
              aria-hidden="true"
            >
              <div
                className="svgContainer"
                style={{ width: '100%', height: '100%', aspectRatio: 'inherit' }}
              >
                <Icon name="icon3" />
              </div>
            </div>
            <div
              className="evc-17pi56j"
              style={{ imageRendering: 'pixelated', flexShrink: 0 }}
              aria-hidden="true"
            >
              <div
                className="svgContainer"
                style={{ width: '100%', height: '100%', aspectRatio: 'inherit' }}
              >
                <Icon name="icon3" />
              </div>
            </div>
          </Reveal>
          <Reveal className="evc-1ducdq" effect="fadeInDelay3002">
            <CoverImage src="/images/WQunsHe9RfGd3UmaLs3zIiEukI.jpg" width={1080} height={864} sizes="(max-width: 767.98px) max(calc((min(100vw, 1280px) - 40px) * 0.992), 500px), (min-width: 1400px) 500px, (min-width: 1200px) and (max-width: 1399.98px) max((min(100vw, 1280px) - 172px) * 0.4, 1px), (min-width: 768px) and (max-width: 1199.98px) 548px" />
          </Reveal>
        </div>
      </div>
      <div className="evc-sa0x5y">
        <EnterOnLoad
          className="evc-71ozc5"
          from={{ opacity: 0.001, x: -20 }}
          transition={{ type: 'spring', stiffness: 150, damping: 50, mass: 1, delay: 0.6 }}
          perspective={1200}
        >
          <div
            className="evc-96i3l6"
            style={{ imageRendering: 'pixelated', flexShrink: 0 }}
            aria-hidden="true"
          >
            <div className="svgContainer" style={{ width: '100%', height: '100%', aspectRatio: 'inherit' }}>
              <Icon name="icon4" />
            </div>
          </div>
          <div className="evc-1wrixqo" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-13">
              Luxury
            </p>
          </div>
        </EnterOnLoad>
      </div>
    </div>
  );
}
