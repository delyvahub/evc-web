import { estate } from '@/data/properties';
import { CoverImage } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';

export function EdenCrest() {
  return (
    <div className="evc-sligzu">
      <div className="evc-jibvb">
        <SiteLink className="evc-t7ivza evc-13thvw9" data-border="true" href="/portfolio">
          <div className="evc-gzw3gm">
            <CoverImage src="/images/wEaw2mmuefKqnp8parWCjEFAgcc.webp" width={16} height={12} alt="Black Arrow Icon" />
          </div>
        </SiteLink>
        <div className="evc-1asqvui" data-evc-component-type="RichTextContainer">
          <p className="evc-text t-103">
            Back to Portfolio
          </p>
        </div>
      </div>
      <div className="evc-1si03m1">
        <div className="evc-1xngfoc">
          <div className="evc-c3h2go">
            <div className="ssr-variant hidden-1kouaeg hidden-10glwj1">
              <div className="evc-1k1848w" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-255">
                  {estate('eden-crest').name}
                </h4>
              </div>
            </div>
            <div className="ssr-variant hidden-87mgv3 hidden-1c8ej37 hidden-10glwj1">
              <div className="evc-1k1848w" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-256">
                  {estate('eden-crest').name}
                </h4>
              </div>
            </div>
            <div className="ssr-variant hidden-87mgv3 hidden-1kouaeg hidden-1c8ej37">
              <div className="evc-1k1848w" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-257">
                  {estate('eden-crest').name}
                </h4>
              </div>
            </div>
            <div className="evc-1tjdxcl" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-107">
                {estate('eden-crest').location}
              </p>
            </div>
          </div>
          <div className="evc-171fc43">
            <div className="evc-1n1yh8k">
              <div className="evc-1busg9y" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-108">
                  Land
                </p>
              </div>
            </div>
            <div className="evc-1ynmd9n">
              <div className="evc-uilqzy" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-109">
                  {estate('eden-crest').status}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="evc-96fc6b">
          <div className="ssr-variant hidden-1kouaeg hidden-10glwj1">
            <div className="evc-1kwcers" data-evc-component-type="RichTextContainer">
              <h4 className="evc-text t-185">
                {estate('eden-crest').priceHighlight}
              </h4>
            </div>
          </div>
          <div className="ssr-variant hidden-87mgv3 hidden-1c8ej37 hidden-10glwj1">
            <div className="evc-1kwcers" data-evc-component-type="RichTextContainer">
              <h4 className="evc-text t-186">
                {estate('eden-crest').priceHighlight}
              </h4>
            </div>
          </div>
          <div className="ssr-variant hidden-87mgv3 hidden-1kouaeg hidden-1c8ej37">
            <div className="evc-1kwcers" data-evc-component-type="RichTextContainer">
              <h4 className="evc-text t-187">
                {estate('eden-crest').priceHighlight}
              </h4>
            </div>
          </div>
          <div className="evc-1g2wbqj" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-258">
              {estate('eden-crest').priceUnit}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
