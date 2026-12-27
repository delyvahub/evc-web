import { estate } from '@/data/properties';
export function COfOIn() {
  return (
    <div className="evc-6cp5g">
      <div className="evc-12gkliy">
        <div className="evc-m7egqh" data-border="true">
          <div className="evc-i9vj08" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-124">
              {estate('alabata').paymentPlanGroups![0]!.label}
            </p>
          </div>
        </div>
        <div className="evc-kiidlj" data-border="true">
          <div className="evc-2m5rgu" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-125">
              {estate('alabata').paymentPlanGroups![0]!.items[0]!}
              <br className="evc-text" />
              {estate('alabata').paymentPlanGroups![0]!.items[1]!}
              <br className="evc-text" />
              {estate('alabata').paymentPlanGroups![0]!.items[2]!}
            </p>
            <p className="evc-text t-125">
              <br className="evc-text trailing-break" />
            </p>
            <p className="evc-text t-126">
              {estate('alabata').paymentPlanGroups![0]!.initialDeposit}
            </p>
          </div>
        </div>
      </div>
      <div className="evc-1tb20s3">
        <div className="evc-hmsk4d" data-border="true">
          <div className="evc-1ndc8nr" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-124">
              {estate('alabata').paymentPlanGroups![1]!.label}
            </p>
          </div>
        </div>
        <div className="evc-146b2cq" data-border="true">
          <div className="evc-18j0ghb" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-125">
              {estate('alabata').paymentPlanGroups![1]!.items[0]!}
              <br className="evc-text" />
              {estate('alabata').paymentPlanGroups![1]!.items[1]!}
              <br className="evc-text" />
              {estate('alabata').paymentPlanGroups![1]!.items[2]!}
            </p>
            <p className="evc-text t-125">
              <br className="evc-text trailing-break" />
            </p>
            <p className="evc-text t-126">
              {estate('alabata').paymentPlanGroups![1]!.initialDeposit}
            </p>
          </div>
        </div>
      </div>
      <div className="evc-83jatl">
        <div className="evc-1ui7gb0">
          <div className="evc-12iidil" data-evc-component-type="RichTextContainer">
            <h5 className="evc-text evc-styles-preset-r2umpg t-147">
              Title
            </h5>
          </div>
          <div className="ssr-variant hidden-k8mgvt">
            <div className="evc-84cmha" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-127">
                {estate('alabata').titleDocument}
              </h2>
            </div>
          </div>
          <div className="ssr-variant hidden-ni5x61 hidden-28hnnd hidden-1ki8ahe">
            <div className="evc-84cmha" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-128">
                {estate('alabata').titleDocument}
              </h2>
            </div>
          </div>
        </div>
        <div className="evc-1evrm49">
          <div className="evc-749mni" data-evc-component-type="RichTextContainer">
            <h5 className="evc-text evc-styles-preset-r2umpg t-147">
              Location
            </h5>
          </div>
          <div className="ssr-variant hidden-k8mgvt">
            <div className="evc-1v4kzfw" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-127">
                {estate('alabata').location}
              </h2>
            </div>
          </div>
          <div className="ssr-variant hidden-ni5x61 hidden-28hnnd hidden-1ki8ahe">
            <div className="evc-1v4kzfw" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-128">
                {estate('alabata').location}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
