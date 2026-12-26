import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { CoverImage } from '@/components/site/Img';
import { LeadForm, SubmitButton } from '@/components/site/LeadForm';

export function ContactUs() {
  return (
    <div className="evc-1ctuh6w">
      <EnterOnLoad
        className="evc-x16gyx"
        from={{ opacity: 0.001, y: 30 }}
        transition={{ type: 'tween', delay: 0.2, duration: 0.5, ease: [ 0.44, 0, 0.56, 1 ] }}
        perspective={1200}
      >
        <div className="evc-d1z5r6" data-evc-component-type="RichTextContainer">
          <h1 className="evc-text t-247">
            Contact Us
          </h1>
        </div>
        <div className="evc-rxf942" data-evc-component-type="RichTextContainer">
          <p className="evc-text t-248">
            {"Have questions or need help? Fill out the form below, and we'll get back to you promptly. We're here to assist you!"}
          </p>
        </div>
      </EnterOnLoad>
      <LeadForm className="evc-1b3nurn" source="contact" from={{ opacity: 0.001, y: 30 }} transition={{ type: 'tween', delay: 0.4, duration: 0.5, ease: [ 0.44, 0, 0.56, 1 ] }}>
        <div className="evc-ywfhfu">
          <CoverImage src="/images/rMptsmEanTJM3jnd5Y7HUO6BB78.jpg" width={2194} height={1463} sizes="355px" />
        </div>
        <div className="evc-1bftvvg">
          <label className="evc-4au576">
            <div className="evc-1016fjj" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-249">
                Name
              </p>
            </div>
            <div className="evc-form-text-input evc-form-input-wrapper evc-6r28pt evc-form-text-input-type">
              <input
                className="evc-form-input evc-form-input-empty"
                type="text"
                name="Name"
                placeholder="Jane Smith"
              />
            </div>
          </label>
          <label className="evc-i410d1">
            <div className="evc-1tz373k" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-249">
                Email
              </p>
            </div>
            <div className="evc-form-text-input evc-form-input-wrapper evc-38b1vp">
              <input
                className="evc-form-input evc-form-input-empty"
                type="email"
                name="Email"
                placeholder="youremail@frost.com"
              />
            </div>
          </label>
          <label className="evc-113h0fg">
            <div className="evc-1io0bnj" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-249">
                Message
              </p>
            </div>
            <div className="evc-form-text-input evc-form-input-wrapper evc-98tfpl evc-form-textarea-input-type">
              <textarea className="evc-form-input" name="Message" placeholder="Message" />
            </div>
          </label>
          <div className="evc-s5hl7k-container">
            <SubmitButton className="evc-8Fd1k evc-ha9kzr evc-v-ha9kzr" hoverColor="rgb(125, 68, 199)" style={{ backgroundColor: 'var(--bg-9954f2, var(--token-c3b5f6a7-251b-4724-88fe-6468b771ecc8, rgb(153, 84, 242)))', height: '100%', width: '100%', borderRadius: '10px' }}>
              <div className="evc-vytif7 t-250" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-251">
                  Submit
                </p>
              </div>
            </SubmitButton>
          </div>
        </div>
      </LeadForm>
    </div>
  );
}
