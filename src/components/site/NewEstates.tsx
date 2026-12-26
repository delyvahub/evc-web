import { getPropertiesBySlugs, type EstateProperty } from '@/data/properties';
import { Img } from './Img';
import { SiteLink } from './SiteLink';

const NEW_SLUGS = ['capital-gardens', 'grandville'];

export function EstateCard({ property }: { property: EstateProperty }) {
  return (
    <article className={`estate-card estate--${property.slug}`}>
      <div className="estate-card-image">
        <Img src={property.cardImage} width={900} height={600} sizes="(max-width: 767px) 100vw, 548px" alt={property.name} />
        <span className={property.status === 'Sold Out' ? 'estate-card-badge is-sold' : 'estate-card-badge'}>{property.status}</span>
        <h3>{property.name}</h3>
      </div>
      <div className="estate-card-panel">
        <p>{property.shortLocation}</p>
        <SiteLink className="estate-button" href={`/${property.slug}`}>
          View Project
        </SiteLink>
      </div>
    </article>
  );
}

export function NewEstates() {
  return (
    <section className="estate estate-new">
      <h2>New in Abuja</h2>
      <div className="estate-cards">
        {getPropertiesBySlugs(NEW_SLUGS).map((property) => (
          <EstateCard key={property.slug} property={property} />
        ))}
      </div>
    </section>
  );
}
