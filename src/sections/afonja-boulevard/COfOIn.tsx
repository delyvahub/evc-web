import { estate, trimDot } from '@/data/properties';
export function COfOIn() {
  return (
    <div className="evc-19gg6e">
      <div className="evc-psd4e5">
        <div className="evc-ic6ypw" data-border="true">
          <div className="evc-1ahmgyd" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-124">
              {estate('afonja-boulevard').paymentPlanGroups![0]!.label}
            </p>
          </div>
        </div>
        <div className="evc-8pp2dh" data-border="true">
          <div className="evc-1m54pq3" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-125">
              {estate('afonja-boulevard').paymentPlanGroups![0]!.items[0]!}
              <br className="evc-text" />
              {estate('afonja-boulevard').paymentPlanGroups![0]!.items[1]!}
              <br className="evc-text" />
              {estate('afonja-boulevard').paymentPlanGroups![0]!.items[2]!}
            </p>
            <p className="evc-text t-125">
              <br className="evc-text trailing-break" />
            </p>
            <p className="evc-text t-126">
              {estate('afonja-boulevard').paymentPlanGroups![0]!.initialDeposit}
            </p>
          </div>
        </div>
      </div>
      <div className="evc-1mqza8y">
        <div className="evc-htcu7" data-border="true">
          <div className="evc-1sb6zrh" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-124">
              {estate('afonja-boulevard').paymentPlanGroups![1]!.label}
            </p>
          </div>
        </div>
        <div className="evc-qowckp" data-border="true">
          <div className="evc-1dp1k1z" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-125">
              {estate('afonja-boulevard').paymentPlanGroups![1]!.items[0]!}
              <br className="evc-text" />
              {estate('afonja-boulevard').paymentPlanGroups![1]!.items[1]!}
              <br className="evc-text" />
              {estate('afonja-boulevard').paymentPlanGroups![1]!.items[2]!}
            </p>
            <p className="evc-text t-125">
              <br className="evc-text trailing-break" />
            </p>
            <p className="evc-text t-126">
              {estate('afonja-boulevard').paymentPlanGroups![1]!.initialDeposit}
            </p>
          </div>
        </div>
      </div>
      <div className="evc-tmu385">
        <div className="evc-ig7dnx">
          <div className="evc-1bxrgkv" data-evc-component-type="RichTextContainer">
            <h5 className="evc-text evc-styles-preset-r2umpg">
              Title
            </h5>
          </div>
          <div className="ssr-variant hidden-fd8f64">
            <div className="evc-34adow" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-127">
                {estate('afonja-boulevard').titleDocument}
              </h2>
            </div>
          </div>
          <div className="ssr-variant hidden-1p16enn hidden-140t1n1 hidden-ltaj9u">
            <div className="evc-34adow" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-128">
                {estate('afonja-boulevard').titleDocument}
              </h2>
            </div>
          </div>
        </div>
        <div className="evc-mfv8ba">
          <div className="evc-1nwnwv7" data-evc-component-type="RichTextContainer">
            <h5 className="evc-text evc-styles-preset-r2umpg">
              Location
            </h5>
          </div>
          <div className="ssr-variant hidden-fd8f64">
            <div className="evc-wb24sa" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-127">
                {trimDot(estate('afonja-boulevard').shortLocation)}
              </h2>
            </div>
          </div>
          <div className="ssr-variant hidden-1p16enn hidden-140t1n1 hidden-ltaj9u">
            <div className="evc-wb24sa" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-128">
                {trimDot(estate('afonja-boulevard').shortLocation)}
              </h2>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-12nbllu hidden-ltaj9u hidden-1p16enn hidden-fd8f64">
        <div className="evc-l7c3nf">
          <div className="evc-hqzy9t" data-evc-component-type="RichTextContainer">
            <h5 className="evc-text evc-styles-preset-r2umpg">
              Title
            </h5>
          </div>
          <div className="evc-79d0lh" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-128">
              {estate('afonja-boulevard').titleDocument}
            </h2>
          </div>
        </div>
        <div className="evc-197nqhm">
          <div className="evc-1sgau29" data-evc-component-type="RichTextContainer">
            <h5 className="evc-text evc-styles-preset-r2umpg">
              Location
            </h5>
          </div>
          <div className="evc-13yksby" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-128">
              {trimDot(estate('afonja-boulevard').shortLocation)}
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}
