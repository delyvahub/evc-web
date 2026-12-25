import { Slideshow } from '@/components/motion/Slideshow';
import { CoverImage } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';
import { COfO2 } from './COfO2';

export function COfO3() {
  return (
    <div className="evc-1cflecj">
      <div className="evc-1mzdp1c">
        <div className="evc-1a4qxvz">
          <SiteLink className="evc-162nxog evc-aj1qae" data-border="true" href="/portfolio">
            <div className="evc-vb4tpf">
              <CoverImage src="/images/wEaw2mmuefKqnp8parWCjEFAgcc.webp" width={16} height={12} alt="Black Arrow Icon" />
            </div>
          </SiteLink>
          <div className="evc-v4hfkr" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-103">
              Back to Portfolio
            </p>
          </div>
        </div>
        <div className="evc-yys087">
          <div className="evc-aof2yt">
            <div className="evc-dprsz4">
              <div className="ssr-variant hidden-auq9s0">
                <div className="evc-zanzrw" data-evc-component-type="RichTextContainer">
                  <h4 className="evc-text t-183">
                    Broadway Residentials
                  </h4>
                </div>
              </div>
              <div className="ssr-variant hidden-1nqb9nv hidden-ks9wof hidden-az4c1j">
                <div className="evc-zanzrw" data-evc-component-type="RichTextContainer">
                  <h4 className="evc-text t-184">
                    Broadway Residentials
                  </h4>
                </div>
              </div>
              <div className="evc-ncj6cf" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-107">
                  Malete, Kwara State University.
                </p>
              </div>
            </div>
            <div className="evc-sq16fu">
              <div className="evc-naads">
                <div className="evc-1dovq7c" data-evc-component-type="RichTextContainer">
                  <p className="evc-text t-108">
                    Land
                  </p>
                </div>
              </div>
              <div className="evc-xt0v9g">
                <div className="evc-6azciu" data-evc-component-type="RichTextContainer">
                  <p className="evc-text t-109">
                    Available
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="evc-324e52">
            <div className="ssr-variant hidden-1nqb9nv hidden-auq9s0">
              <div className="evc-10e5gpm" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-185">
                  ₦35,000,000
                </h4>
              </div>
            </div>
            <div className="ssr-variant hidden-ks9wof hidden-az4c1j hidden-auq9s0">
              <div className="evc-10e5gpm" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-186">
                  ₦35,000,000
                </h4>
              </div>
            </div>
            <div className="ssr-variant hidden-1nqb9nv hidden-ks9wof hidden-az4c1j">
              <div className="evc-10e5gpm" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-187">
                  ₦35,000,000
                </h4>
              </div>
            </div>
            <div className="evc-1m109rf" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-188">
                {"Room & Parlor Studio Apartment"}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-11k80wr">
        <div className="evc-1lgfvr3-container">
          <Slideshow perView={1} gap={10} startFrom={2}>
            <div className="evc-1r553rw">
              <CoverImage src="/images/RbQbI6tcH466lV1Ac7bijsLVw.png" width={512} height={349} />
            </div>
            <div className="evc-1v9wfuz">
              <CoverImage src="/images/SCUdBotjsyVdBgyySJI0ucFu1Y.png" width={2859} height={1501} sizes="(min-width: 1400px) 975px, (min-width: 1200px) and (max-width: 1399.98px) 975px, (min-width: 768px) and (max-width: 1199.98px) 975px, (max-width: 767.98px) 975px" />
            </div>
            <div className="evc-1k7moi6">
              <CoverImage src="/images/BGwA7NSi2t9fhyan2qNdQNdcN7o.png" width={1641} height={862} sizes="(min-width: 1400px) 975px, (min-width: 1200px) and (max-width: 1399.98px) 975px, (min-width: 768px) and (max-width: 1199.98px) 975px, (max-width: 767.98px) 975px" />
            </div>
          </Slideshow>
        </div>
      </div>
      <COfO2 />
    </div>
  );
}
