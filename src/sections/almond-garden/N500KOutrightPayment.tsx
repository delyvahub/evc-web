import { estate, tierAmount, tierKind } from '@/data/properties';
export function N500KOutrightPayment() {
  return (
    <div className="evc-rogc0q">
      <div className="evc-2y1cx4">
        <div className="ssr-variant hidden-153uqbc">
          <div className="evc-et7mhl" data-evc-component-type="RichTextContainer">
            <h5 className="evc-text t-152">
              AVAILABE IN SQUARE METRES
            </h5>
          </div>
        </div>
        <div className="ssr-variant hidden-1wn0w5g hidden-1eqehmd hidden-tsj167">
          <div className="evc-et7mhl" data-evc-component-type="RichTextContainer">
            <h5 className="evc-text t-152">
              {"AVAILABE IN SQUARE "}
              <br className="evc-text" />
              {"METRE"}
            </h5>
          </div>
        </div>
        <div className="evc-1ch694g" />
      </div>
      <div className="evc-sjpixf">
        <div className="evc-1lpctqf">
          <div className="evc-1ggqduc">
            <div className="evc-1whaqre" data-evc-component-type="RichTextContainer">
              <h5 className="evc-text t-153">
                {estate('almond-garden').pricingTiers![0]!.size}
              </h5>
            </div>
          </div>
          <div className="evc-1d4ijns" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-166">
              <span className="evc-text t-167">
                {tierAmount('almond-garden', 0, 'price')}
              </span>
              <br className="evc-text" />
              {tierKind('almond-garden', 0, 'price')}
            </h2>
          </div>
          <div className="evc-dmw1ox" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-166">
              <span className="evc-text t-167">
                {tierAmount('almond-garden', 0, 'deposit')}
              </span>
              <br className="evc-text" />
              {tierKind('almond-garden', 0, 'deposit')}
            </h2>
          </div>
        </div>
      </div>
      <div className="evc-qq2r3o">
        <div className="evc-j4pci3">
          <div className="evc-2spo4d" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-166">
              <span className="evc-text t-167">
                {tierAmount('almond-garden', 1, 'price')}
              </span>
              <br className="evc-text" />
              {tierKind('almond-garden', 1, 'price')}
            </h2>
          </div>
          <div className="evc-1kuaiam" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-166">
              <span className="evc-text t-167">
                {tierAmount('almond-garden', 1, 'deposit')}
              </span>
              <span className="evc-text t-167">
                <br className="evc-text" />
              </span>
              {tierKind('almond-garden', 1, 'deposit')}
            </h2>
          </div>
          <div className="evc-gi17d8">
            <div className="evc-1c8lynv" data-evc-component-type="RichTextContainer">
              <h5 className="evc-text t-153">
                {estate('almond-garden').pricingTiers![1]!.size}
              </h5>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-10zegot">
        <div className="evc-1ln6lh5">
          <div className="evc-owrq19">
            <div className="evc-1m2zcb5" data-evc-component-type="RichTextContainer">
              <h5 className="evc-text t-153">
                {estate('almond-garden').pricingTiers![2]!.size}
              </h5>
            </div>
          </div>
          <div className="evc-14yrb3b" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-166">
              <span className="evc-text t-167">
                {tierAmount('almond-garden', 2, 'price')}
                <br className="evc-text" />
              </span>
              {tierKind('almond-garden', 2, 'price')}
            </h2>
          </div>
          <div className="evc-18erv0s" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-166">
              <span className="evc-text t-167">
                {tierAmount('almond-garden', 2, 'deposit')}
              </span>
              <br className="evc-text" />
              {tierKind('almond-garden', 2, 'deposit')}
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}
