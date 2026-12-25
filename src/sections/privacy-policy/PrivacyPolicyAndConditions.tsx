import { SiteLink } from '@/components/site/SiteLink';
import { BeforeUsingOurWebsiteDesktop } from './BeforeUsingOurWebsiteDesktop';
import { BeforeUsingOurWebsitePhone } from './BeforeUsingOurWebsitePhone';

export function PrivacyPolicyAndConditions() {
  return (
    <header className="evc-ww3xht">
      <div className="evc-qok39r">
        <div className="evc-z9swez">
          <div className="ssr-variant hidden-1gevu6f">
            <div className="evc-dm0uaj" data-evc-component-type="RichTextContainer">
              <h1 className="evc-text t-92">
                <span className="evc-text t-283">
                  {"Privacy Policy, "}
                </span>
                <span className="evc-text t-284">
                  <br className="evc-text" />
                </span>
                <span className="evc-text t-283">
                  {"& "}
                </span>
                <span className="evc-text t-284">
                  Conditions
                </span>
              </h1>
            </div>
          </div>
          <div className="ssr-variant hidden-10xv86z hidden-1919alp hidden-1p9e3wr">
            <div className="evc-dm0uaj" data-evc-component-type="RichTextContainer">
              <h1 className="evc-text t-325">
                {"Privacy Policy, "}
                <span className="evc-text t-23">
                  <br className="evc-text" />
                </span>
                {"& "}
                <span className="evc-text t-23">
                  Conditions
                </span>
              </h1>
            </div>
          </div>
          <div className="ssr-variant hidden-1gevu6f">
            <BeforeUsingOurWebsiteDesktop />
          </div>
          <div className="ssr-variant hidden-10xv86z hidden-1919alp hidden-1p9e3wr">
            <BeforeUsingOurWebsitePhone />
          </div>
          <div className="evc-1mdh7c4">
            <SiteLink className="evc-1xl7gz4 evc-pj29za" href="https://contact@evcng.com" target="_blank">
              <div className="ssr-variant hidden-1gevu6f">
                <div className="evc-imgm2h" data-evc-component-type="RichTextContainer">
                  <p className="evc-text t-334">
                    Get in Touch
                  </p>
                </div>
              </div>
              <div className="ssr-variant hidden-10xv86z hidden-1919alp hidden-1p9e3wr">
                <div className="evc-imgm2h" data-evc-component-type="RichTextContainer">
                  <p className="evc-text t-335">
                    Get in Touch
                  </p>
                </div>
              </div>
            </SiteLink>
          </div>
        </div>
      </div>
    </header>
  );
}
