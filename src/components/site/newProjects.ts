/** The newest projects, shown first in the large trending cards. */
export interface CardProject {
  href: string;
  name: string;
  tagline: string;
  location: string;
  image: string;
  tags: [string, string, string];
}

export const NEW_PROJECTS: CardProject[] = [
  {
    href: '/capital-gardens',
    name: 'Capital Gardens',
    tagline: 'Own your ground. Grow your future.',
    location: 'Kuje, Abuja.',
    image: '/images/estates/capital-gardens/gate-house.jpg',
    tags: ['300, 450 and 600 SQM plots', '30% initial deposit', 'Area Council R of O']
  },
  {
    href: '/grandville',
    name: 'Grandville Estate',
    tagline: 'Semi-detached and fully detached homes in Idu, with the National Gallery of Art.',
    location: 'Idu, Abuja.',
    image: '/images/estates/grandville/gate.jpg',
    tags: ['FCDA approved', 'Semi and fully detached', '6-month payment plan']
  }
];
