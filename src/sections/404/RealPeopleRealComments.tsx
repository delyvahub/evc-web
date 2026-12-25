import { SiteLink } from '@/components/site/SiteLink';
import { VideoPlayer } from '@/components/site/VideoPlayer';

export function RealPeopleRealComments() {
  return (
    <header className="evc-1fxlzte">
      <div className="evc-1xx8cuc">
        <div className="ssr-variant hidden-19mzv1p">
          <div className="evc-mm37bt" data-evc-component-type="RichTextContainer">
            <h1 className="evc-text t-92">
              <span className="evc-text t-23">
                {"Real People, "}
              </span>
              <br className="evc-text" />
              {"Real Comments!"}
            </h1>
          </div>
        </div>
        <div className="ssr-variant hidden-1xffu6p hidden-163vjjg hidden-ra2zqz">
          <div className="evc-mm37bt" data-evc-component-type="RichTextContainer">
            <h1 className="evc-text t-93">
              <span className="evc-text t-23">
                {"Real People, "}
              </span>
              <br className="evc-text" />
              {"Real Comments!"}
            </h1>
          </div>
        </div>
        <div className="ssr-variant hidden-19mzv1p">
          <div className="evc-1dtn1wh" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-94">
              {"Don't just take our word for it – hear from our thrilled customers themselves! "}
            </h2>
          </div>
        </div>
        <div className="ssr-variant hidden-1xffu6p hidden-163vjjg hidden-ra2zqz">
          <div className="evc-1dtn1wh" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-95">
              {"Don't just take our word for it – hear from our thrilled customers themselves! "}
            </h2>
          </div>
        </div>
        <div className="evc-1vm623c">
          <div className="ssr-variant hidden-19mzv1p">
            <SiteLink className="evc-gh1eqr evc-1vig1me">
              <div className="evc-entypf" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-96">
                  Watch Video
                </p>
              </div>
            </SiteLink>
          </div>
          <div className="ssr-variant hidden-1xffu6p hidden-163vjjg hidden-ra2zqz">
            <SiteLink
              className="evc-gh1eqr evc-1vig1me"
              href="https://www.youtube.com/embed/HJQ5mwtZHLI?si=5AomZ40VPE16XMXv"
              target="_blank"
            >
              <div className="evc-entypf" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-97">
                  Watch Video
                </p>
              </div>
            </SiteLink>
          </div>
        </div>
      </div>
      <div className="evc-z8nudv-container">
        <div className="ssr-variant hidden-19mzv1p">
          <VideoPlayer videoId="HJQ5mwtZHLI" radius={30} />
        </div>
        <div className="ssr-variant hidden-1xffu6p hidden-163vjjg hidden-ra2zqz">
          <VideoPlayer videoId="HJQ5mwtZHLI" radius={30} />
        </div>
      </div>
    </header>
  );
}
