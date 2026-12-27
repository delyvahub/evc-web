import { MARKETPLACE_URL, OFFICES, CONTACT_CHANNELS } from '@/data/site';
import { HoverGroup, HoverPart } from '@/components/motion/Hover';
import { CoverImage } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';

export function WeAreACompany2() {
  return (
    <div className="evc-bnx744">
      <div className="evc-m5jkls">
        <SiteLink className="evc-1hb09xq evc-zsnlsf" href="/">
          <CoverImage src="/images/BRz1HLQeFiLD2mVM4NCA1VyPK4.png" width={2817} height={1085} sizes="(min-width: 1400px) 191px, (min-width: 1200px) and (max-width: 1399.98px) 191px, (max-width: 767.98px) 191px, (min-width: 768px) and (max-width: 1199.98px) 133px" fit="contain" />
        </SiteLink>
        <div className="evc-1f3ksl0">
          <div className="evc-1uayrht t-384" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-390">
              {"We are a company that specializes in"}
              <br className="evc-text" />
              {"building construction and passionate about bringing designs to live."}
            </p>
          </div>
        </div>
      </div>
      <div className="evc-gev37m">
        <div className="evc-1pabbef t-387" data-evc-component-type="RichTextContainer">
          <p className="evc-text t-388">
            <SiteLink className="evc-text evc-styles-preset-1wicq5s" href="/">
              Portfolio
            </SiteLink>
          </p>
        </div>
        <div className="evc-s1llr2">
          <div className="evc-191aem t-389" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-390">
              <SiteLink className="evc-text evc-styles-preset-zyszi5" href="/buy-land">
                {"Buy Land "}
              </SiteLink>
            </p>
          </div>
          <div className="evc-1d1mv96 t-389" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-390">
              <SiteLink className="evc-text evc-styles-preset-zyszi5" href="/build-projects">
                Build Projects
              </SiteLink>
            </p>
          </div>
          <div className="evc-1ts7gzd t-389" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-390">
              <SiteLink className="evc-text evc-styles-preset-zyszi5" href="/investment">
                Investment
              </SiteLink>
            </p>
          </div>
        </div>
      </div>
      <div className="evc-7zmnpq">
        <div className="evc-r01t2q t-391" data-evc-component-type="RichTextContainer">
          <p className="evc-text t-388">
            EVC
          </p>
        </div>
        <div className="evc-7m0opp">
          <div className="evc-1ouhsv t-389" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-390">
              <SiteLink className="evc-text evc-styles-preset-zyszi5" href="/why-us">
                Why EVC
              </SiteLink>
            </p>
          </div>
          <div className="evc-8t5xj3 t-389" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-390">
              <SiteLink className="evc-text evc-styles-preset-zyszi5" href={MARKETPLACE_URL}>
                Marketplace
              </SiteLink>
            </p>
          </div>
          <div className="evc-tlllhz t-389" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-390">
              <SiteLink className="evc-text evc-styles-preset-zyszi5" href="/evc-blog">
                Blog
              </SiteLink>
            </p>
          </div>
          <div className="evc-753dop t-389" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-390">
              <SiteLink className="evc-text evc-styles-preset-zyszi5" href="/book-inspection">
                Book Inspection
              </SiteLink>
            </p>
          </div>
        </div>
      </div>
      <div className="evc-14f4uqd">
        <div className="evc-u8m5q6 t-391" data-evc-component-type="RichTextContainer">
          <p className="evc-text t-388">
            Get in Touch
          </p>
        </div>
        <div className="evc-nh22r1">
          <div className="evc-10uvd5n t-392" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-393">
              {"ILORIN OFFICE"}
              <span className="evc-text t-394">
                {" "}
              </span>
            </p>
            <p className="evc-text t-395">
              {OFFICES.ilorin.lines[0]}
            </p>
            <p className="evc-text t-396">
              {OFFICES.ilorin.lines[1]}
            </p>
            <p className="evc-text t-397">
              {OFFICES.ilorin.lines[2]}
            </p>
          </div>
          <div className="evc-14ykjov t-392" data-evc-component-type="RichTextContainer">
            <p className="evc-text t-398">
              {"IBADAN OFFICE"}
              <span className="evc-text t-394">
                {" "}
              </span>
            </p>
            <p className="evc-text t-399">
              {OFFICES.ibadan.lines[0]}
            </p>
            <p className="evc-text t-400">
              {OFFICES.ibadan.lines[1]}
            </p>
            <p className="evc-text t-401">
              {OFFICES.ibadan.lines[2]}
            </p>
          </div>
        </div>
      </div>
      <div className="evc-h5kgqx">
        <div className="evc-7pet9k">
          <div className="evc-p4zker-container">
            <HoverGroup
              className="evc-RVNEJ evc-1octxx evc-v-1w31b3o evc-hl2ao9"
              hover={{ backgroundColor: 'var(--token-6e40a443-9743-4a25-8e74-fd3e37f6c050, rgb(23, 23, 27))' }}
              as="a"
              style={{ backgroundColor: 'var(--token-3d0d0197-a63b-438c-8804-4e2f1bd1c4b5, rgb(245, 127, 37))', width: '100%', borderRadius: '14px' }}
              href={CONTACT_CHANNELS.emailHref}
              target="_blank"
            >
              <div className="evc-8q706z">
                <div className="evc-1rze3vw t-404" data-evc-component-type="RichTextContainer">
                  <p className="evc-text t-411">
                    Email
                  </p>
                </div>
                <HoverPart className="evc-1eru4ck" hover={{ opacity: 1 }} style={{ opacity: 0.5 }}>
                  <CoverImage src="/images/HlLtgy2V8Xgjlmvud6hmRXJxqI.svg" width={20} height={20} lazy />
                </HoverPart>
              </div>
              <div className="evc-1i65hjw t-404" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-412">
                  {CONTACT_CHANNELS.email}
                </p>
              </div>
            </HoverGroup>
          </div>
          <div className="evc-1no4q1k-container">
            <HoverGroup
              className="evc-RVNEJ evc-1octxx evc-v-1w31b3o evc-hl2ao9"
              hover={{ backgroundColor: 'var(--token-6e40a443-9743-4a25-8e74-fd3e37f6c050, rgb(23, 23, 27))' }}
              as="a"
              style={{ backgroundColor: 'var(--token-3d0d0197-a63b-438c-8804-4e2f1bd1c4b5, rgb(245, 127, 37))', width: '100%', borderRadius: '14px' }}
              href={CONTACT_CHANNELS.whatsappHref}
              target="_blank"
            >
              <div className="evc-8q706z">
                <div className="evc-1rze3vw t-404" data-evc-component-type="RichTextContainer">
                  <p className="evc-text t-411">
                    Schedule Call
                  </p>
                </div>
                <HoverPart className="evc-1eru4ck" hover={{ opacity: 1 }} style={{ opacity: 0.5 }}>
                  <CoverImage src="/images/HlLtgy2V8Xgjlmvud6hmRXJxqI.svg" width={20} height={20} lazy />
                </HoverPart>
              </div>
              <div className="evc-1i65hjw t-404" data-evc-component-type="RichTextContainer">
                <p className="evc-text t-412">
                  Available Mon - Fri
                </p>
              </div>
            </HoverGroup>
          </div>
        </div>
      </div>
    </div>
  );
}
