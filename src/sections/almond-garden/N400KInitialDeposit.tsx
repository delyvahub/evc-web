import { estate, tierAmount, tierKind } from '@/data/properties';
export function N400KInitialDeposit() {
  return (
    <div className="evc-1fpjiu9">
      <div className="evc-pcb2mn">
        <div className="evc-1495tyb" data-evc-component-type="RichTextContainer">
          <h5 className="evc-text t-152">
            AVAILABE IN SQUARE METRE
          </h5>
        </div>
        <div className="evc-r1fx4q" />
      </div>
      <div className="evc-iocvsc">
        <div className="evc-vmli9k">
          <div className="evc-xe59o">
            <div className="evc-2dsfgw" data-evc-component-type="RichTextContainer">
              <h5 className="evc-text t-153">
                {estate('almond-garden').pricingTiers![0]!.size}
              </h5>
            </div>
          </div>
          <div className="evc-1suradc" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('almond-garden', 0, 'price')}
              </span>
              <br className="evc-text" />
              {tierKind('almond-garden', 0, 'price')}
            </h2>
          </div>
          <div className="evc-hl7pkz" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('almond-garden', 0, 'deposit')}
              </span>
              <br className="evc-text" />
              {tierKind('almond-garden', 0, 'deposit')}
            </h2>
          </div>
        </div>
      </div>
      <div className="evc-1gvx3vr">
        <div className="evc-vnkc2d">
          <div className="evc-69boz9" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('almond-garden', 1, 'price')}
              </span>
              <br className="evc-text" />
              {tierKind('almond-garden', 1, 'price')}
            </h2>
          </div>
          <div className="evc-nzjphq" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('almond-garden', 1, 'deposit')}
              </span>
              <br className="evc-text" />
              {tierKind('almond-garden', 1, 'deposit')}
            </h2>
          </div>
          <div className="evc-16asq92">
            <div className="evc-wbrt0" data-evc-component-type="RichTextContainer">
              <h5 className="evc-text t-153">
                {estate('almond-garden').pricingTiers![1]!.size}
              </h5>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-12s9nos">
        <div className="evc-1ol2p2x">
          <div className="evc-bi99b0">
            <div className="evc-yts0an" data-evc-component-type="RichTextContainer">
              <h5 className="evc-text t-153">
                {estate('almond-garden').pricingTiers![2]!.size}
              </h5>
            </div>
          </div>
          <div className="evc-ii47sg" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('almond-garden', 2, 'price')}
              </span>
              <br className="evc-text" />
              {tierKind('almond-garden', 2, 'price')}
            </h2>
          </div>
          <div className="evc-1r9pvi7" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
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
