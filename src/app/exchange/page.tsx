import { PageShell } from '@/components/site/PageShell';
import { pageMetadata } from '@/lib/metadata';
import { BuySellAndList3 } from '@/sections/exchange/BuySellAndList3';
import { InvestSmartlyWithEVC } from '@/sections/exchange/InvestSmartlyWithEVC';
import '@/styles/pages/exchange.css';

export const metadata = pageMetadata({
  path: '/exchange',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export default function ExchangePage() {
  return (
    <PageShell className="evc-QJ0GW evc-sgyDy evc-dBYaX evc-upT66 evc-xst72p" background="var(--bg-eae8e1, var(--token-f0989dd8-6b42-4981-882e-6f9fe7f602ce, rgb(234, 232, 225)))">
      <BuySellAndList3 />
      <InvestSmartlyWithEVC />
    </PageShell>
  );
}
