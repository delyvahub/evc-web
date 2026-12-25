import { Reveal } from '@/components/motion/Reveal';
import { ConnectingYouToPremium2 } from './ConnectingYouToPremium2';
import { TheGuardian } from './TheGuardian';

export function ConnectingYouToPremium3() {
  return (
    <div className="evc-1ks639m">
      <div className="evc-1w77e3p">
        <ConnectingYouToPremium2 />
        <Reveal className="evc-1e2e85w" effect="fadeUp">
          <div className="ssr-variant hidden-19mzv1p hidden-163vjjg">
            <div
              className="evc-qu5xrq"
              style={{ transform: 'translateX(-50%)' }}
              data-evc-component-type="RichTextContainer"
            >
              <p className="evc-text t-14">
                We have been featured based on Trust in
              </p>
            </div>
          </div>
          <div className="ssr-variant hidden-1xffu6p hidden-163vjjg hidden-ra2zqz">
            <div
              className="evc-qu5xrq"
              style={{ transform: 'translateX(-50%)' }}
              data-evc-component-type="RichTextContainer"
            >
              <p className="evc-text t-15">
                We have been featured based on Trust in
              </p>
            </div>
          </div>
          <div className="ssr-variant hidden-19mzv1p hidden-1xffu6p hidden-ra2zqz">
            <div
              className="evc-qu5xrq"
              style={{ transform: 'translateX(-50%)' }}
              data-evc-component-type="RichTextContainer"
            >
              <p className="evc-text t-16">
                We have been featured based on Trust in
              </p>
            </div>
          </div>
          <div className="evc-4ry1fx-container">
            <TheGuardian />
          </div>
        </Reveal>
      </div>
    </div>
  );
}
