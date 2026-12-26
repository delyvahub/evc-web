import { galleryOf } from '@/data/properties';
import { Slideshow } from '@/components/motion/Slideshow';
import { CoverImage } from '@/components/site/Img';
import { COfOIn2 } from './COfOIn2';
import { TheProvidenceAlabataAbeokuta } from './TheProvidenceAlabataAbeokuta';

export function COfOIn3() {
  return (
    <div className="evc-1fqsvuy">
      <TheProvidenceAlabataAbeokuta />
      <div className="evc-e1dtaw">
        <div className="evc-zqfkmm-container">
          <Slideshow perView={1} gap={10} startFrom={0}>
            {galleryOf('alabata').map((src) => (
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
