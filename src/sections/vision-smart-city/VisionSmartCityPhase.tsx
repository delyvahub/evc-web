import { estate } from '@/data/properties';
import { CoverImage } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';

export function VisionSmartCityPhase() {
  return (
    <div className="evc-1awiomh">
      <div className="evc-383gub">
        <SiteLink className="evc-7es4e5 evc-9jk1nm" data-border="true" href="/portfolio">
          <div className="evc-1ua88wb">
            <CoverImage src="/images/wEaw2mmuefKqnp8parWCjEFAgcc.webp" width={16} height={12} alt="Black Arrow Icon" />
          </div>
        </SiteLink>
        <div className="evc-1a1yefl" data-evc-component-type="RichTextContainer">
          <p className="evc-text t-103">
            Back to Portfolio
          </p>
        </div>
      </div>
      <div className="evc-ld3epv">
        <div className="evc-1fk9qjs">
          <div className="evc-7tz0yn">
            <div className="ssr-variant hidden-1rjm8xe hidden-1rs4xjl">
              <div className="evc-138ym9b" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-348">
                  {estate('vision-smart-city').displayName}
                </h4>
              </div>
            </div>
            <div className="ssr-variant hidden-1vb9x0f hidden-17326pw hidden-1rs4xjl">
              <div className="evc-138ym9b" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-349">
                  {estate('vision-smart-city').displayName}
                </h4>
              </div>
            </div>
            <div className="ssr-variant hidden-1rjm8xe hidden-1vb9x0f hidden-17326pw">
              <div className="evc-138ym9b" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-350">
                  {estate('vision-smart-city').displayName}
                </h4>
              </div>
            </div>
            <div className="evc-rokr1z" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-107">
                {estate('vision-smart-city').location}.
              </p>
            </div>
          </div>
          <div className="evc-1r4vnb">
            <div className="evc-166n2rx">
              <div className="evc-pwahfr" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-108">
                  Land
                </p>
              </div>
            </div>
            <div className="evc-q53uey">
              <div className="evc-vi3351" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-109">
                  Available
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="evc-1i6jjsq">
          <div className="ssr-variant hidden-1rjm8xe hidden-1rs4xjl">
            <div className="evc-ut4sm9" data-evc-component-type="RichTextContainer">
              <h4 className="evc-text t-110">
                {estate('vision-smart-city').priceHighlight}
              </h4>
            </div>
          </div>
          <div className="ssr-variant hidden-1vb9x0f hidden-17326pw hidden-1rs4xjl">
            <div className="evc-ut4sm9" data-evc-component-type="RichTextContainer">
              <h4 className="evc-text t-112">
                {estate('vision-smart-city').priceHighlight}
              </h4>
            </div>
          </div>
          <div className="ssr-variant hidden-1rjm8xe hidden-1vb9x0f hidden-17326pw">
            <div className="evc-ut4sm9" data-evc-component-type="RichTextContainer">
              <h4 className="evc-text t-111">
                {estate('vision-smart-city').priceHighlight}
              </h4>
            </div>
          </div>
          <div className="evc-vheetm" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-351">
              {estate('vision-smart-city').priceUnit}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
