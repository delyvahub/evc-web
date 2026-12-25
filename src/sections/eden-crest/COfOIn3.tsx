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
          <Slideshow perView={1} gap={10} startFrom={2}>
            <div className="evc-1eom8v9">
              <CoverImage src="/images/IkRFbDpoMDnpxsbQDOf9zBhK8EQ.png" width={1325} height={604} sizes="(min-width: 1400px) 975px, (min-width: 1200px) and (max-width: 1399.98px) 975px, (min-width: 768px) and (max-width: 1199.98px) 975px, (max-width: 767.98px) 975px" />
            </div>
            <div className="evc-jekebq">
              <div
                style={{ position: 'absolute', borderRadius: 'inherit', top: 0, right: 0, bottom: 0, left: 0, backgroundImage: 'url(/images/iGgWZclifhyZyLHb6BEPN8854CY.png)', backgroundRepeat: 'repeat', backgroundPosition: 'left top', border: 0, backgroundSize: '1800.5px auto' }}
              />
            </div>
            <div className="evc-1w9vi2g">
              <CoverImage src="/images/BGwA7NSi2t9fhyan2qNdQNdcN7o.png" width={1641} height={862} sizes="(min-width: 1400px) 975px, (min-width: 1200px) and (max-width: 1399.98px) 975px, (min-width: 768px) and (max-width: 1199.98px) 975px, (max-width: 767.98px) 975px" />
            </div>
          </Slideshow>
        </div>
      </div>
      <COfOIn2 />
    </div>
  );
}
