import { getPropertiesBySlugs, type EstateProperty } from '@/data/properties';
import { Img } from './Img';
import { EstateCard } from './NewEstates';
import { SiteLink } from './SiteLink';

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="estate-row">
      <h2>{title}</h2>
      <ul className="estate-tags">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

/** A project page built from the property data. */
export function EstatePage({ property }: { property: EstateProperty }) {
  const [lead, ...gallery] = property.galleryImages;
  return (
    <div className={`estate estate--${property.slug}`}>
      <SiteLink className="estate-back" href="/portfolio">
        ← Back to Portfolio
      </SiteLink>
      <header className="estate-head">
        <div>
          <h1>{property.name}</h1>
          <p>{property.location}</p>
          <p className="estate-meta">
            <span>{property.category}</span>
            <span>{property.titleDocument}</span>
            <span className="estate-open">{property.status}</span>
          </p>
        </div>
        <div className="estate-price">
          <strong>{property.priceHighlight}</strong>
          <span>{property.priceUnit}</span>
        </div>
      </header>

      <div className="estate-gallery">
        <div className="estate-lead">
          <Img src={lead!} width={1800} height={1100} sizes="(max-width: 1120px) 100vw, 1120px" alt={property.name} lazy={false} />
        </div>
        {gallery.map((src) => (
          <div key={src}>
            <Img src={src} width={900} height={600} sizes="(max-width: 767px) 100vw, 373px" alt={property.name} />
          </div>
        ))}
      </div>

      <div className="estate-actions">
        {property.brochure && (
          <a className="estate-ghost" href={property.brochure} target="_blank" rel="noopener">
            Download Brochure
          </a>
        )}
        <SiteLink className="estate-ghost" href="/book-inspection">
          Book Inspection
        </SiteLink>
        <a className="estate-button" href="https://marketplace.evcng.com/shop" target="_blank" rel="noopener">
          Purchase
        </a>
      </div>

      <section className="estate-row">
        <h2>Description</h2>
        <div>
          <p className="estate-tagline">{property.tagline}</p>
          {property.descriptionParagraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </section>

      <section className="estate-row">
        <h2>Available Payment Plan</h2>
        <div className="estate-plans">
          {property.paymentPlanGroups?.map((group) => (
            <div key={group.label} className="estate-panel">
              <h3>{group.label}</h3>
              {group.items.map((item) => (
                <p key={item}>{item}</p>
              ))}
              {group.initialDeposit && <p className="estate-deposit">{group.initialDeposit}</p>}
            </div>
          ))}
          <p className="estate-note">Prices as at December 2026 and subject to confirmation.</p>
        </div>
      </section>

      <section className="estate-row">
        <h2>The Location</h2>
        <div>
          {property.locationDescription.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </section>

      <List title="Estate Features" items={property.features} />
      {property.documents && <List title="Documents to be received" items={property.documents} />}

      <section className="estate-more">
        <h2>Other Trending Properties</h2>
        <div className="estate-cards">
          {getPropertiesBySlugs(property.relatedSlugs).map((related) => (
            <EstateCard key={related.slug} property={related} />
          ))}
        </div>
      </section>
    </div>
  );
}
