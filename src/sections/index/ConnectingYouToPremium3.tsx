import { Reveal } from '@/components/motion/Reveal';
import { ConnectingYouToPremium2 } from './ConnectingYouToPremium2';
import { TribuneOnline } from './TribuneOnline';

export function ConnectingYouToPremium3() {
  return (
    <div className="evc-19ywhx">
      <div className="evc-1vs781p">
        <ConnectingYouToPremium2 />
        <Reveal className="evc-on85hd" effect="fadeUp">
          <div className="ssr-variant hidden-6sf1v9 hidden-wcbn0n">
            <div
              className="evc-c28xrw"
              style={{ transform: 'translateX(-50%)' }}
              data-evc-component-type="RichTextContainer"
            >
              <p className="evc-text t-14">
                We have been featured based on Trust in
              </p>
            </div>
          </div>
          <div className="ssr-variant hidden-hhj99y hidden-wcbn0n hidden-1atk43w">
            <div
              className="evc-c28xrw"
              style={{ transform: 'translateX(-50%)' }}
              data-evc-component-type="RichTextContainer"
            >
              <p className="evc-text t-16">
                We have been featured based on Trust in
              </p>
            </div>
          </div>
          <div className="ssr-variant hidden-hhj99y hidden-6sf1v9 hidden-1atk43w">
            <div
              className="evc-c28xrw"
              style={{ transform: 'translateX(-50%)' }}
              data-evc-component-type="RichTextContainer"
            >
              <p className="evc-text t-15">
                We have been featured based on Trust in
              </p>
            </div>
          </div>
          <div className="evc-1b0dod4-container">
            <TribuneOnline />
          </div>
        </Reveal>
      </div>
    </div>
  );
}
