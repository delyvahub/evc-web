import { purchaseUrl } from '@/data/site';
import { Reveal } from '@/components/motion/Reveal';
import { CoverImage } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';
import { N500KOutrightPayment } from './N500KOutrightPayment';
import { WithEverRisingPopulation } from './WithEverRisingPopulation';

export function AffordabilityHasANew() {
  return (
    <Reveal className="evc-gdeta5" effect="fadeUp" data-border="true">
      <div className="evc-1a1voo6 hidden-1wn0w5g hidden-tsj167 hidden-1eqehmd">
        <div className="evc-rxgiw0">
          <CoverImage src="/images/sf1JeTDyOAcZMOUJ5vBsPHnKZ78.png" width={1184} height={206} sizes="(min-width: 1225.81px) max(228px, 306px), (min-width: 1200px) and (max-width: 1224.81px) max(228px, 306px), (min-width: 768px) and (max-width: 1199px) max(228px, 306px), (max-width: 767px) max(228px, 306px)" fit="contain" />
        </div>
        <Reveal className="evc-147eges" effect="fadeUp" data-evc-component-type="RichTextContainer">
          <h1 className="evc-text t-156">
            {"Affordability Has a "}
            <br className="evc-text" />
            <span className="evc-text t-23">
              New
            </span>
            {" Name!"}
          </h1>
        </Reveal>
        <div className="evc-iwu0do">
          <SiteLink
            className="evc-1dpk9fa evc-1c1z7k1"
            href="https://drive.google.com/file/d/1CTQMnLtOGyIyH7dOOHCkKM-PkpmwiN7x"
            target="_blank"
          >
            <div className="evc-1rfekkx" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-96">
                Download Brochure
              </p>
            </div>
          </SiteLink>
          <SiteLink className="evc-5988hc evc-1c1z7k1" href={purchaseUrl('almond-garden')}>
            <div className="evc-1vgh1iu" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-151">
                Purchase
              </p>
            </div>
          </SiteLink>
        </div>
      </div>
      <div className="evc-9cg3e3 hidden-1eqehmd hidden-153uqbc">
        <CoverImage src="/images/sf1JeTDyOAcZMOUJ5vBsPHnKZ78.png" width={1184} height={206} sizes="(min-width: 1225.81px) max(228px, 306px), (min-width: 1200px) and (max-width: 1224.81px) max(228px, 306px), (min-width: 768px) and (max-width: 1199px) max(228px, 306px), (max-width: 767px) max(228px, 306px)" fit="contain" />
      </div>
      <div className="evc-myyd7g hidden-1eqehmd hidden-153uqbc">
        <Reveal className="evc-5wexnk" effect="fadeUp" data-evc-component-type="RichTextContainer">
          <h1 className="evc-text t-157">
            {"Affordability Has a "}
            <span className="evc-text t-23">
              New
            </span>
            {" Name!"}
          </h1>
        </Reveal>
        <div className="evc-1dfrgc0">
          <SiteLink
            className="evc-1v07wba evc-1c1z7k1"
            href="https://drive.google.com/file/d/1CTQMnLtOGyIyH7dOOHCkKM-PkpmwiN7x"
            target="_blank"
          >
            <div className="evc-e3xiez" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-96">
                Download Brochure
              </p>
            </div>
          </SiteLink>
          <SiteLink className="evc-cemmoa evc-1c1z7k1" href={purchaseUrl('almond-garden')}>
            <div className="evc-1ntks9h" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-151">
                Purchase
              </p>
            </div>
          </SiteLink>
        </div>
      </div>
      <div className="evc-111pyku">
        <div className="evc-194ffdu">
          <WithEverRisingPopulation />
        </div>
        <div className="evc-1l3ox42 hidden-1eqehmd">
          <div className="ssr-variant hidden-153uqbc">
            <div className="evc-mkkws1">
              <CoverImage src="/images/kwl12VGALxhDAUGCbmBZQJwg6g.png" width={2349} height={826} sizes="(min-width: 1225.81px) 418px, (min-width: 1200px) and (max-width: 1224.81px) 418px, (min-width: 768px) and (max-width: 1199px) 418px" />
            </div>
          </div>
          <div className="ssr-variant hidden-1wn0w5g hidden-1eqehmd hidden-tsj167">
            <div className="evc-mkkws1">
              <CoverImage src="/images/a2c4tlxQAgq18EI8sY0gNSWJ6nk.png" width={2349} height={863} sizes="(max-width: 767px) 350px" />
            </div>
          </div>
          <div className="evc-1g2cb59">
            <N500KOutrightPayment />
          </div>
        </div>
      </div>
    </Reveal>
  );
}
