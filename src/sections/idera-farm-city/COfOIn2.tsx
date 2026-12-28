import { purchaseUrl } from '@/data/site';
import { estate } from '@/data/properties';
import { CoverImage } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';
import { COfOIn } from './COfOIn';

export function COfOIn2() {
  return (
    <div className="evc-1kg1ufn">
      <div className="evc-4zlh3x">
        <div className="evc-9u08pn">
          <SiteLink
            className="evc-1rrdemb evc-migpxw"
            data-border="true"
            href="/brochures/idera-farm-city.pdf"
            target="_blank"
          >
            <div className="evc-ga0zix">
              <div className="evc-1bgf3pt">
                <CoverImage src="/images/pGMAYJWPL3hMXegZ0rjeoMtnIA.svg" width={24} height={25} />
              </div>
              <div className="evc-njzou1" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-114">
                  Download Brochure
                </p>
              </div>
            </div>
          </SiteLink>
        </div>
        <div className="evc-hk8vut">
          <SiteLink className="evc-1g04490 evc-migpxw" href="/book-inspection">
            <div className="evc-10fh1j5" data-border="true">
              <div className="evc-14ct187" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-300">
                  Book Inspection
                </p>
              </div>
            </div>
          </SiteLink>
          <SiteLink className="evc-1ksac3 evc-migpxw" href={purchaseUrl('idera-farm-city')} target="_blank">
            <div className="evc-kh6v6t" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-301">
                Purchase
              </p>
            </div>
          </SiteLink>
        </div>
      </div>
      <div className="evc-16g3w1z" />
      <div className="evc-65v7oi">
        <div className="evc-1e04nnw">
          <div className="ssr-variant hidden-lv3crn">
            <div className="evc-5hor1x" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-302">
                Description
              </h6>
            </div>
          </div>
          <div className="ssr-variant hidden-1ldo03v hidden-h0olpm hidden-q5w1n">
            <div className="evc-5hor1x" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-303">
                Description
              </h6>
            </div>
          </div>
        </div>
        <div className="evc-pntodu">
          <div className="evc-1m7jifo" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-191">
              {estate('idera-farm-city').tagline}
            </p>
          </div>
        </div>
        <div className="evc-uipih6">
          <div className="ssr-variant hidden-lv3crn">
            <div className="evc-1uu7dbl" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-263">
                {estate('idera-farm-city').descriptionParagraphs[0]!}
              </p>
              <p className="evc-text t-263">
                <br className="evc-text trailing-break" />
              </p>
              <p className="evc-text t-263">
                {estate('idera-farm-city').descriptionParagraphs[1]!}
              </p>
              <p className="evc-text t-263">
                <br className="evc-text trailing-break" />
              </p>
              <p className="evc-text t-263">
                {estate('idera-farm-city').descriptionParagraphs[2]!}
              </p>
            </div>
          </div>
          <div className="ssr-variant hidden-1ldo03v hidden-h0olpm hidden-q5w1n">
            <div className="evc-1uu7dbl" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-264">
                {estate('idera-farm-city').descriptionParagraphs[0]!}
              </p>
              <p className="evc-text t-265">
                <br className="evc-text trailing-break" />
              </p>
              <p className="evc-text t-264">
                {estate('idera-farm-city').descriptionParagraphs[1]!}
              </p>
              <p className="evc-text t-265">
                <br className="evc-text trailing-break" />
              </p>
              <p className="evc-text t-264">
                {estate('idera-farm-city').descriptionParagraphs[2]!}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-1s0vwos" />
      <div className="evc-lprgum">
        <div className="evc-1ywvpq4">
          <div className="ssr-variant hidden-lv3crn">
            <div className="evc-17itxqc" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-302">
                Available Payment Plan
              </h6>
            </div>
          </div>
          <div className="ssr-variant hidden-1ldo03v hidden-h0olpm hidden-q5w1n">
            <div className="evc-17itxqc" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-304">
                {"Available Payment"}
                <br className="evc-text" />
                {"Plan"}
              </h6>
            </div>
          </div>
        </div>
        <COfOIn />
        <div className="evc-1rc0mu9" />
      </div>
      <div className="evc-atg0k">
        <div className="evc-fc3tov">
          <div className="ssr-variant hidden-lv3crn">
            <div className="evc-174wv6l" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-302">
                The Location
              </h6>
            </div>
          </div>
          <div className="ssr-variant hidden-1ldo03v hidden-h0olpm hidden-q5w1n">
            <div className="evc-174wv6l" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-303">
                The Location
              </h6>
            </div>
          </div>
        </div>
        <div className="evc-1ydxhx3">
          <div className="ssr-variant hidden-lv3crn">
            <div className="evc-q3ahm4" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-129">
                {estate('idera-farm-city').locationDescription[0]!}
              </p>
              <p className="evc-text t-129">
                <br className="evc-text trailing-break" />
              </p>
              <p className="evc-text t-129">
                {estate('idera-farm-city').locationDescription[1]!}
              </p>
            </div>
          </div>
          <div className="ssr-variant hidden-1ldo03v hidden-h0olpm hidden-q5w1n">
            <div className="evc-q3ahm4" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-307">
                {estate('idera-farm-city').locationDescription[0]!}
              </p>
              <p className="evc-text t-148">
                <br className="evc-text trailing-break" />
              </p>
              <p className="evc-text t-307">
                {estate('idera-farm-city').locationDescription[1]!}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-16xrx18" />
      <div className="evc-1qarr5p">
        <div className="evc-58pw0">
          <div className="ssr-variant hidden-lv3crn">
            <div className="evc-nrdczv" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-302">
                Farm Land Features
              </h6>
            </div>
          </div>
          <div className="ssr-variant hidden-1ldo03v hidden-h0olpm hidden-q5w1n">
            <div className="evc-nrdczv" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-303">
                Farm Land Features
              </h6>
            </div>
          </div>
        </div>
        <div className="evc-nn59gv">
          <div className="ssr-variant hidden-lv3crn">
            <div className="evc-numvn6" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-131">
                {`• ${estate('idera-farm-city').features[0]!}`}
              </p>
              <p className="evc-text t-131">
                {`• ${estate('idera-farm-city').features[1]!}`}
              </p>
              <p className="evc-text t-131">
                {`• ${estate('idera-farm-city').features[2]!}`}
              </p>
              <p className="evc-text t-131">
                {`• ${estate('idera-farm-city').features[3]!}`}
              </p>
              <p className="evc-text t-131">
                {`• ${estate('idera-farm-city').features[4]!}`}
              </p>
              <p className="evc-text t-131">
                {`• ${estate('idera-farm-city').features[5]!}`}
              </p>
              <p className="evc-text t-131">
                {`• ${estate('idera-farm-city').features[6]!}`}
              </p>
              <p className="evc-text t-131">
                {`• ${estate('idera-farm-city').features[7]!}`}
              </p>
              <p className="evc-text t-131">
                • Professional agr
              </p>
            </div>
          </div>
          <div className="ssr-variant hidden-1ldo03v hidden-h0olpm hidden-q5w1n">
            <div className="evc-numvn6" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-308">
                {`• ${estate('idera-farm-city').features[0]!}`}
              </p>
              <p className="evc-text t-308">
                {`• ${estate('idera-farm-city').features[1]!}`}
              </p>
              <p className="evc-text t-308">
                {`• ${estate('idera-farm-city').features[2]!}`}
              </p>
              <p className="evc-text t-308">
                {`• ${estate('idera-farm-city').features[3]!}`}
              </p>
              <p className="evc-text t-308">
                {`• ${estate('idera-farm-city').features[4]!}`}
              </p>
              <p className="evc-text t-308">
                {`• ${estate('idera-farm-city').features[5]!}`}
              </p>
              <p className="evc-text t-308">
                {`• ${estate('idera-farm-city').features[6]!}`}
              </p>
              <p className="evc-text t-308">
                {`• ${estate('idera-farm-city').features[7]!}`}
              </p>
              <p className="evc-text t-308">
                • Professional agr
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-bqbpir" />
      <div className="evc-jyzf66">
        <div className="evc-e39bch">
          <div className="ssr-variant hidden-lv3crn">
            <div className="evc-1077kpl" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-302">
                Documents to be Received
              </h6>
            </div>
          </div>
          <div className="ssr-variant hidden-1ldo03v hidden-h0olpm hidden-q5w1n">
            <div className="evc-1077kpl" data-evc-component-type="RichTextContainer">
              <h6 className="evc-text t-303">
                Documents to be Received
              </h6>
            </div>
          </div>
        </div>
        <div className="evc-1c1rwjd">
          <div className="ssr-variant hidden-lv3crn">
            <div className="evc-aaw7cs" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-131">
                {`• ${estate('idera-farm-city').documents![0]!}`}
                <br className="evc-text" />
                {`• ${estate('idera-farm-city').documents![1]!}`}
                <br className="evc-text" />
                {`• ${estate('idera-farm-city').documents![2]!}`}
                <br className="evc-text" />
                {`• ${estate('idera-farm-city').documents![3]!}`}
                <br className="evc-text" />
                {`• ${estate('idera-farm-city').documents![4]!}`}
                <br className="evc-text" />
                {`• ${estate('idera-farm-city').documents![5]!}`}
              </p>
            </div>
          </div>
          <div className="ssr-variant hidden-1ldo03v hidden-h0olpm hidden-q5w1n">
            <div className="evc-aaw7cs" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-149">
                <span className="evc-text t-210">
                  • {estate('idera-farm-city').documents![0]!}
                </span>
                <span className="evc-text t-210">
                  <br className="evc-text" />
                </span>
                <span className="evc-text t-210">
                  • {estate('idera-farm-city').documents![1]!}
                </span>
                <span className="evc-text t-210">
                  <br className="evc-text" />
                </span>
                <span className="evc-text t-210">
                  • {estate('idera-farm-city').documents![2]!}
                </span>
                <span className="evc-text t-210">
                  <br className="evc-text" />
                </span>
                <span className="evc-text t-210">
                  • {estate('idera-farm-city').documents![3]!}
                </span>
                <span className="evc-text t-210">
                  <br className="evc-text" />
                </span>
                <span className="evc-text t-210">
                  • {estate('idera-farm-city').documents![4]!}
                </span>
                <span className="evc-text t-210">
                  <br className="evc-text" />
                </span>
                <span className="evc-text t-210">
                  • {estate('idera-farm-city').documents![5]!}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="evc-hyz0b8" />
      <div className="evc-w4sgd8" />
      <div className="evc-1wu6c4m">
        <div className="evc-zk1v12">
          <SiteLink
            className="evc-1h1peei evc-migpxw"
            data-border="true"
            href="/brochures/idera-farm-city.pdf"
            target="_blank"
          >
            <div className="evc-zmmrht">
              <div className="ssr-variant hidden-lv3crn hidden-h0olpm">
                <div className="evc-1s92diw">
                  <CoverImage src="/images/pGMAYJWPL3hMXegZ0rjeoMtnIA.svg" width={24} height={25} />
                </div>
              </div>
              <div className="ssr-variant hidden-1ldo03v hidden-q5w1n">
                <div className="evc-1s92diw">
                  <CoverImage src="/images/pGMAYJWPL3hMXegZ0rjeoMtnIA.svg" width={24} height={25} lazy />
                </div>
              </div>
              <div className="evc-1trdmp8" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-114">
                  Download Brochure
                </p>
              </div>
            </div>
          </SiteLink>
        </div>
        <div className="evc-1qi1x9m">
          <SiteLink className="evc-lx249k evc-migpxw" href="/book-inspection">
            <div className="evc-4gf3xt" data-border="true">
              <div className="evc-j215se" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-300">
                  Book Inspection
                </p>
              </div>
            </div>
          </SiteLink>
          <SiteLink className="evc-1idq983 evc-migpxw" href={purchaseUrl('idera-farm-city')} target="_blank">
            <div className="evc-dve1o9" data-evc-component-type="RichTextContainer">
              <p className="evc-text t-301">
                Purchase
              </p>
            </div>
          </SiteLink>
        </div>
      </div>
    </div>
  );
}
