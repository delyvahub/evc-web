import { ParticleField } from '@/components/motion/ParticleField';
import { CoverImage } from '@/components/site/Img';

export function Media() {
  return (
    <div className="evc-ko117p">
      <div className="evc-1h7v1ii">
        <div className="evc-6gg1i7-container">
          <ParticleField background="var(--bg-ffffff, rgb(255, 255, 255))" />
        </div>
      </div>
      <div className="evc-16pkdfl">
        <CoverImage src="/images/e3GKNtNOB8XOLxxvzSmyD5xmvKc.png" width={793} height={196} sizes="(min-width: 1225.81px) calc((min(100vw, 1280px) - 140px) / 1.521), (min-width: 768px) and (max-width: 1199.98px) calc((min(100vw, 1280px) - 140px) / 1.521), (min-width: 1200px) and (max-width: 1224.81px) calc((min(100vw, 1280px) - 140px) / 1.523), (max-width: 767.98px) calc((min(100vw, 1280px) - 140px) * 1.04)" fit="contain" />
      </div>
    </div>
  );
}
