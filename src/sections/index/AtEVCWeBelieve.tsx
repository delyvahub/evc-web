import { Reveal } from '@/components/motion/Reveal';
import { GlowButton } from '@/components/site/GlowButton';
import { BuyLand } from './BuyLand';
import { TrendingProperties } from './TrendingProperties';
import { YearsExperience } from './YearsExperience';

export function AtEVCWeBelieve() {
  return (
    <div className="evc-qf7o5l" id="work">
      <div className="evc-1t91gdb">
        <div className="evc-1fi9he3">
          <div className="evc-1tdr40p">
            <div className="ssr-variant hidden-wcbn0n hidden-1atk43w">
              <Reveal className="evc-132zorh" effect="fadeUp" data-evc-component-type="RichTextContainer">
                <h2 className="evc-text t-19">
                  <span className="evc-text t-20">
                    {"At EVC, we believe in a new standard "}
                  </span>
                  <span className="evc-text t-20">
                    <br className="evc-text" />
                  </span>
                  <span className="evc-text t-20">
                    {"of "}
                  </span>
                  <span className="evc-text t-21">
                    {"Excellence "}
                  </span>
                  <span className="evc-text t-20">
                    in Real Estate!
                  </span>
                </h2>
              </Reveal>
            </div>
            <div className="ssr-variant hidden-hhj99y hidden-6sf1v9 hidden-1atk43w">
              <Reveal className="evc-132zorh" effect="fadeUp" data-evc-component-type="RichTextContainer">
                <h3 className="evc-text t-22">
                  {"At EVC, we believe in standard of "}
                  <span className="evc-text t-23">
                    Excellence
                  </span>
                  {" in Real Estate!"}
                </h3>
              </Reveal>
            </div>
            <div className="ssr-variant hidden-hhj99y hidden-6sf1v9 hidden-wcbn0n">
              <Reveal className="evc-132zorh" effect="fadeUp" data-evc-component-type="RichTextContainer">
                <h2 className="evc-text t-24">
                  {"At EVC, we believe in a new standard of "}
                  <span className="evc-text t-23">
                    {"Excellence "}
                  </span>
                  {"in Real Estate!"}
                </h2>
              </Reveal>
            </div>
            <div className="ssr-variant hidden-wcbn0n">
              <Reveal className="evc-1fokimt" effect="fadeUp" data-evc-component-type="RichTextContainer">
                <p className="evc-text evc-styles-preset-10m4dxi">
                  We offer transformative experiences that empower you to build wealth and make informed property investments.
                </p>
              </Reveal>
            </div>
            <div className="ssr-variant hidden-hhj99y hidden-6sf1v9 hidden-1atk43w">
              <Reveal className="evc-1fokimt" effect="fadeUp" data-evc-component-type="RichTextContainer">
                <p className="evc-text evc-styles-preset-1ipot2g">
                  We offer transformative experiences that empower you to build wealth and make informed property investments.
                </p>
              </Reveal>
            </div>
            <BuyLand />
          </div>
          <div className="evc-1xrmziu" id="experience">
            <div className="evc-dc2tbw">
              <YearsExperience />
            </div>
          </div>
          <TrendingProperties />
          <div className="evc-2wx0ha-container">
            <GlowButton href="/portfolio">See More Portfolio</GlowButton>
          </div>
        </div>
      </div>
    </div>
  );
}
