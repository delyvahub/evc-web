import { estate } from '@/data/properties';
import { BuildStages } from '@/components/editorial/BuildStages';
import { EditorialFrame } from '@/components/editorial/EditorialFrame';
import { Img } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';
import { pageMetadata } from '@/lib/metadata';
import { Media } from '@/sections/build-projects/Media';
import '@/styles/pages/build-projects.css';

export const metadata = pageMetadata({
  path: '/build-projects',
  title: 'Build with EVC: design and construction in Nigeria',
  description: 'Planning, design, engineering, construction, operation and maintenance of buildings and infrastructure.'
});

const HOMES = [
  { name: 'Semi-detached home', place: `${estate('grandville').name}, Idu`, image: '/images/estates/grandville/semi.jpg', href: '/grandville' },
  { name: 'Estate homes', place: `${estate('capital-gardens').name}, Kuje`, image: '/images/estates/capital-gardens/homes.jpg', href: '/capital-gardens' },
  { name: 'Detached home', place: `${estate('grandville').name}, Idu`, image: '/images/estates/grandville/detached.jpg', href: '/grandville' }
];

export default function BuildProjectsPage() {
  return (
    <EditorialFrame>
      <div className="ed">
        <header className="ed-hero">
          <h1>
            From an empty plot <em>to a lit window.</em>
          </h1>
          <p>EVC plans, designs, engineers, builds, runs and maintains buildings and infrastructure across Nigeria.</p>
        </header>
      </div>
      <Media />
      <div className="ed">
        <section className="ed-section">
          <h2>How your building comes together</h2>
          <p className="ed-lead">Scroll, and watch the drawing fill in as each stage is reached.</p>
          <BuildStages />
        </section>

        <section className="ed-section">
          <h2>Homes in our current estates</h2>
          <div className="ed-grid">
            {HOMES.map((home) => (
              <SiteLink className="ed-card" key={home.name} href={home.href}>
                <span className="ed-card-image">
                  <Img src={home.image} width={900} height={1100} sizes="(max-width: 767px) 100vw, 360px" alt={home.name} />
                </span>
                <strong>{home.name}</strong>
                <small>{home.place}</small>
              </SiteLink>
            ))}
          </div>
        </section>

        <section className="ed-close">
          <h2>Tell us what you want to build</h2>
          <p>Share your location, the kind of building and a budget range, and we will take it from there.</p>
          <SiteLink className="ed-button" href="/contact">
            Contact Us
          </SiteLink>
        </section>
      </div>
    </EditorialFrame>
  );
}
