import { estate, tierAmount, tierKind } from '@/data/properties';
export function N3MillionInitialDeposit() {
  return (
    <div className="evc-13caf7v">
      <div className="evc-rv70xf">
        <div className="evc-p01v86" data-evc-component-type="RichTextContainer">
          <h5 className="evc-text t-152">
            AVAILABE IN SQUARE METRE
          </h5>
        </div>
        <div className="evc-dpl3w8" />
      </div>
      <div className="evc-acmtzm">
        <div className="evc-zd2ke4">
          <div className="evc-8jqb3i">
            <div className="evc-rnj8qm" data-evc-component-type="RichTextContainer">
              <h5 className="evc-text t-153">
                {estate('riyadh-golf-city').pricingTiers![0]!.size}
              </h5>
            </div>
          </div>
          <div className="evc-1sgi6dp" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('riyadh-golf-city', 0, 'price')}
              </span>
              <br className="evc-text" />
              {tierKind('riyadh-golf-city', 0, 'price')}
            </h2>
          </div>
          <div className="evc-1cphokb" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('riyadh-golf-city', 0, 'deposit')}
              </span>
              <br className="evc-text" />
              {tierKind('riyadh-golf-city', 0, 'deposit')}
            </h2>
          </div>
        </div>
      </div>
      <div className="evc-f3h69a">
        <div className="evc-yp0n3q">
          <div className="evc-163oo5r" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('riyadh-golf-city', 1, 'price')}
              </span>
              <br className="evc-text" />
              {tierKind('riyadh-golf-city', 1, 'price')}
            </h2>
          </div>
          <div className="evc-ifqtnm" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('riyadh-golf-city', 1, 'deposit')}
              </span>
              <br className="evc-text" />
              {tierKind('riyadh-golf-city', 1, 'deposit')}
            </h2>
          </div>
          <div className="evc-6k3cj">
            <div className="evc-qe1elg" data-evc-component-type="RichTextContainer">
              <h5 className="evc-text t-153">
                {estate('riyadh-golf-city').pricingTiers![1]!.size}
              </h5>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-w5bklf">
        <div className="evc-spx7x1">
          <div className="evc-1111g7e">
            <div className="evc-1x7iq6j" data-evc-component-type="RichTextContainer">
              <h5 className="evc-text t-153">
                {estate('riyadh-golf-city').pricingTiers![2]!.size}
              </h5>
            </div>
          </div>
          <div className="evc-it2czl" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('riyadh-golf-city', 2, 'price')}
              </span>
              <br className="evc-text" />
              {tierKind('riyadh-golf-city', 2, 'price')}
            </h2>
          </div>
          <div className="evc-105fma3" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('riyadh-golf-city', 2, 'deposit')}
              </span>
              <br className="evc-text" />
              {tierKind('riyadh-golf-city', 2, 'deposit')}
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}
