import { galleryOf } from '@/data/properties';
import { Slideshow } from '@/components/motion/Slideshow';
import { CoverImage } from '@/components/site/Img';
import { AfonjaBoulevardDistrict1 } from './AfonjaBoulevardDistrict1';
import { COfOIn2 } from './COfOIn2';

export function COfOIn3() {
  return (
    <div className="evc-aj96wf">
      <AfonjaBoulevardDistrict1 />
      <div className="evc-uedy59">
        <div className="evc-2oi4gm-container">
          <Slideshow perView={1} gap={10} startFrom={0}>
            {galleryOf('afonja-boulevard').map((src) => (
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
