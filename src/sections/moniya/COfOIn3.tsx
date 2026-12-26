import { galleryOf } from '@/data/properties';
import { Slideshow } from '@/components/motion/Slideshow';
import { CoverImage } from '@/components/site/Img';
import { COfOIn2 } from './COfOIn2';
import { TheProvidenceMoniyaIbadan } from './TheProvidenceMoniyaIbadan';

export function COfOIn3() {
  return (
    <div className="evc-18gaq7b">
      <TheProvidenceMoniyaIbadan />
      <div className="evc-1nw72mk">
        <div className="evc-114h3vr-container">
          <Slideshow perView={1} gap={10} startFrom={0}>
            {galleryOf('moniya').map((src) => (
              <div className="evc-1eom8v9" key={src} style={{ position: 'relative' }}>
                <CoverImage src={src} width={1600} height={1000} sizes="975px" fit="contain" />
              </div>
            ))}
          </Slideshow>
        </div>
      </div>
      <COfOIn2 />
    </div>
  );
}
