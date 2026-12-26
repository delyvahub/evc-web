import { SiteLink } from '@/components/site/SiteLink';
import { WeAreACompany } from './footer/WeAreACompany';
import { WeAreACompany2 } from './footer/WeAreACompany2';
import { WeAreACompany3 } from './footer/WeAreACompany3';

export function SiteFooter({ layout }: { layout: 'desktop' | 'tablet' | 'phone' }) {
  if (layout === 'phone') return <PhoneFooter />;
  if (layout === 'tablet') return <TabletFooter />;
  return <DesktopFooter />;
}

function DesktopFooter() {
  return (
    <footer
      className="evc-VBROR evc-MGvZv evc-IHr1j evc-lkz044 evc-v-lkz044 t-383"
      style={{ backgroundColor: 'var(--token-cae45f31-57d3-43fb-a70c-d1a24f53e8a5, rgb(33, 40, 59))', width: '100%' }}
      data-border="true"
    >
      <WeAreACompany />
      <div className="evc-hv9af5 t-406" data-border="true">
        <div className="evc-1secfb0 t-407" data-evc-component-type="RichTextContainer">
          <p className="evc-text t-408">
            {"© 2026 EVCng  ||  All Rights Reserved"}
          </p>
        </div>
        <div className="evc-etfxfo t-409" data-evc-component-type="RichTextContainer">
          <p className="evc-text t-410">
            <SiteLink className="evc-text evc-styles-preset-zyszi5" href="/privacy-policy">
              {"Privacy Policy, Terms & Conditions"}
            </SiteLink>
          </p>
        </div>
        <div className="evc-b41ms3" />
      </div>
    </footer>
  );
}

function PhoneFooter() {
  return (
    <footer
      className="evc-VBROR evc-MGvZv evc-IHr1j evc-lkz044 evc-v-12zkjhk t-383"
      style={{ backgroundColor: 'var(--token-cae45f31-57d3-43fb-a70c-d1a24f53e8a5, rgb(33, 40, 59))', width: '100%' }}
      data-border="true"
    >
      <WeAreACompany2 />
      <div className="evc-hv9af5 t-406" data-border="true">
        <div className="evc-1secfb0 t-413" data-evc-component-type="RichTextContainer">
          <p className="evc-text t-414">
            © 2026 EVCng, All Rights Reserved
          </p>
        </div>
        <div className="evc-etfxfo t-389" data-evc-component-type="RichTextContainer">
          <p className="evc-text t-414">
            <SiteLink className="evc-text evc-styles-preset-zyszi5" href="/privacy-policy">
              {"Privacy Policy & Terms"}
            </SiteLink>
          </p>
        </div>
      </div>
    </footer>
  );
}

function TabletFooter() {
  return (
    <footer
      className="evc-VBROR evc-MGvZv evc-IHr1j evc-lkz044 evc-v-grq2iz t-383"
      style={{ backgroundColor: 'var(--token-cae45f31-57d3-43fb-a70c-d1a24f53e8a5, rgb(33, 40, 59))', width: '100%' }}
      data-border="true"
    >
      <WeAreACompany3 />
      <div className="evc-hv9af5 t-406" data-border="true">
        <div className="evc-1secfb0 t-407" data-evc-component-type="RichTextContainer">
          <p className="evc-text t-408">
            {"© 2026 EVCng  ||  All Rights Reserved"}
          </p>
        </div>
        <div className="evc-etfxfo t-409" data-evc-component-type="RichTextContainer">
          <p className="evc-text t-410">
            <SiteLink className="evc-text evc-styles-preset-zyszi5" href="/privacy-policy">
              {"Privacy Policy, Terms & Conditions"}
            </SiteLink>
          </p>
        </div>
        <div className="evc-b41ms3" />
      </div>
    </footer>
  );
}
