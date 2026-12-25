import { Reveal } from '@/components/motion/Reveal';
import { EVCMarksFourthAnniversaryDesktop } from './EVCMarksFourthAnniversaryDesktop';
import { EVCMarksFourthAnniversaryPhone } from './EVCMarksFourthAnniversaryPhone';
import { EVCMarksFourthAnniversaryTablet } from './EVCMarksFourthAnniversaryTablet';
import { EVCMarksFourthAnniversaryWide } from './EVCMarksFourthAnniversaryWide';

export function WeMadeTheNews() {
  return (
    <div className="evc-e9mrou">
      <div className="evc-11f376j">
        <div className="evc-ftn9d" id="process">
          <div className="evc-1ruaw8g">
            <div className="ssr-variant hidden-wcbn0n">
              <Reveal className="evc-1j2l79t" effect="fadeUp" data-evc-component-type="RichTextContainer">
                <h1 className="evc-text t-89">
                  <span className="evc-text t-2">
                    We made
                  </span>
                  {" the News"}
                </h1>
              </Reveal>
            </div>
            <div className="ssr-variant hidden-hhj99y hidden-6sf1v9 hidden-1atk43w">
              <Reveal className="evc-1j2l79t" effect="fadeUp" data-evc-component-type="RichTextContainer">
                <h5 className="evc-text t-90">
                  {"We made "}
                  <span className="evc-text t-23">
                    the News
                  </span>
                </h5>
              </Reveal>
            </div>
          </div>
          <div className="evc-3pvbyz-container">
            <div className="ssr-variant hidden-6sf1v9 hidden-wcbn0n hidden-1atk43w">
              <EVCMarksFourthAnniversaryWide />
            </div>
            <div className="ssr-variant hidden-hhj99y hidden-wcbn0n hidden-1atk43w">
              <EVCMarksFourthAnniversaryDesktop />
            </div>
            <div className="ssr-variant hidden-hhj99y hidden-6sf1v9 hidden-1atk43w">
              <EVCMarksFourthAnniversaryPhone />
            </div>
            <div className="ssr-variant hidden-hhj99y hidden-6sf1v9 hidden-wcbn0n">
              <EVCMarksFourthAnniversaryTablet />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
