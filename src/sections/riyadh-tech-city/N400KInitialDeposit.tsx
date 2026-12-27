import { estate, tierAmount, tierKind } from '@/data/properties';
export function N400KInitialDeposit() {
  return (
    <div className="evc-sugjos">
      <div className="evc-11rqdnz">
        <div className="evc-1os3i83" data-evc-component-type="RichTextContainer">
          <h5 className="evc-text t-152">
            AVAILABE IN SQUARE METRE
          </h5>
        </div>
        <div className="evc-4c5ldk" />
      </div>
      <div className="evc-1bo7opj">
        <div className="evc-x2hid">
          <div className="evc-8egak9">
            <div className="evc-8yxf73" data-evc-component-type="RichTextContainer">
              <h5 className="evc-text t-153">
                {estate('riyadh-tech-city').pricingTiers![0]!.size}
              </h5>
            </div>
          </div>
          <div className="evc-vt9pxe" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('riyadh-tech-city', 0, 'price')}
              </span>
              <br className="evc-text" />
              {tierKind('riyadh-tech-city', 0, 'price')}
            </h2>
          </div>
          <div className="evc-1cg55is" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('riyadh-tech-city', 0, 'deposit')}
              </span>
              <br className="evc-text" />
              {tierKind('riyadh-tech-city', 0, 'deposit')}
            </h2>
          </div>
        </div>
      </div>
      <div className="evc-1nzyi2a">
        <div className="evc-vhxhxl">
          <div className="evc-1b0t5qf" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('riyadh-tech-city', 1, 'price')}
              </span>
              <br className="evc-text" />
              {tierKind('riyadh-tech-city', 1, 'price')}
            </h2>
          </div>
          <div className="evc-1t4fc30" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('riyadh-tech-city', 1, 'deposit')}
              </span>
              <br className="evc-text" />
              {tierKind('riyadh-tech-city', 1, 'deposit')}
            </h2>
          </div>
          <div className="evc-q4f42p">
            <div className="evc-1o52n8w" data-evc-component-type="RichTextContainer">
              <h5 className="evc-text t-153">
                {estate('riyadh-tech-city').pricingTiers![1]!.size}
              </h5>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-1924psb">
        <div className="evc-15r35tj">
          <div className="evc-1l35xof">
            <div className="evc-av6vbl" data-evc-component-type="RichTextContainer">
              <h5 className="evc-text t-153">
                {estate('riyadh-tech-city').pricingTiers![2]!.size}
              </h5>
            </div>
          </div>
          <div className="evc-10lh37e" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
                {tierAmount('riyadh-tech-city', 2, 'price')}
              </span>
              <br className="evc-text" />
              {tierKind('riyadh-tech-city', 2, 'price')}
            </h2>
          </div>
          <div className="evc-1dt1roz" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-154">
              <span className="evc-text t-155">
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
