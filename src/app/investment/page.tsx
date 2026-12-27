import { EditorialFrame } from '@/components/editorial/EditorialFrame';
import { InspectionWalk } from '@/components/editorial/InspectionWalk';
import { PayChecklist } from '@/components/editorial/PayChecklist';
import { PlotLedger } from '@/components/editorial/PlotLedger';
import { TitleExplorer } from '@/components/editorial/TitleExplorer';
import { Img } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  path: '/investment',
  title: 'Invest in land in Nigeria | EVC',
  description: 'Compare EVC estates by price, location and title, and learn what to check before you pay for land.'
});

export default function InvestmentPage() {
  return (
    <EditorialFrame>
      <div className="ed">
        <header className="ed-hero ed-hero-split">
          <div>
          <h1>
            Buy the ground <em>with your eyes open.</em>
          </h1>
          <p>Our estates side by side: what each costs, where it is and its title.</p>
            <SiteLink className="ed-button" href="/book-inspection">
              Book Inspection
            </SiteLink>
          </div>
          <div className="ed-hero-image">
            <Img src="/images/estates/capital-gardens/roads.jpg" width={1200} height={1400} sizes="(max-width: 767px) 100vw, 500px" alt="Planned estate roads and marked plots" lazy={false} />
          </div>
        </header>

        <section className="ed-section">
          <h2>What your budget reaches</h2>
          <p className="ed-lead">Prices are for the plot size shown. Each project page lists the other sizes and payment plans.</p>
          <PlotLedger />
        </section>

        <section className="ed-section">
          <h2>Five steps, in this order</h2>
          <InspectionWalk />
        </section>

        <section className="ed-section">
          <h2>Read the title before the price</h2>
          <p className="ed-lead">The words on a land listing mean different things. This is general guidance, not legal advice.</p>
          <TitleExplorer />
          <SiteLink className="ed-more" href="/evc-blog/land-title-documents">
            Read the full guide
          </SiteLink>
        </section>

        <section className="ed-section">
          <h2>Before you pay, tick these</h2>
          <PayChecklist />
        </section>

        <section className="ed-close">
          <h2>See it before you buy it</h2>
          <p>Land values can rise or fall, and no return is guaranteed. An inspection is the best first decision you can make.</p>
          <SiteLink className="ed-button" href="/book-inspection">
            Book Inspection
          </SiteLink>
        </section>
      </div>
    </EditorialFrame>
  );
}
