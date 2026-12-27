import { estate, tierAmount, tierKind } from '@/data/properties';
export function N3MillionOutrightPayment() {
  return (
    <div className="evc-1qd0hbp">
      <div className="evc-1i4bx2t">
        <div className="ssr-variant hidden-1o9g8q">
          <div className="evc-wkf4a3" data-evc-component-type="RichTextContainer">
            <h5 className="evc-text t-152">
              AVAILABE IN SQUARE METRES
            </h5>
          </div>
        </div>
        <div className="ssr-variant hidden-1s0qygb hidden-gforw8 hidden-1ng2u5w">
          <div className="evc-wkf4a3" data-evc-component-type="RichTextContainer">
            <h5 className="evc-text t-152">
              {"AVAILABE IN SQUARE "}
              <br className="evc-text" />
              {"METRES ONLY"}
            </h5>
          </div>
        </div>
        <div className="evc-1mmzyd2" />
      </div>
      <div className="evc-lpslui">
        <div className="evc-14k5vmf">
          <div className="evc-z6ckyo">
            <div className="evc-1beea69" data-evc-component-type="RichTextContainer">
              <h5 className="evc-text t-153">
                {estate('riyadh-golf-city').pricingTiers![0]!.size}
              </h5>
            </div>
          </div>
          <div className="evc-1d66xig" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-166">
              <span className="evc-text t-167">
                {tierAmount('riyadh-golf-city', 0, 'price')}
              </span>
              <br className="evc-text" />
              {tierKind('riyadh-golf-city', 0, 'price')}
            </h2>
          </div>
          <div className="evc-1q2jf8g" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-166">
              <span className="evc-text t-167">
                {tierAmount('riyadh-golf-city', 0, 'deposit')}
              </span>
              <br className="evc-text" />
              {tierKind('riyadh-golf-city', 0, 'deposit')}
            </h2>
          </div>
        </div>
      </div>
      <div className="evc-xrbbpm">
        <div className="evc-1buyyx3">
          <div className="evc-zd5smd" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-166">
              <span className="evc-text t-167">
                {tierAmount('riyadh-golf-city', 1, 'price')}
              </span>
              <br className="evc-text" />
              {tierKind('riyadh-golf-city', 1, 'price')}
            </h2>
          </div>
          <div className="evc-9ozt16" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-166">
              <span className="evc-text t-167">
                {tierAmount('riyadh-golf-city', 1, 'deposit')}
                <br className="evc-text" />
              </span>
              {tierKind('riyadh-golf-city', 1, 'deposit')}
            </h2>
          </div>
          <div className="evc-1johkm0">
            <div className="evc-1mcx3wn" data-evc-component-type="RichTextContainer">
              <h5 className="evc-text t-153">
                {estate('riyadh-golf-city').pricingTiers![1]!.size}
              </h5>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-10l59yo">
        <div className="evc-17wvanr">
          <div className="evc-uo555x">
            <div className="evc-8p1glr" data-evc-component-type="RichTextContainer">
              <h5 className="evc-text t-153">
                {estate('riyadh-golf-city').pricingTiers![2]!.size}
              </h5>
            </div>
          </div>
          <div className="evc-12a47l9" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-166">
              <span className="evc-text t-167">
                {tierAmount('riyadh-golf-city', 2, 'price')}
                <br className="evc-text" />
              </span>
              {tierKind('riyadh-golf-city', 2, 'price')}
            </h2>
          </div>
          <div className="evc-14xqnh8" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-166">
              <span className="evc-text t-167">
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
