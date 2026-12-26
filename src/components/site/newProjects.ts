/** The newest projects, shown first in the large trending cards. */
export interface CardProject {
  href: string;
  name: string;
  tagline: string;
  location: string;
  image: string;
  /** Second picture on the wide card; must differ from image. */
  detailImage: string;
  tags: [string, string, string];
  /** Card and tag colours from the project palette (styles/estate.css). */
  background: string;
  accent: string;
  titleColor: string;
}

export const NEW_PROJECTS: CardProject[] = [
  {
    href: '/capital-gardens',
    name: 'Capital Gardens',
    tagline: '“Capital Gardens” is where the ambition of the city meets the calm of green living. Planned roads, drainage, power, security and green spaces give Nigerians at home and abroad land in the FCT that they can build on and grow with.',
    location: 'Kuje, Abuja.',
    image: '/images/estates/capital-gardens/gate-house.jpg',
    detailImage: '/images/estates/capital-gardens/homes.jpg',
    tags: ['300, 450 and 600 SQM plots', '30% initial deposit', 'Area Council R of O'],
    background: 'var(--cg-bg)',
    accent: 'var(--cg-chip)',
    titleColor: 'var(--cg-title)'
  },
  {
    href: '/grandville',
    name: 'Grandville Estate',
    tagline: '“Grandville” brings art and everyday living to one address. Created with the National Gallery of Art in Idu, Abuja, its semi-detached and fully detached homes offer families an FCDA-approved place to belong and to invest with confidence.',
    location: 'Idu, Abuja.',
    image: '/images/estates/grandville/gate.jpg',
    detailImage: '/images/estates/grandville/detached.jpg',
    tags: ['FCDA approved', 'Semi and fully detached', '6-month payment plan'],
    background: 'var(--gv-bg)',
    accent: 'var(--gv-chip)',
    titleColor: 'var(--gv-title)'
  }
];
