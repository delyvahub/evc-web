import { purchaseUrl } from '@/data/site';
import { estate } from '@/data/properties';
import { CoverImage } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';
import { COfOIn } from './COfOIn';

export function COfOIn2() {
  return (
    <div className="evc-afv4dw">
      <div className="evc-xamea2">
        <div className="evc-1mgbo7r">
          <SiteLink
            className="evc-1ap5ed0 evc-1gbd4j9"
            data-border="true"
            href="https://drive.google.com/file/d/11H6vzQ479pWLxKr8kpq5CU1zLyAzuJ1x/view?usp=drivesdk"
            target="_blank"
          >
            <div className="evc-1hcxb5n">
              <div className="ssr-variant hidden-k8mgvt">
                <div className="evc-1nuzjtx">
                  <CoverImage src="/images/pGMAYJWPL3hMXegZ0rjeoMtnIA.svg" width={24} height={25} />
                </div>
              </div>
              <div className="ssr-variant hidden-ni5x61 hidden-28hnnd hidden-1ki8ahe">
                <div className="evc-1nuzjtx">
                  <CoverImage src="/images/pGMAYJWPL3hMXegZ0rjeoMtnIA.svg" width={24} height={25} lazy />
                </div>
              </div>
              <div className="evc-1uyna73" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-114">
                  Download Brochure
                </p>
              </div>
            </div>
          </SiteLink>
        </div>
        <div className="evc-1c84ulv">
          <SiteLink className="evc-f6tmn1 evc-1gbd4j9" href="/book-inspection">
            <div className="evc-14ku5fx" data-border="true">
              <div className="evc-1fmbphj" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-115">
                  Book Inspection
                </p>
              </div>
            </div>
          </SiteLink>
          <SiteLink className="evc-1t9f5l5 evc-1gbd4j9" href={purchaseUrl('alabata')} target="_blank">
            <div className="evc-bj3ygp" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-116">
                Purchase
              </p>
            </div>
          </SiteLink>
        </div>
      </div>
      <div className="evc-i0s01x" />
      <div className="evc-3hj9v">
        <div className="evc-iohh7o">
          <div className="ssr-variant hidden-k8mgvt">
            <div className="evc-80ea2s" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-143">
                Description
              </h6>
            </div>
          </div>
          <div className="ssr-variant hidden-ni5x61 hidden-28hnnd hidden-1ki8ahe">
            <div className="evc-80ea2s" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-144">
                Description
              </h6>
            </div>
          </div>
        </div>
        <div className="evc-1jp2jc3">
          <div className="evc-ie7tce" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-119">
              {estate('alabata').tagline}
            </p>
          </div>
        </div>
        <div className="evc-1mm8jgu">
          <div className="ssr-variant hidden-k8mgvt">
            <div className="evc-1yy5cdj" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-121">
                {estate('alabata').descriptionParagraphs[0]!}
              </p>
              <p className="evc-text t-121">
                <br className="evc-text trailing-break" />
              </p>
              <p className="evc-text t-121">
                {estate('alabata').cardSummary}
              </p>
            </div>
          </div>
          <div className="ssr-variant hidden-ni5x61 hidden-28hnnd hidden-1ki8ahe">
            <div className="evc-1yy5cdj" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-122">
                {estate('alabata').descriptionParagraphs[0]!}
              </p>
              <p className="evc-text t-145">
                <br className="evc-text trailing-break" />
              </p>
              <p className="evc-text t-122">
                {estate('alabata').cardSummary}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-a80zel" />
      <div className="evc-1wjr139">
        <div className="evc-yod1sh">
          <div className="ssr-variant hidden-k8mgvt">
            <div className="evc-1wwsadh" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-143">
                Available Payment Plan
              </h6>
            </div>
          </div>
          <div className="ssr-variant hidden-ni5x61 hidden-28hnnd hidden-1ki8ahe">
            <div className="evc-1wwsadh" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-146">
                {"Available Payment"}
                <br className="evc-text" />
                {"Plan"}
              </h6>
            </div>
          </div>
        </div>
        <COfOIn />
        <div className="evc-vv5wts" />
      </div>
      <div className="evc-1m7ktxg">
        <div className="evc-12xqzf2">
          <div className="ssr-variant hidden-k8mgvt">
            <div className="evc-x4tojt" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-143">
                The Location
              </h6>
            </div>
          </div>
          <div className="ssr-variant hidden-ni5x61 hidden-28hnnd hidden-1ki8ahe">
            <div className="evc-x4tojt" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-144">
                The Location
              </h6>
            </div>
          </div>
        </div>
        <div className="evc-1v2ok2b">
          <div className="ssr-variant hidden-k8mgvt">
            <div className="evc-11btjbe" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-129">
                {estate('alabata').locationDescription[0]!}
              </p>
            </div>
          </div>
          <div className="ssr-variant hidden-ni5x61 hidden-28hnnd hidden-1ki8ahe">
            <div className="evc-11btjbe" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-148">
                {estate('alabata').locationDescription[0]!}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-jmi4jj" />
      <div className="evc-1kwn7rn">
        <div className="evc-y8l218">
          <div className="ssr-variant hidden-k8mgvt">
            <div className="evc-1e3yfx8" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-143">
                Estate Features
              </h6>
            </div>
          </div>
          <div className="ssr-variant hidden-ni5x61 hidden-28hnnd hidden-1ki8ahe">
            <div className="evc-1e3yfx8" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-144">
                Estate Features
              </h6>
            </div>
          </div>
        </div>
        <div className="evc-1vmwk3p">
          <div className="ssr-variant hidden-k8mgvt">
            <div className="evc-57g9fr" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-131">
                {`• ${estate('alabata').features[0]!}`}
                <br className="evc-text" />
                {`• ${estate('alabata').features[1]!}`}
                <br className="evc-text" />
                {`• ${estate('alabata').features[2]!}`}
                <br className="evc-text" />
                {`• ${estate('alabata').features[3]!}`}
                <br className="evc-text" />
                {`• ${estate('alabata').features[4]!}`}
                <br className="evc-text" />
                {`• ${estate('alabata').features[5]!}`}
                <br className="evc-text" />
                {`• ${estate('alabata').features[6]!}`}
                <br className="evc-text" />
                {`• ${estate('alabata').features[7]!}`}
              </p>
            </div>
          </div>
          <div className="ssr-variant hidden-ni5x61 hidden-28hnnd hidden-1ki8ahe">
            <div className="evc-57g9fr" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-149">
                {`• ${estate('alabata').features[0]!}`}
                <br className="evc-text" />
                {`• ${estate('alabata').features[1]!}`}
                <br className="evc-text" />
                {`• ${estate('alabata').features[2]!}`}
                <br className="evc-text" />
                {`• ${estate('alabata').features[3]!}`}
                <br className="evc-text" />
                {`• ${estate('alabata').features[4]!}`}
                <br className="evc-text" />
                {`• ${estate('alabata').features[5]!}`}
                <br className="evc-text" />
                {`• ${estate('alabata').features[6]!}`}
                <br className="evc-text" />
                {`• ${estate('alabata').features[7]!}`}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-jr6rnh" />
      <div className="evc-8yno78">
        <div className="evc-d7o809">
          <div className="ssr-variant hidden-k8mgvt">
            <div className="evc-22wdx3" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-143">
                Documents to be Received
              </h6>
            </div>
          </div>
          <div className="ssr-variant hidden-ni5x61 hidden-28hnnd hidden-1ki8ahe">
            <div className="evc-22wdx3" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-144">
                Documents to be Received
              </h6>
            </div>
          </div>
        </div>
        <div className="evc-1yupp6e">
          <div className="ssr-variant hidden-k8mgvt">
            <div className="evc-1ncq5bv" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-131">
                {`• ${estate('alabata').documents![0]!}`}
                <br className="evc-text" />
                {`• ${estate('alabata').documents![1]!}`}
                <br className="evc-text" />
                {`• ${estate('alabata').documents![2]!}`}
                <br className="evc-text" />
                {`• ${estate('alabata').documents![3]!}`}
                <br className="evc-text" />
                {`• ${estate('alabata').documents![4]!}`}
                <br className="evc-text" />
                {`• ${estate('alabata').documents![5]!}`}
              </p>
            </div>
          </div>
          <div className="ssr-variant hidden-ni5x61 hidden-28hnnd hidden-1ki8ahe">
            <div className="evc-1ncq5bv" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-149">
                {`• ${estate('alabata').documents![0]!}`}
                <br className="evc-text" />
                {`• ${estate('alabata').documents![1]!}`}
                <br className="evc-text" />
                {`• ${estate('alabata').documents![2]!}`}
                <br className="evc-text" />
                {`• ${estate('alabata').documents![3]!}`}
                <br className="evc-text" />
                {`• ${estate('alabata').documents![4]!}`}
                <br className="evc-text" />
                {`• ${estate('alabata').documents![5]!}`}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-1o40hda" />
      <div className="evc-16tzqnz" />
      <div className="evc-ysjyqs">
        <div className="evc-t09eq1">
          <SiteLink
            className="evc-1cwv82x evc-1gbd4j9"
            data-border="true"
            href="https://drive.google.com/file/d/11H6vzQ479pWLxKr8kpq5CU1zLyAzuJ1x/view?usp=drivesdk"
            target="_blank"
          >
            <div className="evc-1n86jwi">
              <div className="ssr-variant hidden-ni5x61 hidden-k8mgvt">
                <div className="evc-4uc8h6">
                  <CoverImage src="/images/pGMAYJWPL3hMXegZ0rjeoMtnIA.svg" width={24} height={25} />
                </div>
              </div>
              <div className="ssr-variant hidden-28hnnd hidden-1ki8ahe">
                <div className="evc-4uc8h6">
                  <CoverImage src="/images/pGMAYJWPL3hMXegZ0rjeoMtnIA.svg" width={24} height={25} lazy />
                </div>
              </div>
              <div className="evc-8pp30c" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-114">
                  Download Brochure
                </p>
              </div>
            </div>
          </SiteLink>
        </div>
        <div className="evc-vrfidp">
          <SiteLink className="evc-57u4lw evc-1gbd4j9" href="/book-inspection">
            <div className="evc-1ko241u" data-border="true">
              <div className="evc-dwk0bu" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-115">
                  Book Inspection
                </p>
              </div>
            </div>
          </SiteLink>
          <SiteLink className="evc-cviile evc-1gbd4j9" href={purchaseUrl('alabata')} target="_blank">
            <div className="evc-1umueog" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-116">
                Purchase
              </p>
            </div>
          </SiteLink>
        </div>
      </div>
    </div>
  );
}
