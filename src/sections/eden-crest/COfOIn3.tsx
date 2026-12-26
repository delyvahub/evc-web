import { galleryOf } from '@/data/properties';
import { Slideshow } from '@/components/motion/Slideshow';
import { CoverImage } from '@/components/site/Img';
import { COfOIn2 } from './COfOIn2';
import { EdenCrest } from './EdenCrest';

export function COfOIn3() {
  return (
    <div className="evc-xu6xjc">
      <EdenCrest />
      <div className="evc-1eg9xvn">
        <div className="evc-e84b5q-container">
          <Slideshow perView={1} gap={10} startFrom={0}>
            {galleryOf('eden-crest').map((src) => (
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
