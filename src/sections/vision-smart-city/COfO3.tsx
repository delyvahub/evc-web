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
          <Slideshow perView={1} gap={10} startFrom={2}>
            <div className="evc-19puj6x">
              <CoverImage src="/images/BGwA7NSi2t9fhyan2qNdQNdcN7o.png" width={1641} height={862} sizes="(min-width: 1400px) 975px, (min-width: 1200px) and (max-width: 1399.98px) 975px, (min-width: 768px) and (max-width: 1199.98px) 975px, (max-width: 767.98px) 975px" />
            </div>
            <div className="evc-1g4vzxk">
              <CoverImage src="/images/BGwA7NSi2t9fhyan2qNdQNdcN7o.png" width={1641} height={862} sizes="(min-width: 1400px) 975px, (min-width: 1200px) and (max-width: 1399.98px) 975px, (min-width: 768px) and (max-width: 1199.98px) 975px, (max-width: 767.98px) 975px" />
            </div>
            <div className="evc-bvpp41">
              <CoverImage src="/images/BGwA7NSi2t9fhyan2qNdQNdcN7o.png" width={1641} height={862} sizes="(min-width: 1400px) 975px, (min-width: 1200px) and (max-width: 1399.98px) 975px, (min-width: 768px) and (max-width: 1199.98px) 975px, (max-width: 767.98px) 975px" />
            </div>
          </Slideshow>
        </div>
      </div>
      <COfO2 />
    </div>
  );
}
