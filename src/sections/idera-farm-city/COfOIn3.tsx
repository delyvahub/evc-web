import { galleryOf } from '@/data/properties';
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
          <Slideshow perView={1} gap={10} startFrom={0}>
            {galleryOf('idera-farm-city').map((src) => (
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
