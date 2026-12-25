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
          <Slideshow perView={1} gap={10} startFrom={2}>
            <div className="evc-q6i1wj">
              <CoverImage src="/images/T6j9XjxzmbLmuO8ygeXmh8pJNEM.png" width={758} height={479} sizes="(min-width: 1400px) 975px, (min-width: 1200px) and (max-width: 1399.98px) 975px, (min-width: 768px) and (max-width: 1199.98px) 975px, (max-width: 767.98px) 975px" />
            </div>
            <div className="evc-drk6pi">
              <CoverImage src="/images/URuQUN3Khl75AzU41ugTUoKzyyw.png" width={4306} height={4306} sizes="(min-width: 1400px) 975px, (min-width: 1200px) and (max-width: 1399.98px) 975px, (min-width: 768px) and (max-width: 1199.98px) 975px, (max-width: 767.98px) 975px" />
            </div>
            <div className="evc-p5u9qo">
              <CoverImage src="/images/PfTboR90QwxSFW3ESmdQGcNOlp0.png" width={4161} height={5201} sizes="(min-width: 1400px) 975px, (min-width: 1200px) and (max-width: 1399.98px) 975px, (min-width: 768px) and (max-width: 1199.98px) 975px, (max-width: 767.98px) 975px" />
            </div>
          </Slideshow>
        </div>
      </div>
      <COfOIn2 />
    </div>
  );
}
