import { estate } from '@/data/properties';
export function COfOIn() {
  return (
    <div className="evc-64yryf">
      <div className="evc-1j1idqm">
        <div className="evc-fg34yk" data-border="true">
          <div className="evc-16ozczh" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-267">
              {estate('eden-crest').paymentPlanGroups![0]!.label}
            </p>
          </div>
        </div>
        <div className="evc-wyvrxm" data-border="true">
          <div className="evc-bdkkhp" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-125">
              {estate('eden-crest').paymentPlanGroups![0]!.items[0]!}
              <br className="evc-text" />
              {estate('eden-crest').paymentPlanGroups![0]!.items[1]!}
              <br className="evc-text" />
              {estate('eden-crest').paymentPlanGroups![0]!.items[2]!}
            </p>
            <p className="evc-text t-125">
              <br className="evc-text trailing-break" />
            </p>
            <p className="evc-text t-268">
              {estate('eden-crest').paymentPlanGroups![0]!.initialDeposit}
            </p>
          </div>
        </div>
      </div>
      <div className="evc-kwqtva">
        <div className="evc-oyricx" data-border="true">
          <div className="evc-izm6b0" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-267">
              {estate('eden-crest').paymentPlanGroups![1]!.label}
            </p>
          </div>
        </div>
        <div className="evc-1rf8l1z" data-border="true">
          <div className="evc-1eykkpm" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-125">
              {estate('eden-crest').paymentPlanGroups![1]!.items[0]!}
              <br className="evc-text" />
              {estate('eden-crest').paymentPlanGroups![1]!.items[1]!}
              <br className="evc-text" />
              {estate('eden-crest').paymentPlanGroups![1]!.items[2]!}
            </p>
            <p className="evc-text t-125">
              <br className="evc-text trailing-break" />
            </p>
            <p className="evc-text t-268">
              {estate('eden-crest').paymentPlanGroups![1]!.initialDeposit}
            </p>
          </div>
        </div>
      </div>
      <div className="evc-nje1r9">
        <div className="evc-3avb44">
          <div className="evc-n44ygo" data-evc-component-type="RichTextContainer">
            <h5 className="evc-text evc-styles-preset-r2umpg t-269">
              Title
            </h5>
          </div>
          <div className="ssr-variant hidden-10glwj1">
            <div className="evc-vduj4e" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-204">
                {estate('eden-crest').titleDocument}
              </h2>
            </div>
          </div>
          <div className="ssr-variant hidden-87mgv3 hidden-1kouaeg hidden-1c8ej37">
            <div className="evc-vduj4e" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-205">
                {estate('eden-crest').titleDocument}
              </h2>
            </div>
          </div>
        </div>
        <div className="evc-1ukkoc4">
          <div className="evc-1u1o15m" data-evc-component-type="RichTextContainer">
            <h5 className="evc-text evc-styles-preset-r2umpg t-269">
              Location
            </h5>
          </div>
          <div className="ssr-variant hidden-87mgv3 hidden-10glwj1">
            <div className="evc-1edk71h" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-204">
                {estate('eden-crest').location}
              </h2>
            </div>
          </div>
          <div className="ssr-variant hidden-1kouaeg hidden-1c8ej37 hidden-10glwj1">
            <div className="evc-1edk71h" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-204">
                {"Off Agbowa "}
                <br className="evc-text" />
                {"Ikosi, Ikorodu"}
              </h2>
            </div>
          </div>
          <div className="ssr-variant hidden-87mgv3 hidden-1kouaeg hidden-1c8ej37">
            <div className="evc-1edk71h" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-205">
                {"Off Agbowa Ikosi, "}
                <br className="evc-text" />
                {"Ikorodu"}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
