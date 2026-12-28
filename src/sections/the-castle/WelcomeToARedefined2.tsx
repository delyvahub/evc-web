import { purchaseUrl } from '@/data/site';
import { estate, tierAmount, tierKind } from '@/data/properties';
import { Reveal } from '@/components/motion/Reveal';
import { GlowButton } from '@/components/site/GlowButton';
import { CoverImage } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';
import { WelcomeToARedefined } from './WelcomeToARedefined';

export function WelcomeToARedefined2() {
  return (
    <div className="evc-1ibgo7x">
      <div className="evc-1pke1ri hidden-wikkxn hidden-1r5nfad hidden-khi3yt">
        <div className="evc-1h7s0nz">
          <div className="evc-92if5d">
            <CoverImage src="/images/k2OwjUBlB76NyQVxznLcm7dwg0.png" width={1175} height={205} sizes="(min-width: 1225.81px) max(228px, 306px), (min-width: 1200px) and (max-width: 1224.81px) max(228px, 306px), (min-width: 768px) and (max-width: 1199px) max(228px, 306px), (max-width: 767px) max(228px, 306px)" fit="contain" />
          </div>
          <Reveal className="evc-12lrzxd" effect="fadeUp" data-evc-component-type="RichTextContainer">
            <h1 className="evc-text t-342">
              {"Welcome to a Redefined "}
              <br className="evc-text" />
              <span className="evc-text t-23">
                Living Experience.
              </span>
            </h1>
          </Reveal>
          <div className="evc-13sbsd4">
            <SiteLink
              className="evc-l5zgj6 evc-17h35s7"
              href="https://drive.google.com/file/d/1_2LxOrPgQ8wUPPlP-b0DpJ0QXuxTMObH/view?usp=drivesdk"
              target="_blank"
            >
              <div className="evc-qi3b2o" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-96">
                  Download Brochure
                </p>
              </div>
            </SiteLink>
            <SiteLink className="evc-18w2fuv evc-17h35s7" href={purchaseUrl('the-castle')}>
              <div className="evc-10yn0gg" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-151">
                  Purchase
                </p>
              </div>
            </SiteLink>
          </div>
        </div>
        <div className="evc-1cv3ann">
          <CoverImage src="/images/Tb6tgPkGuF2MzuTVITysXm8.png" width={612} height={491} sizes="(min-width: 1225.81px) max(688px, 418px), (min-width: 1200px) and (max-width: 1224.81px) max(688px, 418px), (min-width: 768px) and (max-width: 1199px) max(688px, 418px), (max-width: 767px) max(688px, 350px)" />
        </div>
        <div className="evc-159hls4" data-border="true">
          <div className="evc-1hk52lr">
            <div className="evc-1sfhokv">
              <div className="evc-98vak" data-evc-component-type="RichTextContainer">
                <h5 className="evc-text t-152">
                  AVAILABE IN SQUARE METRES ONLY
                </h5>
              </div>
              <div className="evc-l843zs" />
            </div>
            <div className="evc-j5ii16">
              <div className="evc-1dfju9s">
                <div className="evc-1fmwk2a">
                  <div className="evc-13a82c6" data-evc-component-type="RichTextContainer">
                    <h5 className="evc-text t-153">
                      {estate('the-castle').pricingTiers![0]!.size}
                    </h5>
                  </div>
                </div>
                <div className="evc-15271qc" data-evc-component-type="RichTextContainer">
                  <h2 className="evc-text t-166">
                    <span className="evc-text t-167">
                      {tierAmount('the-castle', 0, 'price')}
                    </span>
                    <span className="evc-text t-155">
                      <br className="evc-text" />
                    </span>
                    {tierKind('the-castle', 0, 'price')}
                  </h2>
                </div>
                <div className="evc-yu6jv3" data-evc-component-type="RichTextContainer">
                  <h2 className="evc-text t-166">
                    <span className="evc-text t-167">
                      {tierAmount('the-castle', 0, 'deposit')}
                    </span>
                    <br className="evc-text" />
                    {tierKind('the-castle', 0, 'deposit')}
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <WelcomeToARedefined />
      <div className="evc-1l45zgv">
        <div className="evc-16o1myo-container">
          <GlowButton href="/portfolio">See More Portfolio</GlowButton>
        </div>
      </div>
    </div>
  );
}
