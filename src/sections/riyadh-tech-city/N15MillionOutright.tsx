import { estate, tierAmount, tierKind } from '@/data/properties';
export function N15MillionOutright() {
  return (
    <div className="evc-1r56g5">
      <div className="evc-1s2bmm9">
        <div className="ssr-variant hidden-11rhpkd">
          <div className="evc-1gvxrka" data-evc-component-type="RichTextContainer">
            <h5 className="evc-text t-152">
              AVAILABE IN SQUARE METRES
            </h5>
          </div>
        </div>
        <div className="ssr-variant hidden-1f2c1i6 hidden-excwi1 hidden-1sd4fw8">
          <div className="evc-1gvxrka" data-evc-component-type="RichTextContainer">
            <h5 className="evc-text t-152">
              {"AVAILABE IN SQUARE "}
              <br className="evc-text" />
              {"METRE"}
            </h5>
          </div>
        </div>
        <div className="evc-efnmaz" />
      </div>
      <div className="evc-w2oycg">
        <div className="evc-zsdmdq">
          <div className="evc-aealfl">
            <div className="evc-1m9ld6a" data-evc-component-type="RichTextContainer">
              <h5 className="evc-text t-153">
                {estate('riyadh-tech-city').pricingTiers![0]!.size}
              </h5>
            </div>
          </div>
          <div className="evc-1ay5aqc" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-166">
              <span className="evc-text t-167">
                {tierAmount('riyadh-tech-city', 0, 'price')}
              </span>
              <br className="evc-text" />
              {tierKind('riyadh-tech-city', 0, 'price')}
            </h2>
          </div>
          <div className="evc-zbqj39" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-166">
              <span className="evc-text t-167">
                {tierAmount('riyadh-tech-city', 0, 'deposit')}
              </span>
              <br className="evc-text" />
              {tierKind('riyadh-tech-city', 0, 'deposit')}
            </h2>
          </div>
        </div>
      </div>
      <div className="evc-19y1l66">
        <div className="evc-nmb7bk">
          <div className="evc-neh1ax" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-166">
              <span className="evc-text t-167">
                {tierAmount('riyadh-tech-city', 1, 'price')}
              </span>
              <br className="evc-text" />
              {tierKind('riyadh-tech-city', 1, 'price')}
            </h2>
          </div>
          <div className="evc-irzpr7" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-166">
              <span className="evc-text t-167">
                {tierAmount('riyadh-tech-city', 1, 'deposit')}
              </span>
              <span className="evc-text t-167">
                <br className="evc-text" />
              </span>
              {tierKind('riyadh-tech-city', 1, 'deposit')}
            </h2>
          </div>
          <div className="evc-gk3fvt">
            <div className="evc-vu9l90" data-evc-component-type="RichTextContainer">
              <h5 className="evc-text t-153">
                {estate('riyadh-tech-city').pricingTiers![1]!.size}
              </h5>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-b6f2mt">
        <div className="evc-hdkdqh">
          <div className="evc-120ttj6">
            <div className="evc-1wd7azs" data-evc-component-type="RichTextContainer">
              <h5 className="evc-text t-153">
                {estate('riyadh-tech-city').pricingTiers![2]!.size}
              </h5>
            </div>
          </div>
          <div className="evc-16ft0kw" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-166">
              <span className="evc-text t-167">
                {tierAmount('riyadh-tech-city', 2, 'price')}
              </span>
              <span className="evc-text t-167">
                <br className="evc-text" />
              </span>
              {tierKind('riyadh-tech-city', 2, 'price')}
            </h2>
          </div>
          <div className="evc-1nkovs3" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-166">
              <span className="evc-text t-167">
                {tierAmount('riyadh-tech-city', 2, 'deposit')}
              </span>
              <br className="evc-text" />
              {tierKind('riyadh-tech-city', 2, 'deposit')}
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}
