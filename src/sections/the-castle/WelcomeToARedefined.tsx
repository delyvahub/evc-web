import { purchaseUrl } from '@/data/site';
import { estate, tierAmount, tierKind } from '@/data/properties';
import { Reveal } from '@/components/motion/Reveal';
import { CoverImage } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';
import { ExperienceTheOpulentAnd } from './ExperienceTheOpulentAnd';

export function WelcomeToARedefined() {
  return (
    <Reveal className="evc-8wbx9m" effect="fadeUp" data-border="true">
      <div className="evc-138kvmq hidden-wikkxn hidden-1r5nfad hidden-1c4jcr6">
        <div className="evc-gcsu0d">
          <CoverImage src="/images/k2OwjUBlB76NyQVxznLcm7dwg0.png" width={1175} height={205} sizes="(min-width: 1225.81px) max(228px, 306px), (min-width: 1200px) and (max-width: 1224.81px) max(228px, 306px), (min-width: 768px) and (max-width: 1199px) max(228px, 306px), (max-width: 767px) max(228px, 306px)" fit="contain" />
        </div>
        <Reveal className="evc-bj5ojr" effect="fadeUp" data-evc-component-type="RichTextContainer">
          <h1 className="evc-text t-181">
            {"Welcome to a "}
            <br className="evc-text" />
            {"Redefined "}
            <br className="evc-text" />
            <span className="evc-text t-23">
              Living Experience.
            </span>
          </h1>
        </Reveal>
        <div className="evc-1nlep5n">
          <SiteLink
            className="evc-1u4ykov evc-17h35s7"
            href="https://drive.google.com/file/d/1hDHemBdOuY2MAGjoFQvGbuchYFVyth-W/view?usp=drivesdk"
            target="_blank"
          >
            <div className="evc-1iyy4b4" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-96">
                Download Brochure
              </p>
            </div>
          </SiteLink>
          <SiteLink className="evc-1vtil13 evc-17h35s7" href={purchaseUrl('the-castle')}>
            <div className="evc-j4kxen" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-151">
                Purchase
              </p>
            </div>
          </SiteLink>
        </div>
      </div>
      <div className="evc-124w1e5 hidden-1c4jcr6 hidden-khi3yt">
        <CoverImage src="/images/k2OwjUBlB76NyQVxznLcm7dwg0.png" width={1175} height={205} sizes="(min-width: 1225.81px) max(228px, 306px), (min-width: 1200px) and (max-width: 1224.81px) max(228px, 306px), (min-width: 768px) and (max-width: 1199px) max(228px, 306px), (max-width: 767px) max(228px, 306px)" fit="contain" />
      </div>
      <div className="evc-q82klz hidden-1c4jcr6 hidden-khi3yt">
        <Reveal className="evc-1bmjwbm" effect="fadeUp" data-evc-component-type="RichTextContainer">
          <h1 className="evc-text t-343">
            {"Welcome to a Redefined "}
            <span className="evc-text t-23">
              {"Living "}
            </span>
            <br className="evc-text" />
            {"Experience."}
          </h1>
        </Reveal>
        <div className="evc-514lvv">
          <SiteLink
            className="evc-1pv22eb evc-17h35s7"
            href="https://drive.google.com/file/d/1hDHemBdOuY2MAGjoFQvGbuchYFVyth-W/view?usp=drivesdk"
            target="_blank"
          >
            <div className="evc-b3p3r9" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-96">
                Download Brochure
              </p>
            </div>
          </SiteLink>
          <SiteLink className="evc-dpn0gs evc-17h35s7" href={purchaseUrl('the-castle')}>
            <div className="evc-1ark6ok" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-151">
                Purchase
              </p>
            </div>
          </SiteLink>
        </div>
      </div>
      <div className="evc-iybsgl">
        <div className="evc-1ozm5a8">
          <ExperienceTheOpulentAnd />
        </div>
        <div className="evc-ukxe6a hidden-1c4jcr6">
          <div className="evc-1jmfoo3">
            <CoverImage src="/images/Tb6tgPkGuF2MzuTVITysXm8.png" width={612} height={491} sizes="(min-width: 1225.81px) max(688px, 418px), (min-width: 1200px) and (max-width: 1224.81px) max(688px, 418px), (min-width: 768px) and (max-width: 1199px) max(688px, 418px), (max-width: 767px) max(688px, 350px)" />
          </div>
          <div className="evc-1hrkzlo">
            <div className="evc-b4g082">
              <div className="evc-eus7c4">
                <div className="ssr-variant hidden-khi3yt">
                  <div className="evc-j7adbe" data-evc-component-type="RichTextContainer">
                    <h5 className="evc-text t-152">
                      AVAILABE IN SQUARE METRES
                    </h5>
                  </div>
                </div>
                <div className="ssr-variant hidden-1c4jcr6 hidden-1r5nfad hidden-wikkxn">
                  <div className="evc-j7adbe" data-evc-component-type="RichTextContainer">
                    <h5 className="evc-text t-152">
                      {"AVAILABE IN SQUARE "}
                      <br className="evc-text" />
                      {"METRES ONLY"}
                    </h5>
                  </div>
                </div>
                <div className="evc-sepski" />
              </div>
              <div className="evc-12iiwda">
                <div className="evc-1d3di2v">
                  <div className="evc-4sxtrc" data-evc-component-type="RichTextContainer">
                    <h2 className="evc-text t-166">
                      <span className="evc-text t-167">
                        {tierAmount('the-castle', 0, 'price')}
                      </span>
                      <br className="evc-text" />
                      {tierKind('the-castle', 0, 'price')}
                    </h2>
                  </div>
                  <div className="evc-di6gz8" data-evc-component-type="RichTextContainer">
                    <h2 className="evc-text t-166">
                      <span className="evc-text t-167">
                        {tierAmount('the-castle', 0, 'deposit')}
                      </span>
                      <span className="evc-text t-167">
                        <br className="evc-text" />
                      </span>
                      {tierKind('the-castle', 0, 'deposit')}
                    </h2>
                  </div>
                  <div className="evc-1j1v001">
                    <div className="evc-k4opm6" data-evc-component-type="RichTextContainer">
                      <h5 className="evc-text t-153">
                        {estate('the-castle').pricingTiers![0]!.size}
                      </h5>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
