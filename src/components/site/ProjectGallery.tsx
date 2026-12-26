import { galleryOf, getPropertyBySlug } from '@/data/properties';
import { Img } from './Img';

/** Project pictures in order: design, infrastructure, houses. */
export function ProjectGallery({ slug }: { slug: string }) {
  const name = getPropertyBySlug(slug)?.name ?? 'Project';
  return (
    <section className="estate">
      <h2 className="estate-gallery-title">Gallery</h2>
      <div className="estate-gallery">
        {galleryOf(slug).map((src) => (
          <div key={src}>
            <Img src={src} width={900} height={600} sizes="(max-width: 767px) 100vw, 373px" alt={name} />
          </div>
        ))}
      </div>
    </section>
  );
}
