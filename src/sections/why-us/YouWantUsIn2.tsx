import { LogoStrip } from '@/components/site/LogoStrip';
import { Reveal } from '@/components/motion/Reveal';
import { LeadForm, SubmitButton } from '@/components/site/LeadForm';

export function YouWantUsIn2() {
  return (
    <Reveal className="evc-13pu1q7 hidden-1wo6k7z hidden-6idaw8 hidden-4ry1gz" effect="fadeUp2">
      <div className="evc-19o38z0">
        <div className="evc-gvpaht">
          <div className="evc-1557g2f" data-evc-component-type="RichTextContainer">
            <h1 className="evc-text t-378">
              {"You want us in a "}
              <br className="evc-text" />
              {"City "}
              <span className="evc-text t-23">
                near you?
              </span>
            </h1>
          </div>
          <div className="evc-111xkfh" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-377">
              Kindly drop your suggestions below. We will reach out to you as soon as possible.
            </h2>
          </div>
        </div>
      </div>
      <LogoStrip />
      <div className="evc-5xmx6g">
        <LeadForm className="evc-j1ybu9" source="why-us">
          <div className="evc-p4zxp0">
            <label className="evc-10csyup">
              <div className="evc-1ltvs5f" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-375">
                  Name
                </p>
              </div>
              <div
                className="evc-form-text-input evc-form-input-wrapper evc-gsvhff evc-form-text-input-type"
              >
                <input
                  className="evc-form-input evc-form-input-empty"
                  type="text"
                  name="Name"
                  placeholder="Jane Smith"
                />
              </div>
            </label>
            <label className="evc-mi7y96">
              <div className="evc-m8y5w0" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-375">
                  Email
                </p>
              </div>
              <div className="evc-form-text-input evc-form-input-wrapper evc-1367pdi">
                <input
                  className="evc-form-input evc-form-input-empty"
                  type="email"
                  name="Email"
                  placeholder="jane@evc.com"
                />
              </div>
            </label>
          </div>
          <label className="evc-14339ue">
            <div className="evc-xe912u" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-375">
                Message
              </p>
            </div>
            <div
              className="evc-form-text-input evc-form-input-wrapper evc-1k3tyc0 evc-form-textarea-input-type"
            >
              <textarea className="evc-form-input" name="Message" placeholder="Your message..." />
            </div>
          </label>
          <div className="evc-12xa7av-container">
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
