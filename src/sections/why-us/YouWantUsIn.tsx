import { LogoStrip } from '@/components/site/LogoStrip';
import { Reveal } from '@/components/motion/Reveal';
import { LeadForm, SubmitButton } from '@/components/site/LeadForm';

export function YouWantUsIn() {
  return (
    <Reveal className="evc-8rvwgz hidden-xjpu9e" effect="fadeUp2">
      <LogoStrip />
      <div className="evc-25447b">
        <div className="evc-1dsfxq3">
          <div className="ssr-variant hidden-4ry1gz">
            <div className="evc-1nnhtyp" data-evc-component-type="RichTextContainer">
              <h1 className="evc-text t-372">
                {"You want us in a City "}
                <span className="evc-text t-23">
                  near you?
                </span>
              </h1>
            </div>
          </div>
          <div className="ssr-variant hidden-1wo6k7z hidden-6idaw8 hidden-xjpu9e">
            <div className="evc-1nnhtyp" data-evc-component-type="RichTextContainer">
              <h1 className="evc-text t-373">
                {"You want us in a City "}
                <span className="evc-text t-23">
                  near you?
                </span>
              </h1>
            </div>
          </div>
        </div>
        <div className="ssr-variant hidden-4ry1gz">
          <div className="evc-1kw7975" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-94">
              Kindly drop your suggestions below. We will reach out to you as soon as possible.
            </h2>
          </div>
        </div>
        <div className="ssr-variant hidden-1wo6k7z hidden-6idaw8 hidden-xjpu9e">
          <div className="evc-1kw7975" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-363">
              Kindly drop your suggestions below. We will reach out to you as soon as possible.
            </h2>
          </div>
        </div>
      </div>
      <div className="evc-xwqfmr">
        <LeadForm className="evc-1xbx3qm" source="why-us">
          <div className="evc-gftnxp">
            <label className="evc-1ln3h2k">
              <div className="evc-1cupwng" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-375">
                  Name
                </p>
              </div>
              <div
                className="evc-form-text-input evc-form-input-wrapper evc-1t0kfyu evc-form-text-input-type"
              >
                <input
                  className="evc-form-input evc-form-input-empty"
                  type="text"
                  name="Name"
                  placeholder="Jane Smith"
                />
              </div>
            </label>
            <label className="evc-1w82ceg">
              <div className="evc-1wtlruq" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-375">
                  Email
                </p>
              </div>
              <div className="evc-form-text-input evc-form-input-wrapper evc-ycwc6v">
                <input
                  className="evc-form-input evc-form-input-empty"
                  type="email"
                  name="Email"
                  placeholder="jane@evc.com"
                />
              </div>
            </label>
          </div>
          <label className="evc-e923gv">
            <div className="evc-1o4dg6p" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-375">
                Message
              </p>
            </div>
            <div
              className="evc-form-text-input evc-form-input-wrapper evc-k6vn14 evc-form-textarea-input-type"
            >
              <textarea className="evc-form-input" name="Message" placeholder="Your message..." />
            </div>
          </label>
          <div className="evc-1dxpxzd-container">
            <SubmitButton className="evc-8Hzvv evc-1567wlp evc-v-1567wlp" hoverColor="var(--token-3d0d0197-a63b-438c-8804-4e2f1bd1c4b5, rgb(245, 127, 37))" style={{ backgroundColor: 'var(--token-cae45f31-57d3-43fb-a70c-d1a24f53e8a5, rgb(33, 40, 59))', height: '100%', width: '100%', boxShadow: '0px 0.7065919983928324px 0.7065919983928324px -0.625px rgba(0, 0, 0, 0.14764), 0px 1.8065619053231785px 1.8065619053231785px -1.25px rgba(0, 0, 0, 0.14398), 0px 3.6217592146567767px 3.6217592146567767px -1.875px rgba(0, 0, 0, 0.13793), 0px 6.8655999097303715px 6.8655999097303715px -2.5px rgba(0, 0, 0, 0.12711), 0px 13.646761411524492px 13.646761411524492px -3.125px rgba(0, 0, 0, 0.10451), 0px 30px 30px -3.75px rgba(0, 0, 0, 0.05)', borderRadius: '8px' }}>
              <div className="evc-1ro124 t-250" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-376">
                  Submit
                </p>
              </div>
            </SubmitButton>
          </div>
        </LeadForm>
      </div>
    </Reveal>
  );
}
