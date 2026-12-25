import { Reveal } from '@/components/motion/Reveal';
import { GlowButton } from '@/components/site/GlowButton';
import { AfonjaBoulevard } from './AfonjaBoulevard';

export function OtherTrendingProperties() {
  return (
    <div className="evc-hhu1ti" id="work">
      <div className="evc-11joyil">
        <div className="evc-sr9388">
          <div className="evc-1eejvca">
            <div className="evc-vin282-container">
              <GlowButton href="/portfolio">See More Portfolio</GlowButton>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-qu3m1k">
        <div className="evc-g8c5sm">
          <div className="ssr-variant hidden-1zjhh6">
            <Reveal className="evc-135s8s1" effect="fadeUp" data-evc-component-type="RichTextContainer">
              <h1 className="evc-text t-213">
                Other Trending Properties
              </h1>
            </Reveal>
          </div>
          <div className="ssr-variant hidden-f5jffn hidden-1eiqqlf hidden-1ulxgsl">
            <Reveal className="evc-135s8s1" effect="fadeUp" data-evc-component-type="RichTextContainer">
              <h1 className="evc-text t-214">
                {"Other Trending "}
                <br className="evc-text" />
                {"Properties"}
              </h1>
            </Reveal>
          </div>
        </div>
        <AfonjaBoulevard />
      </div>
    </div>
  );
}
