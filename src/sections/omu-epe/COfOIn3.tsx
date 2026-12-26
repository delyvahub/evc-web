import { galleryOf } from '@/data/properties';
import { Slideshow } from '@/components/motion/Slideshow';
import { CoverImage } from '@/components/site/Img';
import { COfOIn2 } from './COfOIn2';
import { TheProvidenceOmuEpe } from './TheProvidenceOmuEpe';

export function COfOIn3() {
  return (
    <div className="evc-107x11l">
      <TheProvidenceOmuEpe />
      <div className="evc-1cpjfah">
        <div className="evc-1ys0n30-container">
          <Slideshow perView={1} gap={10} startFrom={0}>
            {galleryOf('omu-epe').map((src) => (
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
