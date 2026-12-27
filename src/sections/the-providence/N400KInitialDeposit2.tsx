import { estate, tierAmount, tierKind } from '@/data/properties';
export function N400KInitialDeposit2() {
  return (
    <div className="evc-1rjm7c1">
      <div className="evc-1eizad6">
        <div className="evc-la9tzc" data-evc-component-type="RichTextContainer">
          <h5 className="evc-text t-152">
            AVAILABE IN SQUARE METRE
          </h5>
        </div>
        <div className="evc-1qw1ww3" />
      </div>
      <div className="evc-363gdh">
        <div className="evc-jcqae5">
          <div className="evc-2qoiqw">
            <div className="evc-1qsfxch" data-evc-component-type="RichTextContainer">
              <h5 className="evc-text t-153">
                {estate('the-providence').pricingTiers![0]!.size}
              </h5>
            </div>
          </div>
          <div className="evc-1os7xpz" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('the-providence', 0, 'price')}
              </span>
              <br className="evc-text" />
              {tierKind('the-providence', 0, 'price')}
            </h2>
          </div>
          <div className="evc-xw2etz" data-evc-component-type="RichTextContainer">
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
      <div className="evc-iu6zwa">
        <div className="evc-1stne8k">
          <div className="evc-11e8a57" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('the-providence', 1, 'price')}
              </span>
              <br className="evc-text" />
              {tierKind('the-providence', 1, 'price')}
            </h2>
          </div>
          <div className="evc-1a3h6id" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('the-providence', 1, 'deposit')}
              </span>
              <br className="evc-text" />
              {tierKind('the-providence', 1, 'deposit')}
            </h2>
          </div>
          <div className="evc-18hpcfw">
            <div className="evc-10p6v8e" data-evc-component-type="RichTextContainer">
              <h5 className="evc-text t-153">
                {estate('the-providence').pricingTiers![1]!.size}
              </h5>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-iozozd">
        <div className="evc-1s4m20q">
          <div className="evc-11n1pjp">
            <div className="evc-1rmotjy" data-evc-component-type="RichTextContainer">
              <h5 className="evc-text t-153">
                {estate('the-providence').pricingTiers![2]!.size}
              </h5>
            </div>
          </div>
          <div className="evc-219999" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('the-providence', 2, 'price')}
              </span>
              <br className="evc-text" />
              {tierKind('the-providence', 2, 'price')}
            </h2>
          </div>
          <div className="evc-1xznzkk" data-evc-component-type="RichTextContainer">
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
