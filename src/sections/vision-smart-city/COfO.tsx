import { estate, trimDot } from '@/data/properties';
export function COfO() {
  return (
    <div className="evc-fe71uo">
      <div className="evc-1qiedl5">
        <div className="evc-1gvc6ye" data-border="true">
          <div className="evc-ocm6ef" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-124">
              {estate('vision-smart-city').paymentPlanGroups![0]!.label}
            </p>
          </div>
        </div>
        <div className="evc-1lpr9za" data-border="true">
          <div className="evc-thuwiq" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-125">
              {estate('vision-smart-city').paymentPlanGroups![0]!.items[0]!}
              <br className="evc-text" />
              {estate('vision-smart-city').paymentPlanGroups![0]!.items[1]!}
              <br className="evc-text" />
              {estate('vision-smart-city').paymentPlanGroups![0]!.items[2]!}
            </p>
            <p className="evc-text t-125">
              <br className="evc-text trailing-break" />
            </p>
            <p className="evc-text t-126">
              {estate('vision-smart-city').paymentPlanGroups![0]!.initialDeposit}
            </p>
          </div>
        </div>
      </div>
      <div className="evc-1p02j14">
        <div className="evc-5ai9iz" data-border="true">
          <div className="evc-fzp05o" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-124">
              {estate('vision-smart-city').paymentPlanGroups![1]!.label}
            </p>
          </div>
        </div>
        <div className="evc-l6u244" data-border="true">
          <div className="evc-1vwrfps" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-125">
              {estate('vision-smart-city').paymentPlanGroups![1]!.items[0]!}
              <br className="evc-text" />
              {estate('vision-smart-city').paymentPlanGroups![1]!.items[1]!}
              <br className="evc-text" />
              {estate('vision-smart-city').paymentPlanGroups![1]!.items[2]!}
            </p>
            <p className="evc-text t-125">
              <br className="evc-text trailing-break" />
            </p>
            <p className="evc-text t-126">
              {estate('vision-smart-city').paymentPlanGroups![1]!.initialDeposit}
            </p>
          </div>
        </div>
      </div>
      <div className="evc-1d26bsx">
        <div className="evc-1sgbhhv">
          <div className="evc-1o3to1y" data-evc-component-type="RichTextContainer">
            <h5 className="evc-text evc-styles-preset-r2umpg t-355">
              Title
            </h5>
          </div>
          <div className="ssr-variant hidden-1rjm8xe">
            <div className="evc-1v2g8zq" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-127">
                {estate('vision-smart-city').titleDocument}
              </h2>
            </div>
          </div>
          <div className="ssr-variant hidden-1vb9x0f hidden-17326pw hidden-1rs4xjl">
            <div className="evc-1v2g8zq" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-128">
                {estate('vision-smart-city').titleDocument}
              </h2>
            </div>
          </div>
        </div>
        <div className="evc-1gqy877">
          <div className="evc-1a4p63r" data-evc-component-type="RichTextContainer">
            <h5 className="evc-text evc-styles-preset-r2umpg t-355">
              Location
            </h5>
          </div>
          <div className="ssr-variant hidden-1rjm8xe">
            <div className="evc-jejeoc" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-127">
                {trimDot(estate('vision-smart-city').shortLocation)}
              </h2>
            </div>
          </div>
          <div className="ssr-variant hidden-1vb9x0f hidden-17326pw hidden-1rs4xjl">
            <div className="evc-jejeoc" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-128">
                {trimDot(estate('vision-smart-city').shortLocation)}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
