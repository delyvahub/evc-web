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
          <Slideshow perView={1} gap={10} startFrom={2}>
            <div className="evc-nemhuu">
              <CoverImage src="/images/BGwA7NSi2t9fhyan2qNdQNdcN7o.png" width={1641} height={862} sizes="(min-width: 1400px) 975px, (min-width: 1200px) and (max-width: 1399.98px) 975px, (min-width: 768px) and (max-width: 1199.98px) 975px, (max-width: 767.98px) 975px" />
            </div>
            <div className="evc-v15fda">
              <CoverImage src="/images/BGwA7NSi2t9fhyan2qNdQNdcN7o.png" width={1641} height={862} sizes="(min-width: 1400px) 975px, (min-width: 1200px) and (max-width: 1399.98px) 975px, (min-width: 768px) and (max-width: 1199.98px) 975px, (max-width: 767.98px) 975px" />
            </div>
            <div className="evc-1f9n077">
              <CoverImage src="/images/BGwA7NSi2t9fhyan2qNdQNdcN7o.png" width={1641} height={862} sizes="(min-width: 1400px) 975px, (min-width: 1200px) and (max-width: 1399.98px) 975px, (min-width: 768px) and (max-width: 1199.98px) 975px, (max-width: 767.98px) 975px" />
            </div>
          </Slideshow>
        </div>
      </div>
      <COfOIn2 />
    </div>
  );
}
