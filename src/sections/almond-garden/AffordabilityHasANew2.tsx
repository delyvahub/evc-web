import { purchaseUrl } from '@/data/site';
import { Reveal } from '@/components/motion/Reveal';
import { GlowButton } from '@/components/site/GlowButton';
import { CoverImage } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';
import { AffordabilityHasANew } from './AffordabilityHasANew';
import { N400KInitialDeposit } from './N400KInitialDeposit';
import { RiyadhGolfCity } from './RiyadhGolfCity';

export function AffordabilityHasANew2() {
  return (
    <div className="evc-1gzy5mn" id="work">
      <div className="evc-1s764g7">
        <div className="evc-u0bb6b">
          <div className="evc-1923nj hidden-1wn0w5g hidden-tsj167 hidden-153uqbc">
            <div className="evc-1gxsv11">
              <div className="evc-1dgxk9g">
                <CoverImage src="/images/sf1JeTDyOAcZMOUJ5vBsPHnKZ78.png" width={1184} height={206} sizes="(min-width: 1225.81px) max(228px, 306px), (min-width: 1200px) and (max-width: 1224.81px) max(228px, 306px), (min-width: 768px) and (max-width: 1199px) max(228px, 306px), (max-width: 767px) max(228px, 306px)" fit="contain" />
              </div>
              <Reveal className="evc-4of9j0" effect="fadeUp" data-evc-component-type="RichTextContainer">
                <h1 className="evc-text t-150">
                  {"Affordability Has a "}
                  <br className="evc-text" />
                  <span className="evc-text t-23">
                    New
                  </span>
                  {" Name!"}
                </h1>
              </Reveal>
              <div className="evc-1pl7k2s">
                <SiteLink
                  className="evc-k9s5u7 evc-1c1z7k1"
                  href="https://drive.google.com/file/d/1CTQMnLtOGyIyH7dOOHCkKM-PkpmwiN7x"
                  target="_blank"
                >
                  <div className="evc-o3qgeq" data-evc-component-type="RichTextContainer">
                    <p className="evc-text t-96">
                      Download Brochure
                    </p>
                  </div>
                </SiteLink>
                <SiteLink className="evc-1uj8z7t evc-1c1z7k1" href={purchaseUrl('almond-garden')}>
                  <div className="evc-1tvto8k" data-evc-component-type="RichTextContainer">
                    <p className="evc-text t-151">
                      Purchase
                    </p>
                  </div>
                </SiteLink>
              </div>
            </div>
            <div className="ssr-variant hidden-1eqehmd">
              <div className="evc-1d0rszz">
                <CoverImage src="/images/v6e2QGOukcBK33svqHyfV3yYQ8.jpeg" width={3840} height={2160} sizes="(min-width: 1225.81px) 100vw, (min-width: 1200px) and (max-width: 1224.81px) 100vw, (max-width: 767px) 100vw, (min-width: 768px) and (max-width: 1199px) calc(100vw - 120px)" />
              </div>
            </div>
            <div className="ssr-variant hidden-1wn0w5g hidden-153uqbc hidden-tsj167">
              <div className="evc-1d0rszz">
                <CoverImage src="/images/v6e2QGOukcBK33svqHyfV3yYQ8.jpeg" width={3840} height={2160} sizes="(min-width: 1225.81px) 100vw, (min-width: 1200px) and (max-width: 1224.81px) 100vw, (max-width: 767px) 100vw, (min-width: 768px) and (max-width: 1199px) calc(100vw - 120px)" />
              </div>
            </div>
            <div className="evc-12lnrh3" data-border="true">
              <N400KInitialDeposit />
            </div>
          </div>
          <AffordabilityHasANew />
          <div className="evc-1jyfmax">
            <div className="evc-1l4mt6p-container">
              <GlowButton href="/portfolio">See More Portfolio</GlowButton>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-1xf4ap2">
        <div className="evc-1ehhh4v">
          <div className="ssr-variant hidden-153uqbc">
            <Reveal className="evc-33pok0" effect="fadeUp" data-evc-component-type="RichTextContainer">
              <h1 className="evc-text t-168">
                Other Trending Properties
              </h1>
            </Reveal>
          </div>
          <div className="ssr-variant hidden-1wn0w5g hidden-1eqehmd hidden-tsj167">
            <Reveal className="evc-33pok0" effect="fadeUp" data-evc-component-type="RichTextContainer">
              <h1 className="evc-text t-169">
                <br className="evc-text" />
                {"Other Trending Properties"}
              </h1>
            </Reveal>
          </div>
          <div className="ssr-variant hidden-153uqbc">
            <Reveal className="evc-5rkue6" effect="fadeUp" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-170">
                Take a look at some of our portfolios that are FAST SELLING!
              </p>
            </Reveal>
          </div>
          <div className="ssr-variant hidden-1wn0w5g hidden-1eqehmd hidden-tsj167">
            <Reveal className="evc-5rkue6" effect="fadeUp" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-171">
                Take a look at some of our portfolios that are FAST SELLING!
              </p>
            </Reveal>
          </div>
        </div>
        <RiyadhGolfCity />
      </div>
    </div>
  );
}
