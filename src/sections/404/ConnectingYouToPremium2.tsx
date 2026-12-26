import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { ParticleField } from '@/components/motion/ParticleField';
import { Reveal } from '@/components/motion/Reveal';
import { Icon } from '@/components/site/Icon';
import { CoverImage } from '@/components/site/Img';
import { ConnectingYouToPremium } from './ConnectingYouToPremium';

export function ConnectingYouToPremium2() {
  return (
    <div className="evc-1jhtgbl">
      <div className="evc-1walus8">
        <div className="evc-hnrda4-container">
          <ParticleField background="var(--bg-ffffff, rgb(255, 255, 255))" />
        </div>
      </div>
      <div className="evc-1bs0xh5">
        <div className="evc-1xc8ta7">
          <ConnectingYouToPremium />
        </div>
        <div className="evc-e9eh9p hidden-19mzv1p">
          <Reveal className="evc-1ri90tt" effect="fadeInSpringDelay1200Repeat">
            <div
              className="evc-gt9pw9"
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
              className="evc-1kmlcn6"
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
              className="evc-11lrxub"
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
              className="evc-1y1p7qp"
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
              className="evc-ie7pra"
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
          <Reveal className="evc-khykuk" effect="fadeInDelay3002">
            <CoverImage src="/images/WQunsHe9RfGd3UmaLs3zIiEukI.jpg" width={1080} height={864} sizes="(max-width: 767px) max(calc((min(100vw, 1280px) - 40px) * 0.992), 500px), (min-width: 1225.81px) 500px, (min-width: 1200px) and (max-width: 1224.81px) max((min(100vw, 1280px) - 172px) * 0.4, 1px), (min-width: 768px) and (max-width: 1199px) 548px" />
          </Reveal>
        </div>
      </div>
      <div className="evc-wzpm7h">
        <EnterOnLoad
          className="evc-1dtrw5q"
          from={{ opacity: 0.001, x: -20 }}
          transition={{ type: 'spring', stiffness: 150, damping: 50, mass: 1, delay: 0.6 }}
          perspective={1200}
        >
          <div
            className="evc-qoi4gt"
            style={{ imageRendering: 'pixelated', flexShrink: 0 }}
            aria-hidden="true"
          >
            <div className="svgContainer" style={{ width: '100%', height: '100%', aspectRatio: 'inherit' }}>
              <Icon name="icon4" />
            </div>
          </div>
          <div className="evc-hdv2xc" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-13">
              Luxury
            </p>
          </div>
        </EnterOnLoad>
      </div>
    </div>
  );
}
