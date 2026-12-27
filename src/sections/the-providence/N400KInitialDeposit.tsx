import { estate, tierAmount, tierKind } from '@/data/properties';
export function N400KInitialDeposit() {
  return (
    <div className="evc-z6g79p">
      <div className="evc-yb83al">
        <div className="evc-o76zik" data-evc-component-type="RichTextContainer">
          <h5 className="evc-text t-152">
            AVAILABE IN SQUARE METRE
          </h5>
        </div>
        <div className="evc-14lwlpz" />
      </div>
      <div className="evc-1vd0560">
        <div className="evc-64m64n">
          <div className="evc-1rcxtrb">
            <div className="evc-jsn9gi" data-evc-component-type="RichTextContainer">
              <h5 className="evc-text t-153">
                {estate('the-providence').pricingTiers![0]!.size}
              </h5>
            </div>
          </div>
          <div className="evc-11ajf2q" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('the-providence', 0, 'price')}
              </span>
              <br className="evc-text" />
              {tierKind('the-providence', 0, 'price')}
            </h2>
          </div>
          <div className="evc-8xp935" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('the-providence', 0, 'deposit')}
              </span>
              <br className="evc-text" />
              {tierKind('the-providence', 0, 'deposit')}
            </h2>
          </div>
        </div>
      </div>
      <div className="evc-31a1sw">
        <div className="evc-gaeh0v">
          <div className="evc-1f6enj5" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('the-providence', 1, 'price')}
              </span>
              <br className="evc-text" />
              {tierKind('the-providence', 1, 'price')}
            </h2>
          </div>
          <div className="evc-1t5fo1r" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('the-providence', 1, 'deposit')}
              </span>
              <br className="evc-text" />
              {tierKind('the-providence', 1, 'deposit')}
            </h2>
          </div>
          <div className="evc-miyw74">
            <div className="evc-e278r3" data-evc-component-type="RichTextContainer">
              <h5 className="evc-text t-153">
                {estate('the-providence').pricingTiers![1]!.size}
              </h5>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-176tga1">
        <div className="evc-1hddtrj">
          <div className="evc-cvqvdp">
            <div className="evc-1oaz67e" data-evc-component-type="RichTextContainer">
              <h5 className="evc-text t-153">
                {estate('the-providence').pricingTiers![2]!.size}
              </h5>
            </div>
          </div>
          <div className="evc-vsnvf1" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('the-providence', 2, 'price')}
              </span>
              <br className="evc-text" />
              {tierKind('the-providence', 2, 'price')}
            </h2>
          </div>
          <div className="evc-m7w8gv" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('the-providence', 2, 'deposit')}
              </span>
              <br className="evc-text" />
              {tierKind('the-providence', 2, 'deposit')}
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}
