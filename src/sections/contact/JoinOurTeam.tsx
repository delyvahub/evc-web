import { Reveal } from '@/components/motion/Reveal';
import { CoverImage } from '@/components/site/Img';

export function JoinOurTeam() {
  return (
    <Reveal className="evc-1j5nqd2" effect="fadeUp2">
      <header className="evc-8l1ymy">
        <CoverImage src="/images/8yH9YJttNsrLWE0PQXnT40B8.jpg" width={1024} height={683} sizes="calc(100vw - 140px)" />
        <div className="evc-1djq2s3" />
        <div className="evc-1la5r74">
          <div className="evc-1q0uhri" data-evc-component-type="RichTextContainer">
            <h1 className="evc-text t-252">
              Join our Team
            </h1>
          </div>
          <div className="evc-1j6ryux" data-evc-component-type="RichTextContainer">
            <h2 className="evc-text t-253">
              Be part of an innovative team dedicated to reshaping real estate investment by providing a streamlined experience for the modern investor
            </h2>
          </div>
        </div>
        <div className="evc-1y9tiqc">
          <div className="evc-cruc0y">
            <div className="evc-1rfju21" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-254">
                See Open Positions
              </p>
            </div>
          </div>
        </div>
      </header>
    </Reveal>
  );
}
