import { estate } from '@/data/properties';
export function COfOIn() {
  return (
    <div className="evc-4jiep">
      <div className="evc-kupb3c">
        <div className="evc-cq5kvq" data-border="true">
          <div className="evc-1eiyad4" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-124">
              {estate('omu-epe').paymentPlanGroups![0]!.label}
            </p>
          </div>
        </div>
        <div className="evc-1q94c4h" data-border="true">
          <div className="evc-1yxu6gs" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-125">
              {estate('omu-epe').paymentPlanGroups![0]!.items[0]!}
              <br className="evc-text" />
              {estate('omu-epe').paymentPlanGroups![0]!.items[1]!}
              <br className="evc-text" />
              {estate('omu-epe').paymentPlanGroups![0]!.items[2]!}
            </p>
            <p className="evc-text t-125">
              <br className="evc-text trailing-break" />
            </p>
            <p className="evc-text t-126">
              {estate('omu-epe').paymentPlanGroups![0]!.initialDeposit}
            </p>
          </div>
        </div>
      </div>
      <div className="evc-16649ux">
        <div className="evc-jc0pmc" data-border="true">
          <div className="evc-6ofvpr" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-124">
              {estate('omu-epe').paymentPlanGroups![1]!.label}
            </p>
          </div>
        </div>
        <div className="evc-1z01psh" data-border="true">
          <div className="evc-1ajl2v6" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-125">
              {estate('omu-epe').paymentPlanGroups![1]!.items[0]!}
              <br className="evc-text" />
              {estate('omu-epe').paymentPlanGroups![1]!.items[1]!}
              <br className="evc-text" />
              {estate('omu-epe').paymentPlanGroups![1]!.items[2]!}
            </p>
            <p className="evc-text t-125">
              <br className="evc-text trailing-break" />
            </p>
            <p className="evc-text t-126">
              {estate('omu-epe').paymentPlanGroups![1]!.initialDeposit}
            </p>
          </div>
        </div>
      </div>
      <div className="evc-zqy7ls">
        <div className="evc-osf8i0">
          <div className="evc-1cqjnt3" data-evc-component-type="RichTextContainer">
            <h5 className="evc-text evc-styles-preset-r2umpg t-147">
              Title
            </h5>
          </div>
          <div className="ssr-variant hidden-1hdl0g">
            <div className="evc-1nc0gxv" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-127">
                {estate('omu-epe').titleDocument}
              </h2>
            </div>
          </div>
          <div className="ssr-variant hidden-o6qkrv hidden-366wx7 hidden-m3i0j8">
            <div className="evc-1nc0gxv" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-128">
                {estate('omu-epe').titleDocument}
              </h2>
            </div>
          </div>
        </div>
        <div className="evc-hic0v7">
          <div className="evc-h0ilkf" data-evc-component-type="RichTextContainer">
            <h5 className="evc-text evc-styles-preset-r2umpg t-147">
              Location
            </h5>
          </div>
          <div className="ssr-variant hidden-1hdl0g">
            <div className="evc-1x75tta" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-127">
                {estate('omu-epe').location}
              </h2>
            </div>
          </div>
          <div className="ssr-variant hidden-o6qkrv hidden-366wx7 hidden-m3i0j8">
            <div className="evc-1x75tta" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-128">
                {estate('omu-epe').location}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
