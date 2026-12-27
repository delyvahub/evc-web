import { planAmount, estate } from '@/data/properties';
export function COfO() {
  return (
    <div className="evc-u2ebu9">
      <div className="evc-114w6t1">
        <div className="evc-12ruy3n" data-border="true">
          <div className="evc-1tbvpwk" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-198">
              {estate('broadway-residentials').paymentPlanGroups![0]!.label}
            </p>
          </div>
        </div>
        <div className="evc-fk7g0p" data-border="true">
          <div className="ssr-variant hidden-auq9s0">
            <div className="evc-17l7gwu" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-199">
                {"Room & Parlor Studio Apartment   —    "}{planAmount('broadway-residentials', 0, 0)}
                <br className="evc-text" />
                {"2 Bedroom Flat                                —    "}{planAmount('broadway-residentials', 0, 1)}
                <br className="evc-text" />
                {"3 Bedroom Flat                                —    "}{planAmount('broadway-residentials', 0, 2)}
              </p>
              <p className="evc-text t-199">
                <br className="evc-text trailing-break" />
              </p>
              <p className="evc-text t-200">
                {estate('broadway-residentials').paymentPlanGroups![0]!.initialDeposit}
              </p>
            </div>
          </div>
          <div className="ssr-variant hidden-1nqb9nv hidden-ks9wof hidden-az4c1j">
            <div className="evc-17l7gwu" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-201">
                {"Room & Parlor "}
              </p>
              <p className="evc-text t-199">
                <span className="evc-text t-202">
                  Studio Apartment
                </span>
                {"    —    "}{planAmount('broadway-residentials', 0, 0)}
              </p>
              <p className="evc-text t-199">
                <br className="evc-text" />
                <span className="evc-text t-202">
                  {"2 Bedroom Flat "}
                </span>
                {"       —    "}{planAmount('broadway-residentials', 0, 1)}
              </p>
              <p className="evc-text t-199">
                <br className="evc-text" />
                <span className="evc-text t-202">
                  {"3 Bedroom Flat   "}
                </span>
                {"     —    "}{planAmount('broadway-residentials', 0, 2)}
              </p>
              <p className="evc-text t-199">
                <br className="evc-text trailing-break" />
              </p>
              <p className="evc-text t-200">
                {estate('broadway-residentials').paymentPlanGroups![0]!.initialDeposit}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-1n4oi2">
        <div className="evc-1kxby6y" data-border="true">
          <div className="evc-1wwqiqf" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-198">
              {estate('broadway-residentials').paymentPlanGroups![1]!.label}
            </p>
          </div>
        </div>
        <div className="evc-1abj9mu" data-border="true">
          <div className="evc-g9qxph" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-125">
              {estate('broadway-residentials').paymentPlanGroups![1]!.items[0]!}
              <br className="evc-text" />
              <br className="evc-text" />
              {estate('broadway-residentials').paymentPlanGroups![1]!.items[1]!}
            </p>
            <p className="evc-text t-125">
              <br className="evc-text trailing-break" />
            </p>
            <p className="evc-text t-203">
              {estate('broadway-residentials').paymentPlanGroups![1]!.initialDeposit}
            </p>
          </div>
        </div>
      </div>
      <div className="evc-1oo0ux">
        <div className="evc-16f7fny">
          <div className="evc-14twpvw" data-evc-component-type="RichTextContainer">
            <h5 className="evc-text evc-styles-preset-r2umpg t-23">
              Title
            </h5>
          </div>
          <div className="ssr-variant hidden-auq9s0">
            <div className="evc-z3tlqn" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-204">
                {estate('broadway-residentials').titleDocument}
              </h2>
            </div>
          </div>
          <div className="ssr-variant hidden-1nqb9nv hidden-ks9wof hidden-az4c1j">
            <div className="evc-z3tlqn" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-205">
                {estate('broadway-residentials').titleDocument}
              </h2>
            </div>
          </div>
        </div>
        <div className="evc-1vcxpep">
          <div className="evc-1q0rp72" data-evc-component-type="RichTextContainer">
            <h5 className="evc-text evc-styles-preset-r2umpg t-23">
              Location
            </h5>
          </div>
          <div className="ssr-variant hidden-auq9s0">
            <div className="evc-9g9wge" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-204">
                {"Malete, Kwara State "}
                <br className="evc-text" />
                {"University."}
              </h2>
            </div>
          </div>
          <div className="ssr-variant hidden-1nqb9nv hidden-ks9wof hidden-az4c1j">
            <div className="evc-9g9wge" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-206">
                <span className="evc-text t-207">
                  {"Malete, Kwara State "}
                </span>
                <span className="evc-text t-207">
                  <br className="evc-text" />
                </span>
                <span className="evc-text t-207">
                  University.
                </span>
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
