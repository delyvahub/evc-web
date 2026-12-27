import { estate } from '@/data/properties';
/**
 * Designed banner slides for the project slider, in the layout of the Broadway banners.
 * Everything is sized in container units, so a slide scales like a picture.
 */
interface Banner {
  logo: string;
  location: string;
  title: string;
  headline: string;
  /** Lead picture of the brand column, then the headline column. */
  cover: [string, string];
  offer: { heading: string; pills: string[]; chips: string[]; features: string[] };
  /** Two-column slides: a picture beside a heading and rows. */
  slides: { image: string; heading: string; pills: string[]; note: string }[];
}

const BANNERS: Record<string, Banner> = {
  'capital-gardens': {
    logo: '/images/estates/capital-gardens/logo.png',
    location: estate('capital-gardens').location,
    title: estate('capital-gardens').titleDocument,
    headline: estate('capital-gardens').tagline,
    cover: ['/images/estates/capital-gardens/gate-house.jpg', '/images/estates/capital-gardens/homes.jpg'],
    offer: {
      heading: `${estate('capital-gardens').name} is Available in`,
      pills: estate('capital-gardens').paymentPlanGroups![0]!.items.map((line) => `${line.split(' —')[0]} Plots`),
      chips: ['Homes', 'Investment'],
      features: ['Gate house', '24-hour security', 'Perimeter fencing', 'Green spaces']
    },
    slides: [
      {
        image: '/images/estates/capital-gardens/roads.jpg',
        heading: 'Planned Infrastructure',
        pills: ['Road network', 'Power and street lights', 'Efficient drainage'],
        note: 'Estate amenities are planned.'
      },
      {
        image: '/images/estates/capital-gardens/plots.jpg',
        heading: 'A Planned Community',
        pills: ['Green spaces', 'Commercial area', 'Recreational centres'],
        note: 'The final layout is confirmed on site.'
      }
    ]
  },
  grandville: {
    logo: '/images/estates/grandville/logo.png',
    location: estate('grandville').location,
    title: 'FCDA approved',
    headline: 'Where art meets everyday living.',
    cover: ['/images/estates/grandville/gate.jpg', '/images/estates/grandville/detached.jpg'],
    offer: {
      heading: `${estate('grandville').name} is Available in`,
      pills: ['Semi-Detached Homes', 'Fully Detached Homes'],
      chips: ['Idu', 'Abuja'],
      features: ['With the National Gallery of Art', 'FCDA approved']
    },
    slides: [
      {
        image: '/images/estates/grandville/semi.jpg',
        heading: 'Homes to Grow Into',
        pills: ['Semi-Detached', 'Fully Detached'],
        note: 'Ask our team about current pricing and payment plans.'
      },
      {
        image: '/images/estates/grandville/station.jpg',
        heading: 'Connected at Idu',
        pills: [estate('grandville').location, 'Idu train station area'],
        note: 'Ask our team to arrange an inspection.'
      }
    ]
  }
};

function Pills({ heading, pills }: { heading: string; pills: string[] }) {
  return (
    <>
      <p className="bn-heading">{heading}</p>
      {pills.map((pill) => (
        <p className="bn-pill" key={pill}>
          {pill}
        </p>
      ))}
    </>
  );
}

/** The slides for one project, as an array so the slideshow counts each of them. */
export function estateBanners(slug: string) {
  const b = BANNERS[slug];
  if (!b) return [];
  return [
    <div className="bn" key="cover">
      <div className="bn-grid bn-cover">
        <div className="bn-brand" style={{ backgroundImage: `linear-gradient(#cfe6fb 0%, #cfe6fb 48%, rgba(207, 230, 251, 0) 68%, rgba(0, 0, 0, 0.85) 100%), url(${b.cover[0]})` }}>
          <img src={b.logo} alt="" />
          <span className="bn-tag">{b.location}</span>
          <span className="bn-tag">Title - {b.title}</span>
        </div>
        <div className="bn-photo" style={{ backgroundImage: `linear-gradient(200deg, var(--bn-wash) 0%, rgba(255, 255, 255, 0.5) 30%, rgba(255, 255, 255, 0) 50%), url(${b.cover[1]})` }}>
          <p>{b.headline}</p>
        </div>
        <div className="bn-offer">
          <Pills heading={b.offer.heading} pills={b.offer.pills} />
          <div className="bn-chips">
            {b.offer.chips.map((chip) => (
              <span key={chip}>{chip}</span>
            ))}
          </div>
          <p className="bn-kicker">Estate Features</p>
          <ul className="bn-features">
            {b.offer.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>,
    ...b.slides.map((slide) => (
      <div className="bn" key={slide.heading}>
        <div className="bn-grid bn-split">
          <div className="bn-photo" style={{ backgroundImage: `url(${slide.image})` }} />
          <div className="bn-offer">
            <img src={b.logo} alt="" />
            <Pills heading={slide.heading} pills={slide.pills} />
            <p className="bn-note">{slide.note}</p>
          </div>
        </div>
      </div>
    ))
  ];
}
