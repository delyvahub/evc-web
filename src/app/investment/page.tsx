import { EditorialFrame } from '@/components/editorial/EditorialFrame';
import { PlotLedger } from '@/components/editorial/PlotLedger';
import { Img } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  path: '/investment',
  title: 'Invest in land in Nigeria | EVC',
  description: 'Compare EVC estates by price, location and title, and learn what to check before you pay for land.'
});

const STEPS = [
  ['Shortlist', 'Pick two or three estates that fit your budget and the reason you are buying: to build, to farm or to hold.'],
  ['Inspect', 'Walk the land, or send someone you trust. Confirm the plot you are being offered.'],
  ['Verify', 'Ask for the title document and check it with the authority that issued it, with your own lawyer.'],
  ['Pay the company', 'Pay only into an account in EVC’s name, never to a person, and keep every receipt.'],
  ['Collect your papers', 'Follow up until your allocation and transfer documents are in your hands.']
];

const TITLES = [
  ['Certificate of Occupancy (C of O)', 'Issued by the state Governor, or the Minister in the FCT. It records a statutory right to occupy for a stated term.'],
  ['C of O in view', 'The certificate has not been issued yet. Ask what stage the application is at and see proof of it.'],
  ['Right of Occupancy (R of O)', 'The grant that comes before a certificate. In the FCT, ask whether an Area Council grant has been regularised.'],
  ['Registered survey', 'A plan by a licensed surveyor showing exactly where the land is. It identifies the land; it does not prove ownership by itself.'],
  ['Deed of assignment', 'The document that transfers the seller’s interest to you. Register it and obtain the required consent.']
];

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
          <ol className="ed-path">
            {STEPS.map(([name, text]) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="ed-section ed-split">
          <div>
            <h2>Read the title before the price</h2>
            <p className="ed-lead">The words on a land listing mean different things. This is general guidance, not legal advice.</p>
            <SiteLink className="ed-more" href="/evc-blog/land-title-documents">
              Read the full guide
            </SiteLink>
          </div>
          <div className="ed-terms">
            {TITLES.map(([name, text]) => (
              <details key={name} open={name === TITLES[0]![0]}>
                <summary>{name}</summary>
                <p>{text}</p>
              </details>
            ))}
          </div>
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
