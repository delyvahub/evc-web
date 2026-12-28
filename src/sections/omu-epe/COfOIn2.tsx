import { purchaseUrl } from '@/data/site';
import { estate } from '@/data/properties';
import { CoverImage } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';
import { COfOIn } from './COfOIn';

export function COfOIn2() {
  return (
    <div className="evc-cz8o7t">
      <div className="evc-1tg39gt">
        <div className="evc-zqniq1">
          <SiteLink
            className="evc-11g7mep evc-10eex0c"
            data-border="true"
            href="https://drive.google.com/file/d/1LeYwoydgpzHb6VH6nPbZouMQAlKAxsYr/view?usp=drivesdk"
            target="_blank"
          >
            <div className="evc-195o3fl">
              <div className="ssr-variant hidden-1hdl0g">
                <div className="evc-dj4m5b">
                  <CoverImage src="/images/pGMAYJWPL3hMXegZ0rjeoMtnIA.svg" width={24} height={25} />
                </div>
              </div>
              <div className="ssr-variant hidden-o6qkrv hidden-366wx7 hidden-m3i0j8">
                <div className="evc-dj4m5b">
                  <CoverImage src="/images/pGMAYJWPL3hMXegZ0rjeoMtnIA.svg" width={24} height={25} lazy />
                </div>
              </div>
              <div className="evc-2sn5ce" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-114">
                  Download Brochure
                </p>
              </div>
            </div>
          </SiteLink>
        </div>
        <div className="evc-16mub4e">
          <SiteLink className="evc-oupjne evc-10eex0c" href="/book-inspection">
            <div className="evc-kp61y6" data-border="true">
              <div className="evc-vxepuc" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-115">
                  Book Inspection
                </p>
              </div>
            </div>
          </SiteLink>
          <SiteLink className="evc-t55vkm evc-10eex0c" href={purchaseUrl('omu-epe')} target="_blank">
            <div className="evc-1j48fps" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-116">
                Purchase
              </p>
            </div>
          </SiteLink>
        </div>
      </div>
      <div className="evc-ry90eo" />
      <div className="evc-1xkzmkj">
        <div className="evc-c37303">
          <div className="ssr-variant hidden-1hdl0g">
            <div className="evc-1praoxx" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-143">
                Description
              </h6>
            </div>
          </div>
          <div className="ssr-variant hidden-o6qkrv hidden-366wx7 hidden-m3i0j8">
            <div className="evc-1praoxx" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-144">
                Description
              </h6>
            </div>
          </div>
        </div>
        <div className="evc-1fw2ctl">
          <div className="evc-gzxcbw" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-119">
              {estate('omu-epe').tagline}
            </p>
          </div>
        </div>
        <div className="evc-3qagno">
          <div className="ssr-variant hidden-1hdl0g">
            <div className="evc-kydasz" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-121">
                {estate('omu-epe').descriptionParagraphs[0]!}
              </p>
              <p className="evc-text t-121">
                <br className="evc-text trailing-break" />
              </p>
              <p className="evc-text t-121">
                {estate('omu-epe').cardSummary}
              </p>
            </div>
          </div>
          <div className="ssr-variant hidden-o6qkrv hidden-366wx7 hidden-m3i0j8">
            <div className="evc-kydasz" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-122">
                {estate('omu-epe').descriptionParagraphs[0]!}
              </p>
              <p className="evc-text t-145">
                <br className="evc-text trailing-break" />
              </p>
              <p className="evc-text t-122">
                {estate('omu-epe').cardSummary}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-nw6xnv" />
      <div className="evc-gdmo3v">
        <div className="evc-1crxebi">
          <div className="ssr-variant hidden-1hdl0g">
            <div className="evc-1bip4k3" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-143">
                Available Payment Plan
              </h6>
            </div>
          </div>
          <div className="ssr-variant hidden-o6qkrv hidden-366wx7 hidden-m3i0j8">
            <div className="evc-1bip4k3" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-146">
                {"Available Payment"}
                <br className="evc-text" />
                {"Plan"}
              </h6>
            </div>
          </div>
        </div>
        <COfOIn />
        <div className="evc-eav5r8" />
      </div>
      <div className="evc-vhcl9f">
        <div className="evc-e0vuej">
          <div className="ssr-variant hidden-1hdl0g">
            <div className="evc-lmhvsj" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-143">
                The Location
              </h6>
            </div>
          </div>
          <div className="ssr-variant hidden-o6qkrv hidden-366wx7 hidden-m3i0j8">
            <div className="evc-lmhvsj" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-144">
                The Location
              </h6>
            </div>
          </div>
        </div>
        <div className="evc-1latrzn">
          <div className="ssr-variant hidden-1hdl0g">
            <div className="evc-45oy1r" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-129">
                {estate('omu-epe').locationDescription[0]!}
              </p>
              <p className="evc-text t-129">
                <br className="evc-text trailing-break" />
              </p>
              <p className="evc-text t-129">
                {estate('omu-epe').locationDescription[1]!}
              </p>
            </div>
          </div>
          <div className="ssr-variant hidden-o6qkrv hidden-366wx7 hidden-m3i0j8">
            <div className="evc-45oy1r" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-148">
                {estate('omu-epe').locationDescription[0]!}
              </p>
              <p className="evc-text t-316">
                <br className="evc-text trailing-break" />
              </p>
              <p className="evc-text t-148">
                {estate('omu-epe').locationDescription[1]!}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-1pj0wf7" />
      <div className="evc-kh471k">
        <div className="evc-5pldz8">
          <div className="ssr-variant hidden-1hdl0g">
            <div className="evc-18tktz2" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-143">
                Estate Features
              </h6>
            </div>
          </div>
          <div className="ssr-variant hidden-o6qkrv hidden-366wx7 hidden-m3i0j8">
            <div className="evc-18tktz2" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-144">
                Estate Features
              </h6>
            </div>
          </div>
        </div>
        <div className="evc-qh048e">
          <div className="ssr-variant hidden-1hdl0g">
            <div className="evc-pgn5np" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-131">
                {`• ${estate('omu-epe').features[0]!}`}
                <br className="evc-text" />
                {`• ${estate('omu-epe').features[1]!}`}
                <br className="evc-text" />
                {`• ${estate('omu-epe').features[2]!}`}
                <br className="evc-text" />
                {`• ${estate('omu-epe').features[3]!}`}
                <br className="evc-text" />
                {`• ${estate('omu-epe').features[4]!}`}
                <br className="evc-text" />
                {`• ${estate('omu-epe').features[5]!}`}
                <br className="evc-text" />
                {`• ${estate('omu-epe').features[6]!}`}
                <br className="evc-text" />
                {`• ${estate('omu-epe').features[7]!}`}
              </p>
            </div>
          </div>
          <div className="ssr-variant hidden-o6qkrv hidden-366wx7 hidden-m3i0j8">
            <div className="evc-pgn5np" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-149">
                {`• ${estate('omu-epe').features[0]!}`}
                <br className="evc-text" />
                {`• ${estate('omu-epe').features[1]!}`}
                <br className="evc-text" />
                {`• ${estate('omu-epe').features[2]!}`}
                <br className="evc-text" />
                {`• ${estate('omu-epe').features[3]!}`}
                <br className="evc-text" />
                {`• ${estate('omu-epe').features[4]!}`}
                <br className="evc-text" />
                {`• ${estate('omu-epe').features[5]!}`}
                <br className="evc-text" />
                {`• ${estate('omu-epe').features[6]!}`}
                <br className="evc-text" />
                {`• ${estate('omu-epe').features[7]!}`}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-1kv9si1" />
      <div className="evc-7x451m">
        <div className="evc-ahtkro">
          <div className="ssr-variant hidden-1hdl0g">
            <div className="evc-dxtt6l" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-143">
                Documents to be Received
              </h6>
            </div>
          </div>
          <div className="ssr-variant hidden-o6qkrv hidden-366wx7 hidden-m3i0j8">
            <div className="evc-dxtt6l" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-144">
                Documents to be Received
              </h6>
            </div>
          </div>
        </div>
        <div className="evc-djjeyd">
          <div className="ssr-variant hidden-1hdl0g">
            <div className="evc-1oow3fb" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-131">
                {`• ${estate('omu-epe').documents![0]!}`}
                <br className="evc-text" />
                {`• ${estate('omu-epe').documents![1]!}`}
                <br className="evc-text" />
                {`• ${estate('omu-epe').documents![2]!}`}
                <br className="evc-text" />
                {`• ${estate('omu-epe').documents![3]!}`}
                <br className="evc-text" />
                {`• ${estate('omu-epe').documents![4]!}`}
                <br className="evc-text" />
                {`• ${estate('omu-epe').documents![5]!}`}
              </p>
            </div>
          </div>
          <div className="ssr-variant hidden-o6qkrv hidden-366wx7 hidden-m3i0j8">
            <div className="evc-1oow3fb" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-149">
                {`• ${estate('omu-epe').documents![0]!}`}
                <br className="evc-text" />
                {`• ${estate('omu-epe').documents![1]!}`}
                <br className="evc-text" />
                {`• ${estate('omu-epe').documents![2]!}`}
                <br className="evc-text" />
                {`• ${estate('omu-epe').documents![3]!}`}
                <br className="evc-text" />
                {`• ${estate('omu-epe').documents![4]!}`}
                <br className="evc-text" />
                {`• ${estate('omu-epe').documents![5]!}`}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-14hg0iu" />
      <div className="evc-7vyi0i" />
      <div className="evc-10ea2vr">
        <div className="evc-1b97jwq">
          <SiteLink
            className="evc-1bn3c7h evc-10eex0c"
            data-border="true"
            href="https://drive.google.com/file/d/1LeYwoydgpzHb6VH6nPbZouMQAlKAxsYr/view?usp=drivesdk"
            target="_blank"
          >
            <div className="evc-akmc5b">
              <div className="ssr-variant hidden-o6qkrv hidden-1hdl0g">
                <div className="evc-hie9nb">
                  <CoverImage src="/images/pGMAYJWPL3hMXegZ0rjeoMtnIA.svg" width={24} height={25} />
                </div>
              </div>
              <div className="ssr-variant hidden-366wx7 hidden-m3i0j8">
                <div className="evc-hie9nb">
                  <CoverImage src="/images/pGMAYJWPL3hMXegZ0rjeoMtnIA.svg" width={24} height={25} lazy />
                </div>
              </div>
              <div className="evc-suvkmz" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-114">
                  Download Brochure
                </p>
              </div>
            </div>
          </SiteLink>
        </div>
        <div className="evc-alo0ra">
          <SiteLink className="evc-2weefn evc-10eex0c" href="/book-inspection">
            <div className="evc-4mqfso" data-border="true">
              <div className="evc-h2i1nw" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-115">
                  Book Inspection
                </p>
              </div>
            </div>
          </SiteLink>
          <SiteLink className="evc-vxvb4o evc-10eex0c" href={purchaseUrl('omu-epe')} target="_blank">
            <div className="evc-r3ug4g" data-evc-component-type="RichTextContainer">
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
