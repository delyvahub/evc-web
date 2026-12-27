import { estate } from '@/data/properties';
import { CoverImage } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';

export function TheProvidenceOmuEpe() {
  return (
    <div className="evc-1bcnyag">
      <div className="evc-e4i66f">
        <SiteLink className="evc-njbmrr evc-10eex0c" data-border="true" href="/portfolio">
          <div className="evc-1w91aft">
            <CoverImage src="/images/wEaw2mmuefKqnp8parWCjEFAgcc.webp" width={16} height={12} alt="Black Arrow Icon" />
          </div>
        </SiteLink>
        <div className="evc-loj891" data-evc-component-type="RichTextContainer">
          <p className="evc-text t-103">
            Back to Portfolio
          </p>
        </div>
      </div>
      <div className="evc-10n5yg2">
        <div className="evc-or4h9a">
          <div className="evc-x1wcsp">
            <div className="ssr-variant hidden-o6qkrv hidden-1hdl0g">
              <div className="evc-rd8lf5" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-139">
                  {estate('omu-epe').name}
                </h4>
              </div>
            </div>
            <div className="ssr-variant hidden-366wx7 hidden-m3i0j8 hidden-1hdl0g">
              <div className="evc-rd8lf5" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-140">
                  {estate('omu-epe').name}
                </h4>
              </div>
            </div>
            <div className="ssr-variant hidden-o6qkrv hidden-366wx7 hidden-m3i0j8">
              <div className="evc-rd8lf5" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-141">
                  {estate('omu-epe').name}
                </h4>
              </div>
            </div>
            <div className="evc-okmsrs" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-107">
                {estate('omu-epe').location}
              </p>
            </div>
          </div>
          <div className="evc-1h26vxa">
            <div className="evc-l6b8f">
              <div className="evc-1yo41o2" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-108">
                  Land
                </p>
              </div>
            </div>
            <div className="evc-oznff6">
              <div className="evc-vl24tr" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-109">
                  {estate('omu-epe').status}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="evc-o007wa">
          <div className="ssr-variant hidden-o6qkrv hidden-1hdl0g">
            <div className="evc-556i3w" data-evc-component-type="RichTextContainer">
              <h4 className="evc-text t-110">
                {estate('omu-epe').priceHighlight}
              </h4>
            </div>
          </div>
          <div className="ssr-variant hidden-366wx7 hidden-m3i0j8 hidden-1hdl0g">
            <div className="evc-556i3w" data-evc-component-type="RichTextContainer">
              <h4 className="evc-text t-111">
                {estate('omu-epe').priceHighlight}
              </h4>
            </div>
          </div>
          <div className="ssr-variant hidden-o6qkrv hidden-366wx7 hidden-m3i0j8">
            <div className="evc-556i3w" data-evc-component-type="RichTextContainer">
              <h4 className="evc-text t-112">
                {estate('omu-epe').priceHighlight}
              </h4>
            </div>
          </div>
          <div className="evc-1fycmse" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-142">
              {estate('omu-epe').priceUnit}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
