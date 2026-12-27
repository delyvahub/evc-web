import { estate } from '@/data/properties';
export function COfOIn() {
  return (
    <div className="evc-5l7sbo">
      <div className="evc-x19t9u">
        <div className="evc-mrbty0" data-border="true">
          <div className="evc-1vk60vl" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-198">
              {estate('idera-farm-city').paymentPlanGroups![0]!.label}
            </p>
          </div>
        </div>
        <div className="evc-xrpeg7" data-border="true">
          <div className="evc-801w6f" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-125">
              {estate('idera-farm-city').paymentPlanGroups![0]!.items[0]!}
              <br className="evc-text" />
              {estate('idera-farm-city').paymentPlanGroups![0]!.items[1]!}
              <br className="evc-text" />
              {estate('idera-farm-city').paymentPlanGroups![0]!.items[2]!}
            </p>
            <p className="evc-text t-125">
              {estate('idera-farm-city').paymentPlanGroups![0]!.items[3]!}
            </p>
            <p className="evc-text t-125">
              <br className="evc-text trailing-break" />
            </p>
            <p className="evc-text t-125">
              <br className="evc-text trailing-break" />
            </p>
            <p className="evc-text t-305">
              {estate('idera-farm-city').paymentPlanGroups![0]!.initialDeposit}
            </p>
          </div>
        </div>
      </div>
      <div className="evc-g82nkp">
        <div className="evc-7eg4tb" data-border="true">
          <div className="evc-pkv5qq" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-198">
              {estate('idera-farm-city').paymentPlanGroups![1]!.label}
            </p>
          </div>
        </div>
        <div className="evc-1xwbxti" data-border="true">
          <div className="evc-w6ehpj" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-125">
              {estate('idera-farm-city').paymentPlanGroups![1]!.items[0]!}
              <br className="evc-text" />
              {estate('idera-farm-city').paymentPlanGroups![1]!.items[1]!}
              <br className="evc-text" />
              {estate('idera-farm-city').paymentPlanGroups![1]!.items[2]!}
            </p>
            <p className="evc-text t-125">
              {estate('idera-farm-city').paymentPlanGroups![0]!.items[3]!}
            </p>
            <p className="evc-text t-125">
              <br className="evc-text trailing-break" />
            </p>
            <p className="evc-text t-125">
              <br className="evc-text trailing-break" />
            </p>
            <p className="evc-text t-305">
              {estate('idera-farm-city').paymentPlanGroups![0]!.initialDeposit}
            </p>
          </div>
        </div>
      </div>
      <div className="evc-d4ohvs">
        <div className="evc-1181f61">
          <div className="evc-1citten" data-evc-component-type="RichTextContainer">
            <h5 className="evc-text evc-styles-preset-r2umpg t-306">
              Title
            </h5>
          </div>
          <div className="ssr-variant hidden-lv3crn">
            <div className="evc-kz61mb" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-204">
                {estate('idera-farm-city').titleDocument}
              </h2>
            </div>
          </div>
          <div className="ssr-variant hidden-1ldo03v hidden-h0olpm hidden-q5w1n">
            <div className="evc-kz61mb" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-205">
                {estate('idera-farm-city').titleDocument}
              </h2>
            </div>
          </div>
        </div>
        <div className="evc-1rhyov8">
          <div className="evc-t8b6x8" data-evc-component-type="RichTextContainer">
            <h5 className="evc-text evc-styles-preset-r2umpg t-306">
              Location
            </h5>
          </div>
          <div className="ssr-variant hidden-lv3crn">
            <div className="evc-146dry0" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-204">
                {"Ado Awaye, Iseyin, "}
                <br className="evc-text" />
                {"Oyo State."}
              </h2>
            </div>
          </div>
          <div className="ssr-variant hidden-1ldo03v hidden-h0olpm hidden-q5w1n">
            <div className="evc-146dry0" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-205">
                {"Ado Awaye, Iseyin, "}
                <br className="evc-text" />
                {"Oyo State."}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
