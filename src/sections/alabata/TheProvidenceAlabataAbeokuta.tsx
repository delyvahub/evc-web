import { estate } from '@/data/properties';
import { CoverImage } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';

export function TheProvidenceAlabataAbeokuta() {
  return (
    <div className="evc-zdu28l">
      <div className="evc-1jk547z">
        <SiteLink className="evc-1nmiix3 evc-1gbd4j9" data-border="true" href="/portfolio">
          <div className="evc-13ssquy">
            <CoverImage src="/images/wEaw2mmuefKqnp8parWCjEFAgcc.webp" width={16} height={12} alt="Black Arrow Icon" />
          </div>
        </SiteLink>
        <div className="evc-1uujte2" data-evc-component-type="RichTextContainer">
          <p className="evc-text t-103">
            Back to Portfolio
          </p>
        </div>
      </div>
      <div className="evc-14sld7u">
        <div className="evc-7fu5z9">
          <div className="evc-1ljhls9">
            <div className="ssr-variant hidden-ni5x61 hidden-k8mgvt">
              <div className="evc-1uthoe5" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-139">
                  {estate('alabata').displayName}
                </h4>
              </div>
            </div>
            <div className="ssr-variant hidden-28hnnd hidden-1ki8ahe hidden-k8mgvt">
              <div className="evc-1uthoe5" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-140">
                  {estate('alabata').displayName}
                </h4>
              </div>
            </div>
            <div className="ssr-variant hidden-ni5x61 hidden-28hnnd hidden-1ki8ahe">
              <div className="evc-1uthoe5" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-141">
                  {estate('alabata').displayName}
                </h4>
              </div>
            </div>
            <div className="evc-6ddpa9" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-107">
                {estate('alabata').location}
              </p>
            </div>
          </div>
          <div className="evc-1q65cg1">
            <div className="evc-1x7agzu">
              <div className="evc-14rpc15" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-108">
                  Land
                </p>
              </div>
            </div>
            <div className="evc-10xgn">
              <div className="evc-10rq3al" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-109">
                  {estate('alabata').status}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="evc-mzrgdo">
          <div className="ssr-variant hidden-ni5x61 hidden-k8mgvt">
            <div className="evc-h2ond5" data-evc-component-type="RichTextContainer">
              <h4 className="evc-text t-110">
                {estate('alabata').priceHighlight}
              </h4>
            </div>
          </div>
          <div className="ssr-variant hidden-28hnnd hidden-1ki8ahe hidden-k8mgvt">
            <div className="evc-h2ond5" data-evc-component-type="RichTextContainer">
              <h4 className="evc-text t-111">
                {estate('alabata').priceHighlight}
              </h4>
            </div>
          </div>
          <div className="ssr-variant hidden-ni5x61 hidden-28hnnd hidden-1ki8ahe">
            <div className="evc-h2ond5" data-evc-component-type="RichTextContainer">
              <h4 className="evc-text t-112">
                {estate('alabata').priceHighlight}
              </h4>
            </div>
          </div>
          <div className="evc-1mlqzgk" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-142">
              {estate('alabata').priceUnit}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
