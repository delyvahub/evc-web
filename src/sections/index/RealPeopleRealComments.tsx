import { SiteLink } from '@/components/site/SiteLink';
import { VideoPlayer } from '@/components/site/VideoPlayer';

export function RealPeopleRealComments() {
  return (
    <header className="evc-4b8rbw">
      <div className="evc-49lcbr">
        <div className="ssr-variant hidden-wcbn0n">
          <div className="evc-16x9qvz" data-evc-component-type="RichTextContainer">
            <h1 className="evc-text t-92">
              <span className="evc-text t-23">
                {"Real People, "}
              </span>
              <br className="evc-text" />
              {"Real Comments!"}
            </h1>
          </div>
        </div>
        <div className="ssr-variant hidden-hhj99y hidden-6sf1v9 hidden-1atk43w">
          <div className="evc-16x9qvz" data-evc-component-type="RichTextContainer">
            <h1 className="evc-text t-93">
              <span className="evc-text t-23">
                {"Real People, "}
              </span>
              <br className="evc-text" />
              {"Real Comments!"}
            </h1>
          </div>
        </div>
        <div className="ssr-variant hidden-wcbn0n">
          <div className="evc-1vs84w7" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-94">
              {"Don't just take our word for it – hear from our thrilled customers themselves! "}
            </h2>
          </div>
        </div>
        <div className="ssr-variant hidden-hhj99y hidden-6sf1v9 hidden-1atk43w">
          <div className="evc-1vs84w7" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-95">
              {"Don't just take our word for it – hear from our thrilled customers themselves! "}
            </h2>
          </div>
        </div>
        <div className="evc-dl76y0">
          <div className="ssr-variant hidden-wcbn0n">
            <SiteLink className="evc-18m4jvw evc-1p2sbz">
              <div className="evc-1n6kzvl" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-96">
                  Watch Video
                </p>
              </div>
            </SiteLink>
          </div>
          <div className="ssr-variant hidden-hhj99y hidden-6sf1v9 hidden-1atk43w">
            <SiteLink
              className="evc-18m4jvw evc-1p2sbz"
              href="https://www.youtube.com/embed/HJQ5mwtZHLI?si=5AomZ40VPE16XMXv"
              target="_blank"
            >
              <div className="evc-1n6kzvl" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-97">
                  Watch Video
                </p>
              </div>
            </SiteLink>
          </div>
        </div>
      </div>
      <div className="evc-1xjkilo-container">
        <div className="ssr-variant hidden-wcbn0n">
          <VideoPlayer videoId="HJQ5mwtZHLI" radius={30} />
        </div>
        <div className="ssr-variant hidden-hhj99y hidden-6sf1v9 hidden-1atk43w">
          <VideoPlayer videoId="HJQ5mwtZHLI" radius={30} />
        </div>
      </div>
    </header>
  );
}
