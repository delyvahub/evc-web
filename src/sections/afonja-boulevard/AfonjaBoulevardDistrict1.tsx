import { estate } from '@/data/properties';
import { CoverImage } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';

export function AfonjaBoulevardDistrict1() {
  return (
    <div className="evc-1ikk1xf">
      <div className="evc-gzla6x">
        <SiteLink className="evc-o7ur73 evc-1v2rawg" data-border="true" href="/portfolio">
          <div className="evc-1hsqrk4">
            <CoverImage src="/images/wEaw2mmuefKqnp8parWCjEFAgcc.webp" width={16} height={12} alt="Black Arrow Icon" />
          </div>
        </SiteLink>
        <div className="evc-5r27sf" data-evc-component-type="RichTextContainer">
          <p className="evc-text t-103">
            Back to Portfolio
          </p>
        </div>
      </div>
      <div className="evc-1scacrn">
        <div className="evc-1z0c071">
          <div className="evc-85t385">
            <div className="ssr-variant hidden-140t1n1 hidden-fd8f64">
              <div className="evc-2qzj59" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-104">
                  {estate('afonja-boulevard').displayName}
                </h4>
              </div>
            </div>
            <div className="ssr-variant hidden-1p16enn hidden-fd8f64 hidden-ltaj9u">
              <div className="evc-2qzj59" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-105">
                  {estate('afonja-boulevard').displayName}
                </h4>
              </div>
            </div>
            <div className="ssr-variant hidden-1p16enn hidden-140t1n1 hidden-ltaj9u">
              <div className="evc-2qzj59" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-106">
                  {estate('afonja-boulevard').displayName}
                </h4>
              </div>
            </div>
            <div className="evc-1i6g7s7" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-107">
                Omu-Epe, Ogun State
              </p>
            </div>
          </div>
          <div className="evc-eq4wa6">
            <div className="evc-1tg5sps">
              <div className="evc-ejzsvw" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-108">
                  Land
                </p>
              </div>
            </div>
            <div className="evc-1vh002g">
              <div className="evc-16keog2" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-109">
                  {estate('afonja-boulevard').status}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="evc-1gmnv6m">
          <div className="ssr-variant hidden-140t1n1 hidden-fd8f64">
            <div className="evc-a03i09" data-evc-component-type="RichTextContainer">
              <h4 className="evc-text t-110">
                {estate('afonja-boulevard').priceHighlight}
              </h4>
            </div>
          </div>
          <div className="ssr-variant hidden-1p16enn hidden-fd8f64 hidden-ltaj9u">
            <div className="evc-a03i09" data-evc-component-type="RichTextContainer">
              <h4 className="evc-text t-111">
                {estate('afonja-boulevard').priceHighlight}
              </h4>
            </div>
          </div>
          <div className="ssr-variant hidden-1p16enn hidden-140t1n1 hidden-ltaj9u">
            <div className="evc-a03i09" data-evc-component-type="RichTextContainer">
              <h4 className="evc-text t-112">
                {estate('afonja-boulevard').priceHighlight}
              </h4>
            </div>
          </div>
          <div className="evc-1qcovzx" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-113">
              {estate('afonja-boulevard').priceUnit}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
