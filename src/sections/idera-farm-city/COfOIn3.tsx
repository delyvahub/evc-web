import { Slideshow } from '@/components/motion/Slideshow';
import { CoverImage } from '@/components/site/Img';
import { COfOIn2 } from './COfOIn2';
import { IderaFarmCity } from './IderaFarmCity';

export function COfOIn3() {
  return (
    <div className="evc-1mlww2b">
      <IderaFarmCity />
      <div className="evc-10co8n4">
        <div className="evc-142p4fm-container">
          <Slideshow perView={1} gap={10} startFrom={2}>
            <div className="evc-15003mx">
              <CoverImage src="/images/G9uTJ1zaMXb8x7hYRKfrQQlu8c.png" width={512} height={321} />
            </div>
            <div className="evc-1hmofeo">
              <CoverImage src="/images/VDK01MkEvZA1IkIHmPx4ANwd4wk.jpg" width={1000} height={630} sizes="(min-width: 1400px) 975px, (min-width: 1200px) and (max-width: 1399.98px) 975px, (min-width: 768px) and (max-width: 1199.98px) 975px, (max-width: 767.98px) 975px" />
            </div>
            <div className="evc-s0zgve">
              <CoverImage src="/images/Y0eFfLFNqI6YRiKJCcCQbxn5LXo.png" width={1536} height={1024} sizes="(min-width: 1400px) 975px, (min-width: 1200px) and (max-width: 1399.98px) 975px, (min-width: 768px) and (max-width: 1199.98px) 975px, (max-width: 767.98px) 975px" />
            </div>
          </Slideshow>
        </div>
      </div>
      <COfOIn2 />
    </div>
  );
}
