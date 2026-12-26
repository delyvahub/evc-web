import { DragRotate } from '@/components/motion/DragRotate';
import { ParticleField } from '@/components/motion/ParticleField';
import { Reveal } from '@/components/motion/Reveal';
import { Images } from './Images';

export function Media() {
  return (
    <div className="evc-1ee1fl4 hidden-1timo5b">
      <div className="evc-16f3zse">
        <div className="evc-10f7d1m-container">
          <ParticleField background="var(--bg-ffffff, rgb(255, 255, 255))" />
        </div>
      </div>
      <Reveal className="evc-qx8bqg-container" effect="fadeUp2">
        <div className="evc-Ok3yG evc-1863hj8 evc-v-1863hj8">
          <div className="evc-fr147s-container">
            <DragRotate>
              <div className="evc-52x0m-container" style={{ transformStyle: 'preserve-3d' }}>
                <div className="evc-qO9hJ evc-950fpz evc-v-950fpz" style={{ transformStyle: 'preserve-3d' }}>
                  <Images />
                </div>
              </div>
            </DragRotate>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
