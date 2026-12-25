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
          <Slideshow perView={1} gap={10} startFrom={2}>
            <div className="evc-14asad7">
              <CoverImage src="/images/BGwA7NSi2t9fhyan2qNdQNdcN7o.png" width={1641} height={862} sizes="(min-width: 1400px) 975px, (min-width: 1200px) and (max-width: 1399px) 975px, (min-width: 768px) and (max-width: 1199px) 975px, (max-width: 767px) 975px" />
            </div>
            <div className="evc-t6xvy1">
              <CoverImage src="/images/BGwA7NSi2t9fhyan2qNdQNdcN7o.png" width={1641} height={862} sizes="(min-width: 1400px) 975px, (min-width: 1200px) and (max-width: 1399px) 975px, (min-width: 768px) and (max-width: 1199px) 975px, (max-width: 767px) 975px" />
            </div>
            <div className="evc-13ig1b1">
              <CoverImage src="/images/BGwA7NSi2t9fhyan2qNdQNdcN7o.png" width={1641} height={862} sizes="(min-width: 1400px) 975px, (min-width: 1200px) and (max-width: 1399px) 975px, (min-width: 768px) and (max-width: 1199px) 975px, (max-width: 767px) 975px" />
            </div>
          </Slideshow>
        </div>
      </div>
      <COfOIn2 />
    </div>
  );
}
