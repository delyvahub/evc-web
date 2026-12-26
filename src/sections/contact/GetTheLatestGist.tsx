import { MovingLight } from '@/components/motion/MovingLight';
import { Reveal } from '@/components/motion/Reveal';
import { CoverImage } from '@/components/site/Img';
import { NewsletterForm } from '@/components/site/NewsletterForm';

export function GetTheLatestGist() {
  return (
    <div className="evc-109y23w">
      <Reveal className="news-card evc-jq4n1b" effect="fadeIn" id="cta">
        <div className="evc-1uh6t87">
          <div className="evc-1lhjsfl">
            <div className="evc-65bb7n-container">
              <MovingLight radius={16} background="var(--token-3d0d0197-a63b-438c-8804-4e2f1bd1c4b5, rgb(245, 127, 37))" light={"radial-gradient(50% 50% at 50% 50%, var(--token-114610f3-bc23-4ff2-8512-0b68306253e3, rgb(45, 45, 56)) /* {\"name\":\"Dark 20\"} */ 0%, rgba(0, 0, 0, 0) 100%)"} base="var(--token-6da30d8f-77ff-49b3-9fbc-f08cc4b91778, rgb(16, 16, 19))" />
            </div>
            <div className="evc-1jcx9cx" data-border="true">
              <div className="evc-zo7iq5">
                <CoverImage src="/images/OYaVJPu5K5cv3Whi6KX8Lvw20.png" width={716} height={1085} sizes="48px" fit="contain" lazy />
              </div>
            </div>
            <div className="evc-s2b59">
              <CoverImage src="/images/Q3vyFl7wPcvUjck3g7Z6jBrRyfo.svg" width={519} height={157} lazy />
            </div>
          </div>
          <div className="evc-1iiivna">
            <div className="evc-2uo9w7" data-evc-component-type="RichTextContainer">
              <h2 className="evc-text t-98">
                Get the latest gist and land updates!
              </h2>
            </div>
            <div className="evc-y2jn4j" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-100">
                We won’t spam you! We promise!
              </p>
            </div>
          </div>
          <div className="evc-1eeyn3u">
            <CoverImage src="/images/Un8VtCoWWdVwqKgXpSjwy0hj4.svg" width={40} height={41} lazy />
            <div className="evc-p87yeo">
              <CoverImage src="/images/yRSlun4yNGMrd70oBwWFAiPRe8A.svg" width={213} height={323} fit="fill" lazy />
            </div>
          </div>
          <div className="evc-6cq47n">
            <CoverImage src="/images/TPMW2nlPZ9OfUDTLhoGW9pY9U.svg" width={40} height={41} lazy />
            <div className="evc-1oculzr">
              <CoverImage src="/images/8RnPXwP8wtecEf8Izwvw8y8d0U.svg" width={213} height={323} fit="fill" lazy />
            </div>
          </div>
          <div className="evc-sixaqi">
            <div className="evc-1b5jjxz" data-border="true">
              <div className="evc-1flahzr">
                <CoverImage src="/images/eF4Zox0t9ya4hj0Cnwfe6mfhfWk.svg" width={20} height={20} lazy />
              </div>
              <div className="evc-88v9ru" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-88">
                  Timely Updates
                </p>
              </div>
            </div>
            <div className="evc-1h9ovwa" data-border="true">
              <div className="evc-1q6axno">
                <CoverImage src="/images/L5v3YnYYVDeYX0HIhlCX9OD7Y.svg" width={20} height={20} lazy />
              </div>
              <div className="evc-ft7w4e" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-88">
                  Exclusive Offers
                </p>
              </div>
            </div>
            <div className="evc-1pyeppg" data-border="true">
              <div className="evc-1yzi8hx">
                <CoverImage src="/images/istrqQ7dFJP5eBVfF81SuzII1r0.svg" width={20} height={20} lazy />
              </div>
              <div className="evc-1px9zfi" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-88">
                  Product Highlights
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="evc-1fp89nt-container" id="1fp89nt">
          <div
            className="t-102"
            style={{ width: '100%', position: 'relative', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          >
            <NewsletterForm />
          </div>
        </div>
        <div className="evc-1qp1o40">
          <CoverImage src="/images/PqZa0FsbZMhbbKr0NwZyz94FZo.svg" width={1038} height={704} sizes="468px" lazy />
        </div>
      </Reveal>
      <Reveal className="map-card evc-u11t44" effect="fadeUp2">
        <div className="evc-1btpgmh-container">
          <div
            style={{ height: '100%', width: '100%', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', borderRadius: '0px' }}
            id="gxBC79l7_"
          >
            <iframe title="EVC office map" loading="lazy" style={{ height: '100%', width: '100%', border: 0 }} src="https://maps.google.com/maps?q=8.499050578817483,4.584398437218385&z=15&output=embed" />
          </div>
        </div>
      </Reveal>
    </div>
  );
}
