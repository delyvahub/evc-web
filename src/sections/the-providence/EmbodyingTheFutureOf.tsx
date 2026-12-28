import { Reveal } from '@/components/motion/Reveal';
import { purchaseUrl } from '@/data/site';
import { GlowButton } from '@/components/site/GlowButton';
import { CoverImage } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';
import { EnjoyTheLagosAccess } from './EnjoyTheLagosAccess';
import { N400KInitialDeposit } from './N400KInitialDeposit';
import { N400KInitialDeposit2 } from './N400KInitialDeposit2';
import { TheProvidenceMoniyaIbadan } from './TheProvidenceMoniyaIbadan';

export function EmbodyingTheFutureOf() {
  return (
    <div className="evc-lvifgv">
      <div className="evc-1ulttm4 hidden-1mbdpxr hidden-1f1g90x hidden-eqjqm3">
        <div className="evc-1jcpo78">
          <div className="evc-mp2vt7">
            <CoverImage src="/images/A6SUnqTWpzbAJ0GJd3yYXhPpUM.png" width={590} height={132} sizes="(min-width: 1225.81px) 228px, (min-width: 1200px) and (max-width: 1224.81px) 228px, (min-width: 768px) and (max-width: 1199.98px) 228px, (max-width: 767.98px) 228px" fit="contain" />
          </div>
          <Reveal className="evc-9qcokz" effect="fadeUp" data-evc-component-type="RichTextContainer">
            <h1 className="evc-text t-336">
              {"Embodying the Future "}
              <br className="evc-text" />
              {"of "}
              <span className="evc-text t-23">
                Urban Living!
              </span>
            </h1>
          </Reveal>
          <div className="evc-3za5hm">
            <SiteLink
              className="evc-1fj8puf evc-twvhwi"
              href="https://drive.google.com/file/d/1ZC7Ex3sSgQsT0quhPTfrZDyvrW9qj5oS/view?usp=drivesdk"
              target="_blank"
            >
              <div className="evc-1asl5a8" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-96">
                  Download Brochure
                </p>
              </div>
            </SiteLink>
            <SiteLink className="evc-14tjwxr" href={purchaseUrl('the-providence')} target="_blank">
              <div className="evc-1fs6w0f" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-151">
                  Purchase
                </p>
              </div>
            </SiteLink>
          </div>
        </div>
        <div className="ssr-variant hidden-1qubx4l">
          <div className="evc-1a19l6n">
            <CoverImage src="/images/ShZHFc2W5LjWZSqlOFseIXtCric.png" width={758} height={536} sizes="(min-width: 1225.81px) 100vw, (min-width: 1200px) and (max-width: 1224.81px) 100vw, (max-width: 767.98px) 100vw, (min-width: 768px) and (max-width: 1199.98px) calc(100vw - 120px)" />
          </div>
        </div>
        <div className="ssr-variant hidden-1mbdpxr hidden-1f1g90x hidden-eqjqm3">
          <div className="evc-1a19l6n">
            <CoverImage src="/images/ShZHFc2W5LjWZSqlOFseIXtCric.png" width={758} height={536} sizes="(min-width: 1225.81px) 100vw, (min-width: 1200px) and (max-width: 1224.81px) 100vw, (max-width: 767.98px) 100vw, (min-width: 768px) and (max-width: 1199.98px) calc(100vw - 120px)" />
          </div>
        </div>
        <div className="evc-1orv5v" data-border="true">
          <N400KInitialDeposit />
          <N400KInitialDeposit2 />
        </div>
      </div>
      <Reveal className="evc-i70jag" effect="fadeUp" data-border="true">
        <div className="evc-1tlir9w hidden-1mbdpxr hidden-1f1g90x hidden-1qubx4l">
          <Reveal className="evc-iqds2e" effect="fadeUp" data-evc-component-type="RichTextContainer">
            <h1 className="evc-text t-346">
              {"The Portfolio "}
              <br className="evc-text" />
              {"with "}
              <span className="evc-text t-23">
                Elegance
              </span>
            </h1>
          </Reveal>
        </div>
        <div className="evc-h063lp hidden-1qubx4l hidden-eqjqm3">
          <Reveal className="evc-h40urp" effect="fadeUp" data-evc-component-type="RichTextContainer">
            <h1 className="evc-text t-347">
              {"The Portfolio with "}
              <span className="evc-text t-23">
                Elegance
              </span>
            </h1>
          </Reveal>
        </div>
        <div className="evc-14myzl7">
          <TheProvidenceMoniyaIbadan />
        </div>
        <div className="evc-1qcj99l hidden-1qubx4l hidden-eqjqm3">
          <EnjoyTheLagosAccess />
        </div>
      </Reveal>
      <div className="evc-15kjd5m">
        <div className="evc-1leeahk-container">
          <div className="ssr-variant hidden-eqjqm3">
            <GlowButton href="/">See More Portfolio</GlowButton>
          </div>
          <div className="ssr-variant hidden-1mbdpxr hidden-1f1g90x hidden-1qubx4l">
            <GlowButton href="/portfolio">See More Portfolio</GlowButton>
          </div>
        </div>
      </div>
    </div>
  );
}
