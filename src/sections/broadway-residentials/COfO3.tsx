import { estate } from '@/data/properties';
import { galleryOf } from '@/data/properties';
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
                    {estate('broadway-residentials').name}
                  </h4>
                </div>
              </div>
              <div className="ssr-variant hidden-1nqb9nv hidden-ks9wof hidden-az4c1j">
                <div className="evc-zanzrw" data-evc-component-type="RichTextContainer">
                  <h4 className="evc-text t-184">
                    {estate('broadway-residentials').name}
                  </h4>
                </div>
              </div>
              <div className="evc-ncj6cf" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-107">
                  {estate('broadway-residentials').location}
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
                    {estate('broadway-residentials').status}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="evc-324e52">
            <div className="ssr-variant hidden-1nqb9nv hidden-auq9s0">
              <div className="evc-10e5gpm" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-185">
                  {estate('broadway-residentials').priceHighlight}
                </h4>
              </div>
            </div>
            <div className="ssr-variant hidden-ks9wof hidden-az4c1j hidden-auq9s0">
              <div className="evc-10e5gpm" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-186">
                  {estate('broadway-residentials').priceHighlight}
                </h4>
              </div>
            </div>
            <div className="ssr-variant hidden-1nqb9nv hidden-ks9wof hidden-az4c1j">
              <div className="evc-10e5gpm" data-evc-component-type="RichTextContainer">
                <h4 className="evc-text t-187">
                  {estate('broadway-residentials').priceHighlight}
                </h4>
              </div>
            </div>
            <div className="evc-1m109rf" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-188">
                {estate('broadway-residentials').priceUnit}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-11k80wr">
        <div className="evc-1lgfvr3-container">
          <Slideshow perView={1} gap={10} startFrom={0}>
            {galleryOf('broadway-residentials').map((src) => (
              <div className="evc-1eom8v9" key={src} style={{ position: 'relative' }}>
                <CoverImage src={src} width={1600} height={1000} sizes="975px" fit="contain" />
              </div>
            ))}
          </Slideshow>
        </div>
      </div>
      <COfO2 />
    </div>
  );
}
