import { ParticleField } from '@/components/motion/ParticleField';
import { CoverImage } from '@/components/site/Img';

export function Media() {
  return (
    <div className="evc-15yg51x">
      <div className="evc-cf4dff">
        <div className="evc-kyy84g-container">
          <ParticleField background="var(--bg-ffffff, rgb(255, 255, 255))" />
        </div>
      </div>
      <div className="evc-hb6fsm">
        <CoverImage src="/images/M4wgDNOJYbxlPkLINNrLRz4Xqw.png" width={1095} height={229} sizes="(min-width: 1225.81px) calc((min(100vw, 1280px) - 140px) / 1.521), (min-width: 768px) and (max-width: 1199px) calc((min(100vw, 1280px) - 140px) / 1.521), (min-width: 1200px) and (max-width: 1224.81px) calc((min(100vw, 1280px) - 140px) / 1.523), (max-width: 767px) calc(min(100vw, 1280px) * 0.6564)" fit="contain" />
      </div>
    </div>
  );
}
