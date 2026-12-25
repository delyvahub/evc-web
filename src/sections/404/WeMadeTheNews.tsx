import { Reveal } from '@/components/motion/Reveal';
import { EVCUnveilsVisonSmartDesktop } from './EVCUnveilsVisonSmartDesktop';
import { EVCUnveilsVisonSmartPhone } from './EVCUnveilsVisonSmartPhone';
import { EVCUnveilsVisonSmartTablet } from './EVCUnveilsVisonSmartTablet';
import { EVCUnveilsVisonSmartWide } from './EVCUnveilsVisonSmartWide';

export function WeMadeTheNews() {
  return (
    <div className="evc-rlo32n">
      <div className="evc-1r3vz0t">
        <div className="evc-j5n59e" id="process">
          <div className="evc-140kbq2">
            <div className="ssr-variant hidden-19mzv1p">
              <Reveal className="evc-8xlfof" effect="fadeUp" data-evc-component-type="RichTextContainer">
                <h1 className="evc-text t-89">
                  <span className="evc-text t-2">
                    We made
                  </span>
                  {" the News"}
                </h1>
              </Reveal>
            </div>
            <div className="ssr-variant hidden-1xffu6p hidden-163vjjg hidden-ra2zqz">
              <Reveal className="evc-8xlfof" effect="fadeUp" data-evc-component-type="RichTextContainer">
                <h5 className="evc-text t-90">
                  {"We made "}
                  <span className="evc-text t-23">
                    the News
                  </span>
                </h5>
              </Reveal>
            </div>
          </div>
          <div className="evc-1tsh9m8-container">
            <div className="ssr-variant hidden-19mzv1p hidden-163vjjg hidden-ra2zqz">
              <EVCUnveilsVisonSmartWide />
            </div>
            <div className="ssr-variant hidden-1xffu6p hidden-163vjjg hidden-ra2zqz">
              <EVCUnveilsVisonSmartPhone />
            </div>
            <div className="ssr-variant hidden-19mzv1p hidden-1xffu6p hidden-ra2zqz">
              <EVCUnveilsVisonSmartDesktop />
            </div>
            <div className="ssr-variant hidden-19mzv1p hidden-1xffu6p hidden-163vjjg">
              <EVCUnveilsVisonSmartTablet />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
