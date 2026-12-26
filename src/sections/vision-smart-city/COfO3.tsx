import { galleryOf } from '@/data/properties';
import { Slideshow } from '@/components/motion/Slideshow';
import { CoverImage } from '@/components/site/Img';
import { COfO2 } from './COfO2';
import { VisionSmartCityPhase } from './VisionSmartCityPhase';

export function COfO3() {
  return (
    <div className="evc-1fvvli9">
      <VisionSmartCityPhase />
      <div className="evc-mx26c0">
        <div className="evc-1xl6602-container">
          <Slideshow perView={1} gap={10} startFrom={0}>
            {galleryOf('vision-smart-city').map((src) => (
              <div className="evc-1eom8v9" key={src} style={{ position: 'relative' }}>
                <CoverImage src={src} width={1600} height={1000} sizes="975px" fit="contain" />
              </div>
            ))}
          </Slideshow>
        </div>
      </div>
      <COfO2 />
    </div>
  );
}
