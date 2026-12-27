import { estate } from '@/data/properties';
import { CoverImage } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';

export function IderaFarmCity() {
  return (
    <div className="evc-96v2z0">
      <div className="evc-zjtkx7">
        <SiteLink className="evc-177xxig evc-migpxw" data-border="true" href="/portfolio">
          <div className="evc-1rgnc0r">
            <CoverImage src="/images/wEaw2mmuefKqnp8parWCjEFAgcc.webp" width={16} height={12} alt="Black Arrow Icon" />
          </div>
        </SiteLink>
        <div className="evc-lhizfu" data-evc-component-type="RichTextContainer">
          <p className="evc-text t-103">
            Back to Portfolio
          </p>
        </div>
      </div>
      <div className="evc-1840zio">
        <div className="evc-185me2k">
          <div className="evc-14pmh9b">
            <div className="ssr-variant hidden-lv3crn hidden-h0olpm">
              <div className="evc-owtzw6" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-296">
                  {estate('idera-farm-city').name}
                </h4>
              </div>
            </div>
            <div className="ssr-variant hidden-1ldo03v hidden-h0olpm hidden-q5w1n">
              <div className="evc-owtzw6" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-297">
                  {estate('idera-farm-city').name}
                </h4>
              </div>
            </div>
            <div className="ssr-variant hidden-1ldo03v hidden-lv3crn hidden-q5w1n">
              <div className="evc-owtzw6" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-298">
                  {estate('idera-farm-city').name}
                </h4>
              </div>
            </div>
            <div className="evc-10hs7yu" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-107">
                {estate('idera-farm-city').location}
              </p>
            </div>
          </div>
          <div className="evc-5dwgqo">
            <div className="evc-6flq4x">
              <div className="evc-4al5yp" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-108">
                  Farm Land Banking
                </p>
              </div>
            </div>
            <div className="evc-1draw3r">
              <div className="evc-1v0gf01" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-109">
                  {estate('idera-farm-city').status}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="evc-1yvv66i">
          <div className="ssr-variant hidden-lv3crn hidden-h0olpm">
            <div className="evc-1yd1jmh" data-evc-component-type="RichTextContainer">
              <h4 className="evc-text t-185">
                {estate('idera-farm-city').priceHighlight}
              </h4>
            </div>
          </div>
          <div className="ssr-variant hidden-1ldo03v hidden-h0olpm hidden-q5w1n">
            <div className="evc-1yd1jmh" data-evc-component-type="RichTextContainer">
              <h4 className="evc-text t-187">
                {estate('idera-farm-city').priceHighlight}
              </h4>
            </div>
          </div>
          <div className="ssr-variant hidden-1ldo03v hidden-lv3crn hidden-q5w1n">
            <div className="evc-1yd1jmh" data-evc-component-type="RichTextContainer">
              <h4 className="evc-text t-186">
                {estate('idera-farm-city').priceHighlight}
              </h4>
            </div>
          </div>
          <div className="evc-1fjmurr" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-299">
              {estate('idera-farm-city').priceUnit}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
