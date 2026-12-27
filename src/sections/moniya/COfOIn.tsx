import { estate } from '@/data/properties';
export function COfOIn() {
  return (
    <div className="evc-1rk6uj6">
      <div className="evc-xpko2o">
        <div className="evc-1ozfspx" data-border="true">
          <div className="evc-9nlewx" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-124">
              {estate('moniya').paymentPlanGroups![0]!.label}
            </p>
          </div>
        </div>
        <div className="evc-1o53o0v" data-border="true">
          <div className="evc-1eu7bkc" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-125">
              {estate('moniya').paymentPlanGroups![0]!.items[0]!}
              <br className="evc-text" />
              {estate('moniya').paymentPlanGroups![0]!.items[1]!}
              <br className="evc-text" />
              {estate('moniya').paymentPlanGroups![0]!.items[2]!}
            </p>
            <p className="evc-text t-125">
              <br className="evc-text trailing-break" />
            </p>
            <p className="evc-text t-203">
              {estate('moniya').paymentPlanGroups![0]!.initialDeposit}
            </p>
          </div>
        </div>
      </div>
      <div className="evc-10cmu3t">
        <div className="evc-u7951w" data-border="true">
          <div className="evc-1xlgkin" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-124">
              {estate('moniya').paymentPlanGroups![1]!.label}
            </p>
          </div>
        </div>
        <div className="evc-1hjsyeo" data-border="true">
          <div className="evc-bae4ui" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-125">
              {estate('moniya').paymentPlanGroups![1]!.items[0]!}
              <br className="evc-text" />
              {estate('moniya').paymentPlanGroups![1]!.items[1]!}
              <br className="evc-text" />
              {estate('moniya').paymentPlanGroups![1]!.items[2]!}
            </p>
            <p className="evc-text t-125">
              <br className="evc-text trailing-break" />
            </p>
            <p className="evc-text t-203">
              {estate('moniya').paymentPlanGroups![1]!.initialDeposit}
            </p>
          </div>
        </div>
      </div>
      <div className="evc-1f22jrs">
        <div className="evc-13ibohx">
          <div className="evc-d1myfo" data-evc-component-type="RichTextContainer">
            <h5 className="evc-text evc-styles-preset-r2umpg t-147">
              Title
            </h5>
          </div>
          <div className="ssr-variant hidden-bdd1pn">
            <div className="evc-xvvbig" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-127">
                {estate('moniya').titleDocument}
              </h2>
            </div>
          </div>
          <div className="ssr-variant hidden-azke1s hidden-1df5za8 hidden-1ibz9wx">
            <div className="evc-xvvbig" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-128">
                {estate('moniya').titleDocument}
              </h2>
            </div>
          </div>
        </div>
        <div className="evc-1ivl8go">
          <div className="evc-1tsa42c" data-evc-component-type="RichTextContainer">
            <h5 className="evc-text evc-styles-preset-r2umpg t-147">
              Location
            </h5>
          </div>
          <div className="ssr-variant hidden-bdd1pn">
            <div className="evc-gz8yuq" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-127">
                Omu, Epe
              </h2>
            </div>
          </div>
          <div className="ssr-variant hidden-azke1s hidden-1df5za8 hidden-1ibz9wx">
            <div className="evc-gz8yuq" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-128">
                Omu, Epe
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
