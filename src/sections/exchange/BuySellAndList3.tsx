import { Icon } from '@/components/site/Icon';
import { SiteLink } from '@/components/site/SiteLink';
import { BuySellAndList2 } from './BuySellAndList2';

export function BuySellAndList3() {
  return (
    <div className="evc-1ofrrpv">
      <div className="evc-45ofjr">
        <BuySellAndList2 />
        <div className="evc-9mw9b4">
          <div className="evc-1szf2pw" data-evc-component-type="RichTextContainer">
            <h1 className="evc-text t-291">
              Log In
            </h1>
          </div>
          <div className="evc-1j0gw48" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-292">
              Welcome back to EVC
            </h2>
          </div>
          <div className="evc-jppgea" data-evc-component-type="RichTextContainer">
            <h1 className="evc-text t-293">
              Email*
            </h1>
          </div>
          <div className="evc-28p764" data-border="true">
            <div
              className="evc-ied7u4"
              style={{ imageRendering: 'pixelated', flexShrink: 0, fill: 'var(--fg-000000, rgba(0,0,0,1))', color: 'var(--fg-000000, rgba(0,0,0,1))' }}
              aria-hidden="true"
            >
              <div className="svgContainer" style={{ width: '100%', height: '100%', aspectRatio: 'inherit' }}>
                <Icon name="icon10" />
              </div>
            </div>
          </div>
          <div className="evc-1b493d4" data-evc-component-type="RichTextContainer">
            <h1 className="evc-text t-293">
              Password*
            </h1>
          </div>
          <div className="evc-c6gs44" data-border="true">
            <div
              className="evc-s68w3t"
              style={{ imageRendering: 'pixelated', flexShrink: 0, fill: 'var(--fg-000000, rgba(0,0,0,1))', color: 'var(--fg-000000, rgba(0,0,0,1))' }}
              aria-hidden="true"
            >
              <div className="svgContainer" style={{ width: '100%', height: '100%', aspectRatio: 'inherit' }}>
                <Icon name="icon11" />
              </div>
            </div>
            <div
              className="evc-1l5qv9h"
              style={{ imageRendering: 'pixelated', flexShrink: 0, fill: 'var(--fg-000000, rgba(0,0,0,1))', color: 'var(--fg-000000, rgba(0,0,0,1))' }}
              aria-hidden="true"
            >
              <div className="svgContainer" style={{ width: '100%', height: '100%', aspectRatio: 'inherit' }}>
                <Icon name="icon12" />
              </div>
            </div>
          </div>
          <div className="evc-10vd4ma" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-294">
              Forgot Password?
            </p>
          </div>
          <div className="evc-1v3fk7y" data-border="true" />
          <div className="evc-1fo7n20" data-border="true">
            <div
              className="evc-1ntcmnd"
              style={{ imageRendering: 'pixelated', flexShrink: 0, fill: 'var(--fg-000000, rgba(0,0,0,1))', color: 'var(--fg-000000, rgba(0,0,0,1))' }}
              aria-hidden="true"
            >
              <div className="svgContainer" style={{ width: '100%', height: '100%', aspectRatio: 'inherit' }}>
                <Icon name="icon13" />
              </div>
            </div>
          </div>
          <div
            className="evc-6dybgy"
            style={{ transform: 'translateX(-50%)' }}
            data-evc-component-type="RichTextContainer"
          >
            <h2 className="evc-text t-295">
              {"Don't have an account? "}
              <SiteLink className="evc-text" href="https://app.loubby.ai/onboarding/create-account">
                Sign up
              </SiteLink>
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}
