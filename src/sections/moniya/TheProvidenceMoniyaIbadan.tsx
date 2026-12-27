import { estate } from '@/data/properties';
import { CoverImage } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';

export function TheProvidenceMoniyaIbadan() {
  return (
    <div className="evc-jhg3on">
      <div className="evc-whnrm8">
        <SiteLink className="evc-1572p9w evc-13efl9d" data-border="true" href="/portfolio">
          <div className="evc-1bl5t5f">
            <CoverImage src="/images/wEaw2mmuefKqnp8parWCjEFAgcc.webp" width={16} height={12} alt="Black Arrow Icon" />
          </div>
        </SiteLink>
        <div className="evc-q0km2d" data-evc-component-type="RichTextContainer">
          <p className="evc-text t-103">
            Back to Portfolio
          </p>
        </div>
      </div>
      <div className="evc-1qf5bal">
        <div className="evc-47apjv">
          <div className="evc-thdruk">
            <div className="ssr-variant hidden-azke1s hidden-bdd1pn">
              <div className="evc-fgej8z" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-139">
                  {estate('moniya').name}
                </h4>
              </div>
            </div>
            <div className="ssr-variant hidden-1df5za8 hidden-1ibz9wx hidden-bdd1pn">
              <div className="evc-fgej8z" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-140">
                  {estate('moniya').name}
                </h4>
              </div>
            </div>
            <div className="ssr-variant hidden-azke1s hidden-1df5za8 hidden-1ibz9wx">
              <div className="evc-fgej8z" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-141">
                  {estate('moniya').name}
                </h4>
              </div>
            </div>
            <div className="evc-1uw0yca" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-107">
                {estate('moniya').location}
              </p>
            </div>
          </div>
          <div className="evc-6tztkz">
            <div className="evc-14eevmb">
              <div className="evc-fazzlw" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-108">
                  Land
                </p>
              </div>
            </div>
            <div className="evc-15j5ofx">
              <div className="evc-1tpzmyo" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-109">
                  {estate('moniya').status}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="evc-1tljssr">
          <div className="ssr-variant hidden-azke1s hidden-bdd1pn">
            <div className="evc-r4u7ko" data-evc-component-type="RichTextContainer">
              <h4 className="evc-text t-185">
                {estate('moniya').priceHighlight}
              </h4>
            </div>
          </div>
          <div className="ssr-variant hidden-1df5za8 hidden-1ibz9wx hidden-bdd1pn">
            <div className="evc-r4u7ko" data-evc-component-type="RichTextContainer">
              <h4 className="evc-text t-186">
                {estate('moniya').priceHighlight}
              </h4>
            </div>
          </div>
          <div className="ssr-variant hidden-azke1s hidden-1df5za8 hidden-1ibz9wx">
            <div className="evc-r4u7ko" data-evc-component-type="RichTextContainer">
              <h4 className="evc-text t-187">
                {estate('moniya').priceHighlight}
              </h4>
            </div>
          </div>
          <div className="evc-1i2cy26" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-142">
              {estate('moniya').priceUnit}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
