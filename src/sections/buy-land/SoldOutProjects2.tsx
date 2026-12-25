import { Reveal } from '@/components/motion/Reveal';
import { GlowButton } from '@/components/site/GlowButton';
import { CoverImage } from '@/components/site/Img';
import { EVCSPaymentPlan } from './EVCSPaymentPlan';
import { SoldOutProjects } from './SoldOutProjects';

export function SoldOutProjects2() {
  return (
    <div className="evc-jg3wi6" id="work">
      <div className="evc-1pkslsd">
        <div className="evc-7sflzj">
          <SoldOutProjects />
          <div className="evc-a465yt-container">
            <GlowButton href="/portfolio">See More Portfolio</GlowButton>
          </div>
        </div>
      </div>
      <div className="evc-bdpbg5">
        <div className="evc-1h5tuvv">
          <div className="evc-1q57wgd">
            <div className="evc-vs4mf9">
              <div className="ssr-variant hidden-12igxpu hidden-1nsfbez">
                <Reveal className="evc-to4zol" effect="fadeUp" data-evc-component-type="RichTextContainer">
                  <h2 className="evc-text t-80">
                    {"Trusted by Luxury Owners: their "}
                    <span className="evc-text t-23">
                      {"Love "}
                    </span>
                    {"for us!"}
                  </h2>
                </Reveal>
              </div>
              <div className="ssr-variant hidden-8vauro hidden-1qk250e">
                <Reveal className="evc-to4zol" effect="fadeUp" data-evc-component-type="RichTextContainer">
                  <h2 className="evc-text t-81">
                    {"Trusted by Luxury Owners: their "}
                    <span className="evc-text t-23">
                      {"Love "}
                    </span>
                    {"for us!"}
                  </h2>
                </Reveal>
              </div>
              <div className="ssr-variant hidden-12igxpu">
                <Reveal className="evc-10tcz6g" effect="fadeUp" data-evc-component-type="RichTextContainer">
                  <p className="evc-text t-82">
                    Take our word for it, our clients love our services as much as we do - here are a few of their wonderful thoughts about us
                  </p>
                </Reveal>
              </div>
              <div className="ssr-variant hidden-8vauro hidden-1nsfbez hidden-1qk250e">
                <Reveal className="evc-10tcz6g" effect="fadeUp" data-evc-component-type="RichTextContainer">
                  <p className="evc-text evc-styles-preset-1ipot2g">
                    Take our word for it, our clients love our services as much as we do - here are a few of their wonderful thoughts about us
                  </p>
                </Reveal>
              </div>
            </div>
            <EVCSPaymentPlan />
            <div className="evc-anpiwq" data-border="true">
              <div className="evc-1vt4a49" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-88">
                  Testimonials
                </p>
              </div>
              <div className="evc-osh53u">
                <CoverImage src="/images/Q3vyFl7wPcvUjck3g7Z6jBrRyfo.svg" width={519} height={157} sizes="(min-width: 1225.81px) 100vw, (min-width: 1200px) and (max-width: 1224.81px) 100vw, (min-width: 768px) and (max-width: 1199.98px) 100vw, (max-width: 767.98px) 100vw" lazy />
              </div>
            </div>
            <div className="evc-14nge9q">
              <CoverImage src="/images/Un8VtCoWWdVwqKgXpSjwy0hj4.svg" width={40} height={41} lazy />
              <div className="evc-1r2keqz">
                <CoverImage src="/images/M3Cq5s8YdZPNvVcXLQO4DK6L8.svg" width={188} height={399} lazy />
              </div>
            </div>
            <div className="evc-ijhjvt">
              <CoverImage src="/images/TPMW2nlPZ9OfUDTLhoGW9pY9U.svg" width={40} height={41} lazy />
              <div className="evc-mw41cr">
                <CoverImage src="/images/g4IdgARc2d4JAYArLFvXmuRWM.svg" width={188} height={399} lazy />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
