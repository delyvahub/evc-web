import { Reveal } from '@/components/motion/Reveal';
import { CoverImage } from '@/components/site/Img';
import { InspectionForm } from '@/components/site/InspectionForm';
import { PROPERTIES } from '@/data/properties';
import { GainAThoroughUnderstanding } from './GainAThoroughUnderstanding';
import { RiyadhGolfCity } from './RiyadhGolfCity';

/** Every estate in the project data, so a new one appears here by itself. "The Providence" is only the group page. */
const LOCATIONS = PROPERTIES.filter((p) => p.slug !== 'the-providence').map((p) => `${p.name}${p.status === 'Sold Out' ? ' (Sold Out)' : ''}`.toUpperCase());

export function EmpoweringYouToMake() {
  return (
    <div className="evc-syj19x" id="work">
      <div className="evc-e395mt">
        <div className="evc-1lw4s02">
          <Reveal className="evc-1busshg" effect="fadeUp">
            <div className="evc-o0w9pv">
              <div className="evc-ezsbgw">
                <div className="ssr-variant hidden-1p905ry">
                  <Reveal className="evc-gr6vl2" effect="fadeUp" data-evc-component-type="RichTextContainer">
                    <h1 className="evc-text t-173">
                      {"Empowering you to Make "}
                      <span className="evc-text t-23">
                        {"Confident "}
                      </span>
                      {"Choices in Every Property Journey."}
                    </h1>
                    <h1 className="evc-text t-174">
                      <br className="evc-text trailing-break" />
                    </h1>
                  </Reveal>
                </div>
                <div className="ssr-variant hidden-19qaohw hidden-gn1vhf hidden-gmbb5g">
                  <Reveal className="evc-gr6vl2" effect="fadeUp" data-evc-component-type="RichTextContainer">
                    <h1 className="evc-text t-175">
                      {"Empowering you to Make "}
                      <span className="evc-text t-23">
                        {"Confident "}
                      </span>
                      {"Choices in Every Property Journey."}
                    </h1>
                    <h1 className="evc-text t-168">
                      <br className="evc-text trailing-break" />
                    </h1>
                  </Reveal>
                </div>
              </div>
              <div className="evc-ysjwxk">
                <div className="evc-13yhxum">
                  <CoverImage src="/images/WH9uLO7vF6jQhDm1MhaYjALHo2M.png" width={1824} height={1655} sizes="(min-width: 1225.81px) 666px, (min-width: 1200px) and (max-width: 1224.81px) 666px, (min-width: 768px) and (max-width: 1199px) 666px, (max-width: 767px) max(min(100vw, 1280px) - 40px, 1px)" />
                </div>
              </div>
            </div>
            <div className="evc-t6e3i2">
              <div className="evc-tdte5">
                <Reveal className="evc-18wy26a" effect="fadeUp" data-evc-component-type="RichTextContainer">
                  <h1 className="evc-text t-176">
                    Please fill this form
                  </h1>
                </Reveal>
              </div>
              <div className="evc-15byp54">
                <div className="evc-xxmpti-container">
                  <InspectionForm locations={LOCATIONS} />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
      <GainAThoroughUnderstanding />
      <div className="evc-vfp5q3">
        <div className="evc-15d7s12">
          <div className="ssr-variant hidden-1p905ry hidden-gn1vhf">
            <Reveal className="evc-1yifcsd" effect="fadeUp" data-evc-component-type="RichTextContainer">
              <h1 className="evc-text t-168">
                Other Trending Properties
              </h1>
            </Reveal>
          </div>
          <div className="ssr-variant hidden-19qaohw hidden-gmbb5g">
            <Reveal className="evc-1yifcsd" effect="fadeUp" data-evc-component-type="RichTextContainer">
              <h1 className="evc-text t-169">
                Other Trending Properties
              </h1>
            </Reveal>
          </div>
          <div className="ssr-variant hidden-1p905ry hidden-gn1vhf">
            <Reveal className="evc-sz61qu" effect="fadeUp" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-182">
                Take a look at some of our portfolios that are FAST SELLING!
              </p>
            </Reveal>
          </div>
          <div className="ssr-variant hidden-19qaohw hidden-gmbb5g">
            <Reveal className="evc-sz61qu" effect="fadeUp" data-evc-component-type="RichTextContainer">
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
